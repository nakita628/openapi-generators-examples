import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1224),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const ArnsSchema = v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100))

export type Arns = v.InferOutput<typeof ArnsSchema>

export const BatchDeleteWorldsResponseSchema = v.partial(
  v.object({
    unprocessedWorlds: v.intersect([
      ArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of unprocessed worlds associated with the call. These worlds were not deleted.',
        ),
      ),
    ]),
  }),
)

export type BatchDeleteWorldsResponse = v.InferOutput<typeof BatchDeleteWorldsResponseSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_\-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Name = v.InferOutput<typeof NameSchema>

export const SimulationJobStatusSchema = v.picklist([
  'Pending',
  'Preparing',
  'Running',
  'Restarting',
  'Completed',
  'Failed',
  'RunningFailed',
  'Terminating',
  'Terminated',
  'Canceled',
])

export type SimulationJobStatus = v.InferOutput<typeof SimulationJobStatusSchema>

export const LastStartedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastStartedAt = v.InferOutput<typeof LastStartedAtSchema>

export const LastUpdatedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastUpdatedAt = v.InferOutput<typeof LastUpdatedAtSchema>

export const FailureBehaviorSchema = v.picklist(['Fail', 'Continue'])

export type FailureBehavior = v.InferOutput<typeof FailureBehaviorSchema>

export const SimulationJobErrorCodeSchema = v.picklist([
  'InternalServiceError',
  'RobotApplicationCrash',
  'SimulationApplicationCrash',
  'RobotApplicationHealthCheckFailure',
  'SimulationApplicationHealthCheckFailure',
  'BadPermissionsRobotApplication',
  'BadPermissionsSimulationApplication',
  'BadPermissionsS3Object',
  'BadPermissionsS3Output',
  'BadPermissionsCloudwatchLogs',
  'SubnetIpLimitExceeded',
  'ENILimitExceeded',
  'BadPermissionsUserCredentials',
  'InvalidBundleRobotApplication',
  'InvalidBundleSimulationApplication',
  'InvalidS3Resource',
  'ThrottlingError',
  'LimitExceeded',
  'MismatchedEtag',
  'RobotApplicationVersionMismatchedEtag',
  'SimulationApplicationVersionMismatchedEtag',
  'ResourceNotFound',
  'RequestThrottled',
  'BatchTimedOut',
  'BatchCanceled',
  'InvalidInput',
  'WrongRegionS3Bucket',
  'WrongRegionS3Output',
  'WrongRegionRobotApplication',
  'WrongRegionSimulationApplication',
  'UploadContentMismatchError',
])

export type SimulationJobErrorCode = v.InferOutput<typeof SimulationJobErrorCodeSchema>

export const GenericStringSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type GenericString = v.InferOutput<typeof GenericStringSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_\-=]*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const S3BucketSchema = v.pipe(
  v.string(),
  v.regex(/[a-z0-9][a-z0-9.\-]*[a-z0-9]/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const OutputLocationSchema = v.pipe(
  v.partial(
    v.object({
      s3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('The S3 bucket for output.')),
      ]),
      s3Prefix: v.intersect([
        S3KeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output location.'),
)

export type OutputLocation = v.InferOutput<typeof OutputLocationSchema>

export const BoxedBooleanSchema = v.boolean()

export type BoxedBoolean = v.InferOutput<typeof BoxedBooleanSchema>

export const LoggingConfigSchema = v.pipe(
  v.partial(
    v.object({
      recordAllRosTopics: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    }),
  ),
  v.description('The logging configuration.'),
)

export type LoggingConfig = v.InferOutput<typeof LoggingConfigSchema>

export const JobDurationSchema = v.pipe(v.number(), v.integer())

export type JobDuration = v.InferOutput<typeof JobDurationSchema>

export const SimulationTimeMillisSchema = v.pipe(v.number(), v.integer())

export type SimulationTimeMillis = v.InferOutput<typeof SimulationTimeMillisSchema>

export const IamRoleSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:iam::\w+:role\/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type IamRole = v.InferOutput<typeof IamRoleSchema>

export const VersionSchema = v.pipe(
  v.string(),
  v.regex(/(\$LATEST)|[0-9]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const CommandSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.\-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const EnvironmentVariableValueSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type EnvironmentVariableValue = v.InferOutput<typeof EnvironmentVariableValueSchema>

export const EnvironmentVariableMapSchema = v.record(v.string(), EnvironmentVariableValueSchema)

export type EnvironmentVariableMap = v.InferOutput<typeof EnvironmentVariableMapSchema>

export const PortSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type Port = v.InferOutput<typeof PortSchema>

export const NonSystemPortSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1024),
  v.maxValue(65535),
)

export type NonSystemPort = v.InferOutput<typeof NonSystemPortSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const PortMappingSchema = v.pipe(
  v.object({
    jobPort: v.intersect([
      PortSchema,
      v.pipe(
        v.any(),
        v.description(
          'The port number on the simulation job instance to use as a remote connection point. ',
        ),
      ),
    ]),
    applicationPort: v.intersect([
      NonSystemPortSchema,
      v.pipe(v.any(), v.description('The port number on the application.')),
    ]),
    enableOnPublicIp: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean indicating whether to enable this port mapping on public IP.'),
        ),
      ]),
    ),
  }),
  v.description('An object representing a port mapping.'),
)

export type PortMapping = v.InferOutput<typeof PortMappingSchema>

export const PortMappingListSchema = v.pipe(
  v.array(PortMappingSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type PortMappingList = v.InferOutput<typeof PortMappingListSchema>

export const PortForwardingConfigSchema = v.pipe(
  v.partial(
    v.object({
      portMappings: v.intersect([
        PortMappingListSchema,
        v.pipe(v.any(), v.description('The port mappings for the configuration.')),
      ]),
    }),
  ),
  v.description('Configuration information for port forwarding.'),
)

export type PortForwardingConfig = v.InferOutput<typeof PortForwardingConfigSchema>

export const NonEmptyStringSchema = v.pipe(
  v.string(),
  v.regex(/.+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const CommandListSchema = v.array(NonEmptyStringSchema)

export type CommandList = v.InferOutput<typeof CommandListSchema>

export const LaunchConfigSchema = v.pipe(
  v.partial(
    v.object({
      packageName: v.intersect([
        CommandSchema,
        v.pipe(v.any(), v.description('The package name.')),
      ]),
      launchFile: v.intersect([
        CommandSchema,
        v.pipe(v.any(), v.description('The launch file name.')),
      ]),
      environmentVariables: v.intersect([
        EnvironmentVariableMapSchema,
        v.pipe(v.any(), v.description('The environment variables for the application launch.')),
      ]),
      portForwardingConfig: v.intersect([
        PortForwardingConfigSchema,
        v.pipe(v.any(), v.description('The port forwarding configuration.')),
      ]),
      streamUI: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean indicating whether a streaming session will be configured for the application. If <code>True</code>, AWS RoboMaker will configure a connection so you can interact with your application as it is running in the simulation. You must configure and launch the component. It must have a graphical user interface. ',
          ),
        ),
      ]),
      command: v.intersect([
        CommandListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>If you've specified <code>General</code> as the value for your <code>RobotSoftwareSuite</code>, you can use this field to specify a list of commands for your container image.</p> <p>If you've specified <code>SimulationRuntime</code> as the value for your <code>SimulationSoftwareSuite</code>, you can use this field to specify a list of commands for your container image.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a launch configuration.'),
)

export type LaunchConfig = v.InferOutput<typeof LaunchConfigSchema>

export const PathSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type Path = v.InferOutput<typeof PathSchema>

export const UploadBehaviorSchema = v.picklist([
  'UPLOAD_ON_TERMINATE',
  'UPLOAD_ROLLING_AUTO_REMOVE',
])

export type UploadBehavior = v.InferOutput<typeof UploadBehaviorSchema>

export const UploadConfigurationSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A prefix that specifies where files will be uploaded in Amazon S3. It is appended to the simulation output location to determine the final path. </p> <p> For example, if your simulation output location is <code>s3://my-bucket</code> and your upload configuration name is <code>robot-test</code>, your files will be uploaded to <code>s3://my-bucket/&lt;simid&gt;/&lt;runid&gt;/robot-test</code>. </p>',
        ),
      ),
    ]),
    path: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the path of the file(s) to upload. Standard Unix glob matching rules are accepted, with the addition of <code>**</code> as a <i>super asterisk</i>. For example, specifying <code>/var/log/**.log</code> causes all .log files in the <code>/var/log</code> directory tree to be collected. For more examples, see <a href="https://github.com/gobwas/glob">Glob Library</a>. ',
        ),
      ),
    ]),
    uploadBehavior: v.intersect([
      UploadBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies when to upload the files:</p> <dl> <dt>UPLOAD_ON_TERMINATE</dt> <dd> <p>Matching files are uploaded once the simulation enters the <code>TERMINATING</code> state. Matching files are not uploaded until all of your code (including tools) have stopped. </p> <p>If there is a problem uploading a file, the upload is retried. If problems persist, no further upload attempts will be made.</p> </dd> <dt>UPLOAD_ROLLING_AUTO_REMOVE</dt> <dd> <p>Matching files are uploaded as they are created. They are deleted after they are uploaded. The specified path is checked every 5 seconds. A final check is made when all of your code (including tools) have stopped. </p> </dd> </dl>',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides upload configuration information. Files are uploaded from the simulation job to a location you specify. ',
  ),
)

export type UploadConfiguration = v.InferOutput<typeof UploadConfigurationSchema>

export const UploadConfigurationsSchema = v.pipe(
  v.array(UploadConfigurationSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type UploadConfigurations = v.InferOutput<typeof UploadConfigurationsSchema>

export const UnrestrictedCommandSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type UnrestrictedCommand = v.InferOutput<typeof UnrestrictedCommandSchema>

export const ExitBehaviorSchema = v.picklist(['FAIL', 'RESTART'])

export type ExitBehavior = v.InferOutput<typeof ExitBehaviorSchema>

export const ToolSchema = v.pipe(
  v.object({
    streamUI: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean indicating whether a streaming session will be configured for the tool. If <code>True</code>, AWS RoboMaker will configure a connection so you can interact with the tool as it is running in the simulation. It must have a graphical user interface. The default is <code>False</code>. ',
          ),
        ),
      ]),
    ),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the tool.'))]),
    command: v.intersect([
      UnrestrictedCommandSchema,
      v.pipe(
        v.any(),
        v.description(
          'Command-line arguments for the tool. It must include the tool executable name.',
        ),
      ),
    ]),
    streamOutputToCloudWatch: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean indicating whether logs will be recorded in CloudWatch for the tool. The default is <code>False</code>. ',
          ),
        ),
      ]),
    ),
    exitBehavior: v.optional(
      v.intersect([
        ExitBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Exit behavior determines what happens when your tool quits running. <code>RESTART</code> will cause your tool to be restarted. <code>FAIL</code> will cause your job to exit. The default is <code>RESTART</code>. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about a tool. Tools are used in a simulation job.'),
)

export type Tool = v.InferOutput<typeof ToolSchema>

export const ToolsSchema = v.pipe(v.array(ToolSchema), v.minLength(0), v.maxLength(10))

export type Tools = v.InferOutput<typeof ToolsSchema>

export const RobotApplicationConfigSchema = v.pipe(
  v.object({
    application: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The application information for the robot application.')),
    ]),
    applicationVersion: v.optional(
      v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the robot application.')),
      ]),
    ),
    launchConfig: v.intersect([
      LaunchConfigSchema,
      v.pipe(v.any(), v.description('The launch configuration for the robot application.')),
    ]),
    uploadConfigurations: v.optional(
      v.intersect([
        UploadConfigurationsSchema,
        v.pipe(v.any(), v.description('The upload configurations for the robot application.')),
      ]),
    ),
    useDefaultUploadConfigurations: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A Boolean indicating whether to use default upload configurations. By default, <code>.ros</code> and <code>.gazebo</code> files are uploaded when the application terminates and all ROS topics will be recorded.</p> <p>If you set this value, you must specify an <code>outputLocation</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    tools: v.optional(
      v.intersect([
        ToolsSchema,
        v.pipe(
          v.any(),
          v.description('Information about tools configured for the robot application.'),
        ),
      ]),
    ),
    useDefaultTools: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A Boolean indicating whether to use default robot application tools. The default tools are rviz, rqt, terminal and rosbag record. The default is <code>False</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
  }),
  v.description('Application configuration information for a robot.'),
)

export type RobotApplicationConfig = v.InferOutput<typeof RobotApplicationConfigSchema>

export const RobotApplicationConfigsSchema = v.pipe(
  v.array(RobotApplicationConfigSchema),
  v.length(1),
)

export type RobotApplicationConfigs = v.InferOutput<typeof RobotApplicationConfigsSchema>

export const WorldConfigSchema = v.pipe(
  v.partial(
    v.object({
      world: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The world generated by Simulation WorldForge.')),
      ]),
    }),
  ),
  v.description('Configuration information for a world.'),
)

export type WorldConfig = v.InferOutput<typeof WorldConfigSchema>

export const WorldConfigsSchema = v.pipe(v.array(WorldConfigSchema), v.minLength(0), v.maxLength(1))

export type WorldConfigs = v.InferOutput<typeof WorldConfigsSchema>

export const SimulationApplicationConfigSchema = v.pipe(
  v.object({
    application: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The application information for the simulation application.')),
    ]),
    applicationVersion: v.optional(
      v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the simulation application.')),
      ]),
    ),
    launchConfig: v.intersect([
      LaunchConfigSchema,
      v.pipe(v.any(), v.description('The launch configuration for the simulation application.')),
    ]),
    uploadConfigurations: v.optional(
      v.intersect([
        UploadConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('Information about upload configurations for the simulation application.'),
        ),
      ]),
    ),
    worldConfigs: v.optional(
      v.intersect([
        WorldConfigsSchema,
        v.pipe(v.any(), v.description('A list of world configurations.')),
      ]),
    ),
    useDefaultUploadConfigurations: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A Boolean indicating whether to use default upload configurations. By default, <code>.ros</code> and <code>.gazebo</code> files are uploaded when the application terminates and all ROS topics will be recorded.</p> <p>If you set this value, you must specify an <code>outputLocation</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    tools: v.optional(
      v.intersect([
        ToolsSchema,
        v.pipe(
          v.any(),
          v.description('Information about tools configured for the simulation application.'),
        ),
      ]),
    ),
    useDefaultTools: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A Boolean indicating whether to use default simulation application tools. The default tools are rviz, rqt, terminal and rosbag record. The default is <code>False</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
  }),
  v.description('Information about a simulation application configuration.'),
)

export type SimulationApplicationConfig = v.InferOutput<typeof SimulationApplicationConfigSchema>

export const SimulationApplicationConfigsSchema = v.pipe(
  v.array(SimulationApplicationConfigSchema),
  v.length(1),
)

export type SimulationApplicationConfigs = v.InferOutput<typeof SimulationApplicationConfigsSchema>

export const S3KeyOrPrefixSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type S3KeyOrPrefix = v.InferOutput<typeof S3KeyOrPrefixSchema>

export const S3EtagSchema = v.string()

export type S3Etag = v.InferOutput<typeof S3EtagSchema>

export const S3KeyOutputSchema = v.pipe(
  v.partial(
    v.object({
      s3Key: v.intersect([S3KeyOrPrefixSchema, v.pipe(v.any(), v.description('The S3 key.'))]),
      etag: v.intersect([S3EtagSchema, v.pipe(v.any(), v.description('The etag for the object.'))]),
    }),
  ),
  v.description('Information about S3 keys.'),
)

export type S3KeyOutput = v.InferOutput<typeof S3KeyOutputSchema>

export const S3KeyOutputsSchema = v.array(S3KeyOutputSchema)

export type S3KeyOutputs = v.InferOutput<typeof S3KeyOutputsSchema>

export const DataSourceTypeSchema = v.picklist(['Prefix', 'Archive', 'File'])

export type DataSourceType = v.InferOutput<typeof DataSourceTypeSchema>

export const DataSourceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      s3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('The S3 bucket where the data files are located.')),
      ]),
      s3Keys: v.intersect([
        S3KeyOutputsSchema,
        v.pipe(v.any(), v.description('The list of S3 keys identifying the data source files.')),
      ]),
      type: v.intersect([
        DataSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The data type for the data source that you're using for your container image or simulation job. You can use this field to specify whether your data source is an Archive, an Amazon S3 prefix, or a file.</p> <p>If you don't specify a field, the default value is <code>File</code>.</p>",
          ),
        ),
      ]),
      destination: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The location where your files are mounted in the container image.</p> <p>If you've specified the <code>type</code> of the data source as an <code>Archive</code>, you must provide an Amazon S3 object key to your archive. The object key must point to either a <code>.zip</code> or <code>.tar.gz</code> file.</p> <p>If you've specified the <code>type</code> of the data source as a <code>Prefix</code>, you provide the Amazon S3 prefix that points to the files that you are using for your data source.</p> <p>If you've specified the <code>type</code> of the data source as a <code>File</code>, you provide the Amazon S3 path to the file that you're using as your data source.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a data source.'),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const DataSourcesSchema = v.array(DataSourceSchema)

export type DataSources = v.InferOutput<typeof DataSourcesSchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9 _.\-\/+=:]*/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const SubnetsSchema = v.pipe(v.array(NonEmptyStringSchema), v.minLength(1), v.maxLength(16))

export type Subnets = v.InferOutput<typeof SubnetsSchema>

export const SecurityGroupsSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type SecurityGroups = v.InferOutput<typeof SecurityGroupsSchema>

export const VPCConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      subnets: v.intersect([
        SubnetsSchema,
        v.pipe(v.any(), v.description('A list of subnet IDs associated with the simulation job.')),
      ]),
      securityGroups: v.intersect([
        SecurityGroupsSchema,
        v.pipe(
          v.any(),
          v.description('A list of security group IDs associated with the simulation job.'),
        ),
      ]),
      vpcId: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The VPC ID associated with your simulation job.')),
      ]),
      assignPublicIp: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('A boolean indicating if a public IP was assigned.')),
      ]),
    }),
  ),
  v.description('VPC configuration associated with your simulation job.'),
)

export type VPCConfigResponse = v.InferOutput<typeof VPCConfigResponseSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      networkInterfaceId: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The ID of the network interface.')),
      ]),
      privateIpAddress: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('The IPv4 address of the network interface within the subnet.'),
        ),
      ]),
      publicIpAddress: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The IPv4 public address of the network interface.')),
      ]),
    }),
  ),
  v.description('Describes a network interface.'),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const SimulationUnitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(15))

export type SimulationUnit = v.InferOutput<typeof SimulationUnitSchema>

export const ComputeTypeSchema = v.picklist(['CPU', 'GPU_AND_CPU'])

export type ComputeType = v.InferOutput<typeof ComputeTypeSchema>

export const GPUUnitSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1))

export type GPUUnit = v.InferOutput<typeof GPUUnitSchema>

export const ComputeResponseSchema = v.pipe(
  v.partial(
    v.object({
      simulationUnitLimit: v.intersect([
        SimulationUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
          ),
        ),
      ]),
      computeType: v.intersect([
        ComputeTypeSchema,
        v.pipe(v.any(), v.description('Compute type response information for the simulation job.')),
      ]),
      gpuUnitLimit: v.intersect([
        GPUUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Compute information for the simulation job'),
)

export type ComputeResponse = v.InferOutput<typeof ComputeResponseSchema>

export const SimulationJobSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the simulation job.')),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the simulation job.')),
      ]),
      status: v.intersect([
        SimulationJobStatusSchema,
        v.pipe(v.any(), v.description('Status of the simulation job.')),
      ]),
      lastStartedAt: v.intersect([
        LastStartedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the simulation job was last started.',
          ),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        LastUpdatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the simulation job was last updated.',
          ),
        ),
      ]),
      failureBehavior: v.intersect([
        FailureBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the host running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
          ),
        ),
      ]),
      failureCode: v.intersect([
        SimulationJobErrorCodeSchema,
        v.pipe(v.any(), v.description('The failure code of the simulation job if it failed.')),
      ]),
      failureReason: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The reason why the simulation job failed.')),
      ]),
      clientRequestToken: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for this <code>SimulationJob</code> request.'),
        ),
      ]),
      outputLocation: v.intersect([
        OutputLocationSchema,
        v.pipe(
          v.any(),
          v.description('Location for output files generated by the simulation job.'),
        ),
      ]),
      loggingConfig: v.intersect([
        LoggingConfigSchema,
        v.pipe(v.any(), v.description('The logging configuration.')),
      ]),
      maxJobDurationInSeconds: v.intersect([
        JobDurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum simulation job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
          ),
        ),
      ]),
      simulationTimeMillis: v.intersect([
        SimulationTimeMillisSchema,
        v.pipe(v.any(), v.description('The simulation job execution duration in milliseconds.')),
      ]),
      iamRole: v.intersect([
        IamRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
          ),
        ),
      ]),
      robotApplications: v.intersect([
        RobotApplicationConfigsSchema,
        v.pipe(v.any(), v.description('A list of robot applications.')),
      ]),
      simulationApplications: v.intersect([
        SimulationApplicationConfigsSchema,
        v.pipe(v.any(), v.description('A list of simulation applications.')),
      ]),
      dataSources: v.intersect([
        DataSourcesSchema,
        v.pipe(v.any(), v.description('The data sources for the simulation job.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that contains tag keys and tag values that are attached to the simulation job.',
          ),
        ),
      ]),
      vpcConfig: v.intersect([
        VPCConfigResponseSchema,
        v.pipe(v.any(), v.description('VPC configuration information.')),
      ]),
      networkInterface: v.intersect([
        NetworkInterfaceSchema,
        v.pipe(v.any(), v.description('Information about a network interface.')),
      ]),
      compute: v.intersect([
        ComputeResponseSchema,
        v.pipe(v.any(), v.description('Compute information for the simulation job')),
      ]),
    }),
  ),
  v.description('Information about a simulation job.'),
)

export type SimulationJob = v.InferOutput<typeof SimulationJobSchema>

export const SimulationJobsSchema = v.array(SimulationJobSchema)

export type SimulationJobs = v.InferOutput<typeof SimulationJobsSchema>

export const BatchDescribeSimulationJobResponseSchema = v.partial(
  v.object({
    jobs: v.intersect([
      SimulationJobsSchema,
      v.pipe(v.any(), v.description('A list of simulation jobs.')),
    ]),
    unprocessedJobs: v.intersect([
      ArnsSchema,
      v.pipe(
        v.any(),
        v.description('A list of unprocessed simulation job Amazon Resource Names (ARNs).'),
      ),
    ]),
  }),
)

export type BatchDescribeSimulationJobResponse = v.InferOutput<
  typeof BatchDescribeSimulationJobResponseSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const CancelDeploymentJobResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type CancelDeploymentJobResponse = v.InferOutput<typeof CancelDeploymentJobResponseSchema>

export const CancelSimulationJobResponseSchema = v.partial(v.object({}))

export type CancelSimulationJobResponse = v.InferOutput<typeof CancelSimulationJobResponseSchema>

export const CancelSimulationJobBatchResponseSchema = v.partial(v.object({}))

export type CancelSimulationJobBatchResponse = v.InferOutput<
  typeof CancelSimulationJobBatchResponseSchema
>

export const CancelWorldExportJobResponseSchema = v.partial(v.object({}))

export type CancelWorldExportJobResponse = v.InferOutput<typeof CancelWorldExportJobResponseSchema>

export const CancelWorldGenerationJobResponseSchema = v.partial(v.object({}))

export type CancelWorldGenerationJobResponse = v.InferOutput<
  typeof CancelWorldGenerationJobResponseSchema
>

export const DeploymentStatusSchema = v.picklist([
  'Pending',
  'Preparing',
  'InProgress',
  'Failed',
  'Succeeded',
  'Canceled',
])

export type DeploymentStatus = v.InferOutput<typeof DeploymentStatusSchema>

export const DeploymentVersionSchema = v.pipe(
  v.string(),
  v.regex(/[0-9]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type DeploymentVersion = v.InferOutput<typeof DeploymentVersionSchema>

export const DeploymentLaunchConfigSchema = v.pipe(
  v.object({
    packageName: v.intersect([CommandSchema, v.pipe(v.any(), v.description('The package name.'))]),
    preLaunchFile: v.optional(
      v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The deployment pre-launch file. This file will be executed prior to the launch file.',
          ),
        ),
      ]),
    ),
    launchFile: v.intersect([
      CommandSchema,
      v.pipe(v.any(), v.description('The launch file name.')),
    ]),
    postLaunchFile: v.optional(
      v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The deployment post-launch file. This file will be executed after the launch file.',
          ),
        ),
      ]),
    ),
    environmentVariables: v.optional(
      v.intersect([
        EnvironmentVariableMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of key/value pairs specifying environment variables for the robot application',
          ),
        ),
      ]),
    ),
  }),
  v.description('Configuration information for a deployment launch.'),
)

export type DeploymentLaunchConfig = v.InferOutput<typeof DeploymentLaunchConfigSchema>

export const DeploymentApplicationConfigSchema = v.pipe(
  v.object({
    application: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot application.')),
    ]),
    applicationVersion: v.intersect([
      DeploymentVersionSchema,
      v.pipe(v.any(), v.description('The version of the application.')),
    ]),
    launchConfig: v.intersect([
      DeploymentLaunchConfigSchema,
      v.pipe(v.any(), v.description('The launch configuration.')),
    ]),
  }),
  v.description('Information about a deployment application configuration.'),
)

export type DeploymentApplicationConfig = v.InferOutput<typeof DeploymentApplicationConfigSchema>

export const DeploymentApplicationConfigsSchema = v.pipe(
  v.array(DeploymentApplicationConfigSchema),
  v.length(1),
)

export type DeploymentApplicationConfigs = v.InferOutput<typeof DeploymentApplicationConfigsSchema>

export const DeploymentJobErrorCodeSchema = v.picklist([
  'ResourceNotFound',
  'EnvironmentSetupError',
  'EtagMismatch',
  'FailureThresholdBreached',
  'RobotDeploymentAborted',
  'RobotDeploymentNoResponse',
  'RobotAgentConnectionTimeout',
  'GreengrassDeploymentFailed',
  'InvalidGreengrassGroup',
  'MissingRobotArchitecture',
  'MissingRobotApplicationArchitecture',
  'MissingRobotDeploymentResource',
  'GreengrassGroupVersionDoesNotExist',
  'LambdaDeleted',
  'ExtractingBundleFailure',
  'PreLaunchFileFailure',
  'PostLaunchFileFailure',
  'BadPermissionError',
  'DownloadConditionFailed',
  'BadLambdaAssociated',
  'InternalServerError',
  'RobotApplicationDoesNotExist',
  'DeploymentFleetDoesNotExist',
  'FleetDeploymentTimeout',
])

export type DeploymentJobErrorCode = v.InferOutput<typeof DeploymentJobErrorCodeSchema>

export const CreatedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const PercentageSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const DeploymentTimeoutSchema = v.pipe(v.number(), v.integer())

export type DeploymentTimeout = v.InferOutput<typeof DeploymentTimeoutSchema>

export const S3ObjectSchema = v.pipe(
  v.object({
    bucket: v.intersect([
      S3BucketSchema,
      v.pipe(v.any(), v.description('The bucket containing the object.')),
    ]),
    key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('The key of the object.'))]),
    etag: v.optional(
      v.intersect([S3EtagSchema, v.pipe(v.any(), v.description('The etag of the object.'))]),
    ),
  }),
  v.description('Information about an S3 object.'),
)

export type S3Object = v.InferOutput<typeof S3ObjectSchema>

export const DeploymentConfigSchema = v.pipe(
  v.partial(
    v.object({
      concurrentDeploymentPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description('The percentage of robots receiving the deployment at the same time.'),
        ),
      ]),
      failureThresholdPercentage: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of deployments that need to fail before stopping deployment.',
          ),
        ),
      ]),
      robotDeploymentTimeoutInSeconds: v.intersect([
        DeploymentTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
          ),
        ),
      ]),
      downloadConditionFile: v.intersect([
        S3ObjectSchema,
        v.pipe(v.any(), v.description('The download condition file.')),
      ]),
    }),
  ),
  v.description('Information about a deployment configuration.'),
)

export type DeploymentConfig = v.InferOutput<typeof DeploymentConfigSchema>

export const CreateDeploymentJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the deployment job.')),
      ]),
      fleet: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The target fleet for the deployment job.')),
      ]),
      status: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of the deployment job.')),
      ]),
      deploymentApplicationConfigs: v.intersect([
        DeploymentApplicationConfigsSchema,
        v.pipe(v.any(), v.description('The deployment application configuration.')),
      ]),
      failureReason: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The failure reason of the deployment job if it failed.')),
      ]),
      failureCode: v.intersect([
        DeploymentJobErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>BadPermissionError</dt> <dd> <p>AWS Greengrass requires a service-level role permission to access other services. The role must include the <a href="https://console.aws.amazon.com/iam/home?#/policies/arn:aws:iam::aws:policy/service-role/AWSGreengrassResourceAccessRolePolicy$jsonEditor"> <code>AWSGreengrassResourceAccessRolePolicy</code> managed policy</a>. </p> </dd> <dt>ExtractingBundleFailure</dt> <dd> <p>The robot application could not be extracted from the bundle.</p> </dd> <dt>FailureThresholdBreached</dt> <dd> <p>The percentage of robots that could not be updated exceeded the percentage set for the deployment.</p> </dd> <dt>GreengrassDeploymentFailed</dt> <dd> <p>The robot application could not be deployed to the robot.</p> </dd> <dt>GreengrassGroupVersionDoesNotExist</dt> <dd> <p>The AWS Greengrass group or version associated with a robot is missing.</p> </dd> <dt>InternalServerError</dt> <dd> <p>An internal error has occurred. Retry your request, but if the problem persists, contact us with details.</p> </dd> <dt>MissingRobotApplicationArchitecture</dt> <dd> <p>The robot application does not have a source that matches the architecture of the robot.</p> </dd> <dt>MissingRobotDeploymentResource</dt> <dd> <p>One or more of the resources specified for the robot application are missing. For example, does the robot application have the correct launch package and launch file?</p> </dd> <dt>PostLaunchFileFailure</dt> <dd> <p>The post-launch script failed.</p> </dd> <dt>PreLaunchFileFailure</dt> <dd> <p>The pre-launch script failed.</p> </dd> <dt>ResourceNotFound</dt> <dd> <p>One or more deployment resources are missing. For example, do robot application source bundles still exist? </p> </dd> <dt>RobotDeploymentNoResponse</dt> <dd> <p>There is no response from the robot. It might not be powered on or connected to the internet.</p> </dd> </dl>',
          ),
        ),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the fleet was created.'),
        ),
      ]),
      deploymentConfig: v.intersect([
        DeploymentConfigSchema,
        v.pipe(v.any(), v.description('The deployment configuration.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The list of all tags added to the deployment job.')),
      ]),
    }),
  ),
  v.description(
    'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type CreateDeploymentJobResponse = v.InferOutput<typeof CreateDeploymentJobResponseSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ConcurrentDeploymentExceptionSchema = v.any()

export type ConcurrentDeploymentException = v.InferOutput<
  typeof ConcurrentDeploymentExceptionSchema
>

export const IdempotentParameterMismatchExceptionSchema = v.any()

export type IdempotentParameterMismatchException = v.InferOutput<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const CreateFleetResponseSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the fleet.'))]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the fleet was created.'),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The list of all tags added to the fleet.')),
      ]),
    }),
  ),
  v.description(
    'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type CreateFleetResponse = v.InferOutput<typeof CreateFleetResponseSchema>

export const IdSchema = v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1224))

export type Id = v.InferOutput<typeof IdSchema>

export const ArchitectureSchema = v.picklist(['X86_64', 'ARM64', 'ARMHF'])

export type Architecture = v.InferOutput<typeof ArchitectureSchema>

export const CreateRobotResponseSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot.')),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the robot.'))]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the robot was created.'),
        ),
      ]),
      greengrassGroupId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Greengrass group associated with the robot.',
          ),
        ),
      ]),
      architecture: v.intersect([
        ArchitectureSchema,
        v.pipe(v.any(), v.description('The target architecture of the robot.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The list of all tags added to the robot.')),
      ]),
    }),
  ),
  v.description(
    'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type CreateRobotResponse = v.InferOutput<typeof CreateRobotResponseSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      s3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('The s3 bucket name.')),
      ]),
      s3Key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('The s3 object key.'))]),
      etag: v.intersect([
        S3EtagSchema,
        v.pipe(
          v.any(),
          v.description(
            'A hash of the object specified by <code>s3Bucket</code> and <code>s3Key</code>.',
          ),
        ),
      ]),
      architecture: v.intersect([
        ArchitectureSchema,
        v.pipe(v.any(), v.description('The taget processor architecture for the application.')),
      ]),
    }),
  ),
  v.description('Information about a source.'),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const SourcesSchema = v.array(SourceSchema)

export type Sources = v.InferOutput<typeof SourcesSchema>

export const RobotSoftwareSuiteTypeSchema = v.picklist(['ROS', 'ROS2', 'General'])

export type RobotSoftwareSuiteType = v.InferOutput<typeof RobotSoftwareSuiteTypeSchema>

export const RobotSoftwareSuiteVersionTypeSchema = v.picklist([
  'Kinetic',
  'Melodic',
  'Dashing',
  'Foxy',
])

export type RobotSoftwareSuiteVersionType = v.InferOutput<
  typeof RobotSoftwareSuiteVersionTypeSchema
>

export const RobotSoftwareSuiteSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        RobotSoftwareSuiteTypeSchema,
        v.pipe(v.any(), v.description('The name of the robot software suite (ROS distribution).')),
      ]),
      version: v.intersect([
        RobotSoftwareSuiteVersionTypeSchema,
        v.pipe(
          v.any(),
          v.description('The version of the robot software suite (ROS distribution).'),
        ),
      ]),
    }),
  ),
  v.description('Information about a robot software suite (ROS distribution).'),
)

export type RobotSoftwareSuite = v.InferOutput<typeof RobotSoftwareSuiteSchema>

export const RevisionIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.\-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(40),
)

export type RevisionId = v.InferOutput<typeof RevisionIdSchema>

export const RepositoryUrlSchema = v.pipe(
  v.string(),
  v.regex(/.+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type RepositoryUrl = v.InferOutput<typeof RepositoryUrlSchema>

export const EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.intersect([
        RepositoryUrlSchema,
        v.pipe(
          v.any(),
          v.description('The Docker image URI for either your robot or simulation applications.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The object that contains the Docker image URI for either your robot or simulation applications.',
  ),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const CreateRobotApplicationResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot application.')),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the robot application.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the robot application.')),
    ]),
    sources: v.intersect([
      SourcesSchema,
      v.pipe(v.any(), v.description('The sources of the robot application.')),
    ]),
    robotSoftwareSuite: v.intersect([
      RobotSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('The robot software suite (ROS distribution) used by the robot application.'),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the robot application was last updated.',
        ),
      ),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision id of the robot application.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The list of all tags added to the robot application.')),
    ]),
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the Docker image URI used to a create your robot application.',
        ),
      ),
    ]),
  }),
)

export type CreateRobotApplicationResponse = v.InferOutput<
  typeof CreateRobotApplicationResponseSchema
>

export const SourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      s3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
      ]),
      s3Key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('The s3 object key.'))]),
      architecture: v.intersect([
        ArchitectureSchema,
        v.pipe(v.any(), v.description('The target processor architecture for the application.')),
      ]),
    }),
  ),
  v.description('Information about a source configuration.'),
)

export type SourceConfig = v.InferOutput<typeof SourceConfigSchema>

export const CreateRobotApplicationVersionResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot application.')),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the robot application.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the robot application.')),
    ]),
    sources: v.intersect([
      SourcesSchema,
      v.pipe(v.any(), v.description('The sources of the robot application.')),
    ]),
    robotSoftwareSuite: v.intersect([
      RobotSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('The robot software suite (ROS distribution) used by the robot application.'),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the robot application was last updated.',
        ),
      ),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision id of the robot application.')),
    ]),
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object that contains the Docker image URI used to create your robot application.',
        ),
      ),
    ]),
  }),
)

export type CreateRobotApplicationVersionResponse = v.InferOutput<
  typeof CreateRobotApplicationVersionResponseSchema
>

export const SimulationSoftwareSuiteTypeSchema = v.picklist([
  'Gazebo',
  'RosbagPlay',
  'SimulationRuntime',
])

export type SimulationSoftwareSuiteType = v.InferOutput<typeof SimulationSoftwareSuiteTypeSchema>

export const SimulationSoftwareSuiteVersionTypeSchema = v.pipe(
  v.string(),
  v.regex(/7|9|11|Kinetic|Melodic|Dashing|Foxy/),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type SimulationSoftwareSuiteVersionType = v.InferOutput<
  typeof SimulationSoftwareSuiteVersionTypeSchema
>

export const SimulationSoftwareSuiteSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SimulationSoftwareSuiteTypeSchema,
        v.pipe(v.any(), v.description('The name of the simulation software suite.')),
      ]),
      version: v.intersect([
        SimulationSoftwareSuiteVersionTypeSchema,
        v.pipe(v.any(), v.description('The version of the simulation software suite.')),
      ]),
    }),
  ),
  v.description('Information about a simulation software suite.'),
)

export type SimulationSoftwareSuite = v.InferOutput<typeof SimulationSoftwareSuiteSchema>

export const RenderingEngineTypeSchema = v.literal('OGRE')

export type RenderingEngineType = v.InferOutput<typeof RenderingEngineTypeSchema>

export const RenderingEngineVersionTypeSchema = v.pipe(
  v.string(),
  v.regex(/1.x/),
  v.minCodePoints(1),
  v.maxCodePoints(4),
)

export type RenderingEngineVersionType = v.InferOutput<typeof RenderingEngineVersionTypeSchema>

export const RenderingEngineSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        RenderingEngineTypeSchema,
        v.pipe(v.any(), v.description('The name of the rendering engine.')),
      ]),
      version: v.intersect([
        RenderingEngineVersionTypeSchema,
        v.pipe(v.any(), v.description('The version of the rendering engine.')),
      ]),
    }),
  ),
  v.description('Information about a rendering engine.'),
)

export type RenderingEngine = v.InferOutput<typeof RenderingEngineSchema>

export const CreateSimulationApplicationResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the simulation application.'),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the simulation application.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the simulation application.')),
    ]),
    sources: v.intersect([
      SourcesSchema,
      v.pipe(v.any(), v.description('The sources of the simulation application.')),
    ]),
    simulationSoftwareSuite: v.intersect([
      SimulationSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('The simulation software suite used by the simulation application.'),
      ),
    ]),
    robotSoftwareSuite: v.intersect([
      RobotSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('Information about the robot software suite (ROS distribution).'),
      ),
    ]),
    renderingEngine: v.intersect([
      RenderingEngineSchema,
      v.pipe(v.any(), v.description('The rendering engine for the simulation application.')),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        ),
      ),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision id of the simulation application.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The list of all tags added to the simulation application.')),
    ]),
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object that contains the Docker image URI that you used to create your simulation application.',
        ),
      ),
    ]),
  }),
)

export type CreateSimulationApplicationResponse = v.InferOutput<
  typeof CreateSimulationApplicationResponseSchema
>

export const CreateSimulationApplicationVersionResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the simulation application.'),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the simulation application.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the simulation application.')),
    ]),
    sources: v.intersect([
      SourcesSchema,
      v.pipe(v.any(), v.description('The sources of the simulation application.')),
    ]),
    simulationSoftwareSuite: v.intersect([
      SimulationSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('The simulation software suite used by the simulation application.'),
      ),
    ]),
    robotSoftwareSuite: v.intersect([
      RobotSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('Information about the robot software suite (ROS distribution).'),
      ),
    ]),
    renderingEngine: v.intersect([
      RenderingEngineSchema,
      v.pipe(v.any(), v.description('The rendering engine for the simulation application.')),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        ),
      ),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision ID of the simulation application.')),
    ]),
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object that contains the Docker image URI used to create the simulation application.',
        ),
      ),
    ]),
  }),
)

export type CreateSimulationApplicationVersionResponse = v.InferOutput<
  typeof CreateSimulationApplicationVersionResponseSchema
>

export const CreateSimulationJobResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the simulation job.')),
    ]),
    status: v.intersect([
      SimulationJobStatusSchema,
      v.pipe(v.any(), v.description('The status of the simulation job.')),
    ]),
    lastStartedAt: v.intersect([
      LastStartedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation job was last started.',
        ),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation job was last updated.',
        ),
      ),
    ]),
    failureBehavior: v.intersect([
      FailureBehaviorSchema,
      v.pipe(v.any(), v.description('the failure behavior for the simulation job.')),
    ]),
    failureCode: v.intersect([
      SimulationJobErrorCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
        ),
      ),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    outputLocation: v.intersect([
      OutputLocationSchema,
      v.pipe(v.any(), v.description('Simulation job output files location.')),
    ]),
    loggingConfig: v.intersect([
      LoggingConfigSchema,
      v.pipe(v.any(), v.description('The logging configuration.')),
    ]),
    maxJobDurationInSeconds: v.intersect([
      JobDurationSchema,
      v.pipe(v.any(), v.description('The maximum simulation job duration in seconds. ')),
    ]),
    simulationTimeMillis: v.intersect([
      SimulationTimeMillisSchema,
      v.pipe(v.any(), v.description('The simulation job execution duration in milliseconds.')),
    ]),
    iamRole: v.intersect([
      IamRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM role that allows the simulation job to call the AWS APIs that are specified in its associated policies on your behalf.',
        ),
      ),
    ]),
    robotApplications: v.intersect([
      RobotApplicationConfigsSchema,
      v.pipe(v.any(), v.description('The robot application used by the simulation job.')),
    ]),
    simulationApplications: v.intersect([
      SimulationApplicationConfigsSchema,
      v.pipe(v.any(), v.description('The simulation application used by the simulation job.')),
    ]),
    dataSources: v.intersect([
      DataSourcesSchema,
      v.pipe(v.any(), v.description('The data sources for the simulation job.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The list of all tags added to the simulation job.')),
    ]),
    vpcConfig: v.intersect([
      VPCConfigResponseSchema,
      v.pipe(v.any(), v.description('Information about the vpc configuration.')),
    ]),
    compute: v.intersect([
      ComputeResponseSchema,
      v.pipe(v.any(), v.description('Compute information for the simulation job.')),
    ]),
  }),
)

export type CreateSimulationJobResponse = v.InferOutput<typeof CreateSimulationJobResponseSchema>

export const S3KeysOrPrefixesSchema = v.pipe(
  v.array(S3KeyOrPrefixSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type S3KeysOrPrefixes = v.InferOutput<typeof S3KeysOrPrefixesSchema>

export const DataSourceConfigSchema = v.pipe(
  v.object({
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the data source.'))]),
    s3Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(v.any(), v.description('The S3 bucket where the data files are located.')),
    ]),
    s3Keys: v.intersect([
      S3KeysOrPrefixesSchema,
      v.pipe(v.any(), v.description('The list of S3 keys identifying the data source files.')),
    ]),
    type: v.optional(
      v.intersect([
        DataSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The data type for the data source that you're using for your container image or simulation job. You can use this field to specify whether your data source is an Archive, an Amazon S3 prefix, or a file.</p> <p>If you don't specify a field, the default value is <code>File</code>.</p>",
          ),
        ),
      ]),
    ),
    destination: v.optional(
      v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The location where your files are mounted in the container image.</p> <p>If you've specified the <code>type</code> of the data source as an <code>Archive</code>, you must provide an Amazon S3 object key to your archive. The object key must point to either a <code>.zip</code> or <code>.tar.gz</code> file.</p> <p>If you've specified the <code>type</code> of the data source as a <code>Prefix</code>, you provide the Amazon S3 prefix that points to the files that you are using for your data source.</p> <p>If you've specified the <code>type</code> of the data source as a <code>File</code>, you provide the Amazon S3 path to the file that you're using as your data source.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about a data source.'),
)

export type DataSourceConfig = v.InferOutput<typeof DataSourceConfigSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const WorldExportJobStatusSchema = v.picklist([
  'Pending',
  'Running',
  'Completed',
  'Failed',
  'Canceling',
  'Canceled',
])

export type WorldExportJobStatus = v.InferOutput<typeof WorldExportJobStatusSchema>

export const WorldExportJobErrorCodeSchema = v.picklist([
  'InternalServiceError',
  'LimitExceeded',
  'ResourceNotFound',
  'RequestThrottled',
  'InvalidInput',
  'AccessDenied',
])

export type WorldExportJobErrorCode = v.InferOutput<typeof WorldExportJobErrorCodeSchema>

export const CreateWorldExportJobResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the world export job.')),
    ]),
    status: v.intersect([
      WorldExportJobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
        ),
      ),
    ]),
    createdAt: v.intersect([
      CreatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the world export job was created.',
        ),
      ),
    ]),
    failureCode: v.intersect([
      WorldExportJobErrorCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> <dt>AllWorldGenerationFailed</dt> <dd> <p>All of the worlds in the world generation job failed. This can happen if your <code>worldCount</code> is greater than 50 or less than 1. </p> </dd> </dl> <p>For more information about troubleshooting WorldForge, see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/troubleshooting-worldforge.html">Troubleshooting Simulation WorldForge</a>. </p>',
        ),
      ),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    outputLocation: OutputLocationSchema,
    iamRole: v.intersect([
      IamRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export. ',
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world export job.',
        ),
      ),
    ]),
  }),
)

export type CreateWorldExportJobResponse = v.InferOutput<typeof CreateWorldExportJobResponseSchema>

export const WorldGenerationJobStatusSchema = v.picklist([
  'Pending',
  'Running',
  'Completed',
  'Failed',
  'PartialFailed',
  'Canceling',
  'Canceled',
])

export type WorldGenerationJobStatus = v.InferOutput<typeof WorldGenerationJobStatusSchema>

export const WorldGenerationJobErrorCodeSchema = v.picklist([
  'InternalServiceError',
  'LimitExceeded',
  'ResourceNotFound',
  'RequestThrottled',
  'InvalidInput',
  'AllWorldGenerationFailed',
])

export type WorldGenerationJobErrorCode = v.InferOutput<typeof WorldGenerationJobErrorCodeSchema>

export const FloorplanCountSchema = v.pipe(v.number(), v.integer())

export type FloorplanCount = v.InferOutput<typeof FloorplanCountSchema>

export const InteriorCountPerFloorplanSchema = v.pipe(v.number(), v.integer())

export type InteriorCountPerFloorplan = v.InferOutput<typeof InteriorCountPerFloorplanSchema>

export const WorldCountSchema = v.pipe(
  v.partial(
    v.object({
      floorplanCount: v.intersect([
        FloorplanCountSchema,
        v.pipe(v.any(), v.description('The number of unique floorplans.')),
      ]),
      interiorCountPerFloorplan: v.intersect([
        InteriorCountPerFloorplanSchema,
        v.pipe(v.any(), v.description('The number of unique interiors per floorplan.')),
      ]),
    }),
  ),
  v.description(
    '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
  ),
)

export type WorldCount = v.InferOutput<typeof WorldCountSchema>

export const CreateWorldGenerationJobResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the world generator job.')),
    ]),
    status: v.intersect([
      WorldGenerationJobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the world generator job.</p> <dl> <dt>Pending</dt> <dd> <p>The world generator job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generator job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generator job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generator job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generator job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generator job is being cancelled.</p> </dd> </dl>',
        ),
      ),
    ]),
    createdAt: v.intersect([
      CreatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the world generator job was created.',
        ),
      ),
    ]),
    failureCode: v.intersect([
      WorldGenerationJobErrorCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The failure code of the world generator job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
        ),
      ),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    template: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (arn) of the world template.')),
    ]),
    worldCount: v.intersect([
      WorldCountSchema,
      v.pipe(v.any(), v.description('Information about the world count. ')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world generator job.',
        ),
      ),
    ]),
    worldTags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the generated worlds.',
        ),
      ),
    ]),
  }),
)

export type CreateWorldGenerationJobResponse = v.InferOutput<
  typeof CreateWorldGenerationJobResponseSchema
>

export const TemplateNameSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(255),
)

export type TemplateName = v.InferOutput<typeof TemplateNameSchema>

export const CreateWorldTemplateResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the world template.')),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    createdAt: v.intersect([
      CreatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the world template was created.',
        ),
      ),
    ]),
    name: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the world template.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world template.',
        ),
      ),
    ]),
  }),
)

export type CreateWorldTemplateResponse = v.InferOutput<typeof CreateWorldTemplateResponseSchema>

export const DeleteFleetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DeleteFleetResponse = v.InferOutput<typeof DeleteFleetResponseSchema>

export const DeleteRobotResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DeleteRobotResponse = v.InferOutput<typeof DeleteRobotResponseSchema>

export const DeleteRobotApplicationResponseSchema = v.partial(v.object({}))

export type DeleteRobotApplicationResponse = v.InferOutput<
  typeof DeleteRobotApplicationResponseSchema
>

export const DeleteSimulationApplicationResponseSchema = v.partial(v.object({}))

export type DeleteSimulationApplicationResponse = v.InferOutput<
  typeof DeleteSimulationApplicationResponseSchema
>

export const DeleteWorldTemplateResponseSchema = v.partial(v.object({}))

export type DeleteWorldTemplateResponse = v.InferOutput<typeof DeleteWorldTemplateResponseSchema>

export const DeregisterRobotResponseSchema = v.pipe(
  v.partial(
    v.object({
      fleet: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      robot: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot.')),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DeregisterRobotResponse = v.InferOutput<typeof DeregisterRobotResponseSchema>

export const RobotStatusSchema = v.picklist([
  'Available',
  'Registered',
  'PendingNewDeployment',
  'Deploying',
  'Failed',
  'InSync',
  'NoResponse',
])

export type RobotStatus = v.InferOutput<typeof RobotStatusSchema>

export const RobotDeploymentStepSchema = v.picklist([
  'Validating',
  'DownloadingExtracting',
  'ExecutingDownloadCondition',
  'ExecutingPreLaunch',
  'Launching',
  'ExecutingPostLaunch',
  'Finished',
])

export type RobotDeploymentStep = v.InferOutput<typeof RobotDeploymentStepSchema>

export const PercentDoneSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
  v.minValue(0),
  v.maxValue(100),
)

export type PercentDone = v.InferOutput<typeof PercentDoneSchema>

export const GenericIntegerSchema = v.pipe(v.number(), v.integer())

export type GenericInteger = v.InferOutput<typeof GenericIntegerSchema>

export const ProgressDetailSchema = v.pipe(
  v.partial(
    v.object({
      currentProgress: v.intersect([
        RobotDeploymentStepSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current progress status.</p> <dl> <dt>Validating</dt> <dd> <p>Validating the deployment.</p> </dd> <dt>DownloadingExtracting</dt> <dd> <p>Downloading and extracting the bundle on the robot.</p> </dd> <dt>ExecutingPreLaunch</dt> <dd> <p>Executing pre-launch script(s) if provided.</p> </dd> <dt>Launching</dt> <dd> <p>Launching the robot application.</p> </dd> <dt>ExecutingPostLaunch</dt> <dd> <p>Executing post-launch script(s) if provided.</p> </dd> <dt>Finished</dt> <dd> <p>Deployment is complete.</p> </dd> </dl>',
          ),
        ),
      ]),
      percentDone: v.intersect([
        PercentDoneSchema,
        v.pipe(
          v.any(),
          v.description(
            'Precentage of the step that is done. This currently only applies to the <code>Downloading/Extracting</code> step of the deployment. It is empty for other steps.',
          ),
        ),
      ]),
      estimatedTimeRemainingSeconds: v.intersect([
        GenericIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Estimated amount of time in seconds remaining in the step. This currently only applies to the <code>Downloading/Extracting</code> step of the deployment. It is empty for other steps.',
          ),
        ),
      ]),
      targetResource: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the deployment job.')),
      ]),
    }),
  ),
  v.description('Information about the progress of a deployment job.'),
)

export type ProgressDetail = v.InferOutput<typeof ProgressDetailSchema>

export const RobotDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The robot deployment Amazon Resource Name (ARN).')),
      ]),
      deploymentStartTime: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the deployment was started.',
          ),
        ),
      ]),
      deploymentFinishTime: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the deployment finished.'),
        ),
      ]),
      status: v.intersect([
        RobotStatusSchema,
        v.pipe(v.any(), v.description('The status of the robot deployment.')),
      ]),
      progressDetail: v.intersect([
        ProgressDetailSchema,
        v.pipe(v.any(), v.description('Information about how the deployment is progressing.')),
      ]),
      failureReason: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('A short description of the reason why the robot deployment failed.'),
        ),
      ]),
      failureCode: v.intersect([
        DeploymentJobErrorCodeSchema,
        v.pipe(v.any(), v.description('The robot deployment failure code.')),
      ]),
    }),
  ),
  v.description('Information about a robot deployment.'),
)

export type RobotDeployment = v.InferOutput<typeof RobotDeploymentSchema>

export const RobotDeploymentSummarySchema = v.array(RobotDeploymentSchema)

export type RobotDeploymentSummary = v.InferOutput<typeof RobotDeploymentSummarySchema>

export const DescribeDeploymentJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the deployment job.')),
      ]),
      fleet: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      status: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of the deployment job.')),
      ]),
      deploymentConfig: v.intersect([
        DeploymentConfigSchema,
        v.pipe(v.any(), v.description('The deployment configuration.')),
      ]),
      deploymentApplicationConfigs: v.intersect([
        DeploymentApplicationConfigsSchema,
        v.pipe(v.any(), v.description('The deployment application configuration.')),
      ]),
      failureReason: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('A short description of the reason why the deployment job failed.'),
        ),
      ]),
      failureCode: v.intersect([
        DeploymentJobErrorCodeSchema,
        v.pipe(v.any(), v.description('The deployment job failure code.')),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the deployment job was created.',
          ),
        ),
      ]),
      robotDeploymentSummary: v.intersect([
        RobotDeploymentSummarySchema,
        v.pipe(v.any(), v.description('A list of robot deployment summaries.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('The list of all tags added to the specified deployment job.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DescribeDeploymentJobResponse = v.InferOutput<
  typeof DescribeDeploymentJobResponseSchema
>

export const RobotSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot.')),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the robot.'))]),
      fleetArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      status: v.intersect([
        RobotStatusSchema,
        v.pipe(v.any(), v.description('The status of the robot.')),
      ]),
      greenGrassGroupId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The Greengrass group associated with the robot.')),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the robot was created.'),
        ),
      ]),
      architecture: v.intersect([
        ArchitectureSchema,
        v.pipe(v.any(), v.description('The architecture of the robot.')),
      ]),
      lastDeploymentJob: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the last deployment job.'),
        ),
      ]),
      lastDeploymentTime: v.intersect([
        CreatedAtSchema,
        v.pipe(v.any(), v.description('The time of the last deployment.')),
      ]),
    }),
  ),
  v.description('Information about a robot.'),
)

export type Robot = v.InferOutput<typeof RobotSchema>

export const RobotsSchema = v.pipe(v.array(RobotSchema), v.minLength(0), v.maxLength(1000))

export type Robots = v.InferOutput<typeof RobotsSchema>

export const DescribeFleetResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the fleet.'))]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      robots: v.intersect([RobotsSchema, v.pipe(v.any(), v.description('A list of robots.'))]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the fleet was created.'),
        ),
      ]),
      lastDeploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of the last deployment.')),
      ]),
      lastDeploymentJob: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the last deployment job.'),
        ),
      ]),
      lastDeploymentTime: v.intersect([
        CreatedAtSchema,
        v.pipe(v.any(), v.description('The time of the last deployment.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The list of all tags added to the specified fleet.')),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DescribeFleetResponse = v.InferOutput<typeof DescribeFleetResponseSchema>

export const DescribeRobotResponseSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot.')),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the robot.'))]),
      fleetArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      status: v.intersect([
        RobotStatusSchema,
        v.pipe(v.any(), v.description('The status of the fleet.')),
      ]),
      greengrassGroupId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The Greengrass group id.')),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the robot was created.'),
        ),
      ]),
      architecture: v.intersect([
        ArchitectureSchema,
        v.pipe(v.any(), v.description('The target architecture of the robot application.')),
      ]),
      lastDeploymentJob: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the last deployment job.'),
        ),
      ]),
      lastDeploymentTime: v.intersect([
        CreatedAtSchema,
        v.pipe(v.any(), v.description('The time of the last deployment job.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The list of all tags added to the specified robot.')),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DescribeRobotResponse = v.InferOutput<typeof DescribeRobotResponseSchema>

export const ImageDigestSchema = v.pipe(
  v.string(),
  v.regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/),
  v.minCodePoints(0),
  v.maxCodePoints(72),
)

export type ImageDigest = v.InferOutput<typeof ImageDigestSchema>

export const DescribeRobotApplicationResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot application.')),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the robot application.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the robot application.')),
    ]),
    sources: v.intersect([
      SourcesSchema,
      v.pipe(v.any(), v.description('The sources of the robot application.')),
    ]),
    robotSoftwareSuite: v.intersect([
      RobotSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('The robot software suite (ROS distribution) used by the robot application.'),
      ),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision id of the robot application.')),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the robot application was last updated.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The list of all tags added to the specified robot application.'),
      ),
    ]),
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object that contains the Docker image URI used to create the robot application.',
        ),
      ),
    ]),
    imageDigest: v.intersect([
      ImageDigestSchema,
      v.pipe(
        v.any(),
        v.description(
          'A SHA256 identifier for the Docker image that you use for your robot application.',
        ),
      ),
    ]),
  }),
)

export type DescribeRobotApplicationResponse = v.InferOutput<
  typeof DescribeRobotApplicationResponseSchema
>

export const DescribeSimulationApplicationResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the robot simulation application.'),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the simulation application.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the simulation application.')),
    ]),
    sources: v.intersect([
      SourcesSchema,
      v.pipe(v.any(), v.description('The sources of the simulation application.')),
    ]),
    simulationSoftwareSuite: v.intersect([
      SimulationSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('The simulation software suite used by the simulation application.'),
      ),
    ]),
    robotSoftwareSuite: v.intersect([
      RobotSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('Information about the robot software suite (ROS distribution).'),
      ),
    ]),
    renderingEngine: v.intersect([
      RenderingEngineSchema,
      v.pipe(v.any(), v.description('The rendering engine for the simulation application.')),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision id of the simulation application.')),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The list of all tags added to the specified simulation application.'),
      ),
    ]),
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object that contains the Docker image URI used to create the simulation application.',
        ),
      ),
    ]),
    imageDigest: v.intersect([
      ImageDigestSchema,
      v.pipe(
        v.any(),
        v.description(
          'A SHA256 identifier for the Docker image that you use for your simulation application.',
        ),
      ),
    ]),
  }),
)

export type DescribeSimulationApplicationResponse = v.InferOutput<
  typeof DescribeSimulationApplicationResponseSchema
>

export const DescribeSimulationJobResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the simulation job.')),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the simulation job.')),
    ]),
    status: v.intersect([
      SimulationJobStatusSchema,
      v.pipe(v.any(), v.description('The status of the simulation job.')),
    ]),
    lastStartedAt: v.intersect([
      LastStartedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation job was last started.',
        ),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation job was last updated.',
        ),
      ),
    ]),
    failureBehavior: v.intersect([
      FailureBehaviorSchema,
      v.pipe(v.any(), v.description('The failure behavior for the simulation job.')),
    ]),
    failureCode: v.intersect([
      SimulationJobErrorCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
        ),
      ),
    ]),
    failureReason: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Details about why the simulation job failed. For more information about troubleshooting, see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/troubleshooting.html">Troubleshooting</a>.',
        ),
      ),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    outputLocation: v.intersect([
      OutputLocationSchema,
      v.pipe(v.any(), v.description('Location for output files generated by the simulation job.')),
    ]),
    loggingConfig: v.intersect([
      LoggingConfigSchema,
      v.pipe(v.any(), v.description('The logging configuration.')),
    ]),
    maxJobDurationInSeconds: v.intersect([
      JobDurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
        ),
      ),
    ]),
    simulationTimeMillis: v.intersect([
      SimulationTimeMillisSchema,
      v.pipe(v.any(), v.description('The simulation job execution duration in milliseconds.')),
    ]),
    iamRole: v.intersect([
      IamRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM role that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf.',
        ),
      ),
    ]),
    robotApplications: v.intersect([
      RobotApplicationConfigsSchema,
      v.pipe(v.any(), v.description('A list of robot applications.')),
    ]),
    simulationApplications: v.intersect([
      SimulationApplicationConfigsSchema,
      v.pipe(v.any(), v.description('A list of simulation applications.')),
    ]),
    dataSources: v.intersect([
      DataSourcesSchema,
      v.pipe(v.any(), v.description('The data sources for the simulation job.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The list of all tags added to the specified simulation job.')),
    ]),
    vpcConfig: v.intersect([
      VPCConfigResponseSchema,
      v.pipe(v.any(), v.description('The VPC configuration.')),
    ]),
    networkInterface: v.intersect([
      NetworkInterfaceSchema,
      v.pipe(v.any(), v.description('The network interface information for the simulation job.')),
    ]),
    compute: v.intersect([
      ComputeResponseSchema,
      v.pipe(v.any(), v.description('Compute information for the simulation job.')),
    ]),
  }),
)

export type DescribeSimulationJobResponse = v.InferOutput<
  typeof DescribeSimulationJobResponseSchema
>

export const SimulationJobBatchStatusSchema = v.picklist([
  'Pending',
  'InProgress',
  'Failed',
  'Completed',
  'Canceled',
  'Canceling',
  'Completing',
  'TimingOut',
  'TimedOut',
])

export type SimulationJobBatchStatus = v.InferOutput<typeof SimulationJobBatchStatusSchema>

export const BatchTimeoutInSecondsSchema = v.pipe(v.number(), v.integer())

export type BatchTimeoutInSeconds = v.InferOutput<typeof BatchTimeoutInSecondsSchema>

export const MaxConcurrencySchema = v.pipe(v.number(), v.integer())

export type MaxConcurrency = v.InferOutput<typeof MaxConcurrencySchema>

export const BatchPolicySchema = v.pipe(
  v.partial(
    v.object({
      timeoutInSeconds: v.intersect([
        BatchTimeoutInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
          ),
        ),
      ]),
      maxConcurrency: v.intersect([
        MaxConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the batch policy.'),
)

export type BatchPolicy = v.InferOutput<typeof BatchPolicySchema>

export const SimulationJobBatchErrorCodeSchema = v.literal('InternalServiceError')

export type SimulationJobBatchErrorCode = v.InferOutput<typeof SimulationJobBatchErrorCodeSchema>

export const DataSourceConfigsSchema = v.pipe(
  v.array(DataSourceConfigSchema),
  v.minLength(1),
  v.maxLength(6),
)

export type DataSourceConfigs = v.InferOutput<typeof DataSourceConfigsSchema>

export const VPCConfigSchema = v.pipe(
  v.object({
    subnets: v.intersect([
      SubnetsSchema,
      v.pipe(v.any(), v.description('A list of one or more subnet IDs in your VPC.')),
    ]),
    securityGroups: v.optional(
      v.intersect([
        SecurityGroupsSchema,
        v.pipe(v.any(), v.description('A list of one or more security groups IDs in your VPC.')),
      ]),
    ),
    assignPublicIp: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A boolean indicating whether to assign a public IP address.'),
        ),
      ]),
    ),
  }),
  v.description(
    'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
  ),
)

export type VPCConfig = v.InferOutput<typeof VPCConfigSchema>

export const ComputeSchema = v.pipe(
  v.partial(
    v.object({
      simulationUnitLimit: v.intersect([
        SimulationUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
          ),
        ),
      ]),
      computeType: v.intersect([
        ComputeTypeSchema,
        v.pipe(v.any(), v.description('Compute type information for the simulation job.')),
      ]),
      gpuUnitLimit: v.intersect([
        GPUUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Compute information for the simulation job.'),
)

export type Compute = v.InferOutput<typeof ComputeSchema>

export const SimulationJobRequestSchema = v.pipe(
  v.object({
    outputLocation: v.optional(OutputLocationSchema),
    loggingConfig: v.optional(LoggingConfigSchema),
    maxJobDurationInSeconds: v.intersect([
      JobDurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum simulation job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
        ),
      ),
    ]),
    iamRole: v.optional(
      v.intersect([
        IamRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
          ),
        ),
      ]),
    ),
    failureBehavior: v.optional(
      v.intersect([
        FailureBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the host running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
          ),
        ),
      ]),
    ),
    useDefaultApplications: v.optional(
      v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean indicating whether to use default applications in the simulation job. Default applications include Gazebo, rqt, rviz and terminal access. ',
          ),
        ),
      ]),
    ),
    robotApplications: v.optional(
      v.intersect([
        RobotApplicationConfigsSchema,
        v.pipe(v.any(), v.description('The robot applications to use in the simulation job.')),
      ]),
    ),
    simulationApplications: v.optional(
      v.intersect([
        SimulationApplicationConfigsSchema,
        v.pipe(v.any(), v.description('The simulation applications to use in the simulation job.')),
      ]),
    ),
    dataSources: v.optional(
      v.intersect([
        DataSourceConfigsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
          ),
        ),
      ]),
    ),
    vpcConfig: v.optional(VPCConfigSchema),
    compute: v.optional(
      v.intersect([
        ComputeSchema,
        v.pipe(v.any(), v.description('Compute information for the simulation job')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that contains tag keys and tag values that are attached to the simulation job request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about a simulation job request.'),
)

export type SimulationJobRequest = v.InferOutput<typeof SimulationJobRequestSchema>

export const FailedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type FailedAt = v.InferOutput<typeof FailedAtSchema>

export const FailedCreateSimulationJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      request: v.intersect([
        SimulationJobRequestSchema,
        v.pipe(v.any(), v.description('The simulation job request.')),
      ]),
      failureReason: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The failure reason of the simulation job request.')),
      ]),
      failureCode: v.intersect([
        SimulationJobErrorCodeSchema,
        v.pipe(v.any(), v.description('The failure code.')),
      ]),
      failedAt: v.intersect([
        FailedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the simulation job batch failed.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a failed create simulation job request.'),
)

export type FailedCreateSimulationJobRequest = v.InferOutput<
  typeof FailedCreateSimulationJobRequestSchema
>

export const FailedCreateSimulationJobRequestsSchema = v.array(
  FailedCreateSimulationJobRequestSchema,
)

export type FailedCreateSimulationJobRequests = v.InferOutput<
  typeof FailedCreateSimulationJobRequestsSchema
>

export const CreateSimulationJobRequestsSchema = v.pipe(
  v.array(SimulationJobRequestSchema),
  v.minLength(1),
  v.maxLength(1000),
)

export type CreateSimulationJobRequests = v.InferOutput<typeof CreateSimulationJobRequestsSchema>

export const SimulationApplicationNamesSchema = v.array(NameSchema)

export type SimulationApplicationNames = v.InferOutput<typeof SimulationApplicationNamesSchema>

export const RobotApplicationNamesSchema = v.array(NameSchema)

export type RobotApplicationNames = v.InferOutput<typeof RobotApplicationNamesSchema>

export const DataSourceNamesSchema = v.array(NameSchema)

export type DataSourceNames = v.InferOutput<typeof DataSourceNamesSchema>

export const SimulationJobSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the simulation job.')),
      ]),
      lastUpdatedAt: v.intersect([
        LastUpdatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the simulation job was last updated.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the simulation job.')),
      ]),
      status: v.intersect([
        SimulationJobStatusSchema,
        v.pipe(v.any(), v.description('The status of the simulation job.')),
      ]),
      simulationApplicationNames: v.intersect([
        SimulationApplicationNamesSchema,
        v.pipe(v.any(), v.description('A list of simulation job simulation application names.')),
      ]),
      robotApplicationNames: v.intersect([
        RobotApplicationNamesSchema,
        v.pipe(v.any(), v.description('A list of simulation job robot application names.')),
      ]),
      dataSourceNames: v.intersect([
        DataSourceNamesSchema,
        v.pipe(v.any(), v.description('The names of the data sources.')),
      ]),
      computeType: v.intersect([
        ComputeTypeSchema,
        v.pipe(v.any(), v.description('The compute type for the simulation job summary.')),
      ]),
    }),
  ),
  v.description('Summary information for a simulation job.'),
)

export type SimulationJobSummary = v.InferOutput<typeof SimulationJobSummarySchema>

export const SimulationJobSummariesSchema = v.pipe(
  v.array(SimulationJobSummarySchema),
  v.minLength(0),
  v.maxLength(100),
)

export type SimulationJobSummaries = v.InferOutput<typeof SimulationJobSummariesSchema>

export const DescribeSimulationJobBatchResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the batch.')),
    ]),
    status: v.intersect([
      SimulationJobBatchStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
        ),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation job batch was last updated.',
        ),
      ),
    ]),
    createdAt: v.intersect([
      CreatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation job batch was created.',
        ),
      ),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    batchPolicy: v.intersect([
      BatchPolicySchema,
      v.pipe(v.any(), v.description('The batch policy.')),
    ]),
    failureCode: v.intersect([
      SimulationJobBatchErrorCodeSchema,
      v.pipe(v.any(), v.description('The failure code of the simulation job batch.')),
    ]),
    failureReason: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The reason the simulation job batch failed.')),
    ]),
    failedRequests: v.intersect([
      FailedCreateSimulationJobRequestsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of failed create simulation job requests. The request failed to be created into a simulation job. Failed requests do not have a simulation job ID. ',
        ),
      ),
    ]),
    pendingRequests: v.intersect([
      CreateSimulationJobRequestsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of pending simulation job requests. These requests have not yet been created into simulation jobs.',
        ),
      ),
    ]),
    createdRequests: v.intersect([
      SimulationJobSummariesSchema,
      v.pipe(v.any(), v.description('A list of created simulation job summaries.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the simulation job batch.',
        ),
      ),
    ]),
  }),
)

export type DescribeSimulationJobBatchResponse = v.InferOutput<
  typeof DescribeSimulationJobBatchResponseSchema
>

export const JsonSchema = v.pipe(
  v.string(),
  v.regex(/[\S\s]+/),
  v.minCodePoints(1),
  v.maxCodePoints(262144),
)

export type Json = v.InferOutput<typeof JsonSchema>

export const DescribeWorldResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (arn) of the world.')),
    ]),
    generationJob: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (arn) of the world generation job that generated the world.',
        ),
      ),
    ]),
    template: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The world template.'))]),
    createdAt: v.intersect([
      CreatedAtSchema,
      v.pipe(
        v.any(),
        v.description('The time, in milliseconds since the epoch, when the world was created.'),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world.',
        ),
      ),
    ]),
    worldDescriptionBody: v.intersect([
      JsonSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns the JSON formatted string that describes the contents of your world.',
        ),
      ),
    ]),
  }),
)

export type DescribeWorldResponse = v.InferOutput<typeof DescribeWorldResponseSchema>

export const DescribeWorldExportJobResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the world export job.')),
    ]),
    status: v.intersect([
      WorldExportJobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> and <code>failureReason</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
        ),
      ),
    ]),
    createdAt: v.intersect([
      CreatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the world export job was created.',
        ),
      ),
    ]),
    failureCode: v.intersect([
      WorldExportJobErrorCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
        ),
      ),
    ]),
    failureReason: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The reason why the world export job failed.')),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    worlds: v.intersect([
      ArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of Amazon Resource Names (arns) that correspond to worlds to be exported.',
        ),
      ),
    ]),
    outputLocation: OutputLocationSchema,
    iamRole: v.intersect([
      IamRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world export job.',
        ),
      ),
    ]),
  }),
)

export type DescribeWorldExportJobResponse = v.InferOutput<
  typeof DescribeWorldExportJobResponseSchema
>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const WorldFailureSchema = v.pipe(
  v.partial(
    v.object({
      failureCode: v.intersect([
        WorldGenerationJobErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
          ),
        ),
      ]),
      sampleFailureReason: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sample reason why the world failed. World errors are aggregated. A sample is used as the <code>sampleFailureReason</code>. ',
          ),
        ),
      ]),
      failureCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of failed worlds.')),
      ]),
    }),
  ),
  v.description('Information about a failed world.'),
)

export type WorldFailure = v.InferOutput<typeof WorldFailureSchema>

export const WorldFailuresSchema = v.pipe(
  v.array(WorldFailureSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type WorldFailures = v.InferOutput<typeof WorldFailuresSchema>

export const FailureSummarySchema = v.pipe(
  v.partial(
    v.object({
      totalFailureCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The total number of failures.')),
      ]),
      failures: v.intersect([
        WorldFailuresSchema,
        v.pipe(v.any(), v.description('The worlds that failed.')),
      ]),
    }),
  ),
  v.description('Information about worlds that failed.'),
)

export type FailureSummary = v.InferOutput<typeof FailureSummarySchema>

export const FinishedWorldsSummarySchema = v.pipe(
  v.partial(
    v.object({
      finishedCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The total number of finished worlds.')),
      ]),
      succeededWorlds: v.intersect([
        ArnsSchema,
        v.pipe(v.any(), v.description('A list of worlds that succeeded.')),
      ]),
      failureSummary: v.intersect([
        FailureSummarySchema,
        v.pipe(v.any(), v.description('Information about worlds that failed.')),
      ]),
    }),
  ),
  v.description('Information about worlds that finished.'),
)

export type FinishedWorldsSummary = v.InferOutput<typeof FinishedWorldsSummarySchema>

export const DescribeWorldGenerationJobResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the world generation job.')),
    ]),
    status: v.intersect([
      WorldGenerationJobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the world generation job:</p> <dl> <dt>Pending</dt> <dd> <p>The world generation job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generation job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generation job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generation job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generation job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generation job is being cancelled.</p> </dd> </dl>',
        ),
      ),
    ]),
    createdAt: v.intersect([
      CreatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the world generation job was created.',
        ),
      ),
    ]),
    failureCode: v.intersect([
      WorldGenerationJobErrorCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The failure code of the world generation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
        ),
      ),
    ]),
    failureReason: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The reason why the world generation job failed.')),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    template: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (arn) of the world template.')),
    ]),
    worldCount: v.intersect([
      WorldCountSchema,
      v.pipe(v.any(), v.description('Information about the world count.')),
    ]),
    finishedWorldsSummary: v.intersect([
      FinishedWorldsSummarySchema,
      v.pipe(v.any(), v.description('Summary information about finished worlds.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world generation job.',
        ),
      ),
    ]),
    worldTags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the generated worlds.',
        ),
      ),
    ]),
  }),
)

export type DescribeWorldGenerationJobResponse = v.InferOutput<
  typeof DescribeWorldGenerationJobResponseSchema
>

export const DescribeWorldTemplateResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the world template.')),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    name: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the world template.')),
    ]),
    createdAt: v.intersect([
      CreatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the world template was created.',
        ),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the world template was last updated.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world template.',
        ),
      ),
    ]),
    version: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description("The version of the world template that you're using.")),
    ]),
  }),
)

export type DescribeWorldTemplateResponse = v.InferOutput<
  typeof DescribeWorldTemplateResponseSchema
>

export const GetWorldTemplateBodyResponseSchema = v.partial(
  v.object({
    templateBody: v.intersect([
      JsonSchema,
      v.pipe(v.any(), v.description('The world template body.')),
    ]),
  }),
)

export type GetWorldTemplateBodyResponse = v.InferOutput<typeof GetWorldTemplateBodyResponseSchema>

export const DeploymentJobSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the deployment job.')),
      ]),
      fleet: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      status: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of the deployment job.')),
      ]),
      deploymentApplicationConfigs: v.intersect([
        DeploymentApplicationConfigsSchema,
        v.pipe(v.any(), v.description('The deployment application configuration.')),
      ]),
      deploymentConfig: v.intersect([
        DeploymentConfigSchema,
        v.pipe(v.any(), v.description('The deployment configuration.')),
      ]),
      failureReason: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('A short description of the reason why the deployment job failed.'),
        ),
      ]),
      failureCode: v.intersect([
        DeploymentJobErrorCodeSchema,
        v.pipe(v.any(), v.description('The deployment job failure code.')),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the deployment job was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a deployment job.'),
)

export type DeploymentJob = v.InferOutput<typeof DeploymentJobSchema>

export const DeploymentJobsSchema = v.pipe(
  v.array(DeploymentJobSchema),
  v.minLength(0),
  v.maxLength(200),
)

export type DeploymentJobs = v.InferOutput<typeof DeploymentJobsSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListDeploymentJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      deploymentJobs: v.intersect([
        DeploymentJobsSchema,
        v.pipe(
          v.any(),
          v.description('A list of deployment jobs that meet the criteria of the request.'),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListDeploymentJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type ListDeploymentJobsResponse = v.InferOutput<typeof ListDeploymentJobsResponseSchema>

export const FilterValuesSchema = v.pipe(v.array(NameSchema), v.length(1))

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the filter.'))]),
      values: v.intersect([
        FilterValuesSchema,
        v.pipe(v.any(), v.description('A list of values.')),
      ]),
    }),
  ),
  v.description('Information about a filter.'),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FleetSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the fleet.'))]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the fleet was created.'),
        ),
      ]),
      lastDeploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of the last fleet deployment.')),
      ]),
      lastDeploymentJob: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the last deployment job.'),
        ),
      ]),
      lastDeploymentTime: v.intersect([
        CreatedAtSchema,
        v.pipe(v.any(), v.description('The time of the last deployment.')),
      ]),
    }),
  ),
  v.description('Information about a fleet.'),
)

export type Fleet = v.InferOutput<typeof FleetSchema>

export const FleetsSchema = v.pipe(v.array(FleetSchema), v.minLength(0), v.maxLength(200))

export type Fleets = v.InferOutput<typeof FleetsSchema>

export const ListFleetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      fleetDetails: v.intersect([
        FleetsSchema,
        v.pipe(v.any(), v.description('A list of fleet details meeting the request criteria.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListFleets</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type ListFleetsResponse = v.InferOutput<typeof ListFleetsResponseSchema>

export const RobotApplicationSummarySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the robot application.')),
      ]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the robot application.')),
      ]),
      lastUpdatedAt: v.intersect([
        LastUpdatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the robot application was last updated.',
          ),
        ),
      ]),
      robotSoftwareSuite: v.intersect([
        RobotSoftwareSuiteSchema,
        v.pipe(
          v.any(),
          v.description('Information about a robot software suite (ROS distribution).'),
        ),
      ]),
    }),
  ),
  v.description('Summary information for a robot application.'),
)

export type RobotApplicationSummary = v.InferOutput<typeof RobotApplicationSummarySchema>

export const RobotApplicationSummariesSchema = v.pipe(
  v.array(RobotApplicationSummarySchema),
  v.minLength(0),
  v.maxLength(100),
)

export type RobotApplicationSummaries = v.InferOutput<typeof RobotApplicationSummariesSchema>

export const ListRobotApplicationsResponseSchema = v.partial(
  v.object({
    robotApplicationSummaries: v.intersect([
      RobotApplicationSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of robot application summaries that meet the criteria of the request.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
  }),
)

export type ListRobotApplicationsResponse = v.InferOutput<
  typeof ListRobotApplicationsResponseSchema
>

export const ListRobotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      robots: v.intersect([
        RobotsSchema,
        v.pipe(v.any(), v.description('A list of robots that meet the criteria of the request.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobots</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type ListRobotsResponse = v.InferOutput<typeof ListRobotsResponseSchema>

export const SimulationApplicationSummarySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the simulation application.')),
      ]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the simulation application.'),
        ),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the simulation application.')),
      ]),
      lastUpdatedAt: v.intersect([
        LastUpdatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the simulation application was last updated.',
          ),
        ),
      ]),
      robotSoftwareSuite: v.intersect([
        RobotSoftwareSuiteSchema,
        v.pipe(
          v.any(),
          v.description('Information about a robot software suite (ROS distribution).'),
        ),
      ]),
      simulationSoftwareSuite: v.intersect([
        SimulationSoftwareSuiteSchema,
        v.pipe(v.any(), v.description('Information about a simulation software suite.')),
      ]),
    }),
  ),
  v.description('Summary information for a simulation application.'),
)

export type SimulationApplicationSummary = v.InferOutput<typeof SimulationApplicationSummarySchema>

export const SimulationApplicationSummariesSchema = v.pipe(
  v.array(SimulationApplicationSummarySchema),
  v.minLength(0),
  v.maxLength(100),
)

export type SimulationApplicationSummaries = v.InferOutput<
  typeof SimulationApplicationSummariesSchema
>

export const ListSimulationApplicationsResponseSchema = v.partial(
  v.object({
    simulationApplicationSummaries: v.intersect([
      SimulationApplicationSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of simulation application summaries that meet the criteria of the request.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
  }),
)

export type ListSimulationApplicationsResponse = v.InferOutput<
  typeof ListSimulationApplicationsResponseSchema
>

export const SimulationJobBatchSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the batch.')),
      ]),
      lastUpdatedAt: v.intersect([
        LastUpdatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the simulation job batch was last updated.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the simulation job batch was created.',
          ),
        ),
      ]),
      status: v.intersect([
        SimulationJobBatchStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the simulation job batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
          ),
        ),
      ]),
      failedRequestCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of failed simulation job requests.')),
      ]),
      pendingRequestCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of pending simulation job requests.')),
      ]),
      createdRequestCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of created simulation job requests.')),
      ]),
    }),
  ),
  v.description('Information about a simulation job batch.'),
)

export type SimulationJobBatchSummary = v.InferOutput<typeof SimulationJobBatchSummarySchema>

export const SimulationJobBatchSummariesSchema = v.array(SimulationJobBatchSummarySchema)

export type SimulationJobBatchSummaries = v.InferOutput<typeof SimulationJobBatchSummariesSchema>

export const ListSimulationJobBatchesResponseSchema = v.partial(
  v.object({
    simulationJobBatchSummaries: v.intersect([
      SimulationJobBatchSummariesSchema,
      v.pipe(v.any(), v.description('A list of simulation job batch summaries.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
  }),
)

export type ListSimulationJobBatchesResponse = v.InferOutput<
  typeof ListSimulationJobBatchesResponseSchema
>

export const ListSimulationJobsResponseSchema = v.object({
  simulationJobSummaries: v.intersect([
    SimulationJobSummariesSchema,
    v.pipe(
      v.any(),
      v.description('A list of simulation job summaries that meet the criteria of the request.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
  ),
})

export type ListSimulationJobsResponse = v.InferOutput<typeof ListSimulationJobsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The list of all tags added to the specified resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const WorldExportJobSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the world export job.')),
      ]),
      status: v.intersect([
        WorldExportJobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
          ),
        ),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the world export job was created.',
          ),
        ),
      ]),
      worlds: v.intersect([ArnsSchema, v.pipe(v.any(), v.description('A list of worlds.'))]),
      outputLocation: OutputLocationSchema,
    }),
  ),
  v.description('Information about a world export job.'),
)

export type WorldExportJobSummary = v.InferOutput<typeof WorldExportJobSummarySchema>

export const WorldExportJobSummariesSchema = v.pipe(
  v.array(WorldExportJobSummarySchema),
  v.minLength(0),
  v.maxLength(100),
)

export type WorldExportJobSummaries = v.InferOutput<typeof WorldExportJobSummariesSchema>

export const ListWorldExportJobsResponseSchema = v.object({
  worldExportJobSummaries: v.intersect([
    WorldExportJobSummariesSchema,
    v.pipe(v.any(), v.description('Summary information for world export jobs.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
  ),
})

export type ListWorldExportJobsResponse = v.InferOutput<typeof ListWorldExportJobsResponseSchema>

export const WorldGenerationJobSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the world generator job.'),
        ),
      ]),
      template: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (arn) of the world template.')),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the world generator job was created.',
          ),
        ),
      ]),
      status: v.intersect([
        WorldGenerationJobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the world generator job:</p> <dl> <dt>Pending</dt> <dd> <p>The world generator job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generator job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generator job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generator job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generator job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generator job is being cancelled.</p> </dd> </dl>',
          ),
        ),
      ]),
      worldCount: v.intersect([
        WorldCountSchema,
        v.pipe(v.any(), v.description('Information about the world count.')),
      ]),
      succeededWorldCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of worlds that were generated.')),
      ]),
      failedWorldCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of worlds that failed.')),
      ]),
    }),
  ),
  v.description('Information about a world generator job.'),
)

export type WorldGenerationJobSummary = v.InferOutput<typeof WorldGenerationJobSummarySchema>

export const WorldGenerationJobSummariesSchema = v.pipe(
  v.array(WorldGenerationJobSummarySchema),
  v.minLength(0),
  v.maxLength(100),
)

export type WorldGenerationJobSummaries = v.InferOutput<typeof WorldGenerationJobSummariesSchema>

export const ListWorldGenerationJobsResponseSchema = v.object({
  worldGenerationJobSummaries: v.intersect([
    WorldGenerationJobSummariesSchema,
    v.pipe(v.any(), v.description('Summary information for world generator jobs.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGeneratorJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
  ),
})

export type ListWorldGenerationJobsResponse = v.InferOutput<
  typeof ListWorldGenerationJobsResponseSchema
>

export const TemplateSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the template.')),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the template was created.',
          ),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        LastUpdatedAtSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the template was last updated.',
          ),
        ),
      ]),
      name: v.intersect([
        TemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the template.')),
      ]),
      version: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description("The version of the template that you're using.")),
      ]),
    }),
  ),
  v.description('Summary information for a template.'),
)

export type TemplateSummary = v.InferOutput<typeof TemplateSummarySchema>

export const TemplateSummariesSchema = v.array(TemplateSummarySchema)

export type TemplateSummaries = v.InferOutput<typeof TemplateSummariesSchema>

export const ListWorldTemplatesResponseSchema = v.partial(
  v.object({
    templateSummaries: v.intersect([
      TemplateSummariesSchema,
      v.pipe(v.any(), v.description('Summary information for templates.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
  }),
)

export type ListWorldTemplatesResponse = v.InferOutput<typeof ListWorldTemplatesResponseSchema>

export const WorldSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the world.')),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the world was created.'),
        ),
      ]),
      generationJob: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (arn) of the world generation job.'),
        ),
      ]),
      template: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (arn) of the world template.')),
      ]),
    }),
  ),
  v.description('Information about a world.'),
)

export type WorldSummary = v.InferOutput<typeof WorldSummarySchema>

export const WorldSummariesSchema = v.array(WorldSummarySchema)

export type WorldSummaries = v.InferOutput<typeof WorldSummariesSchema>

export const ListWorldsResponseSchema = v.partial(
  v.object({
    worldSummaries: v.intersect([
      WorldSummariesSchema,
      v.pipe(v.any(), v.description('Summary information for worlds.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
  }),
)

export type ListWorldsResponse = v.InferOutput<typeof ListWorldsResponseSchema>

export const RegisterRobotResponseSchema = v.pipe(
  v.partial(
    v.object({
      fleet: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the fleet that the robot will join.'),
        ),
      ]),
      robot: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('Information about the robot registration.')),
      ]),
    }),
  ),
  v.description(
    'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type RegisterRobotResponse = v.InferOutput<typeof RegisterRobotResponseSchema>

export const RestartSimulationJobResponseSchema = v.partial(v.object({}))

export type RestartSimulationJobResponse = v.InferOutput<typeof RestartSimulationJobResponseSchema>

export const StartSimulationJobBatchResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (arn) of the batch.')),
    ]),
    status: v.intersect([
      SimulationJobBatchStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the simulation job batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
        ),
      ),
    ]),
    createdAt: v.intersect([
      CreatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation job batch was created.',
        ),
      ),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    batchPolicy: v.intersect([
      BatchPolicySchema,
      v.pipe(v.any(), v.description('The batch policy.')),
    ]),
    failureCode: v.intersect([
      SimulationJobBatchErrorCodeSchema,
      v.pipe(v.any(), v.description('The failure code if the simulation job batch failed.')),
    ]),
    failureReason: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The reason the simulation job batch failed.')),
    ]),
    failedRequests: v.intersect([
      FailedCreateSimulationJobRequestsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of failed simulation job requests. The request failed to be created into a simulation job. Failed requests do not have a simulation job ID. ',
        ),
      ),
    ]),
    pendingRequests: v.intersect([
      CreateSimulationJobRequestsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of pending simulation job requests. These requests have not yet been created into simulation jobs.',
        ),
      ),
    ]),
    createdRequests: v.intersect([
      SimulationJobSummariesSchema,
      v.pipe(v.any(), v.description('A list of created simulation job request summaries.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the deployment job batch.',
        ),
      ),
    ]),
  }),
)

export type StartSimulationJobBatchResponse = v.InferOutput<
  typeof StartSimulationJobBatchResponseSchema
>

export const SyncDeploymentJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the synchronization request.'),
        ),
      ]),
      fleet: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      status: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of the synchronization job.')),
      ]),
      deploymentConfig: v.intersect([
        DeploymentConfigSchema,
        v.pipe(v.any(), v.description('Information about the deployment configuration.')),
      ]),
      deploymentApplicationConfigs: v.intersect([
        DeploymentApplicationConfigsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the deployment application configurations.'),
        ),
      ]),
      failureReason: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The failure reason if the job fails.')),
      ]),
      failureCode: v.intersect([
        DeploymentJobErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The failure code if the job fails:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
          ),
        ),
      ]),
      createdAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the fleet was created.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type SyncDeploymentJobResponse = v.InferOutput<typeof SyncDeploymentJobResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9 _.\-\/+=:]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateRobotApplicationResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the updated robot application.'),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the robot application.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the robot application.')),
    ]),
    sources: v.intersect([
      SourcesSchema,
      v.pipe(v.any(), v.description('The sources of the robot application.')),
    ]),
    robotSoftwareSuite: v.intersect([
      RobotSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('The robot software suite (ROS distribution) used by the robot application.'),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the robot application was last updated.',
        ),
      ),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision id of the robot application.')),
    ]),
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description('The object that contains the Docker image URI for your robot application.'),
      ),
    ]),
  }),
)

export type UpdateRobotApplicationResponse = v.InferOutput<
  typeof UpdateRobotApplicationResponseSchema
>

export const UpdateSimulationApplicationResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the updated simulation application.'),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the simulation application.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the robot application.')),
    ]),
    sources: v.intersect([
      SourcesSchema,
      v.pipe(v.any(), v.description('The sources of the simulation application.')),
    ]),
    simulationSoftwareSuite: v.intersect([
      SimulationSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('The simulation software suite used by the simulation application.'),
      ),
    ]),
    robotSoftwareSuite: v.intersect([
      RobotSoftwareSuiteSchema,
      v.pipe(
        v.any(),
        v.description('Information about the robot software suite (ROS distribution).'),
      ),
    ]),
    renderingEngine: v.intersect([
      RenderingEngineSchema,
      v.pipe(v.any(), v.description('The rendering engine for the simulation application.')),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        ),
      ),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision id of the simulation application.')),
    ]),
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object that contains the Docker image URI used for your simulation application.',
        ),
      ),
    ]),
  }),
)

export type UpdateSimulationApplicationResponse = v.InferOutput<
  typeof UpdateSimulationApplicationResponseSchema
>

export const UpdateWorldTemplateResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (arn) of the world template.')),
    ]),
    name: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the world template.')),
    ]),
    createdAt: v.intersect([
      CreatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the world template was created.',
        ),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      LastUpdatedAtSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in milliseconds since the epoch, when the world template was last updated.',
        ),
      ),
    ]),
  }),
)

export type UpdateWorldTemplateResponse = v.InferOutput<typeof UpdateWorldTemplateResponseSchema>

export const BatchDeleteWorldsRequestSchema = v.object({
  worlds: v.intersect([
    ArnsSchema,
    v.pipe(
      v.any(),
      v.description('A list of Amazon Resource Names (arns) that correspond to worlds to delete.'),
    ),
  ]),
})

export type BatchDeleteWorldsRequest = v.InferOutput<typeof BatchDeleteWorldsRequestSchema>

export const BatchDescribeSimulationJobRequestSchema = v.object({
  jobs: v.intersect([
    ArnsSchema,
    v.pipe(
      v.any(),
      v.description('A list of Amazon Resource Names (ARNs) of simulation jobs to describe.'),
    ),
  ]),
})

export type BatchDescribeSimulationJobRequest = v.InferOutput<
  typeof BatchDescribeSimulationJobRequestSchema
>

export const CancelDeploymentJobRequestSchema = v.pipe(
  v.object({
    job: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The deployment job ARN to cancel.')),
    ]),
  }),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type CancelDeploymentJobRequest = v.InferOutput<typeof CancelDeploymentJobRequestSchema>

export const CancelSimulationJobBatchRequestSchema = v.object({
  batch: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The id of the batch to cancel.'))]),
})

export type CancelSimulationJobBatchRequest = v.InferOutput<
  typeof CancelSimulationJobBatchRequestSchema
>

export const CancelSimulationJobRequestSchema = v.object({
  job: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The simulation job ARN to cancel.')),
  ]),
})

export type CancelSimulationJobRequest = v.InferOutput<typeof CancelSimulationJobRequestSchema>

export const CancelWorldExportJobRequestSchema = v.object({
  job: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (arn) of the world export job to cancel.'),
    ),
  ]),
})

export type CancelWorldExportJobRequest = v.InferOutput<typeof CancelWorldExportJobRequestSchema>

export const CancelWorldGenerationJobRequestSchema = v.object({
  job: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (arn) of the world generator job to cancel.'),
    ),
  ]),
})

export type CancelWorldGenerationJobRequest = v.InferOutput<
  typeof CancelWorldGenerationJobRequestSchema
>

export const CreateDeploymentJobRequestSchema = v.pipe(
  v.object({
    deploymentConfig: v.optional(
      v.intersect([
        DeploymentConfigSchema,
        v.pipe(v.any(), v.description('The requested deployment configuration.')),
      ]),
    ),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    fleet: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet to deploy.')),
    ]),
    deploymentApplicationConfigs: v.intersect([
      DeploymentApplicationConfigsSchema,
      v.pipe(v.any(), v.description('The deployment application configuration.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that contains tag keys and tag values that are attached to the deployment job.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type CreateDeploymentJobRequest = v.InferOutput<typeof CreateDeploymentJobRequestSchema>

export const CreateFleetRequestSchema = v.pipe(
  v.object({
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the fleet.'))]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that contains tag keys and tag values that are attached to the fleet.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type CreateFleetRequest = v.InferOutput<typeof CreateFleetRequestSchema>

export const SourceConfigsSchema = v.array(SourceConfigSchema)

export type SourceConfigs = v.InferOutput<typeof SourceConfigsSchema>

export const CreateRobotApplicationRequestSchema = v.object({
  name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the robot application.')),
  ]),
  sources: v.optional(
    v.intersect([
      SourceConfigsSchema,
      v.pipe(v.any(), v.description('The sources of the robot application.')),
    ]),
  ),
  robotSoftwareSuite: v.intersect([
    RobotSoftwareSuiteSchema,
    v.pipe(
      v.any(),
      v.description('The robot software suite (ROS distribuition) used by the robot application.'),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the robot application.',
        ),
      ),
    ]),
  ),
  environment: v.optional(
    v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object that contains that URI of the Docker image that you use for your robot application.',
        ),
      ),
    ]),
  ),
})

export type CreateRobotApplicationRequest = v.InferOutput<
  typeof CreateRobotApplicationRequestSchema
>

export const S3EtagsSchema = v.array(S3EtagSchema)

export type S3Etags = v.InferOutput<typeof S3EtagsSchema>

export const CreateRobotApplicationVersionRequestSchema = v.object({
  application: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The application information for the robot application.')),
  ]),
  currentRevisionId: v.optional(
    v.intersect([
      RevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        ),
      ),
    ]),
  ),
  s3Etags: v.optional(
    v.intersect([
      S3EtagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
        ),
      ),
    ]),
  ),
  imageDigest: v.optional(
    v.intersect([
      ImageDigestSchema,
      v.pipe(
        v.any(),
        v.description(
          'A SHA256 identifier for the Docker image that you use for your robot application.',
        ),
      ),
    ]),
  ),
})

export type CreateRobotApplicationVersionRequest = v.InferOutput<
  typeof CreateRobotApplicationVersionRequestSchema
>

export const CreateRobotRequestSchema = v.pipe(
  v.object({
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name for the robot.'))]),
    architecture: v.intersect([
      ArchitectureSchema,
      v.pipe(v.any(), v.description('The target architecture of the robot.')),
    ]),
    greengrassGroupId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The Greengrass group id.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that contains tag keys and tag values that are attached to the robot.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type CreateRobotRequest = v.InferOutput<typeof CreateRobotRequestSchema>

export const CreateSimulationApplicationRequestSchema = v.object({
  name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the simulation application.')),
  ]),
  sources: v.optional(
    v.intersect([
      SourceConfigsSchema,
      v.pipe(v.any(), v.description('The sources of the simulation application.')),
    ]),
  ),
  simulationSoftwareSuite: v.intersect([
    SimulationSoftwareSuiteSchema,
    v.pipe(
      v.any(),
      v.description('The simulation software suite used by the simulation application.'),
    ),
  ]),
  robotSoftwareSuite: v.intersect([
    RobotSoftwareSuiteSchema,
    v.pipe(
      v.any(),
      v.description(
        'The robot software suite (ROS distribution) used by the simulation application.',
      ),
    ),
  ]),
  renderingEngine: v.optional(
    v.intersect([
      RenderingEngineSchema,
      v.pipe(v.any(), v.description('The rendering engine for the simulation application.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the simulation application.',
        ),
      ),
    ]),
  ),
  environment: v.optional(
    v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object that contains the Docker image URI used to create your simulation application.',
        ),
      ),
    ]),
  ),
})

export type CreateSimulationApplicationRequest = v.InferOutput<
  typeof CreateSimulationApplicationRequestSchema
>

export const CreateSimulationApplicationVersionRequestSchema = v.object({
  application: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The application information for the simulation application.')),
  ]),
  currentRevisionId: v.optional(
    v.intersect([
      RevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        ),
      ),
    ]),
  ),
  s3Etags: v.optional(
    v.intersect([
      S3EtagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
        ),
      ),
    ]),
  ),
  imageDigest: v.optional(
    v.intersect([
      ImageDigestSchema,
      v.pipe(
        v.any(),
        v.description(
          'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
        ),
      ),
    ]),
  ),
})

export type CreateSimulationApplicationVersionRequest = v.InferOutput<
  typeof CreateSimulationApplicationVersionRequestSchema
>

export const CreateSimulationJobRequestSchema = v.object({
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  outputLocation: v.optional(
    v.intersect([
      OutputLocationSchema,
      v.pipe(v.any(), v.description('Location for output files generated by the simulation job.')),
    ]),
  ),
  loggingConfig: v.optional(
    v.intersect([
      LoggingConfigSchema,
      v.pipe(v.any(), v.description('The logging configuration.')),
    ]),
  ),
  maxJobDurationInSeconds: v.intersect([
    JobDurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
      ),
    ),
  ]),
  iamRole: v.intersect([
    IamRoleSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
      ),
    ),
  ]),
  failureBehavior: v.optional(
    v.intersect([
      FailureBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
        ),
      ),
    ]),
  ),
  robotApplications: v.optional(
    v.intersect([
      RobotApplicationConfigsSchema,
      v.pipe(v.any(), v.description('The robot application to use in the simulation job.')),
    ]),
  ),
  simulationApplications: v.optional(
    v.intersect([
      SimulationApplicationConfigsSchema,
      v.pipe(v.any(), v.description('The simulation application to use in the simulation job.')),
    ]),
  ),
  dataSources: v.optional(
    v.intersect([
      DataSourceConfigsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the simulation job.',
        ),
      ),
    ]),
  ),
  vpcConfig: v.optional(
    v.intersect([
      VPCConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and one subnet ID. ',
        ),
      ),
    ]),
  ),
  compute: v.optional(
    v.intersect([
      ComputeSchema,
      v.pipe(v.any(), v.description('Compute information for the simulation job.')),
    ]),
  ),
})

export type CreateSimulationJobRequest = v.InferOutput<typeof CreateSimulationJobRequestSchema>

export const CreateWorldExportJobRequestSchema = v.object({
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  worlds: v.intersect([
    ArnsSchema,
    v.pipe(
      v.any(),
      v.description('A list of Amazon Resource Names (arns) that correspond to worlds to export.'),
    ),
  ]),
  outputLocation: OutputLocationSchema,
  iamRole: v.intersect([
    IamRoleSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world export job.',
        ),
      ),
    ]),
  ),
})

export type CreateWorldExportJobRequest = v.InferOutput<typeof CreateWorldExportJobRequestSchema>

export const CreateWorldGenerationJobRequestSchema = v.object({
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  template: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
      ),
    ),
  ]),
  worldCount: v.intersect([
    WorldCountSchema,
    v.pipe(v.any(), v.description('Information about the world count.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world generator job.',
        ),
      ),
    ]),
  ),
  worldTags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the generated worlds.',
        ),
      ),
    ]),
  ),
})

export type CreateWorldGenerationJobRequest = v.InferOutput<
  typeof CreateWorldGenerationJobRequestSchema
>

export const TemplateLocationSchema = v.pipe(
  v.object({
    s3Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
    ]),
    s3Key: v.intersect([
      S3KeySchema,
      v.pipe(v.any(), v.description('The list of S3 keys identifying the data source files.')),
    ]),
  }),
  v.description('Information about a template location.'),
)

export type TemplateLocation = v.InferOutput<typeof TemplateLocationSchema>

export const CreateWorldTemplateRequestSchema = v.partial(
  v.object({
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    name: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the world template.')),
    ]),
    templateBody: v.intersect([
      JsonSchema,
      v.pipe(v.any(), v.description('The world template body.')),
    ]),
    templateLocation: v.intersect([
      TemplateLocationSchema,
      v.pipe(v.any(), v.description('The location of the world template.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world template.',
        ),
      ),
    ]),
  }),
)

export type CreateWorldTemplateRequest = v.InferOutput<typeof CreateWorldTemplateRequestSchema>

export const DeleteFleetRequestSchema = v.pipe(
  v.object({
    fleet: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
    ]),
  }),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DeleteFleetRequest = v.InferOutput<typeof DeleteFleetRequestSchema>

export const DeleteRobotApplicationRequestSchema = v.object({
  application: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the the robot application.')),
  ]),
  applicationVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the robot application to delete.')),
    ]),
  ),
})

export type DeleteRobotApplicationRequest = v.InferOutput<
  typeof DeleteRobotApplicationRequestSchema
>

export const DeleteRobotRequestSchema = v.pipe(
  v.object({
    robot: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot.')),
    ]),
  }),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DeleteRobotRequest = v.InferOutput<typeof DeleteRobotRequestSchema>

export const DeleteSimulationApplicationRequestSchema = v.object({
  application: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The application information for the simulation application to delete.'),
    ),
  ]),
  applicationVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the simulation application to delete.')),
    ]),
  ),
})

export type DeleteSimulationApplicationRequest = v.InferOutput<
  typeof DeleteSimulationApplicationRequestSchema
>

export const DeleteWorldTemplateRequestSchema = v.object({
  template: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (arn) of the world template you want to delete.'),
    ),
  ]),
})

export type DeleteWorldTemplateRequest = v.InferOutput<typeof DeleteWorldTemplateRequestSchema>

export const DeregisterRobotRequestSchema = v.pipe(
  v.object({
    fleet: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
    ]),
    robot: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot.')),
    ]),
  }),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DeregisterRobotRequest = v.InferOutput<typeof DeregisterRobotRequestSchema>

export const DescribeDeploymentJobRequestSchema = v.pipe(
  v.object({
    job: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the deployment job.')),
    ]),
  }),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DescribeDeploymentJobRequest = v.InferOutput<typeof DescribeDeploymentJobRequestSchema>

export const DescribeFleetRequestSchema = v.pipe(
  v.object({
    fleet: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
    ]),
  }),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DescribeFleetRequest = v.InferOutput<typeof DescribeFleetRequestSchema>

export const DescribeRobotApplicationRequestSchema = v.object({
  application: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot application.')),
  ]),
  applicationVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the robot application to describe.')),
    ]),
  ),
})

export type DescribeRobotApplicationRequest = v.InferOutput<
  typeof DescribeRobotApplicationRequestSchema
>

export const DescribeRobotRequestSchema = v.pipe(
  v.object({
    robot: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the robot to be described.'),
      ),
    ]),
  }),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type DescribeRobotRequest = v.InferOutput<typeof DescribeRobotRequestSchema>

export const DescribeSimulationApplicationRequestSchema = v.object({
  application: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The application information for the simulation application.')),
  ]),
  applicationVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the simulation application to describe.')),
    ]),
  ),
})

export type DescribeSimulationApplicationRequest = v.InferOutput<
  typeof DescribeSimulationApplicationRequestSchema
>

export const DescribeSimulationJobBatchRequestSchema = v.object({
  batch: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The id of the batch to describe.')),
  ]),
})

export type DescribeSimulationJobBatchRequest = v.InferOutput<
  typeof DescribeSimulationJobBatchRequestSchema
>

export const DescribeSimulationJobRequestSchema = v.object({
  job: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the simulation job to be described.'),
    ),
  ]),
})

export type DescribeSimulationJobRequest = v.InferOutput<typeof DescribeSimulationJobRequestSchema>

export const DescribeWorldExportJobRequestSchema = v.object({
  job: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (arn) of the world export job to describe.'),
    ),
  ]),
})

export type DescribeWorldExportJobRequest = v.InferOutput<
  typeof DescribeWorldExportJobRequestSchema
>

export const DescribeWorldGenerationJobRequestSchema = v.object({
  job: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (arn) of the world generation job to describe.'),
    ),
  ]),
})

export type DescribeWorldGenerationJobRequest = v.InferOutput<
  typeof DescribeWorldGenerationJobRequestSchema
>

export const DescribeWorldRequestSchema = v.object({
  world: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (arn) of the world you want to describe.'),
    ),
  ]),
})

export type DescribeWorldRequest = v.InferOutput<typeof DescribeWorldRequestSchema>

export const DescribeWorldTemplateRequestSchema = v.object({
  template: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (arn) of the world template you want to describe.'),
    ),
  ]),
})

export type DescribeWorldTemplateRequest = v.InferOutput<typeof DescribeWorldTemplateRequestSchema>

export const EnvironmentVariableKeySchema = v.pipe(
  v.string(),
  v.regex(/[A-Z_][A-Z0-9_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type EnvironmentVariableKey = v.InferOutput<typeof EnvironmentVariableKeySchema>

export const FiltersSchema = v.pipe(v.array(FilterSchema), v.length(1))

export type Filters = v.InferOutput<typeof FiltersSchema>

export const GetWorldTemplateBodyRequestSchema = v.partial(
  v.object({
    template: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (arn) of the world template.')),
    ]),
    generationJob: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (arn) of the world generator job.')),
    ]),
  }),
)

export type GetWorldTemplateBodyRequest = v.InferOutput<typeof GetWorldTemplateBodyRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer())

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListDeploymentJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>InProgress</code> or the status <code>Pending</code>.</p>',
          ),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListDeploymentJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'When this parameter is used, <code>ListDeploymentJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListDeploymentJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListDeploymentJobs</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type ListDeploymentJobsRequest = v.InferOutput<typeof ListDeploymentJobsRequestSchema>

export const ListFleetsRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListFleets</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. </p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'When this parameter is used, <code>ListFleets</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListFleets</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListFleets</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
          ),
        ),
      ]),
      filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type ListFleetsRequest = v.InferOutput<typeof ListFleetsRequestSchema>

export const VersionQualifierSchema = v.pipe(
  v.string(),
  v.regex(/ALL/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type VersionQualifier = v.InferOutput<typeof VersionQualifierSchema>

export const ListRobotApplicationsRequestSchema = v.partial(
  v.object({
    versionQualifier: v.intersect([
      VersionQualifierSchema,
      v.pipe(v.any(), v.description('The version qualifier of the robot application.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'When this parameter is used, <code>ListRobotApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobotApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListRobotApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
    ]),
    filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        ),
      ),
    ]),
  }),
)

export type ListRobotApplicationsRequest = v.InferOutput<typeof ListRobotApplicationsRequestSchema>

export const ListRobotsRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobots</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'When this parameter is used, <code>ListRobots</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobots</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListRobots</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
          ),
        ),
      ]),
      filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Registered</code> or the status <code>Available</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type ListRobotsRequest = v.InferOutput<typeof ListRobotsRequestSchema>

export const ListSimulationApplicationsRequestSchema = v.partial(
  v.object({
    versionQualifier: v.intersect([
      VersionQualifierSchema,
      v.pipe(v.any(), v.description('The version qualifier of the simulation application.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'When this parameter is used, <code>ListSimulationApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListSimulationApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
    ]),
    filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        ),
      ),
    ]),
  }),
)

export type ListSimulationApplicationsRequest = v.InferOutput<
  typeof ListSimulationApplicationsRequestSchema
>

export const ListSimulationJobBatchesRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'When this parameter is used, <code>ListSimulationJobBatches</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobBatches</code> request with the returned <code>nextToken</code> value. ',
        ),
      ),
    ]),
    filters: v.intersect([
      FiltersSchema,
      v.pipe(v.any(), v.description('Optional filters to limit results.')),
    ]),
  }),
)

export type ListSimulationJobBatchesRequest = v.InferOutput<
  typeof ListSimulationJobBatchesRequestSchema
>

export const ListSimulationJobsRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'When this parameter is used, <code>ListSimulationJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListSimulationJobs</code> returns up to 1000 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
    ]),
    filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>simulationApplicationName</code> and <code>robotApplicationName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Preparing</code> or the status <code>Running</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type ListSimulationJobsRequest = v.InferOutput<typeof ListSimulationJobsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListWorldExportJobsRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'When this parameter is used, <code>ListWorldExportJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldExportJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldExportJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
    ]),
    filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
        ),
      ),
    ]),
  }),
)

export type ListWorldExportJobsRequest = v.InferOutput<typeof ListWorldExportJobsRequestSchema>

export const ListWorldGenerationJobsRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGenerationJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'When this parameter is used, <code>ListWorldGeneratorJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldGeneratorJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldGeneratorJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
    ]),
    filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
        ),
      ),
    ]),
  }),
)

export type ListWorldGenerationJobsRequest = v.InferOutput<
  typeof ListWorldGenerationJobsRequestSchema
>

export const ListWorldTemplatesRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'When this parameter is used, <code>ListWorldTemplates</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldTemplates</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldTemplates</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
    ]),
  }),
)

export type ListWorldTemplatesRequest = v.InferOutput<typeof ListWorldTemplatesRequestSchema>

export const ListWorldsRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'When this parameter is used, <code>ListWorlds</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorlds</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorlds</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
    ]),
    filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description('Optional filters to limit results. You can use <code>status</code>.'),
      ),
    ]),
  }),
)

export type ListWorldsRequest = v.InferOutput<typeof ListWorldsRequestSchema>

export const RegisterRobotRequestSchema = v.pipe(
  v.object({
    fleet: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
    ]),
    robot: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the robot.')),
    ]),
  }),
  v.description(
    'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type RegisterRobotRequest = v.InferOutput<typeof RegisterRobotRequestSchema>

export const RestartSimulationJobRequestSchema = v.object({
  job: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the simulation job.')),
  ]),
})

export type RestartSimulationJobRequest = v.InferOutput<typeof RestartSimulationJobRequestSchema>

export const StartSimulationJobBatchRequestSchema = v.object({
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  batchPolicy: v.optional(
    v.intersect([BatchPolicySchema, v.pipe(v.any(), v.description('The batch policy.'))]),
  ),
  createSimulationJobRequests: v.intersect([
    CreateSimulationJobRequestsSchema,
    v.pipe(v.any(), v.description('A list of simulation job requests to create in the batch.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that contains tag keys and tag values that are attached to the deployment job batch.',
        ),
      ),
    ]),
  ),
})

export type StartSimulationJobBatchRequest = v.InferOutput<
  typeof StartSimulationJobBatchRequestSchema
>

export const SyncDeploymentJobRequestSchema = v.pipe(
  v.object({
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    fleet: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The target fleet for the synchronization.')),
    ]),
  }),
  v.description(
    'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
  ),
  v.metadata({ deprecated: true }),
)

export type SyncDeploymentJobRequest = v.InferOutput<typeof SyncDeploymentJobRequestSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'A map that contains tag keys and tag values that are attached to the resource.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateRobotApplicationRequestSchema = v.object({
  application: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The application information for the robot application.')),
  ]),
  sources: v.optional(
    v.intersect([
      SourceConfigsSchema,
      v.pipe(v.any(), v.description('The sources of the robot application.')),
    ]),
  ),
  robotSoftwareSuite: v.intersect([
    RobotSoftwareSuiteSchema,
    v.pipe(
      v.any(),
      v.description('The robot software suite (ROS distribution) used by the robot application.'),
    ),
  ]),
  currentRevisionId: v.optional(
    v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision id for the robot application.')),
    ]),
  ),
  environment: v.optional(
    v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description('The object that contains the Docker image URI for your robot application.'),
      ),
    ]),
  ),
})

export type UpdateRobotApplicationRequest = v.InferOutput<
  typeof UpdateRobotApplicationRequestSchema
>

export const UpdateSimulationApplicationRequestSchema = v.object({
  application: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The application information for the simulation application.')),
  ]),
  sources: v.optional(
    v.intersect([
      SourceConfigsSchema,
      v.pipe(v.any(), v.description('The sources of the simulation application.')),
    ]),
  ),
  simulationSoftwareSuite: v.intersect([
    SimulationSoftwareSuiteSchema,
    v.pipe(
      v.any(),
      v.description('The simulation software suite used by the simulation application.'),
    ),
  ]),
  robotSoftwareSuite: v.intersect([
    RobotSoftwareSuiteSchema,
    v.pipe(
      v.any(),
      v.description('Information about the robot software suite (ROS distribution).'),
    ),
  ]),
  renderingEngine: v.optional(
    v.intersect([
      RenderingEngineSchema,
      v.pipe(v.any(), v.description('The rendering engine for the simulation application.')),
    ]),
  ),
  currentRevisionId: v.optional(
    v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The revision id for the robot application.')),
    ]),
  ),
  environment: v.optional(
    v.intersect([
      EnvironmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object that contains the Docker image URI for your simulation application.',
        ),
      ),
    ]),
  ),
})

export type UpdateSimulationApplicationRequest = v.InferOutput<
  typeof UpdateSimulationApplicationRequestSchema
>

export const UpdateWorldTemplateRequestSchema = v.object({
  template: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (arn) of the world template to update.'),
    ),
  ]),
  name: v.optional(
    v.intersect([TemplateNameSchema, v.pipe(v.any(), v.description('The name of the template.'))]),
  ),
  templateBody: v.optional(
    v.intersect([JsonSchema, v.pipe(v.any(), v.description('The world template body.'))]),
  ),
  templateLocation: v.optional(
    v.intersect([
      TemplateLocationSchema,
      v.pipe(v.any(), v.description('The location of the world template.')),
    ]),
  ),
})

export type UpdateWorldTemplateRequest = v.InferOutput<typeof UpdateWorldTemplateRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postBatchDeleteWorldsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    worlds: v.pipe(
      v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
      v.description('A list of Amazon Resource Names (arns) that correspond to worlds to delete.'),
    ),
  }),
  response: BatchDeleteWorldsResponseSchema,
})

export const postBatchDescribeSimulationJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    jobs: v.pipe(
      v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
      v.description('A list of Amazon Resource Names (ARNs) of simulation jobs to describe.'),
    ),
  }),
  response: BatchDescribeSimulationJobResponseSchema,
})

export const postCancelDeploymentJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    job: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The deployment job ARN to cancel.'),
    ),
  }),
  response: CancelDeploymentJobResponseSchema,
})

export const postCancelSimulationJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    job: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The simulation job ARN to cancel.'),
    ),
  }),
  response: CancelSimulationJobResponseSchema,
})

export const postCancelSimulationJobBatchHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    batch: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The id of the batch to cancel.'),
    ),
  }),
  response: CancelSimulationJobBatchResponseSchema,
})

export const postCancelWorldExportJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    job: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (arn) of the world export job to cancel.'),
    ),
  }),
  response: CancelWorldExportJobResponseSchema,
})

export const postCancelWorldGenerationJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    job: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (arn) of the world generator job to cancel.'),
    ),
  }),
  response: CancelWorldGenerationJobResponseSchema,
})

export const postCreateDeploymentJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    deploymentConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            concurrentDeploymentPercentage: v.intersect([
              PercentageSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The percentage of robots receiving the deployment at the same time.',
                ),
              ),
            ]),
            failureThresholdPercentage: v.intersect([
              PercentageSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The percentage of deployments that need to fail before stopping deployment.',
                ),
              ),
            ]),
            robotDeploymentTimeoutInSeconds: v.intersect([
              DeploymentTimeoutSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
                ),
              ),
            ]),
            downloadConditionFile: v.intersect([
              S3ObjectSchema,
              v.pipe(v.any(), v.description('The download condition file.')),
            ]),
          }),
        ),
        v.description('Information about a deployment configuration.'),
      ),
    ),
    clientRequestToken: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
    fleet: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the fleet to deploy.'),
    ),
    deploymentApplicationConfigs: v.pipe(
      v.pipe(v.array(DeploymentApplicationConfigSchema), v.length(1)),
      v.description('The deployment application configuration.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the deployment job.',
        ),
      ),
    ),
  }),
  response: CreateDeploymentJobResponseSchema,
})

export const postCreateFleetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-]*/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the fleet.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the fleet.',
        ),
      ),
    ),
  }),
  response: CreateFleetResponseSchema,
})

export const postCreateRobotHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-]*/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name for the robot.'),
    ),
    architecture: v.pipe(
      v.picklist(['X86_64', 'ARM64', 'ARMHF']),
      v.description('The target architecture of the robot.'),
    ),
    greengrassGroupId: v.pipe(
      v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Greengrass group id.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the robot.',
        ),
      ),
    ),
  }),
  response: CreateRobotResponseSchema,
})

export const postCreateRobotApplicationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-]*/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the robot application.'),
    ),
    sources: v.optional(
      v.pipe(v.array(SourceConfigSchema), v.description('The sources of the robot application.')),
    ),
    robotSoftwareSuite: v.pipe(
      v.partial(
        v.object({
          name: v.intersect([
            RobotSoftwareSuiteTypeSchema,
            v.pipe(
              v.any(),
              v.description('The name of the robot software suite (ROS distribution).'),
            ),
          ]),
          version: v.intersect([
            RobotSoftwareSuiteVersionTypeSchema,
            v.pipe(
              v.any(),
              v.description('The version of the robot software suite (ROS distribution).'),
            ),
          ]),
        }),
      ),
      v.description('Information about a robot software suite (ROS distribution).'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the robot application.',
        ),
      ),
    ),
    environment: v.optional(
      v.pipe(
        v.partial(
          v.object({
            uri: v.intersect([
              RepositoryUrlSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Docker image URI for either your robot or simulation applications.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The object that contains the Docker image URI for either your robot or simulation applications.',
        ),
      ),
    ),
  }),
  response: CreateRobotApplicationResponseSchema,
})

export const postCreateRobotApplicationVersionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    application: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The application information for the robot application.'),
    ),
    currentRevisionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]*/), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description(
          'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        ),
      ),
    ),
    s3Etags: v.optional(
      v.pipe(
        v.array(S3EtagSchema),
        v.description(
          'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
        ),
      ),
    ),
    imageDigest: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/),
          v.minCodePoints(0),
          v.maxCodePoints(72),
        ),
        v.description(
          'A SHA256 identifier for the Docker image that you use for your robot application.',
        ),
      ),
    ),
  }),
  response: CreateRobotApplicationVersionResponseSchema,
})

export const postCreateSimulationApplicationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-]*/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the simulation application.'),
    ),
    sources: v.optional(
      v.pipe(
        v.array(SourceConfigSchema),
        v.description('The sources of the simulation application.'),
      ),
    ),
    simulationSoftwareSuite: v.pipe(
      v.partial(
        v.object({
          name: v.intersect([
            SimulationSoftwareSuiteTypeSchema,
            v.pipe(v.any(), v.description('The name of the simulation software suite.')),
          ]),
          version: v.intersect([
            SimulationSoftwareSuiteVersionTypeSchema,
            v.pipe(v.any(), v.description('The version of the simulation software suite.')),
          ]),
        }),
      ),
      v.description('Information about a simulation software suite.'),
    ),
    robotSoftwareSuite: v.pipe(
      v.partial(
        v.object({
          name: v.intersect([
            RobotSoftwareSuiteTypeSchema,
            v.pipe(
              v.any(),
              v.description('The name of the robot software suite (ROS distribution).'),
            ),
          ]),
          version: v.intersect([
            RobotSoftwareSuiteVersionTypeSchema,
            v.pipe(
              v.any(),
              v.description('The version of the robot software suite (ROS distribution).'),
            ),
          ]),
        }),
      ),
      v.description('Information about a robot software suite (ROS distribution).'),
    ),
    renderingEngine: v.optional(
      v.pipe(
        v.partial(
          v.object({
            name: v.intersect([
              RenderingEngineTypeSchema,
              v.pipe(v.any(), v.description('The name of the rendering engine.')),
            ]),
            version: v.intersect([
              RenderingEngineVersionTypeSchema,
              v.pipe(v.any(), v.description('The version of the rendering engine.')),
            ]),
          }),
        ),
        v.description('Information about a rendering engine.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the simulation application.',
        ),
      ),
    ),
    environment: v.optional(
      v.pipe(
        v.partial(
          v.object({
            uri: v.intersect([
              RepositoryUrlSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Docker image URI for either your robot or simulation applications.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The object that contains the Docker image URI for either your robot or simulation applications.',
        ),
      ),
    ),
  }),
  response: CreateSimulationApplicationResponseSchema,
})

export const postCreateSimulationApplicationVersionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    application: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The application information for the simulation application.'),
    ),
    currentRevisionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]*/), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description(
          'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        ),
      ),
    ),
    s3Etags: v.optional(
      v.pipe(
        v.array(S3EtagSchema),
        v.description(
          'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
        ),
      ),
    ),
    imageDigest: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/),
          v.minCodePoints(0),
          v.maxCodePoints(72),
        ),
        v.description(
          'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
        ),
      ),
    ),
  }),
  response: CreateSimulationApplicationVersionResponseSchema,
})

export const postCreateSimulationJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientRequestToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    outputLocation: v.optional(
      v.pipe(
        v.partial(
          v.object({
            s3Bucket: v.intersect([
              S3BucketSchema,
              v.pipe(v.any(), v.description('The S3 bucket for output.')),
            ]),
            s3Prefix: v.intersect([
              S3KeySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The output location.'),
      ),
    ),
    loggingConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            recordAllRosTopics: v.intersect([
              BoxedBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
                ),
                v.metadata({ deprecated: true }),
              ),
            ]),
          }),
        ),
        v.description('The logging configuration.'),
      ),
    ),
    maxJobDurationInSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
      ),
    ),
    iamRole: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/arn:aws:iam::\w+:role\/.*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description(
        'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
      ),
    ),
    failureBehavior: v.optional(
      v.pipe(
        v.picklist(['Fail', 'Continue']),
        v.description(
          '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
        ),
      ),
    ),
    robotApplications: v.optional(
      v.pipe(
        v.pipe(v.array(RobotApplicationConfigSchema), v.length(1)),
        v.description('The robot application to use in the simulation job.'),
      ),
    ),
    simulationApplications: v.optional(
      v.pipe(
        v.pipe(v.array(SimulationApplicationConfigSchema), v.length(1)),
        v.description('The simulation application to use in the simulation job.'),
      ),
    ),
    dataSources: v.optional(
      v.pipe(
        v.pipe(v.array(DataSourceConfigSchema), v.minLength(1), v.maxLength(6)),
        v.description(
          '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the simulation job.',
        ),
      ),
    ),
    vpcConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            subnets: v.intersect([
              SubnetsSchema,
              v.pipe(v.any(), v.description('A list of one or more subnet IDs in your VPC.')),
            ]),
            securityGroups: v.intersect([
              SecurityGroupsSchema,
              v.pipe(
                v.any(),
                v.description('A list of one or more security groups IDs in your VPC.'),
              ),
            ]),
            assignPublicIp: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('A boolean indicating whether to assign a public IP address.'),
              ),
            ]),
          }),
        ),
        v.description(
          'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
        ),
      ),
    ),
    compute: v.optional(
      v.pipe(
        v.partial(
          v.object({
            simulationUnitLimit: v.intersect([
              SimulationUnitSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
                ),
              ),
            ]),
            computeType: v.intersect([
              ComputeTypeSchema,
              v.pipe(v.any(), v.description('Compute type information for the simulation job.')),
            ]),
            gpuUnitLimit: v.intersect([
              GPUUnitSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Compute information for the simulation job.'),
      ),
    ),
  }),
  response: CreateSimulationJobResponseSchema,
})

export const postCreateWorldExportJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientRequestToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    worlds: v.pipe(
      v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
      v.description('A list of Amazon Resource Names (arns) that correspond to worlds to export.'),
    ),
    outputLocation: v.pipe(
      v.partial(
        v.object({
          s3Bucket: v.intersect([
            S3BucketSchema,
            v.pipe(v.any(), v.description('The S3 bucket for output.')),
          ]),
          s3Prefix: v.intersect([
            S3KeySchema,
            v.pipe(
              v.any(),
              v.description(
                'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
              ),
            ),
          ]),
        }),
      ),
      v.description('The output location.'),
    ),
    iamRole: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/arn:aws:iam::\w+:role\/.*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description(
        'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world export job.',
        ),
      ),
    ),
  }),
  response: CreateWorldExportJobResponseSchema,
})

export const postCreateWorldGenerationJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientRequestToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    template: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description(
        'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
      ),
    ),
    worldCount: v.pipe(
      v.partial(
        v.object({
          floorplanCount: v.intersect([
            FloorplanCountSchema,
            v.pipe(v.any(), v.description('The number of unique floorplans.')),
          ]),
          interiorCountPerFloorplan: v.intersect([
            InteriorCountPerFloorplanSchema,
            v.pipe(v.any(), v.description('The number of unique interiors per floorplan.')),
          ]),
        }),
      ),
      v.description(
        '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world generator job.',
        ),
      ),
    ),
    worldTags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the generated worlds.',
        ),
      ),
    ),
  }),
  response: CreateWorldGenerationJobResponseSchema,
})

export const postCreateWorldTemplateHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      clientRequestToken: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The name of the world template.'),
      ),
      templateBody: v.pipe(
        v.pipe(v.string(), v.regex(/[\S\s]+/), v.minCodePoints(1), v.maxCodePoints(262144)),
        v.description('The world template body.'),
      ),
      templateLocation: v.pipe(
        v.partial(
          v.object({
            s3Bucket: v.intersect([
              S3BucketSchema,
              v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
            ]),
            s3Key: v.intersect([
              S3KeySchema,
              v.pipe(
                v.any(),
                v.description('The list of S3 keys identifying the data source files.'),
              ),
            ]),
          }),
        ),
        v.description('Information about a template location.'),
      ),
      tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the world template.',
        ),
      ),
    }),
  ),
  response: CreateWorldTemplateResponseSchema,
})

export const postDeleteFleetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    fleet: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the fleet.'),
    ),
  }),
  response: DeleteFleetResponseSchema,
})

export const postDeleteRobotHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    robot: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the robot.'),
    ),
  }),
  response: DeleteRobotResponseSchema,
})

export const postDeleteRobotApplicationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    application: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the the robot application.'),
    ),
    applicationVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/(\$LATEST)|[0-9]*/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The version of the robot application to delete.'),
      ),
    ),
  }),
  response: DeleteRobotApplicationResponseSchema,
})

export const postDeleteSimulationApplicationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    application: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The application information for the simulation application to delete.'),
    ),
    applicationVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/(\$LATEST)|[0-9]*/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The version of the simulation application to delete.'),
      ),
    ),
  }),
  response: DeleteSimulationApplicationResponseSchema,
})

export const postDeleteWorldTemplateHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    template: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (arn) of the world template you want to delete.'),
    ),
  }),
  response: DeleteWorldTemplateResponseSchema,
})

export const postDeregisterRobotHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    fleet: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the fleet.'),
    ),
    robot: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the robot.'),
    ),
  }),
  response: DeregisterRobotResponseSchema,
})

export const postDescribeDeploymentJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    job: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the deployment job.'),
    ),
  }),
  response: DescribeDeploymentJobResponseSchema,
})

export const postDescribeFleetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    fleet: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the fleet.'),
    ),
  }),
  response: DescribeFleetResponseSchema,
})

export const postDescribeRobotHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    robot: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the robot to be described.'),
    ),
  }),
  response: DescribeRobotResponseSchema,
})

export const postDescribeRobotApplicationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    application: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the robot application.'),
    ),
    applicationVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/(\$LATEST)|[0-9]*/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The version of the robot application to describe.'),
      ),
    ),
  }),
  response: DescribeRobotApplicationResponseSchema,
})

export const postDescribeSimulationApplicationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    application: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The application information for the simulation application.'),
    ),
    applicationVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/(\$LATEST)|[0-9]*/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The version of the simulation application to describe.'),
      ),
    ),
  }),
  response: DescribeSimulationApplicationResponseSchema,
})

export const postDescribeSimulationJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    job: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the simulation job to be described.'),
    ),
  }),
  response: DescribeSimulationJobResponseSchema,
})

export const postDescribeSimulationJobBatchHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    batch: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The id of the batch to describe.'),
    ),
  }),
  response: DescribeSimulationJobBatchResponseSchema,
})

export const postDescribeWorldHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    world: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (arn) of the world you want to describe.'),
    ),
  }),
  response: DescribeWorldResponseSchema,
})

export const postDescribeWorldExportJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    job: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (arn) of the world export job to describe.'),
    ),
  }),
  response: DescribeWorldExportJobResponseSchema,
})

export const postDescribeWorldGenerationJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    job: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (arn) of the world generation job to describe.'),
    ),
  }),
  response: DescribeWorldGenerationJobResponseSchema,
})

export const postDescribeWorldTemplateHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    template: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (arn) of the world template you want to describe.'),
    ),
  }),
  response: DescribeWorldTemplateResponseSchema,
})

export const postGetWorldTemplateBodyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      template: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world template.'),
      ),
      generationJob: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world generator job.'),
      ),
    }),
  ),
  response: GetWorldTemplateBodyResponseSchema,
})

export const postListDeploymentJobsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.length(1)),
        v.description(
          '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>InProgress</code> or the status <code>Pending</code>.</p>',
        ),
      ),
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListDeploymentJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListDeploymentJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListDeploymentJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListDeploymentJobs</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
    }),
  ),
  response: ListDeploymentJobsResponseSchema,
})

export const postListFleetsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "<p>If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListFleets</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. </p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListFleets</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListFleets</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListFleets</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.length(1)),
        v.description(
          '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        ),
      ),
    }),
  ),
  response: ListFleetsResponseSchema,
})

export const postListRobotApplicationsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      versionQualifier: v.pipe(
        v.pipe(v.string(), v.regex(/ALL/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The version qualifier of the robot application.'),
      ),
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListRobotApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobotApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListRobotApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.length(1)),
        v.description(
          '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        ),
      ),
    }),
  ),
  response: ListRobotApplicationsResponseSchema,
})

export const postListRobotsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobots</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListRobots</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobots</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListRobots</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.length(1)),
        v.description(
          '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Registered</code> or the status <code>Available</code>.</p>',
        ),
      ),
    }),
  ),
  response: ListRobotsResponseSchema,
})

export const postListSimulationApplicationsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      versionQualifier: v.pipe(
        v.pipe(v.string(), v.regex(/ALL/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The version qualifier of the simulation application.'),
      ),
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListSimulationApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListSimulationApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.length(1)),
        v.description(
          '<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        ),
      ),
    }),
  ),
  response: ListSimulationApplicationsResponseSchema,
})

export const postListSimulationJobBatchesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListSimulationJobBatches</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobBatches</code> request with the returned <code>nextToken</code> value. ',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.length(1)),
        v.description('Optional filters to limit results.'),
      ),
    }),
  ),
  response: ListSimulationJobBatchesResponseSchema,
})

export const postListSimulationJobsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListSimulationJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListSimulationJobs</code> returns up to 1000 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.length(1)),
        v.description(
          '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>simulationApplicationName</code> and <code>robotApplicationName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Preparing</code> or the status <code>Running</code>.</p>',
        ),
      ),
    }),
  ),
  response: ListSimulationJobsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'A map that contains tag keys and tag values that are attached to the resource.',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})

export const postListWorldExportJobsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListWorldExportJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldExportJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldExportJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.length(1)),
        v.description(
          'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
        ),
      ),
    }),
  ),
  response: ListWorldExportJobsResponseSchema,
})

export const postListWorldGenerationJobsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGenerationJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListWorldGeneratorJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldGeneratorJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldGeneratorJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.length(1)),
        v.description(
          'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
        ),
      ),
    }),
  ),
  response: ListWorldGenerationJobsResponseSchema,
})

export const postListWorldTemplatesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListWorldTemplates</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldTemplates</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldTemplates</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
    }),
  ),
  response: ListWorldTemplatesResponseSchema,
})

export const postListWorldsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.\-\/+=]*/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When this parameter is used, <code>ListWorlds</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorlds</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorlds</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        ),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.length(1)),
        v.description('Optional filters to limit results. You can use <code>status</code>.'),
      ),
    }),
  ),
  response: ListWorldsResponseSchema,
})

export const postRegisterRobotHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    fleet: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the fleet.'),
    ),
    robot: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the robot.'),
    ),
  }),
  response: RegisterRobotResponseSchema,
})

export const postRestartSimulationJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    job: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (ARN) of the simulation job.'),
    ),
  }),
  response: RestartSimulationJobResponseSchema,
})

export const postStartSimulationJobBatchHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientRequestToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    batchPolicy: v.optional(
      v.pipe(
        v.partial(
          v.object({
            timeoutInSeconds: v.intersect([
              BatchTimeoutInSecondsSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
                ),
              ),
            ]),
            maxConcurrency: v.intersect([
              MaxConcurrencySchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
                ),
              ),
            ]),
          }),
        ),
        v.description('Information about the batch policy.'),
      ),
    ),
    createSimulationJobRequests: v.pipe(
      v.pipe(v.array(SimulationJobRequestSchema), v.minLength(1), v.maxLength(1000)),
      v.description('A list of simulation job requests to create in the batch.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A map that contains tag keys and tag values that are attached to the deployment job batch.',
        ),
      ),
    ),
  }),
  response: StartSimulationJobBatchResponseSchema,
})

export const postSyncDeploymentJobHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientRequestToken: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
    fleet: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The target fleet for the synchronization.'),
    ),
  }),
  response: SyncDeploymentJobResponseSchema,
})

export const postUpdateRobotApplicationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    application: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The application information for the robot application.'),
    ),
    sources: v.optional(
      v.pipe(v.array(SourceConfigSchema), v.description('The sources of the robot application.')),
    ),
    robotSoftwareSuite: v.pipe(
      v.partial(
        v.object({
          name: v.intersect([
            RobotSoftwareSuiteTypeSchema,
            v.pipe(
              v.any(),
              v.description('The name of the robot software suite (ROS distribution).'),
            ),
          ]),
          version: v.intersect([
            RobotSoftwareSuiteVersionTypeSchema,
            v.pipe(
              v.any(),
              v.description('The version of the robot software suite (ROS distribution).'),
            ),
          ]),
        }),
      ),
      v.description('Information about a robot software suite (ROS distribution).'),
    ),
    currentRevisionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]*/), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description('The revision id for the robot application.'),
      ),
    ),
    environment: v.optional(
      v.pipe(
        v.partial(
          v.object({
            uri: v.intersect([
              RepositoryUrlSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Docker image URI for either your robot or simulation applications.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The object that contains the Docker image URI for either your robot or simulation applications.',
        ),
      ),
    ),
  }),
  response: UpdateRobotApplicationResponseSchema,
})

export const postUpdateSimulationApplicationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    application: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The application information for the simulation application.'),
    ),
    sources: v.optional(
      v.pipe(
        v.array(SourceConfigSchema),
        v.description('The sources of the simulation application.'),
      ),
    ),
    simulationSoftwareSuite: v.pipe(
      v.partial(
        v.object({
          name: v.intersect([
            SimulationSoftwareSuiteTypeSchema,
            v.pipe(v.any(), v.description('The name of the simulation software suite.')),
          ]),
          version: v.intersect([
            SimulationSoftwareSuiteVersionTypeSchema,
            v.pipe(v.any(), v.description('The version of the simulation software suite.')),
          ]),
        }),
      ),
      v.description('Information about a simulation software suite.'),
    ),
    robotSoftwareSuite: v.pipe(
      v.partial(
        v.object({
          name: v.intersect([
            RobotSoftwareSuiteTypeSchema,
            v.pipe(
              v.any(),
              v.description('The name of the robot software suite (ROS distribution).'),
            ),
          ]),
          version: v.intersect([
            RobotSoftwareSuiteVersionTypeSchema,
            v.pipe(
              v.any(),
              v.description('The version of the robot software suite (ROS distribution).'),
            ),
          ]),
        }),
      ),
      v.description('Information about a robot software suite (ROS distribution).'),
    ),
    renderingEngine: v.optional(
      v.pipe(
        v.partial(
          v.object({
            name: v.intersect([
              RenderingEngineTypeSchema,
              v.pipe(v.any(), v.description('The name of the rendering engine.')),
            ]),
            version: v.intersect([
              RenderingEngineVersionTypeSchema,
              v.pipe(v.any(), v.description('The version of the rendering engine.')),
            ]),
          }),
        ),
        v.description('Information about a rendering engine.'),
      ),
    ),
    currentRevisionId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]*/), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description('The revision id for the robot application.'),
      ),
    ),
    environment: v.optional(
      v.pipe(
        v.partial(
          v.object({
            uri: v.intersect([
              RepositoryUrlSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Docker image URI for either your robot or simulation applications.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The object that contains the Docker image URI for either your robot or simulation applications.',
        ),
      ),
    ),
  }),
  response: UpdateSimulationApplicationResponseSchema,
})

export const postUpdateWorldTemplateHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    template: v.pipe(
      v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
      v.description('The Amazon Resource Name (arn) of the world template to update.'),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The name of the template.'),
      ),
    ),
    templateBody: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\S\s]+/), v.minCodePoints(1), v.maxCodePoints(262144)),
        v.description('The world template body.'),
      ),
    ),
    templateLocation: v.optional(
      v.pipe(
        v.partial(
          v.object({
            s3Bucket: v.intersect([
              S3BucketSchema,
              v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
            ]),
            s3Key: v.intersect([
              S3KeySchema,
              v.pipe(
                v.any(),
                v.description('The list of S3 keys identifying the data source files.'),
              ),
            ]),
          }),
        ),
        v.description('Information about a template location.'),
      ),
    ),
  }),
  response: UpdateWorldTemplateResponseSchema,
})
