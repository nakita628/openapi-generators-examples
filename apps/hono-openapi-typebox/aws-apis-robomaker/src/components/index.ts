import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 1224,
})

export type Arn = Static<typeof ArnSchema>

export const ArnsSchema = Type.Array(ArnSchema, { ref: 'Arns', minItems: 1, maxItems: 100 })

export type Arns = Static<typeof ArnsSchema>

export const BatchDeleteWorldsResponseSchema = Type.Object(
  {
    unprocessedWorlds: Type.Optional(
      Type.Intersect([
        ArnsSchema,
        Type.Any({
          description:
            'A list of unprocessed worlds associated with the call. These worlds were not deleted.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteWorldsResponse' },
)

export type BatchDeleteWorldsResponse = Static<typeof BatchDeleteWorldsResponseSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '[a-zA-Z0-9_\\-]*',
  minLength: 1,
  maxLength: 255,
})

export type Name = Static<typeof NameSchema>

export const SimulationJobStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Preparing'),
    Type.Literal('Running'),
    Type.Literal('Restarting'),
    Type.Literal('Completed'),
    Type.Literal('Failed'),
    Type.Literal('RunningFailed'),
    Type.Literal('Terminating'),
    Type.Literal('Terminated'),
    Type.Literal('Canceled'),
  ],
  { ref: 'SimulationJobStatus' },
)

export type SimulationJobStatus = Static<typeof SimulationJobStatusSchema>

export const LastStartedAtSchema = Type.String({ ref: 'LastStartedAt', format: 'date-time' })

export type LastStartedAt = Static<typeof LastStartedAtSchema>

export const LastUpdatedAtSchema = Type.String({ ref: 'LastUpdatedAt', format: 'date-time' })

export type LastUpdatedAt = Static<typeof LastUpdatedAtSchema>

export const FailureBehaviorSchema = Type.Union([Type.Literal('Fail'), Type.Literal('Continue')], {
  ref: 'FailureBehavior',
})

export type FailureBehavior = Static<typeof FailureBehaviorSchema>

export const SimulationJobErrorCodeSchema = Type.Union(
  [
    Type.Literal('InternalServiceError'),
    Type.Literal('RobotApplicationCrash'),
    Type.Literal('SimulationApplicationCrash'),
    Type.Literal('RobotApplicationHealthCheckFailure'),
    Type.Literal('SimulationApplicationHealthCheckFailure'),
    Type.Literal('BadPermissionsRobotApplication'),
    Type.Literal('BadPermissionsSimulationApplication'),
    Type.Literal('BadPermissionsS3Object'),
    Type.Literal('BadPermissionsS3Output'),
    Type.Literal('BadPermissionsCloudwatchLogs'),
    Type.Literal('SubnetIpLimitExceeded'),
    Type.Literal('ENILimitExceeded'),
    Type.Literal('BadPermissionsUserCredentials'),
    Type.Literal('InvalidBundleRobotApplication'),
    Type.Literal('InvalidBundleSimulationApplication'),
    Type.Literal('InvalidS3Resource'),
    Type.Literal('ThrottlingError'),
    Type.Literal('LimitExceeded'),
    Type.Literal('MismatchedEtag'),
    Type.Literal('RobotApplicationVersionMismatchedEtag'),
    Type.Literal('SimulationApplicationVersionMismatchedEtag'),
    Type.Literal('ResourceNotFound'),
    Type.Literal('RequestThrottled'),
    Type.Literal('BatchTimedOut'),
    Type.Literal('BatchCanceled'),
    Type.Literal('InvalidInput'),
    Type.Literal('WrongRegionS3Bucket'),
    Type.Literal('WrongRegionS3Output'),
    Type.Literal('WrongRegionRobotApplication'),
    Type.Literal('WrongRegionSimulationApplication'),
    Type.Literal('UploadContentMismatchError'),
  ],
  { ref: 'SimulationJobErrorCode' },
)

export type SimulationJobErrorCode = Static<typeof SimulationJobErrorCodeSchema>

export const GenericStringSchema = Type.String({
  ref: 'GenericString',
  pattern: '.*',
  minLength: 0,
  maxLength: 1024,
})

export type GenericString = Static<typeof GenericStringSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '[a-zA-Z0-9_\\-=]*',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '[a-z0-9][a-z0-9.\\-]*[a-z0-9]',
  minLength: 3,
  maxLength: 63,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({
  ref: 'S3Key',
  pattern: '.*',
  minLength: 1,
  maxLength: 1024,
})

export type S3Key = Static<typeof S3KeySchema>

export const OutputLocationSchema = Type.Object(
  {
    s3Bucket: Type.Optional(
      Type.Intersect([S3BucketSchema, Type.Any({ description: 'The S3 bucket for output.' })]),
    ),
    s3Prefix: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({
          description:
            'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
        }),
      ]),
    ),
  },
  { ref: 'OutputLocation', description: 'The output location.' },
)

export type OutputLocation = Static<typeof OutputLocationSchema>

export const BoxedBooleanSchema = Type.Boolean({ ref: 'BoxedBoolean' })

export type BoxedBoolean = Static<typeof BoxedBooleanSchema>

export const LoggingConfigSchema = Type.Object(
  {
    recordAllRosTopics: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          deprecated: true,
        }),
      ]),
    ),
  },
  { ref: 'LoggingConfig', description: 'The logging configuration.' },
)

export type LoggingConfig = Static<typeof LoggingConfigSchema>

export const JobDurationSchema = Type.Integer({ ref: 'JobDuration' })

export type JobDuration = Static<typeof JobDurationSchema>

export const SimulationTimeMillisSchema = Type.Integer({ ref: 'SimulationTimeMillis' })

export type SimulationTimeMillis = Static<typeof SimulationTimeMillisSchema>

export const IamRoleSchema = Type.String({
  ref: 'IamRole',
  pattern: 'arn:aws:iam::\\w+:role/.*',
  minLength: 1,
  maxLength: 255,
})

export type IamRole = Static<typeof IamRoleSchema>

export const VersionSchema = Type.String({
  ref: 'Version',
  pattern: '(\\$LATEST)|[0-9]*',
  minLength: 1,
  maxLength: 255,
})

export type Version = Static<typeof VersionSchema>

export const CommandSchema = Type.String({
  ref: 'Command',
  pattern: '[a-zA-Z0-9_.\\-]*',
  minLength: 1,
  maxLength: 1024,
})

export type Command = Static<typeof CommandSchema>

export const EnvironmentVariableValueSchema = Type.String({
  ref: 'EnvironmentVariableValue',
  pattern: '.*',
  minLength: 1,
  maxLength: 1024,
})

export type EnvironmentVariableValue = Static<typeof EnvironmentVariableValueSchema>

export const EnvironmentVariableMapSchema = Type.Record(
  Type.String(),
  EnvironmentVariableValueSchema,
  { ref: 'EnvironmentVariableMap', minProperties: 0, maxProperties: 20 },
)

export type EnvironmentVariableMap = Static<typeof EnvironmentVariableMapSchema>

export const PortSchema = Type.Integer({ ref: 'Port', minimum: 1, maximum: 65535 })

export type Port = Static<typeof PortSchema>

export const NonSystemPortSchema = Type.Integer({
  ref: 'NonSystemPort',
  minimum: 1024,
  maximum: 65535,
})

export type NonSystemPort = Static<typeof NonSystemPortSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const PortMappingSchema = Type.Object(
  {
    jobPort: Type.Intersect([
      PortSchema,
      Type.Any({
        description:
          'The port number on the simulation job instance to use as a remote connection point. ',
      }),
    ]),
    applicationPort: Type.Intersect([
      NonSystemPortSchema,
      Type.Any({ description: 'The port number on the application.' }),
    ]),
    enableOnPublicIp: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A Boolean indicating whether to enable this port mapping on public IP.',
        }),
      ]),
    ),
  },
  { ref: 'PortMapping', description: 'An object representing a port mapping.' },
)

export type PortMapping = Static<typeof PortMappingSchema>

export const PortMappingListSchema = Type.Array(PortMappingSchema, {
  ref: 'PortMappingList',
  minItems: 0,
  maxItems: 10,
})

export type PortMappingList = Static<typeof PortMappingListSchema>

export const PortForwardingConfigSchema = Type.Object(
  {
    portMappings: Type.Optional(
      Type.Intersect([
        PortMappingListSchema,
        Type.Any({ description: 'The port mappings for the configuration.' }),
      ]),
    ),
  },
  { ref: 'PortForwardingConfig', description: 'Configuration information for port forwarding.' },
)

export type PortForwardingConfig = Static<typeof PortForwardingConfigSchema>

export const NonEmptyStringSchema = Type.String({
  ref: 'NonEmptyString',
  pattern: '.+',
  minLength: 1,
  maxLength: 255,
})

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const CommandListSchema = Type.Array(NonEmptyStringSchema, { ref: 'CommandList' })

export type CommandList = Static<typeof CommandListSchema>

export const LaunchConfigSchema = Type.Object(
  {
    packageName: Type.Optional(
      Type.Intersect([CommandSchema, Type.Any({ description: 'The package name.' })]),
    ),
    launchFile: Type.Optional(
      Type.Intersect([CommandSchema, Type.Any({ description: 'The launch file name.' })]),
    ),
    environmentVariables: Type.Optional(
      Type.Intersect([
        EnvironmentVariableMapSchema,
        Type.Any({ description: 'The environment variables for the application launch.' }),
      ]),
    ),
    portForwardingConfig: Type.Optional(
      Type.Intersect([
        PortForwardingConfigSchema,
        Type.Any({ description: 'The port forwarding configuration.' }),
      ]),
    ),
    streamUI: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Boolean indicating whether a streaming session will be configured for the application. If <code>True</code>, AWS RoboMaker will configure a connection so you can interact with your application as it is running in the simulation. You must configure and launch the component. It must have a graphical user interface. ',
        }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        CommandListSchema,
        Type.Any({
          description:
            "<p>If you've specified <code>General</code> as the value for your <code>RobotSoftwareSuite</code>, you can use this field to specify a list of commands for your container image.</p> <p>If you've specified <code>SimulationRuntime</code> as the value for your <code>SimulationSoftwareSuite</code>, you can use this field to specify a list of commands for your container image.</p>",
        }),
      ]),
    ),
  },
  { ref: 'LaunchConfig', description: 'Information about a launch configuration.' },
)

export type LaunchConfig = Static<typeof LaunchConfigSchema>

export const PathSchema = Type.String({ ref: 'Path', pattern: '.*', minLength: 1, maxLength: 1024 })

export type Path = Static<typeof PathSchema>

export const UploadBehaviorSchema = Type.Union(
  [Type.Literal('UPLOAD_ON_TERMINATE'), Type.Literal('UPLOAD_ROLLING_AUTO_REMOVE')],
  { ref: 'UploadBehavior' },
)

export type UploadBehavior = Static<typeof UploadBehaviorSchema>

export const UploadConfigurationSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>A prefix that specifies where files will be uploaded in Amazon S3. It is appended to the simulation output location to determine the final path. </p> <p> For example, if your simulation output location is <code>s3://my-bucket</code> and your upload configuration name is <code>robot-test</code>, your files will be uploaded to <code>s3://my-bucket/&lt;simid&gt;/&lt;runid&gt;/robot-test</code>. </p>',
      }),
    ]),
    path: Type.Intersect([
      PathSchema,
      Type.Any({
        description:
          ' Specifies the path of the file(s) to upload. Standard Unix glob matching rules are accepted, with the addition of <code>**</code> as a <i>super asterisk</i>. For example, specifying <code>/var/log/**.log</code> causes all .log files in the <code>/var/log</code> directory tree to be collected. For more examples, see <a href="https://github.com/gobwas/glob">Glob Library</a>. ',
      }),
    ]),
    uploadBehavior: Type.Intersect([
      UploadBehaviorSchema,
      Type.Any({
        description:
          '<p>Specifies when to upload the files:</p> <dl> <dt>UPLOAD_ON_TERMINATE</dt> <dd> <p>Matching files are uploaded once the simulation enters the <code>TERMINATING</code> state. Matching files are not uploaded until all of your code (including tools) have stopped. </p> <p>If there is a problem uploading a file, the upload is retried. If problems persist, no further upload attempts will be made.</p> </dd> <dt>UPLOAD_ROLLING_AUTO_REMOVE</dt> <dd> <p>Matching files are uploaded as they are created. They are deleted after they are uploaded. The specified path is checked every 5 seconds. A final check is made when all of your code (including tools) have stopped. </p> </dd> </dl>',
      }),
    ]),
  },
  {
    ref: 'UploadConfiguration',
    description:
      'Provides upload configuration information. Files are uploaded from the simulation job to a location you specify. ',
  },
)

export type UploadConfiguration = Static<typeof UploadConfigurationSchema>

export const UploadConfigurationsSchema = Type.Array(UploadConfigurationSchema, {
  ref: 'UploadConfigurations',
  minItems: 0,
  maxItems: 10,
})

export type UploadConfigurations = Static<typeof UploadConfigurationsSchema>

export const UnrestrictedCommandSchema = Type.String({
  ref: 'UnrestrictedCommand',
  pattern: '.*',
  minLength: 1,
  maxLength: 1024,
})

export type UnrestrictedCommand = Static<typeof UnrestrictedCommandSchema>

export const ExitBehaviorSchema = Type.Union([Type.Literal('FAIL'), Type.Literal('RESTART')], {
  ref: 'ExitBehavior',
})

export type ExitBehavior = Static<typeof ExitBehaviorSchema>

export const ToolSchema = Type.Object(
  {
    streamUI: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Boolean indicating whether a streaming session will be configured for the tool. If <code>True</code>, AWS RoboMaker will configure a connection so you can interact with the tool as it is running in the simulation. It must have a graphical user interface. The default is <code>False</code>. ',
        }),
      ]),
    ),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the tool.' })]),
    command: Type.Intersect([
      UnrestrictedCommandSchema,
      Type.Any({
        description:
          'Command-line arguments for the tool. It must include the tool executable name.',
      }),
    ]),
    streamOutputToCloudWatch: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Boolean indicating whether logs will be recorded in CloudWatch for the tool. The default is <code>False</code>. ',
        }),
      ]),
    ),
    exitBehavior: Type.Optional(
      Type.Intersect([
        ExitBehaviorSchema,
        Type.Any({
          description:
            'Exit behavior determines what happens when your tool quits running. <code>RESTART</code> will cause your tool to be restarted. <code>FAIL</code> will cause your job to exit. The default is <code>RESTART</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'Tool', description: 'Information about a tool. Tools are used in a simulation job.' },
)

export type Tool = Static<typeof ToolSchema>

export const ToolsSchema = Type.Array(ToolSchema, { ref: 'Tools', minItems: 0, maxItems: 10 })

export type Tools = Static<typeof ToolsSchema>

export const RobotApplicationConfigSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The application information for the robot application.' }),
    ]),
    applicationVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the robot application.' }),
      ]),
    ),
    launchConfig: Type.Intersect([
      LaunchConfigSchema,
      Type.Any({ description: 'The launch configuration for the robot application.' }),
    ]),
    uploadConfigurations: Type.Optional(
      Type.Intersect([
        UploadConfigurationsSchema,
        Type.Any({ description: 'The upload configurations for the robot application.' }),
      ]),
    ),
    useDefaultUploadConfigurations: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean indicating whether to use default upload configurations. By default, <code>.ros</code> and <code>.gazebo</code> files are uploaded when the application terminates and all ROS topics will be recorded.</p> <p>If you set this value, you must specify an <code>outputLocation</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          deprecated: true,
        }),
      ]),
    ),
    tools: Type.Optional(
      Type.Intersect([
        ToolsSchema,
        Type.Any({ description: 'Information about tools configured for the robot application.' }),
      ]),
    ),
    useDefaultTools: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean indicating whether to use default robot application tools. The default tools are rviz, rqt, terminal and rosbag record. The default is <code>False</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          deprecated: true,
        }),
      ]),
    ),
  },
  {
    ref: 'RobotApplicationConfig',
    description: 'Application configuration information for a robot.',
  },
)

export type RobotApplicationConfig = Static<typeof RobotApplicationConfigSchema>

export const RobotApplicationConfigsSchema = Type.Array(RobotApplicationConfigSchema, {
  ref: 'RobotApplicationConfigs',
  minItems: 1,
  maxItems: 1,
})

export type RobotApplicationConfigs = Static<typeof RobotApplicationConfigsSchema>

export const WorldConfigSchema = Type.Object(
  {
    world: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The world generated by Simulation WorldForge.' }),
      ]),
    ),
  },
  { ref: 'WorldConfig', description: 'Configuration information for a world.' },
)

export type WorldConfig = Static<typeof WorldConfigSchema>

export const WorldConfigsSchema = Type.Array(WorldConfigSchema, {
  ref: 'WorldConfigs',
  minItems: 0,
  maxItems: 1,
})

export type WorldConfigs = Static<typeof WorldConfigsSchema>

export const SimulationApplicationConfigSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The application information for the simulation application.' }),
    ]),
    applicationVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the simulation application.' }),
      ]),
    ),
    launchConfig: Type.Intersect([
      LaunchConfigSchema,
      Type.Any({ description: 'The launch configuration for the simulation application.' }),
    ]),
    uploadConfigurations: Type.Optional(
      Type.Intersect([
        UploadConfigurationsSchema,
        Type.Any({
          description: 'Information about upload configurations for the simulation application.',
        }),
      ]),
    ),
    worldConfigs: Type.Optional(
      Type.Intersect([
        WorldConfigsSchema,
        Type.Any({ description: 'A list of world configurations.' }),
      ]),
    ),
    useDefaultUploadConfigurations: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean indicating whether to use default upload configurations. By default, <code>.ros</code> and <code>.gazebo</code> files are uploaded when the application terminates and all ROS topics will be recorded.</p> <p>If you set this value, you must specify an <code>outputLocation</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          deprecated: true,
        }),
      ]),
    ),
    tools: Type.Optional(
      Type.Intersect([
        ToolsSchema,
        Type.Any({
          description: 'Information about tools configured for the simulation application.',
        }),
      ]),
    ),
    useDefaultTools: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean indicating whether to use default simulation application tools. The default tools are rviz, rqt, terminal and rosbag record. The default is <code>False</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
          deprecated: true,
        }),
      ]),
    ),
  },
  {
    ref: 'SimulationApplicationConfig',
    description: 'Information about a simulation application configuration.',
  },
)

export type SimulationApplicationConfig = Static<typeof SimulationApplicationConfigSchema>

export const SimulationApplicationConfigsSchema = Type.Array(SimulationApplicationConfigSchema, {
  ref: 'SimulationApplicationConfigs',
  minItems: 1,
  maxItems: 1,
})

export type SimulationApplicationConfigs = Static<typeof SimulationApplicationConfigsSchema>

export const S3KeyOrPrefixSchema = Type.String({
  ref: 'S3KeyOrPrefix',
  pattern: '.*',
  minLength: 0,
  maxLength: 1024,
})

export type S3KeyOrPrefix = Static<typeof S3KeyOrPrefixSchema>

export const S3EtagSchema = Type.String({ ref: 'S3Etag' })

export type S3Etag = Static<typeof S3EtagSchema>

export const S3KeyOutputSchema = Type.Object(
  {
    s3Key: Type.Optional(
      Type.Intersect([S3KeyOrPrefixSchema, Type.Any({ description: 'The S3 key.' })]),
    ),
    etag: Type.Optional(
      Type.Intersect([S3EtagSchema, Type.Any({ description: 'The etag for the object.' })]),
    ),
  },
  { ref: 'S3KeyOutput', description: 'Information about S3 keys.' },
)

export type S3KeyOutput = Static<typeof S3KeyOutputSchema>

export const S3KeyOutputsSchema = Type.Array(S3KeyOutputSchema, { ref: 'S3KeyOutputs' })

export type S3KeyOutputs = Static<typeof S3KeyOutputsSchema>

export const DataSourceTypeSchema = Type.Union(
  [Type.Literal('Prefix'), Type.Literal('Archive'), Type.Literal('File')],
  { ref: 'DataSourceType' },
)

export type DataSourceType = Static<typeof DataSourceTypeSchema>

export const DataSourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the data source.' })]),
    ),
    s3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: 'The S3 bucket where the data files are located.' }),
      ]),
    ),
    s3Keys: Type.Optional(
      Type.Intersect([
        S3KeyOutputsSchema,
        Type.Any({ description: 'The list of S3 keys identifying the data source files.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        DataSourceTypeSchema,
        Type.Any({
          description:
            "<p>The data type for the data source that you're using for your container image or simulation job. You can use this field to specify whether your data source is an Archive, an Amazon S3 prefix, or a file.</p> <p>If you don't specify a field, the default value is <code>File</code>.</p>",
        }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            "<p>The location where your files are mounted in the container image.</p> <p>If you've specified the <code>type</code> of the data source as an <code>Archive</code>, you must provide an Amazon S3 object key to your archive. The object key must point to either a <code>.zip</code> or <code>.tar.gz</code> file.</p> <p>If you've specified the <code>type</code> of the data source as a <code>Prefix</code>, you provide the Amazon S3 prefix that points to the files that you are using for your data source.</p> <p>If you've specified the <code>type</code> of the data source as a <code>File</code>, you provide the Amazon S3 path to the file that you're using as your data source.</p>",
        }),
      ]),
    ),
  },
  { ref: 'DataSource', description: 'Information about a data source.' },
)

export type DataSource = Static<typeof DataSourceSchema>

export const DataSourcesSchema = Type.Array(DataSourceSchema, { ref: 'DataSources' })

export type DataSources = Static<typeof DataSourcesSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '[a-zA-Z0-9 _.\\-\\/+=:]*',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 0,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const SubnetsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'Subnets',
  minItems: 1,
  maxItems: 16,
})

export type Subnets = Static<typeof SubnetsSchema>

export const SecurityGroupsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'SecurityGroups',
  minItems: 1,
  maxItems: 5,
})

export type SecurityGroups = Static<typeof SecurityGroupsSchema>

export const VPCConfigResponseSchema = Type.Object(
  {
    subnets: Type.Optional(
      Type.Intersect([
        SubnetsSchema,
        Type.Any({ description: 'A list of subnet IDs associated with the simulation job.' }),
      ]),
    ),
    securityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({
          description: 'A list of security group IDs associated with the simulation job.',
        }),
      ]),
    ),
    vpcId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The VPC ID associated with your simulation job.' }),
      ]),
    ),
    assignPublicIp: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A boolean indicating if a public IP was assigned.' }),
      ]),
    ),
  },
  {
    ref: 'VPCConfigResponse',
    description: 'VPC configuration associated with your simulation job.',
  },
)

export type VPCConfigResponse = Static<typeof VPCConfigResponseSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    networkInterfaceId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The ID of the network interface.' }),
      ]),
    ),
    privateIpAddress: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The IPv4 address of the network interface within the subnet.' }),
      ]),
    ),
    publicIpAddress: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The IPv4 public address of the network interface.' }),
      ]),
    ),
  },
  { ref: 'NetworkInterface', description: 'Describes a network interface.' },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const SimulationUnitSchema = Type.Integer({ ref: 'SimulationUnit', minimum: 1, maximum: 15 })

export type SimulationUnit = Static<typeof SimulationUnitSchema>

export const ComputeTypeSchema = Type.Union([Type.Literal('CPU'), Type.Literal('GPU_AND_CPU')], {
  ref: 'ComputeType',
})

export type ComputeType = Static<typeof ComputeTypeSchema>

export const GPUUnitSchema = Type.Integer({ ref: 'GPUUnit', minimum: 0, maximum: 1 })

export type GPUUnit = Static<typeof GPUUnitSchema>

export const ComputeResponseSchema = Type.Object(
  {
    simulationUnitLimit: Type.Optional(
      Type.Intersect([
        SimulationUnitSchema,
        Type.Any({
          description:
            'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
        }),
      ]),
    ),
    computeType: Type.Optional(
      Type.Intersect([
        ComputeTypeSchema,
        Type.Any({ description: 'Compute type response information for the simulation job.' }),
      ]),
    ),
    gpuUnitLimit: Type.Optional(
      Type.Intersect([
        GPUUnitSchema,
        Type.Any({
          description:
            'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
        }),
      ]),
    ),
  },
  { ref: 'ComputeResponse', description: 'Compute information for the simulation job' },
)

export type ComputeResponse = Static<typeof ComputeResponseSchema>

export const SimulationJobSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the simulation job.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SimulationJobStatusSchema,
        Type.Any({ description: 'Status of the simulation job.' }),
      ]),
    ),
    lastStartedAt: Type.Optional(
      Type.Intersect([
        LastStartedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last started.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last updated.',
        }),
      ]),
    ),
    failureBehavior: Type.Optional(
      Type.Intersect([
        FailureBehaviorSchema,
        Type.Any({
          description:
            '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the host running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
        }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        SimulationJobErrorCodeSchema,
        Type.Any({ description: 'The failure code of the simulation job if it failed.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The reason why the simulation job failed.' }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description: 'A unique identifier for this <code>SimulationJob</code> request.',
        }),
      ]),
    ),
    outputLocation: Type.Optional(
      Type.Intersect([
        OutputLocationSchema,
        Type.Any({ description: 'Location for output files generated by the simulation job.' }),
      ]),
    ),
    loggingConfig: Type.Optional(
      Type.Intersect([
        LoggingConfigSchema,
        Type.Any({ description: 'The logging configuration.' }),
      ]),
    ),
    maxJobDurationInSeconds: Type.Optional(
      Type.Intersect([
        JobDurationSchema,
        Type.Any({
          description:
            'The maximum simulation job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
        }),
      ]),
    ),
    simulationTimeMillis: Type.Optional(
      Type.Intersect([
        SimulationTimeMillisSchema,
        Type.Any({ description: 'The simulation job execution duration in milliseconds.' }),
      ]),
    ),
    iamRole: Type.Optional(
      Type.Intersect([
        IamRoleSchema,
        Type.Any({
          description:
            'The IAM role that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
        }),
      ]),
    ),
    robotApplications: Type.Optional(
      Type.Intersect([
        RobotApplicationConfigsSchema,
        Type.Any({ description: 'A list of robot applications.' }),
      ]),
    ),
    simulationApplications: Type.Optional(
      Type.Intersect([
        SimulationApplicationConfigsSchema,
        Type.Any({ description: 'A list of simulation applications.' }),
      ]),
    ),
    dataSources: Type.Optional(
      Type.Intersect([
        DataSourcesSchema,
        Type.Any({ description: 'The data sources for the simulation job.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the simulation job.',
        }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VPCConfigResponseSchema,
        Type.Any({ description: 'VPC configuration information.' }),
      ]),
    ),
    networkInterface: Type.Optional(
      Type.Intersect([
        NetworkInterfaceSchema,
        Type.Any({ description: 'Information about a network interface.' }),
      ]),
    ),
    compute: Type.Optional(
      Type.Intersect([
        ComputeResponseSchema,
        Type.Any({ description: 'Compute information for the simulation job' }),
      ]),
    ),
  },
  { ref: 'SimulationJob', description: 'Information about a simulation job.' },
)

export type SimulationJob = Static<typeof SimulationJobSchema>

export const SimulationJobsSchema = Type.Array(SimulationJobSchema, { ref: 'SimulationJobs' })

export type SimulationJobs = Static<typeof SimulationJobsSchema>

export const BatchDescribeSimulationJobResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Intersect([
        SimulationJobsSchema,
        Type.Any({ description: 'A list of simulation jobs.' }),
      ]),
    ),
    unprocessedJobs: Type.Optional(
      Type.Intersect([
        ArnsSchema,
        Type.Any({
          description: 'A list of unprocessed simulation job Amazon Resource Names (ARNs).',
        }),
      ]),
    ),
  },
  { ref: 'BatchDescribeSimulationJobResponse' },
)

export type BatchDescribeSimulationJobResponse = Static<
  typeof BatchDescribeSimulationJobResponseSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const CancelDeploymentJobResponseSchema = Type.Object(
  {},
  {
    ref: 'CancelDeploymentJobResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type CancelDeploymentJobResponse = Static<typeof CancelDeploymentJobResponseSchema>

export const CancelSimulationJobResponseSchema = Type.Object(
  {},
  { ref: 'CancelSimulationJobResponse' },
)

export type CancelSimulationJobResponse = Static<typeof CancelSimulationJobResponseSchema>

export const CancelSimulationJobBatchResponseSchema = Type.Object(
  {},
  { ref: 'CancelSimulationJobBatchResponse' },
)

export type CancelSimulationJobBatchResponse = Static<typeof CancelSimulationJobBatchResponseSchema>

export const CancelWorldExportJobResponseSchema = Type.Object(
  {},
  { ref: 'CancelWorldExportJobResponse' },
)

export type CancelWorldExportJobResponse = Static<typeof CancelWorldExportJobResponseSchema>

export const CancelWorldGenerationJobResponseSchema = Type.Object(
  {},
  { ref: 'CancelWorldGenerationJobResponse' },
)

export type CancelWorldGenerationJobResponse = Static<typeof CancelWorldGenerationJobResponseSchema>

export const DeploymentStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Preparing'),
    Type.Literal('InProgress'),
    Type.Literal('Failed'),
    Type.Literal('Succeeded'),
    Type.Literal('Canceled'),
  ],
  { ref: 'DeploymentStatus' },
)

export type DeploymentStatus = Static<typeof DeploymentStatusSchema>

export const DeploymentVersionSchema = Type.String({
  ref: 'DeploymentVersion',
  pattern: '[0-9]*',
  minLength: 1,
  maxLength: 255,
})

export type DeploymentVersion = Static<typeof DeploymentVersionSchema>

export const DeploymentLaunchConfigSchema = Type.Object(
  {
    packageName: Type.Intersect([CommandSchema, Type.Any({ description: 'The package name.' })]),
    preLaunchFile: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            'The deployment pre-launch file. This file will be executed prior to the launch file.',
        }),
      ]),
    ),
    launchFile: Type.Intersect([CommandSchema, Type.Any({ description: 'The launch file name.' })]),
    postLaunchFile: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            'The deployment post-launch file. This file will be executed after the launch file.',
        }),
      ]),
    ),
    environmentVariables: Type.Optional(
      Type.Intersect([
        EnvironmentVariableMapSchema,
        Type.Any({
          description:
            'An array of key/value pairs specifying environment variables for the robot application',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentLaunchConfig',
    description: 'Configuration information for a deployment launch.',
  },
)

export type DeploymentLaunchConfig = Static<typeof DeploymentLaunchConfigSchema>

export const DeploymentApplicationConfigSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
    ]),
    applicationVersion: Type.Intersect([
      DeploymentVersionSchema,
      Type.Any({ description: 'The version of the application.' }),
    ]),
    launchConfig: Type.Intersect([
      DeploymentLaunchConfigSchema,
      Type.Any({ description: 'The launch configuration.' }),
    ]),
  },
  {
    ref: 'DeploymentApplicationConfig',
    description: 'Information about a deployment application configuration.',
  },
)

export type DeploymentApplicationConfig = Static<typeof DeploymentApplicationConfigSchema>

export const DeploymentApplicationConfigsSchema = Type.Array(DeploymentApplicationConfigSchema, {
  ref: 'DeploymentApplicationConfigs',
  minItems: 1,
  maxItems: 1,
})

export type DeploymentApplicationConfigs = Static<typeof DeploymentApplicationConfigsSchema>

export const DeploymentJobErrorCodeSchema = Type.Union(
  [
    Type.Literal('ResourceNotFound'),
    Type.Literal('EnvironmentSetupError'),
    Type.Literal('EtagMismatch'),
    Type.Literal('FailureThresholdBreached'),
    Type.Literal('RobotDeploymentAborted'),
    Type.Literal('RobotDeploymentNoResponse'),
    Type.Literal('RobotAgentConnectionTimeout'),
    Type.Literal('GreengrassDeploymentFailed'),
    Type.Literal('InvalidGreengrassGroup'),
    Type.Literal('MissingRobotArchitecture'),
    Type.Literal('MissingRobotApplicationArchitecture'),
    Type.Literal('MissingRobotDeploymentResource'),
    Type.Literal('GreengrassGroupVersionDoesNotExist'),
    Type.Literal('LambdaDeleted'),
    Type.Literal('ExtractingBundleFailure'),
    Type.Literal('PreLaunchFileFailure'),
    Type.Literal('PostLaunchFileFailure'),
    Type.Literal('BadPermissionError'),
    Type.Literal('DownloadConditionFailed'),
    Type.Literal('BadLambdaAssociated'),
    Type.Literal('InternalServerError'),
    Type.Literal('RobotApplicationDoesNotExist'),
    Type.Literal('DeploymentFleetDoesNotExist'),
    Type.Literal('FleetDeploymentTimeout'),
  ],
  { ref: 'DeploymentJobErrorCode' },
)

export type DeploymentJobErrorCode = Static<typeof DeploymentJobErrorCodeSchema>

export const CreatedAtSchema = Type.String({ ref: 'CreatedAt', format: 'date-time' })

export type CreatedAt = Static<typeof CreatedAtSchema>

export const PercentageSchema = Type.Integer({ ref: 'Percentage', minimum: 1, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const DeploymentTimeoutSchema = Type.Integer({ ref: 'DeploymentTimeout' })

export type DeploymentTimeout = Static<typeof DeploymentTimeoutSchema>

export const S3ObjectSchema = Type.Object(
  {
    bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: 'The bucket containing the object.' }),
    ]),
    key: Type.Intersect([S3KeySchema, Type.Any({ description: 'The key of the object.' })]),
    etag: Type.Optional(
      Type.Intersect([S3EtagSchema, Type.Any({ description: 'The etag of the object.' })]),
    ),
  },
  { ref: 'S3Object', description: 'Information about an S3 object.' },
)

export type S3Object = Static<typeof S3ObjectSchema>

export const DeploymentConfigSchema = Type.Object(
  {
    concurrentDeploymentPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description: 'The percentage of robots receiving the deployment at the same time.',
        }),
      ]),
    ),
    failureThresholdPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The percentage of deployments that need to fail before stopping deployment.',
        }),
      ]),
    ),
    robotDeploymentTimeoutInSeconds: Type.Optional(
      Type.Intersect([
        DeploymentTimeoutSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
        }),
      ]),
    ),
    downloadConditionFile: Type.Optional(
      Type.Intersect([S3ObjectSchema, Type.Any({ description: 'The download condition file.' })]),
    ),
  },
  { ref: 'DeploymentConfig', description: 'Information about a deployment configuration.' },
)

export type DeploymentConfig = Static<typeof DeploymentConfigSchema>

export const CreateDeploymentJobResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
      ]),
    ),
    fleet: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The target fleet for the deployment job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the deployment job.' }),
      ]),
    ),
    deploymentApplicationConfigs: Type.Optional(
      Type.Intersect([
        DeploymentApplicationConfigsSchema,
        Type.Any({ description: 'The deployment application configuration.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The failure reason of the deployment job if it failed.' }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        DeploymentJobErrorCodeSchema,
        Type.Any({
          description:
            '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>BadPermissionError</dt> <dd> <p>AWS Greengrass requires a service-level role permission to access other services. The role must include the <a href="https://console.aws.amazon.com/iam/home?#/policies/arn:aws:iam::aws:policy/service-role/AWSGreengrassResourceAccessRolePolicy$jsonEditor"> <code>AWSGreengrassResourceAccessRolePolicy</code> managed policy</a>. </p> </dd> <dt>ExtractingBundleFailure</dt> <dd> <p>The robot application could not be extracted from the bundle.</p> </dd> <dt>FailureThresholdBreached</dt> <dd> <p>The percentage of robots that could not be updated exceeded the percentage set for the deployment.</p> </dd> <dt>GreengrassDeploymentFailed</dt> <dd> <p>The robot application could not be deployed to the robot.</p> </dd> <dt>GreengrassGroupVersionDoesNotExist</dt> <dd> <p>The AWS Greengrass group or version associated with a robot is missing.</p> </dd> <dt>InternalServerError</dt> <dd> <p>An internal error has occurred. Retry your request, but if the problem persists, contact us with details.</p> </dd> <dt>MissingRobotApplicationArchitecture</dt> <dd> <p>The robot application does not have a source that matches the architecture of the robot.</p> </dd> <dt>MissingRobotDeploymentResource</dt> <dd> <p>One or more of the resources specified for the robot application are missing. For example, does the robot application have the correct launch package and launch file?</p> </dd> <dt>PostLaunchFileFailure</dt> <dd> <p>The post-launch script failed.</p> </dd> <dt>PreLaunchFileFailure</dt> <dd> <p>The pre-launch script failed.</p> </dd> <dt>ResourceNotFound</dt> <dd> <p>One or more deployment resources are missing. For example, do robot application source bundles still exist? </p> </dd> <dt>RobotDeploymentNoResponse</dt> <dd> <p>There is no response from the robot. It might not be powered on or connected to the internet.</p> </dd> </dl>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the fleet was created.',
        }),
      ]),
    ),
    deploymentConfig: Type.Optional(
      Type.Intersect([
        DeploymentConfigSchema,
        Type.Any({ description: 'The deployment configuration.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the deployment job.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentJobResponse',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type CreateDeploymentJobResponse = Static<typeof CreateDeploymentJobResponseSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ConcurrentDeploymentExceptionSchema = Type.Any({
  ref: 'ConcurrentDeploymentException',
})

export type ConcurrentDeploymentException = Static<typeof ConcurrentDeploymentExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = Type.Any({
  ref: 'IdempotentParameterMismatchException',
})

export type IdempotentParameterMismatchException = Static<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const CreateFleetResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the fleet.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the fleet was created.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the fleet.' }),
      ]),
    ),
  },
  {
    ref: 'CreateFleetResponse',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type CreateFleetResponse = Static<typeof CreateFleetResponseSchema>

export const IdSchema = Type.String({ ref: 'Id', pattern: '.*', minLength: 1, maxLength: 1224 })

export type Id = Static<typeof IdSchema>

export const ArchitectureSchema = Type.Union(
  [Type.Literal('X86_64'), Type.Literal('ARM64'), Type.Literal('ARMHF')],
  { ref: 'Architecture' },
)

export type Architecture = Static<typeof ArchitectureSchema>

export const CreateRobotResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the robot.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the robot was created.',
        }),
      ]),
    ),
    greengrassGroupId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Greengrass group associated with the robot.',
        }),
      ]),
    ),
    architecture: Type.Optional(
      Type.Intersect([
        ArchitectureSchema,
        Type.Any({ description: 'The target architecture of the robot.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the robot.' }),
      ]),
    ),
  },
  {
    ref: 'CreateRobotResponse',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type CreateRobotResponse = Static<typeof CreateRobotResponseSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const SourceSchema = Type.Object(
  {
    s3Bucket: Type.Optional(
      Type.Intersect([S3BucketSchema, Type.Any({ description: 'The s3 bucket name.' })]),
    ),
    s3Key: Type.Optional(
      Type.Intersect([S3KeySchema, Type.Any({ description: 'The s3 object key.' })]),
    ),
    etag: Type.Optional(
      Type.Intersect([
        S3EtagSchema,
        Type.Any({
          description:
            'A hash of the object specified by <code>s3Bucket</code> and <code>s3Key</code>.',
        }),
      ]),
    ),
    architecture: Type.Optional(
      Type.Intersect([
        ArchitectureSchema,
        Type.Any({ description: 'The taget processor architecture for the application.' }),
      ]),
    ),
  },
  { ref: 'Source', description: 'Information about a source.' },
)

export type Source = Static<typeof SourceSchema>

export const SourcesSchema = Type.Array(SourceSchema, { ref: 'Sources' })

export type Sources = Static<typeof SourcesSchema>

export const RobotSoftwareSuiteTypeSchema = Type.Union(
  [Type.Literal('ROS'), Type.Literal('ROS2'), Type.Literal('General')],
  { ref: 'RobotSoftwareSuiteType' },
)

export type RobotSoftwareSuiteType = Static<typeof RobotSoftwareSuiteTypeSchema>

export const RobotSoftwareSuiteVersionTypeSchema = Type.Union(
  [Type.Literal('Kinetic'), Type.Literal('Melodic'), Type.Literal('Dashing'), Type.Literal('Foxy')],
  { ref: 'RobotSoftwareSuiteVersionType' },
)

export type RobotSoftwareSuiteVersionType = Static<typeof RobotSoftwareSuiteVersionTypeSchema>

export const RobotSoftwareSuiteSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteTypeSchema,
        Type.Any({ description: 'The name of the robot software suite (ROS distribution).' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteVersionTypeSchema,
        Type.Any({ description: 'The version of the robot software suite (ROS distribution).' }),
      ]),
    ),
  },
  {
    ref: 'RobotSoftwareSuite',
    description: 'Information about a robot software suite (ROS distribution).',
  },
)

export type RobotSoftwareSuite = Static<typeof RobotSoftwareSuiteSchema>

export const RevisionIdSchema = Type.String({
  ref: 'RevisionId',
  pattern: '[a-zA-Z0-9_.\\-]*',
  minLength: 1,
  maxLength: 40,
})

export type RevisionId = Static<typeof RevisionIdSchema>

export const RepositoryUrlSchema = Type.String({
  ref: 'RepositoryUrl',
  pattern: '.+',
  minLength: 1,
  maxLength: 1024,
})

export type RepositoryUrl = Static<typeof RepositoryUrlSchema>

export const EnvironmentSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.Intersect([
        RepositoryUrlSchema,
        Type.Any({
          description: 'The Docker image URI for either your robot or simulation applications.',
        }),
      ]),
    ),
  },
  {
    ref: 'Environment',
    description:
      'The object that contains the Docker image URI for either your robot or simulation applications.',
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const CreateRobotApplicationResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the robot application.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the robot application.' }),
      ]),
    ),
    sources: Type.Optional(
      Type.Intersect([
        SourcesSchema,
        Type.Any({ description: 'The sources of the robot application.' }),
      ]),
    ),
    robotSoftwareSuite: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteSchema,
        Type.Any({
          description: 'The robot software suite (ROS distribution) used by the robot application.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the robot application was last updated.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision id of the robot application.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the robot application.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'An object that contains the Docker image URI used to a create your robot application.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRobotApplicationResponse' },
)

export type CreateRobotApplicationResponse = Static<typeof CreateRobotApplicationResponseSchema>

export const SourceConfigSchema = Type.Object(
  {
    s3Bucket: Type.Optional(
      Type.Intersect([S3BucketSchema, Type.Any({ description: 'The Amazon S3 bucket name.' })]),
    ),
    s3Key: Type.Optional(
      Type.Intersect([S3KeySchema, Type.Any({ description: 'The s3 object key.' })]),
    ),
    architecture: Type.Optional(
      Type.Intersect([
        ArchitectureSchema,
        Type.Any({ description: 'The target processor architecture for the application.' }),
      ]),
    ),
  },
  { ref: 'SourceConfig', description: 'Information about a source configuration.' },
)

export type SourceConfig = Static<typeof SourceConfigSchema>

export const CreateRobotApplicationVersionResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the robot application.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the robot application.' }),
      ]),
    ),
    sources: Type.Optional(
      Type.Intersect([
        SourcesSchema,
        Type.Any({ description: 'The sources of the robot application.' }),
      ]),
    ),
    robotSoftwareSuite: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteSchema,
        Type.Any({
          description: 'The robot software suite (ROS distribution) used by the robot application.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the robot application was last updated.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision id of the robot application.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'The object that contains the Docker image URI used to create your robot application.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRobotApplicationVersionResponse' },
)

export type CreateRobotApplicationVersionResponse = Static<
  typeof CreateRobotApplicationVersionResponseSchema
>

export const SimulationSoftwareSuiteTypeSchema = Type.Union(
  [Type.Literal('Gazebo'), Type.Literal('RosbagPlay'), Type.Literal('SimulationRuntime')],
  { ref: 'SimulationSoftwareSuiteType' },
)

export type SimulationSoftwareSuiteType = Static<typeof SimulationSoftwareSuiteTypeSchema>

export const SimulationSoftwareSuiteVersionTypeSchema = Type.String({
  ref: 'SimulationSoftwareSuiteVersionType',
  pattern: '7|9|11|Kinetic|Melodic|Dashing|Foxy',
  minLength: 0,
  maxLength: 1024,
})

export type SimulationSoftwareSuiteVersionType = Static<
  typeof SimulationSoftwareSuiteVersionTypeSchema
>

export const SimulationSoftwareSuiteSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        SimulationSoftwareSuiteTypeSchema,
        Type.Any({ description: 'The name of the simulation software suite.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        SimulationSoftwareSuiteVersionTypeSchema,
        Type.Any({ description: 'The version of the simulation software suite.' }),
      ]),
    ),
  },
  { ref: 'SimulationSoftwareSuite', description: 'Information about a simulation software suite.' },
)

export type SimulationSoftwareSuite = Static<typeof SimulationSoftwareSuiteSchema>

export const RenderingEngineTypeSchema = Type.Literal('OGRE', { ref: 'RenderingEngineType' })

export type RenderingEngineType = Static<typeof RenderingEngineTypeSchema>

export const RenderingEngineVersionTypeSchema = Type.String({
  ref: 'RenderingEngineVersionType',
  pattern: '1.x',
  minLength: 1,
  maxLength: 4,
})

export type RenderingEngineVersionType = Static<typeof RenderingEngineVersionTypeSchema>

export const RenderingEngineSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        RenderingEngineTypeSchema,
        Type.Any({ description: 'The name of the rendering engine.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        RenderingEngineVersionTypeSchema,
        Type.Any({ description: 'The version of the rendering engine.' }),
      ]),
    ),
  },
  { ref: 'RenderingEngine', description: 'Information about a rendering engine.' },
)

export type RenderingEngine = Static<typeof RenderingEngineSchema>

export const CreateSimulationApplicationResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the simulation application.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the simulation application.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the simulation application.' }),
      ]),
    ),
    sources: Type.Optional(
      Type.Intersect([
        SourcesSchema,
        Type.Any({ description: 'The sources of the simulation application.' }),
      ]),
    ),
    simulationSoftwareSuite: Type.Optional(
      Type.Intersect([
        SimulationSoftwareSuiteSchema,
        Type.Any({
          description: 'The simulation software suite used by the simulation application.',
        }),
      ]),
    ),
    robotSoftwareSuite: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteSchema,
        Type.Any({ description: 'Information about the robot software suite (ROS distribution).' }),
      ]),
    ),
    renderingEngine: Type.Optional(
      Type.Intersect([
        RenderingEngineSchema,
        Type.Any({ description: 'The rendering engine for the simulation application.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision id of the simulation application.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the simulation application.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'The object that contains the Docker image URI that you used to create your simulation application.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSimulationApplicationResponse' },
)

export type CreateSimulationApplicationResponse = Static<
  typeof CreateSimulationApplicationResponseSchema
>

export const CreateSimulationApplicationVersionResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the simulation application.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the simulation application.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the simulation application.' }),
      ]),
    ),
    sources: Type.Optional(
      Type.Intersect([
        SourcesSchema,
        Type.Any({ description: 'The sources of the simulation application.' }),
      ]),
    ),
    simulationSoftwareSuite: Type.Optional(
      Type.Intersect([
        SimulationSoftwareSuiteSchema,
        Type.Any({
          description: 'The simulation software suite used by the simulation application.',
        }),
      ]),
    ),
    robotSoftwareSuite: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteSchema,
        Type.Any({ description: 'Information about the robot software suite (ROS distribution).' }),
      ]),
    ),
    renderingEngine: Type.Optional(
      Type.Intersect([
        RenderingEngineSchema,
        Type.Any({ description: 'The rendering engine for the simulation application.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision ID of the simulation application.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'The object that contains the Docker image URI used to create the simulation application.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSimulationApplicationVersionResponse' },
)

export type CreateSimulationApplicationVersionResponse = Static<
  typeof CreateSimulationApplicationVersionResponseSchema
>

export const CreateSimulationJobResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SimulationJobStatusSchema,
        Type.Any({ description: 'The status of the simulation job.' }),
      ]),
    ),
    lastStartedAt: Type.Optional(
      Type.Intersect([
        LastStartedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last started.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last updated.',
        }),
      ]),
    ),
    failureBehavior: Type.Optional(
      Type.Intersect([
        FailureBehaviorSchema,
        Type.Any({ description: 'the failure behavior for the simulation job.' }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        SimulationJobErrorCodeSchema,
        Type.Any({
          description:
            '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    outputLocation: Type.Optional(
      Type.Intersect([
        OutputLocationSchema,
        Type.Any({ description: 'Simulation job output files location.' }),
      ]),
    ),
    loggingConfig: Type.Optional(
      Type.Intersect([
        LoggingConfigSchema,
        Type.Any({ description: 'The logging configuration.' }),
      ]),
    ),
    maxJobDurationInSeconds: Type.Optional(
      Type.Intersect([
        JobDurationSchema,
        Type.Any({ description: 'The maximum simulation job duration in seconds. ' }),
      ]),
    ),
    simulationTimeMillis: Type.Optional(
      Type.Intersect([
        SimulationTimeMillisSchema,
        Type.Any({ description: 'The simulation job execution duration in milliseconds.' }),
      ]),
    ),
    iamRole: Type.Optional(
      Type.Intersect([
        IamRoleSchema,
        Type.Any({
          description:
            'The IAM role that allows the simulation job to call the AWS APIs that are specified in its associated policies on your behalf.',
        }),
      ]),
    ),
    robotApplications: Type.Optional(
      Type.Intersect([
        RobotApplicationConfigsSchema,
        Type.Any({ description: 'The robot application used by the simulation job.' }),
      ]),
    ),
    simulationApplications: Type.Optional(
      Type.Intersect([
        SimulationApplicationConfigsSchema,
        Type.Any({ description: 'The simulation application used by the simulation job.' }),
      ]),
    ),
    dataSources: Type.Optional(
      Type.Intersect([
        DataSourcesSchema,
        Type.Any({ description: 'The data sources for the simulation job.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the simulation job.' }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VPCConfigResponseSchema,
        Type.Any({ description: 'Information about the vpc configuration.' }),
      ]),
    ),
    compute: Type.Optional(
      Type.Intersect([
        ComputeResponseSchema,
        Type.Any({ description: 'Compute information for the simulation job.' }),
      ]),
    ),
  },
  { ref: 'CreateSimulationJobResponse' },
)

export type CreateSimulationJobResponse = Static<typeof CreateSimulationJobResponseSchema>

export const S3KeysOrPrefixesSchema = Type.Array(S3KeyOrPrefixSchema, {
  ref: 'S3KeysOrPrefixes',
  minItems: 1,
  maxItems: 100,
})

export type S3KeysOrPrefixes = Static<typeof S3KeysOrPrefixesSchema>

export const DataSourceConfigSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the data source.' })]),
    s3Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: 'The S3 bucket where the data files are located.' }),
    ]),
    s3Keys: Type.Intersect([
      S3KeysOrPrefixesSchema,
      Type.Any({ description: 'The list of S3 keys identifying the data source files.' }),
    ]),
    type: Type.Optional(
      Type.Intersect([
        DataSourceTypeSchema,
        Type.Any({
          description:
            "<p>The data type for the data source that you're using for your container image or simulation job. You can use this field to specify whether your data source is an Archive, an Amazon S3 prefix, or a file.</p> <p>If you don't specify a field, the default value is <code>File</code>.</p>",
        }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            "<p>The location where your files are mounted in the container image.</p> <p>If you've specified the <code>type</code> of the data source as an <code>Archive</code>, you must provide an Amazon S3 object key to your archive. The object key must point to either a <code>.zip</code> or <code>.tar.gz</code> file.</p> <p>If you've specified the <code>type</code> of the data source as a <code>Prefix</code>, you provide the Amazon S3 prefix that points to the files that you are using for your data source.</p> <p>If you've specified the <code>type</code> of the data source as a <code>File</code>, you provide the Amazon S3 path to the file that you're using as your data source.</p>",
        }),
      ]),
    ),
  },
  { ref: 'DataSourceConfig', description: 'Information about a data source.' },
)

export type DataSourceConfig = Static<typeof DataSourceConfigSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const WorldExportJobStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Running'),
    Type.Literal('Completed'),
    Type.Literal('Failed'),
    Type.Literal('Canceling'),
    Type.Literal('Canceled'),
  ],
  { ref: 'WorldExportJobStatus' },
)

export type WorldExportJobStatus = Static<typeof WorldExportJobStatusSchema>

export const WorldExportJobErrorCodeSchema = Type.Union(
  [
    Type.Literal('InternalServiceError'),
    Type.Literal('LimitExceeded'),
    Type.Literal('ResourceNotFound'),
    Type.Literal('RequestThrottled'),
    Type.Literal('InvalidInput'),
    Type.Literal('AccessDenied'),
  ],
  { ref: 'WorldExportJobErrorCode' },
)

export type WorldExportJobErrorCode = Static<typeof WorldExportJobErrorCodeSchema>

export const CreateWorldExportJobResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the world export job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        WorldExportJobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world export job was created.',
        }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        WorldExportJobErrorCodeSchema,
        Type.Any({
          description:
            '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> <dt>AllWorldGenerationFailed</dt> <dd> <p>All of the worlds in the world generation job failed. This can happen if your <code>worldCount</code> is greater than 50 or less than 1. </p> </dd> </dl> <p>For more information about troubleshooting WorldForge, see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/troubleshooting-worldforge.html">Troubleshooting Simulation WorldForge</a>. </p>',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    outputLocation: Type.Optional(OutputLocationSchema),
    iamRole: Type.Optional(
      Type.Intersect([
        IamRoleSchema,
        Type.Any({
          description:
            'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export. ',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the world export job.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorldExportJobResponse' },
)

export type CreateWorldExportJobResponse = Static<typeof CreateWorldExportJobResponseSchema>

export const WorldGenerationJobStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Running'),
    Type.Literal('Completed'),
    Type.Literal('Failed'),
    Type.Literal('PartialFailed'),
    Type.Literal('Canceling'),
    Type.Literal('Canceled'),
  ],
  { ref: 'WorldGenerationJobStatus' },
)

export type WorldGenerationJobStatus = Static<typeof WorldGenerationJobStatusSchema>

export const WorldGenerationJobErrorCodeSchema = Type.Union(
  [
    Type.Literal('InternalServiceError'),
    Type.Literal('LimitExceeded'),
    Type.Literal('ResourceNotFound'),
    Type.Literal('RequestThrottled'),
    Type.Literal('InvalidInput'),
    Type.Literal('AllWorldGenerationFailed'),
  ],
  { ref: 'WorldGenerationJobErrorCode' },
)

export type WorldGenerationJobErrorCode = Static<typeof WorldGenerationJobErrorCodeSchema>

export const FloorplanCountSchema = Type.Integer({ ref: 'FloorplanCount' })

export type FloorplanCount = Static<typeof FloorplanCountSchema>

export const InteriorCountPerFloorplanSchema = Type.Integer({ ref: 'InteriorCountPerFloorplan' })

export type InteriorCountPerFloorplan = Static<typeof InteriorCountPerFloorplanSchema>

export const WorldCountSchema = Type.Object(
  {
    floorplanCount: Type.Optional(
      Type.Intersect([
        FloorplanCountSchema,
        Type.Any({ description: 'The number of unique floorplans.' }),
      ]),
    ),
    interiorCountPerFloorplan: Type.Optional(
      Type.Intersect([
        InteriorCountPerFloorplanSchema,
        Type.Any({ description: 'The number of unique interiors per floorplan.' }),
      ]),
    ),
  },
  {
    ref: 'WorldCount',
    description:
      '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
  },
)

export type WorldCount = Static<typeof WorldCountSchema>

export const CreateWorldGenerationJobResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the world generator job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        WorldGenerationJobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the world generator job.</p> <dl> <dt>Pending</dt> <dd> <p>The world generator job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generator job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generator job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generator job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generator job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generator job is being cancelled.</p> </dd> </dl>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world generator job was created.',
        }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        WorldGenerationJobErrorCodeSchema,
        Type.Any({
          description:
            '<p>The failure code of the world generator job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    template: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the world template.' }),
      ]),
    ),
    worldCount: Type.Optional(
      Type.Intersect([
        WorldCountSchema,
        Type.Any({ description: 'Information about the world count. ' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the world generator job.',
        }),
      ]),
    ),
    worldTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the generated worlds.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorldGenerationJobResponse' },
)

export type CreateWorldGenerationJobResponse = Static<typeof CreateWorldGenerationJobResponseSchema>

export const TemplateNameSchema = Type.String({
  ref: 'TemplateName',
  pattern: '.*',
  minLength: 0,
  maxLength: 255,
})

export type TemplateName = Static<typeof TemplateNameSchema>

export const CreateWorldTemplateResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the world template.' }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world template was created.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the world template.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the world template.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorldTemplateResponse' },
)

export type CreateWorldTemplateResponse = Static<typeof CreateWorldTemplateResponseSchema>

export const DeleteFleetResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteFleetResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DeleteFleetResponse = Static<typeof DeleteFleetResponseSchema>

export const DeleteRobotResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteRobotResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DeleteRobotResponse = Static<typeof DeleteRobotResponseSchema>

export const DeleteRobotApplicationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteRobotApplicationResponse' },
)

export type DeleteRobotApplicationResponse = Static<typeof DeleteRobotApplicationResponseSchema>

export const DeleteSimulationApplicationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSimulationApplicationResponse' },
)

export type DeleteSimulationApplicationResponse = Static<
  typeof DeleteSimulationApplicationResponseSchema
>

export const DeleteWorldTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DeleteWorldTemplateResponse' },
)

export type DeleteWorldTemplateResponse = Static<typeof DeleteWorldTemplateResponseSchema>

export const DeregisterRobotResponseSchema = Type.Object(
  {
    fleet: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
    robot: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      ]),
    ),
  },
  {
    ref: 'DeregisterRobotResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DeregisterRobotResponse = Static<typeof DeregisterRobotResponseSchema>

export const RobotStatusSchema = Type.Union(
  [
    Type.Literal('Available'),
    Type.Literal('Registered'),
    Type.Literal('PendingNewDeployment'),
    Type.Literal('Deploying'),
    Type.Literal('Failed'),
    Type.Literal('InSync'),
    Type.Literal('NoResponse'),
  ],
  { ref: 'RobotStatus' },
)

export type RobotStatus = Static<typeof RobotStatusSchema>

export const RobotDeploymentStepSchema = Type.Union(
  [
    Type.Literal('Validating'),
    Type.Literal('DownloadingExtracting'),
    Type.Literal('ExecutingDownloadCondition'),
    Type.Literal('ExecutingPreLaunch'),
    Type.Literal('Launching'),
    Type.Literal('ExecutingPostLaunch'),
    Type.Literal('Finished'),
  ],
  { ref: 'RobotDeploymentStep' },
)

export type RobotDeploymentStep = Static<typeof RobotDeploymentStepSchema>

export const PercentDoneSchema = Type.Number({ ref: 'PercentDone', minimum: 0, maximum: 100 })

export type PercentDone = Static<typeof PercentDoneSchema>

export const GenericIntegerSchema = Type.Integer({ ref: 'GenericInteger' })

export type GenericInteger = Static<typeof GenericIntegerSchema>

export const ProgressDetailSchema = Type.Object(
  {
    currentProgress: Type.Optional(
      Type.Intersect([
        RobotDeploymentStepSchema,
        Type.Any({
          description:
            '<p>The current progress status.</p> <dl> <dt>Validating</dt> <dd> <p>Validating the deployment.</p> </dd> <dt>DownloadingExtracting</dt> <dd> <p>Downloading and extracting the bundle on the robot.</p> </dd> <dt>ExecutingPreLaunch</dt> <dd> <p>Executing pre-launch script(s) if provided.</p> </dd> <dt>Launching</dt> <dd> <p>Launching the robot application.</p> </dd> <dt>ExecutingPostLaunch</dt> <dd> <p>Executing post-launch script(s) if provided.</p> </dd> <dt>Finished</dt> <dd> <p>Deployment is complete.</p> </dd> </dl>',
        }),
      ]),
    ),
    percentDone: Type.Optional(
      Type.Intersect([
        PercentDoneSchema,
        Type.Any({
          description:
            'Precentage of the step that is done. This currently only applies to the <code>Downloading/Extracting</code> step of the deployment. It is empty for other steps.',
        }),
      ]),
    ),
    estimatedTimeRemainingSeconds: Type.Optional(
      Type.Intersect([
        GenericIntegerSchema,
        Type.Any({
          description:
            'Estimated amount of time in seconds remaining in the step. This currently only applies to the <code>Downloading/Extracting</code> step of the deployment. It is empty for other steps.',
        }),
      ]),
    ),
    targetResource: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
      ]),
    ),
  },
  { ref: 'ProgressDetail', description: 'Information about the progress of a deployment job.' },
)

export type ProgressDetail = Static<typeof ProgressDetailSchema>

export const RobotDeploymentSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The robot deployment Amazon Resource Name (ARN).' }),
      ]),
    ),
    deploymentStartTime: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the deployment was started.',
        }),
      ]),
    ),
    deploymentFinishTime: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the deployment finished.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        RobotStatusSchema,
        Type.Any({ description: 'The status of the robot deployment.' }),
      ]),
    ),
    progressDetail: Type.Optional(
      Type.Intersect([
        ProgressDetailSchema,
        Type.Any({ description: 'Information about how the deployment is progressing.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'A short description of the reason why the robot deployment failed.',
        }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        DeploymentJobErrorCodeSchema,
        Type.Any({ description: 'The robot deployment failure code.' }),
      ]),
    ),
  },
  { ref: 'RobotDeployment', description: 'Information about a robot deployment.' },
)

export type RobotDeployment = Static<typeof RobotDeploymentSchema>

export const RobotDeploymentSummarySchema = Type.Array(RobotDeploymentSchema, {
  ref: 'RobotDeploymentSummary',
})

export type RobotDeploymentSummary = Static<typeof RobotDeploymentSummarySchema>

export const DescribeDeploymentJobResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
      ]),
    ),
    fleet: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the deployment job.' }),
      ]),
    ),
    deploymentConfig: Type.Optional(
      Type.Intersect([
        DeploymentConfigSchema,
        Type.Any({ description: 'The deployment configuration.' }),
      ]),
    ),
    deploymentApplicationConfigs: Type.Optional(
      Type.Intersect([
        DeploymentApplicationConfigsSchema,
        Type.Any({ description: 'The deployment application configuration.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'A short description of the reason why the deployment job failed.',
        }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        DeploymentJobErrorCodeSchema,
        Type.Any({ description: 'The deployment job failure code.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the deployment job was created.',
        }),
      ]),
    ),
    robotDeploymentSummary: Type.Optional(
      Type.Intersect([
        RobotDeploymentSummarySchema,
        Type.Any({ description: 'A list of robot deployment summaries.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the specified deployment job.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeDeploymentJobResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DescribeDeploymentJobResponse = Static<typeof DescribeDeploymentJobResponseSchema>

export const RobotSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the robot.' })]),
    ),
    fleetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([RobotStatusSchema, Type.Any({ description: 'The status of the robot.' })]),
    ),
    greenGrassGroupId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The Greengrass group associated with the robot.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the robot was created.',
        }),
      ]),
    ),
    architecture: Type.Optional(
      Type.Intersect([
        ArchitectureSchema,
        Type.Any({ description: 'The architecture of the robot.' }),
      ]),
    ),
    lastDeploymentJob: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the last deployment job.' }),
      ]),
    ),
    lastDeploymentTime: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({ description: 'The time of the last deployment.' }),
      ]),
    ),
  },
  { ref: 'Robot', description: 'Information about a robot.' },
)

export type Robot = Static<typeof RobotSchema>

export const RobotsSchema = Type.Array(RobotSchema, { ref: 'Robots', minItems: 0, maxItems: 1000 })

export type Robots = Static<typeof RobotsSchema>

export const DescribeFleetResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the fleet.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
    robots: Type.Optional(
      Type.Intersect([RobotsSchema, Type.Any({ description: 'A list of robots.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the fleet was created.',
        }),
      ]),
    ),
    lastDeploymentStatus: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the last deployment.' }),
      ]),
    ),
    lastDeploymentJob: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the last deployment job.' }),
      ]),
    ),
    lastDeploymentTime: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({ description: 'The time of the last deployment.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the specified fleet.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeFleetResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DescribeFleetResponse = Static<typeof DescribeFleetResponseSchema>

export const DescribeRobotResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the robot.' })]),
    ),
    fleetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([RobotStatusSchema, Type.Any({ description: 'The status of the fleet.' })]),
    ),
    greengrassGroupId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The Greengrass group id.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the robot was created.',
        }),
      ]),
    ),
    architecture: Type.Optional(
      Type.Intersect([
        ArchitectureSchema,
        Type.Any({ description: 'The target architecture of the robot application.' }),
      ]),
    ),
    lastDeploymentJob: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the last deployment job.' }),
      ]),
    ),
    lastDeploymentTime: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({ description: 'The time of the last deployment job.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the specified robot.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeRobotResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DescribeRobotResponse = Static<typeof DescribeRobotResponseSchema>

export const ImageDigestSchema = Type.String({
  ref: 'ImageDigest',
  pattern: '[Ss][Hh][Aa]256:[0-9a-fA-F]{64}',
  minLength: 0,
  maxLength: 72,
})

export type ImageDigest = Static<typeof ImageDigestSchema>

export const DescribeRobotApplicationResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the robot application.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the robot application.' }),
      ]),
    ),
    sources: Type.Optional(
      Type.Intersect([
        SourcesSchema,
        Type.Any({ description: 'The sources of the robot application.' }),
      ]),
    ),
    robotSoftwareSuite: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteSchema,
        Type.Any({
          description: 'The robot software suite (ROS distribution) used by the robot application.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision id of the robot application.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the robot application was last updated.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the specified robot application.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'The object that contains the Docker image URI used to create the robot application.',
        }),
      ]),
    ),
    imageDigest: Type.Optional(
      Type.Intersect([
        ImageDigestSchema,
        Type.Any({
          description:
            'A SHA256 identifier for the Docker image that you use for your robot application.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRobotApplicationResponse' },
)

export type DescribeRobotApplicationResponse = Static<typeof DescribeRobotApplicationResponseSchema>

export const DescribeSimulationApplicationResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the robot simulation application.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the simulation application.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the simulation application.' }),
      ]),
    ),
    sources: Type.Optional(
      Type.Intersect([
        SourcesSchema,
        Type.Any({ description: 'The sources of the simulation application.' }),
      ]),
    ),
    simulationSoftwareSuite: Type.Optional(
      Type.Intersect([
        SimulationSoftwareSuiteSchema,
        Type.Any({
          description: 'The simulation software suite used by the simulation application.',
        }),
      ]),
    ),
    robotSoftwareSuite: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteSchema,
        Type.Any({ description: 'Information about the robot software suite (ROS distribution).' }),
      ]),
    ),
    renderingEngine: Type.Optional(
      Type.Intersect([
        RenderingEngineSchema,
        Type.Any({ description: 'The rendering engine for the simulation application.' }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision id of the simulation application.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The list of all tags added to the specified simulation application.',
        }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'The object that contains the Docker image URI used to create the simulation application.',
        }),
      ]),
    ),
    imageDigest: Type.Optional(
      Type.Intersect([
        ImageDigestSchema,
        Type.Any({
          description:
            'A SHA256 identifier for the Docker image that you use for your simulation application.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSimulationApplicationResponse' },
)

export type DescribeSimulationApplicationResponse = Static<
  typeof DescribeSimulationApplicationResponseSchema
>

export const DescribeSimulationJobResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the simulation job.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SimulationJobStatusSchema,
        Type.Any({ description: 'The status of the simulation job.' }),
      ]),
    ),
    lastStartedAt: Type.Optional(
      Type.Intersect([
        LastStartedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last started.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last updated.',
        }),
      ]),
    ),
    failureBehavior: Type.Optional(
      Type.Intersect([
        FailureBehaviorSchema,
        Type.Any({ description: 'The failure behavior for the simulation job.' }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        SimulationJobErrorCodeSchema,
        Type.Any({
          description:
            '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'Details about why the simulation job failed. For more information about troubleshooting, see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/troubleshooting.html">Troubleshooting</a>.',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    outputLocation: Type.Optional(
      Type.Intersect([
        OutputLocationSchema,
        Type.Any({ description: 'Location for output files generated by the simulation job.' }),
      ]),
    ),
    loggingConfig: Type.Optional(
      Type.Intersect([
        LoggingConfigSchema,
        Type.Any({ description: 'The logging configuration.' }),
      ]),
    ),
    maxJobDurationInSeconds: Type.Optional(
      Type.Intersect([
        JobDurationSchema,
        Type.Any({
          description:
            'The maximum job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
        }),
      ]),
    ),
    simulationTimeMillis: Type.Optional(
      Type.Intersect([
        SimulationTimeMillisSchema,
        Type.Any({ description: 'The simulation job execution duration in milliseconds.' }),
      ]),
    ),
    iamRole: Type.Optional(
      Type.Intersect([
        IamRoleSchema,
        Type.Any({
          description:
            'The IAM role that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf.',
        }),
      ]),
    ),
    robotApplications: Type.Optional(
      Type.Intersect([
        RobotApplicationConfigsSchema,
        Type.Any({ description: 'A list of robot applications.' }),
      ]),
    ),
    simulationApplications: Type.Optional(
      Type.Intersect([
        SimulationApplicationConfigsSchema,
        Type.Any({ description: 'A list of simulation applications.' }),
      ]),
    ),
    dataSources: Type.Optional(
      Type.Intersect([
        DataSourcesSchema,
        Type.Any({ description: 'The data sources for the simulation job.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the specified simulation job.' }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VPCConfigResponseSchema,
        Type.Any({ description: 'The VPC configuration.' }),
      ]),
    ),
    networkInterface: Type.Optional(
      Type.Intersect([
        NetworkInterfaceSchema,
        Type.Any({ description: 'The network interface information for the simulation job.' }),
      ]),
    ),
    compute: Type.Optional(
      Type.Intersect([
        ComputeResponseSchema,
        Type.Any({ description: 'Compute information for the simulation job.' }),
      ]),
    ),
  },
  { ref: 'DescribeSimulationJobResponse' },
)

export type DescribeSimulationJobResponse = Static<typeof DescribeSimulationJobResponseSchema>

export const SimulationJobBatchStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('InProgress'),
    Type.Literal('Failed'),
    Type.Literal('Completed'),
    Type.Literal('Canceled'),
    Type.Literal('Canceling'),
    Type.Literal('Completing'),
    Type.Literal('TimingOut'),
    Type.Literal('TimedOut'),
  ],
  { ref: 'SimulationJobBatchStatus' },
)

export type SimulationJobBatchStatus = Static<typeof SimulationJobBatchStatusSchema>

export const BatchTimeoutInSecondsSchema = Type.Integer({ ref: 'BatchTimeoutInSeconds' })

export type BatchTimeoutInSeconds = Static<typeof BatchTimeoutInSecondsSchema>

export const MaxConcurrencySchema = Type.Integer({ ref: 'MaxConcurrency' })

export type MaxConcurrency = Static<typeof MaxConcurrencySchema>

export const BatchPolicySchema = Type.Object(
  {
    timeoutInSeconds: Type.Optional(
      Type.Intersect([
        BatchTimeoutInSecondsSchema,
        Type.Any({
          description:
            '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
        }),
      ]),
    ),
    maxConcurrency: Type.Optional(
      Type.Intersect([
        MaxConcurrencySchema,
        Type.Any({
          description:
            '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
        }),
      ]),
    ),
  },
  { ref: 'BatchPolicy', description: 'Information about the batch policy.' },
)

export type BatchPolicy = Static<typeof BatchPolicySchema>

export const SimulationJobBatchErrorCodeSchema = Type.Literal('InternalServiceError', {
  ref: 'SimulationJobBatchErrorCode',
})

export type SimulationJobBatchErrorCode = Static<typeof SimulationJobBatchErrorCodeSchema>

export const DataSourceConfigsSchema = Type.Array(DataSourceConfigSchema, {
  ref: 'DataSourceConfigs',
  minItems: 1,
  maxItems: 6,
})

export type DataSourceConfigs = Static<typeof DataSourceConfigsSchema>

export const VPCConfigSchema = Type.Object(
  {
    subnets: Type.Intersect([
      SubnetsSchema,
      Type.Any({ description: 'A list of one or more subnet IDs in your VPC.' }),
    ]),
    securityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({ description: 'A list of one or more security groups IDs in your VPC.' }),
      ]),
    ),
    assignPublicIp: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A boolean indicating whether to assign a public IP address.' }),
      ]),
    ),
  },
  {
    ref: 'VPCConfig',
    description:
      'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
  },
)

export type VPCConfig = Static<typeof VPCConfigSchema>

export const ComputeSchema = Type.Object(
  {
    simulationUnitLimit: Type.Optional(
      Type.Intersect([
        SimulationUnitSchema,
        Type.Any({
          description:
            'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
        }),
      ]),
    ),
    computeType: Type.Optional(
      Type.Intersect([
        ComputeTypeSchema,
        Type.Any({ description: 'Compute type information for the simulation job.' }),
      ]),
    ),
    gpuUnitLimit: Type.Optional(
      Type.Intersect([
        GPUUnitSchema,
        Type.Any({
          description:
            'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
        }),
      ]),
    ),
  },
  { ref: 'Compute', description: 'Compute information for the simulation job.' },
)

export type Compute = Static<typeof ComputeSchema>

export const SimulationJobRequestSchema = Type.Object(
  {
    outputLocation: Type.Optional(OutputLocationSchema),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    maxJobDurationInSeconds: Type.Intersect([
      JobDurationSchema,
      Type.Any({
        description:
          'The maximum simulation job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
      }),
    ]),
    iamRole: Type.Optional(
      Type.Intersect([
        IamRoleSchema,
        Type.Any({
          description:
            'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
        }),
      ]),
    ),
    failureBehavior: Type.Optional(
      Type.Intersect([
        FailureBehaviorSchema,
        Type.Any({
          description:
            '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the host running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
        }),
      ]),
    ),
    useDefaultApplications: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'A Boolean indicating whether to use default applications in the simulation job. Default applications include Gazebo, rqt, rviz and terminal access. ',
        }),
      ]),
    ),
    robotApplications: Type.Optional(
      Type.Intersect([
        RobotApplicationConfigsSchema,
        Type.Any({ description: 'The robot applications to use in the simulation job.' }),
      ]),
    ),
    simulationApplications: Type.Optional(
      Type.Intersect([
        SimulationApplicationConfigsSchema,
        Type.Any({ description: 'The simulation applications to use in the simulation job.' }),
      ]),
    ),
    dataSources: Type.Optional(
      Type.Intersect([
        DataSourceConfigsSchema,
        Type.Any({
          description:
            '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
        }),
      ]),
    ),
    vpcConfig: Type.Optional(VPCConfigSchema),
    compute: Type.Optional(
      Type.Intersect([
        ComputeSchema,
        Type.Any({ description: 'Compute information for the simulation job' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the simulation job request.',
        }),
      ]),
    ),
  },
  { ref: 'SimulationJobRequest', description: 'Information about a simulation job request.' },
)

export type SimulationJobRequest = Static<typeof SimulationJobRequestSchema>

export const FailedAtSchema = Type.String({ ref: 'FailedAt', format: 'date-time' })

export type FailedAt = Static<typeof FailedAtSchema>

export const FailedCreateSimulationJobRequestSchema = Type.Object(
  {
    request: Type.Optional(
      Type.Intersect([
        SimulationJobRequestSchema,
        Type.Any({ description: 'The simulation job request.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The failure reason of the simulation job request.' }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        SimulationJobErrorCodeSchema,
        Type.Any({ description: 'The failure code.' }),
      ]),
    ),
    failedAt: Type.Optional(
      Type.Intersect([
        FailedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job batch failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'FailedCreateSimulationJobRequest',
    description: 'Information about a failed create simulation job request.',
  },
)

export type FailedCreateSimulationJobRequest = Static<typeof FailedCreateSimulationJobRequestSchema>

export const FailedCreateSimulationJobRequestsSchema = Type.Array(
  FailedCreateSimulationJobRequestSchema,
  { ref: 'FailedCreateSimulationJobRequests' },
)

export type FailedCreateSimulationJobRequests = Static<
  typeof FailedCreateSimulationJobRequestsSchema
>

export const CreateSimulationJobRequestsSchema = Type.Array(SimulationJobRequestSchema, {
  ref: 'CreateSimulationJobRequests',
  minItems: 1,
  maxItems: 1000,
})

export type CreateSimulationJobRequests = Static<typeof CreateSimulationJobRequestsSchema>

export const SimulationApplicationNamesSchema = Type.Array(NameSchema, {
  ref: 'SimulationApplicationNames',
})

export type SimulationApplicationNames = Static<typeof SimulationApplicationNamesSchema>

export const RobotApplicationNamesSchema = Type.Array(NameSchema, { ref: 'RobotApplicationNames' })

export type RobotApplicationNames = Static<typeof RobotApplicationNamesSchema>

export const DataSourceNamesSchema = Type.Array(NameSchema, { ref: 'DataSourceNames' })

export type DataSourceNames = Static<typeof DataSourceNamesSchema>

export const SimulationJobSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last updated.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the simulation job.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SimulationJobStatusSchema,
        Type.Any({ description: 'The status of the simulation job.' }),
      ]),
    ),
    simulationApplicationNames: Type.Optional(
      Type.Intersect([
        SimulationApplicationNamesSchema,
        Type.Any({ description: 'A list of simulation job simulation application names.' }),
      ]),
    ),
    robotApplicationNames: Type.Optional(
      Type.Intersect([
        RobotApplicationNamesSchema,
        Type.Any({ description: 'A list of simulation job robot application names.' }),
      ]),
    ),
    dataSourceNames: Type.Optional(
      Type.Intersect([
        DataSourceNamesSchema,
        Type.Any({ description: 'The names of the data sources.' }),
      ]),
    ),
    computeType: Type.Optional(
      Type.Intersect([
        ComputeTypeSchema,
        Type.Any({ description: 'The compute type for the simulation job summary.' }),
      ]),
    ),
  },
  { ref: 'SimulationJobSummary', description: 'Summary information for a simulation job.' },
)

export type SimulationJobSummary = Static<typeof SimulationJobSummarySchema>

export const SimulationJobSummariesSchema = Type.Array(SimulationJobSummarySchema, {
  ref: 'SimulationJobSummaries',
  minItems: 0,
  maxItems: 100,
})

export type SimulationJobSummaries = Static<typeof SimulationJobSummariesSchema>

export const DescribeSimulationJobBatchResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the batch.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SimulationJobBatchStatusSchema,
        Type.Any({
          description:
            '<p>The status of the batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job batch was last updated.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job batch was created.',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    batchPolicy: Type.Optional(
      Type.Intersect([BatchPolicySchema, Type.Any({ description: 'The batch policy.' })]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        SimulationJobBatchErrorCodeSchema,
        Type.Any({ description: 'The failure code of the simulation job batch.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The reason the simulation job batch failed.' }),
      ]),
    ),
    failedRequests: Type.Optional(
      Type.Intersect([
        FailedCreateSimulationJobRequestsSchema,
        Type.Any({
          description:
            'A list of failed create simulation job requests. The request failed to be created into a simulation job. Failed requests do not have a simulation job ID. ',
        }),
      ]),
    ),
    pendingRequests: Type.Optional(
      Type.Intersect([
        CreateSimulationJobRequestsSchema,
        Type.Any({
          description:
            'A list of pending simulation job requests. These requests have not yet been created into simulation jobs.',
        }),
      ]),
    ),
    createdRequests: Type.Optional(
      Type.Intersect([
        SimulationJobSummariesSchema,
        Type.Any({ description: 'A list of created simulation job summaries.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the simulation job batch.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSimulationJobBatchResponse' },
)

export type DescribeSimulationJobBatchResponse = Static<
  typeof DescribeSimulationJobBatchResponseSchema
>

export const JsonSchema = Type.String({
  ref: 'Json',
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 262144,
})

export type Json = Static<typeof JsonSchema>

export const DescribeWorldResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the world.' }),
      ]),
    ),
    generationJob: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (arn) of the world generation job that generated the world.',
        }),
      ]),
    ),
    template: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The world template.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the world was created.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the world.',
        }),
      ]),
    ),
    worldDescriptionBody: Type.Optional(
      Type.Intersect([
        JsonSchema,
        Type.Any({
          description:
            'Returns the JSON formatted string that describes the contents of your world.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorldResponse' },
)

export type DescribeWorldResponse = Static<typeof DescribeWorldResponseSchema>

export const DescribeWorldExportJobResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the world export job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        WorldExportJobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> and <code>failureReason</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world export job was created.',
        }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        WorldExportJobErrorCodeSchema,
        Type.Any({
          description:
            '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The reason why the world export job failed.' }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    worlds: Type.Optional(
      Type.Intersect([
        ArnsSchema,
        Type.Any({
          description:
            'A list of Amazon Resource Names (arns) that correspond to worlds to be exported.',
        }),
      ]),
    ),
    outputLocation: Type.Optional(OutputLocationSchema),
    iamRole: Type.Optional(
      Type.Intersect([
        IamRoleSchema,
        Type.Any({
          description:
            'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the world export job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorldExportJobResponse' },
)

export type DescribeWorldExportJobResponse = Static<typeof DescribeWorldExportJobResponseSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const WorldFailureSchema = Type.Object(
  {
    failureCode: Type.Optional(
      Type.Intersect([
        WorldGenerationJobErrorCodeSchema,
        Type.Any({
          description:
            '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
        }),
      ]),
    ),
    sampleFailureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The sample reason why the world failed. World errors are aggregated. A sample is used as the <code>sampleFailureReason</code>. ',
        }),
      ]),
    ),
    failureCount: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of failed worlds.' })]),
    ),
  },
  { ref: 'WorldFailure', description: 'Information about a failed world.' },
)

export type WorldFailure = Static<typeof WorldFailureSchema>

export const WorldFailuresSchema = Type.Array(WorldFailureSchema, {
  ref: 'WorldFailures',
  minItems: 0,
  maxItems: 100,
})

export type WorldFailures = Static<typeof WorldFailuresSchema>

export const FailureSummarySchema = Type.Object(
  {
    totalFailureCount: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The total number of failures.' })]),
    ),
    failures: Type.Optional(
      Type.Intersect([WorldFailuresSchema, Type.Any({ description: 'The worlds that failed.' })]),
    ),
  },
  { ref: 'FailureSummary', description: 'Information about worlds that failed.' },
)

export type FailureSummary = Static<typeof FailureSummarySchema>

export const FinishedWorldsSummarySchema = Type.Object(
  {
    finishedCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The total number of finished worlds.' }),
      ]),
    ),
    succeededWorlds: Type.Optional(
      Type.Intersect([ArnsSchema, Type.Any({ description: 'A list of worlds that succeeded.' })]),
    ),
    failureSummary: Type.Optional(
      Type.Intersect([
        FailureSummarySchema,
        Type.Any({ description: 'Information about worlds that failed.' }),
      ]),
    ),
  },
  { ref: 'FinishedWorldsSummary', description: 'Information about worlds that finished.' },
)

export type FinishedWorldsSummary = Static<typeof FinishedWorldsSummarySchema>

export const DescribeWorldGenerationJobResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the world generation job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        WorldGenerationJobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the world generation job:</p> <dl> <dt>Pending</dt> <dd> <p>The world generation job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generation job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generation job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generation job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generation job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generation job is being cancelled.</p> </dd> </dl>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world generation job was created.',
        }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        WorldGenerationJobErrorCodeSchema,
        Type.Any({
          description:
            '<p>The failure code of the world generation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The reason why the world generation job failed.' }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    template: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the world template.' }),
      ]),
    ),
    worldCount: Type.Optional(
      Type.Intersect([
        WorldCountSchema,
        Type.Any({ description: 'Information about the world count.' }),
      ]),
    ),
    finishedWorldsSummary: Type.Optional(
      Type.Intersect([
        FinishedWorldsSummarySchema,
        Type.Any({ description: 'Summary information about finished worlds.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the world generation job.',
        }),
      ]),
    ),
    worldTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the generated worlds.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWorldGenerationJobResponse' },
)

export type DescribeWorldGenerationJobResponse = Static<
  typeof DescribeWorldGenerationJobResponseSchema
>

export const DescribeWorldTemplateResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the world template.' }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the world template.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world template was created.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world template was last updated.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the world template.',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: "The version of the world template that you're using." }),
      ]),
    ),
  },
  { ref: 'DescribeWorldTemplateResponse' },
)

export type DescribeWorldTemplateResponse = Static<typeof DescribeWorldTemplateResponseSchema>

export const GetWorldTemplateBodyResponseSchema = Type.Object(
  {
    templateBody: Type.Optional(
      Type.Intersect([JsonSchema, Type.Any({ description: 'The world template body.' })]),
    ),
  },
  { ref: 'GetWorldTemplateBodyResponse' },
)

export type GetWorldTemplateBodyResponse = Static<typeof GetWorldTemplateBodyResponseSchema>

export const DeploymentJobSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
      ]),
    ),
    fleet: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the deployment job.' }),
      ]),
    ),
    deploymentApplicationConfigs: Type.Optional(
      Type.Intersect([
        DeploymentApplicationConfigsSchema,
        Type.Any({ description: 'The deployment application configuration.' }),
      ]),
    ),
    deploymentConfig: Type.Optional(
      Type.Intersect([
        DeploymentConfigSchema,
        Type.Any({ description: 'The deployment configuration.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'A short description of the reason why the deployment job failed.',
        }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        DeploymentJobErrorCodeSchema,
        Type.Any({ description: 'The deployment job failure code.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the deployment job was created.',
        }),
      ]),
    ),
  },
  { ref: 'DeploymentJob', description: 'Information about a deployment job.' },
)

export type DeploymentJob = Static<typeof DeploymentJobSchema>

export const DeploymentJobsSchema = Type.Array(DeploymentJobSchema, {
  ref: 'DeploymentJobs',
  minItems: 0,
  maxItems: 200,
})

export type DeploymentJobs = Static<typeof DeploymentJobsSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '[a-zA-Z0-9_.\\-\\/+=]*',
  minLength: 1,
  maxLength: 2048,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListDeploymentJobsResponseSchema = Type.Object(
  {
    deploymentJobs: Type.Optional(
      Type.Intersect([
        DeploymentJobsSchema,
        Type.Any({
          description: 'A list of deployment jobs that meet the criteria of the request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListDeploymentJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeploymentJobsResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type ListDeploymentJobsResponse = Static<typeof ListDeploymentJobsResponseSchema>

export const FilterValuesSchema = Type.Array(NameSchema, {
  ref: 'FilterValues',
  minItems: 1,
  maxItems: 1,
})

export type FilterValues = Static<typeof FilterValuesSchema>

export const FilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the filter.' })]),
    ),
    values: Type.Optional(
      Type.Intersect([FilterValuesSchema, Type.Any({ description: 'A list of values.' })]),
    ),
  },
  { ref: 'Filter', description: 'Information about a filter.' },
)

export type Filter = Static<typeof FilterSchema>

export const FleetSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the fleet.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the fleet was created.',
        }),
      ]),
    ),
    lastDeploymentStatus: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the last fleet deployment.' }),
      ]),
    ),
    lastDeploymentJob: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the last deployment job.' }),
      ]),
    ),
    lastDeploymentTime: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({ description: 'The time of the last deployment.' }),
      ]),
    ),
  },
  { ref: 'Fleet', description: 'Information about a fleet.' },
)

export type Fleet = Static<typeof FleetSchema>

export const FleetsSchema = Type.Array(FleetSchema, { ref: 'Fleets', minItems: 0, maxItems: 200 })

export type Fleets = Static<typeof FleetsSchema>

export const ListFleetsResponseSchema = Type.Object(
  {
    fleetDetails: Type.Optional(
      Type.Intersect([
        FleetsSchema,
        Type.Any({ description: 'A list of fleet details meeting the request criteria.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListFleets</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  {
    ref: 'ListFleetsResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type ListFleetsResponse = Static<typeof ListFleetsResponseSchema>

export const RobotApplicationSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the robot application.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the robot application.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the robot application was last updated.',
        }),
      ]),
    ),
    robotSoftwareSuite: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteSchema,
        Type.Any({ description: 'Information about a robot software suite (ROS distribution).' }),
      ]),
    ),
  },
  { ref: 'RobotApplicationSummary', description: 'Summary information for a robot application.' },
)

export type RobotApplicationSummary = Static<typeof RobotApplicationSummarySchema>

export const RobotApplicationSummariesSchema = Type.Array(RobotApplicationSummarySchema, {
  ref: 'RobotApplicationSummaries',
  minItems: 0,
  maxItems: 100,
})

export type RobotApplicationSummaries = Static<typeof RobotApplicationSummariesSchema>

export const ListRobotApplicationsResponseSchema = Type.Object(
  {
    robotApplicationSummaries: Type.Optional(
      Type.Intersect([
        RobotApplicationSummariesSchema,
        Type.Any({
          description:
            'A list of robot application summaries that meet the criteria of the request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  { ref: 'ListRobotApplicationsResponse' },
)

export type ListRobotApplicationsResponse = Static<typeof ListRobotApplicationsResponseSchema>

export const ListRobotsResponseSchema = Type.Object(
  {
    robots: Type.Optional(
      Type.Intersect([
        RobotsSchema,
        Type.Any({ description: 'A list of robots that meet the criteria of the request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobots</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  {
    ref: 'ListRobotsResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type ListRobotsResponse = Static<typeof ListRobotsResponseSchema>

export const SimulationApplicationSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the simulation application.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the simulation application.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the simulation application.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        }),
      ]),
    ),
    robotSoftwareSuite: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteSchema,
        Type.Any({ description: 'Information about a robot software suite (ROS distribution).' }),
      ]),
    ),
    simulationSoftwareSuite: Type.Optional(
      Type.Intersect([
        SimulationSoftwareSuiteSchema,
        Type.Any({ description: 'Information about a simulation software suite.' }),
      ]),
    ),
  },
  {
    ref: 'SimulationApplicationSummary',
    description: 'Summary information for a simulation application.',
  },
)

export type SimulationApplicationSummary = Static<typeof SimulationApplicationSummarySchema>

export const SimulationApplicationSummariesSchema = Type.Array(SimulationApplicationSummarySchema, {
  ref: 'SimulationApplicationSummaries',
  minItems: 0,
  maxItems: 100,
})

export type SimulationApplicationSummaries = Static<typeof SimulationApplicationSummariesSchema>

export const ListSimulationApplicationsResponseSchema = Type.Object(
  {
    simulationApplicationSummaries: Type.Optional(
      Type.Intersect([
        SimulationApplicationSummariesSchema,
        Type.Any({
          description:
            'A list of simulation application summaries that meet the criteria of the request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  { ref: 'ListSimulationApplicationsResponse' },
)

export type ListSimulationApplicationsResponse = Static<
  typeof ListSimulationApplicationsResponseSchema
>

export const SimulationJobBatchSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the batch.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job batch was last updated.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job batch was created.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SimulationJobBatchStatusSchema,
        Type.Any({
          description:
            '<p>The status of the simulation job batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
        }),
      ]),
    ),
    failedRequestCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of failed simulation job requests.' }),
      ]),
    ),
    pendingRequestCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of pending simulation job requests.' }),
      ]),
    ),
    createdRequestCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of created simulation job requests.' }),
      ]),
    ),
  },
  { ref: 'SimulationJobBatchSummary', description: 'Information about a simulation job batch.' },
)

export type SimulationJobBatchSummary = Static<typeof SimulationJobBatchSummarySchema>

export const SimulationJobBatchSummariesSchema = Type.Array(SimulationJobBatchSummarySchema, {
  ref: 'SimulationJobBatchSummaries',
})

export type SimulationJobBatchSummaries = Static<typeof SimulationJobBatchSummariesSchema>

export const ListSimulationJobBatchesResponseSchema = Type.Object(
  {
    simulationJobBatchSummaries: Type.Optional(
      Type.Intersect([
        SimulationJobBatchSummariesSchema,
        Type.Any({ description: 'A list of simulation job batch summaries.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  { ref: 'ListSimulationJobBatchesResponse' },
)

export type ListSimulationJobBatchesResponse = Static<typeof ListSimulationJobBatchesResponseSchema>

export const ListSimulationJobsResponseSchema = Type.Object(
  {
    simulationJobSummaries: Type.Intersect([
      SimulationJobSummariesSchema,
      Type.Any({
        description: 'A list of simulation job summaries that meet the criteria of the request.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  { ref: 'ListSimulationJobsResponse' },
)

export type ListSimulationJobsResponse = Static<typeof ListSimulationJobsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The list of all tags added to the specified resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const WorldExportJobSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the world export job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        WorldExportJobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world export job was created.',
        }),
      ]),
    ),
    worlds: Type.Optional(
      Type.Intersect([ArnsSchema, Type.Any({ description: 'A list of worlds.' })]),
    ),
    outputLocation: Type.Optional(OutputLocationSchema),
  },
  { ref: 'WorldExportJobSummary', description: 'Information about a world export job.' },
)

export type WorldExportJobSummary = Static<typeof WorldExportJobSummarySchema>

export const WorldExportJobSummariesSchema = Type.Array(WorldExportJobSummarySchema, {
  ref: 'WorldExportJobSummaries',
  minItems: 0,
  maxItems: 100,
})

export type WorldExportJobSummaries = Static<typeof WorldExportJobSummariesSchema>

export const ListWorldExportJobsResponseSchema = Type.Object(
  {
    worldExportJobSummaries: Type.Intersect([
      WorldExportJobSummariesSchema,
      Type.Any({ description: 'Summary information for world export jobs.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  { ref: 'ListWorldExportJobsResponse' },
)

export type ListWorldExportJobsResponse = Static<typeof ListWorldExportJobsResponseSchema>

export const WorldGenerationJobSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the world generator job.' }),
      ]),
    ),
    template: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the world template.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world generator job was created.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        WorldGenerationJobStatusSchema,
        Type.Any({
          description:
            '<p>The status of the world generator job:</p> <dl> <dt>Pending</dt> <dd> <p>The world generator job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generator job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generator job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generator job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generator job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generator job is being cancelled.</p> </dd> </dl>',
        }),
      ]),
    ),
    worldCount: Type.Optional(
      Type.Intersect([
        WorldCountSchema,
        Type.Any({ description: 'Information about the world count.' }),
      ]),
    ),
    succeededWorldCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of worlds that were generated.' }),
      ]),
    ),
    failedWorldCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of worlds that failed.' }),
      ]),
    ),
  },
  { ref: 'WorldGenerationJobSummary', description: 'Information about a world generator job.' },
)

export type WorldGenerationJobSummary = Static<typeof WorldGenerationJobSummarySchema>

export const WorldGenerationJobSummariesSchema = Type.Array(WorldGenerationJobSummarySchema, {
  ref: 'WorldGenerationJobSummaries',
  minItems: 0,
  maxItems: 100,
})

export type WorldGenerationJobSummaries = Static<typeof WorldGenerationJobSummariesSchema>

export const ListWorldGenerationJobsResponseSchema = Type.Object(
  {
    worldGenerationJobSummaries: Type.Intersect([
      WorldGenerationJobSummariesSchema,
      Type.Any({ description: 'Summary information for world generator jobs.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGeneratorJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  { ref: 'ListWorldGenerationJobsResponse' },
)

export type ListWorldGenerationJobsResponse = Static<typeof ListWorldGenerationJobsResponseSchema>

export const TemplateSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the template.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the template was created.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the template was last updated.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([TemplateNameSchema, Type.Any({ description: 'The name of the template.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: "The version of the template that you're using." }),
      ]),
    ),
  },
  { ref: 'TemplateSummary', description: 'Summary information for a template.' },
)

export type TemplateSummary = Static<typeof TemplateSummarySchema>

export const TemplateSummariesSchema = Type.Array(TemplateSummarySchema, {
  ref: 'TemplateSummaries',
})

export type TemplateSummaries = Static<typeof TemplateSummariesSchema>

export const ListWorldTemplatesResponseSchema = Type.Object(
  {
    templateSummaries: Type.Optional(
      Type.Intersect([
        TemplateSummariesSchema,
        Type.Any({ description: 'Summary information for templates.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  { ref: 'ListWorldTemplatesResponse' },
)

export type ListWorldTemplatesResponse = Static<typeof ListWorldTemplatesResponseSchema>

export const WorldSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the world.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the world was created.',
        }),
      ]),
    ),
    generationJob: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the world generation job.' }),
      ]),
    ),
    template: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the world template.' }),
      ]),
    ),
  },
  { ref: 'WorldSummary', description: 'Information about a world.' },
)

export type WorldSummary = Static<typeof WorldSummarySchema>

export const WorldSummariesSchema = Type.Array(WorldSummarySchema, { ref: 'WorldSummaries' })

export type WorldSummaries = Static<typeof WorldSummariesSchema>

export const ListWorldsResponseSchema = Type.Object(
  {
    worldSummaries: Type.Optional(
      Type.Intersect([
        WorldSummariesSchema,
        Type.Any({ description: 'Summary information for worlds.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
  },
  { ref: 'ListWorldsResponse' },
)

export type ListWorldsResponse = Static<typeof ListWorldsResponseSchema>

export const RegisterRobotResponseSchema = Type.Object(
  {
    fleet: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the fleet that the robot will join.',
        }),
      ]),
    ),
    robot: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'Information about the robot registration.' }),
      ]),
    ),
  },
  {
    ref: 'RegisterRobotResponse',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type RegisterRobotResponse = Static<typeof RegisterRobotResponseSchema>

export const RestartSimulationJobResponseSchema = Type.Object(
  {},
  { ref: 'RestartSimulationJobResponse' },
)

export type RestartSimulationJobResponse = Static<typeof RestartSimulationJobResponseSchema>

export const StartSimulationJobBatchResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the batch.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SimulationJobBatchStatusSchema,
        Type.Any({
          description:
            '<p>The status of the simulation job batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation job batch was created.',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    batchPolicy: Type.Optional(
      Type.Intersect([BatchPolicySchema, Type.Any({ description: 'The batch policy.' })]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        SimulationJobBatchErrorCodeSchema,
        Type.Any({ description: 'The failure code if the simulation job batch failed.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The reason the simulation job batch failed.' }),
      ]),
    ),
    failedRequests: Type.Optional(
      Type.Intersect([
        FailedCreateSimulationJobRequestsSchema,
        Type.Any({
          description:
            'A list of failed simulation job requests. The request failed to be created into a simulation job. Failed requests do not have a simulation job ID. ',
        }),
      ]),
    ),
    pendingRequests: Type.Optional(
      Type.Intersect([
        CreateSimulationJobRequestsSchema,
        Type.Any({
          description:
            'A list of pending simulation job requests. These requests have not yet been created into simulation jobs.',
        }),
      ]),
    ),
    createdRequests: Type.Optional(
      Type.Intersect([
        SimulationJobSummariesSchema,
        Type.Any({ description: 'A list of created simulation job request summaries.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the deployment job batch.',
        }),
      ]),
    ),
  },
  { ref: 'StartSimulationJobBatchResponse' },
)

export type StartSimulationJobBatchResponse = Static<typeof StartSimulationJobBatchResponseSchema>

export const SyncDeploymentJobResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the synchronization request.' }),
      ]),
    ),
    fleet: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the synchronization job.' }),
      ]),
    ),
    deploymentConfig: Type.Optional(
      Type.Intersect([
        DeploymentConfigSchema,
        Type.Any({ description: 'Information about the deployment configuration.' }),
      ]),
    ),
    deploymentApplicationConfigs: Type.Optional(
      Type.Intersect([
        DeploymentApplicationConfigsSchema,
        Type.Any({ description: 'Information about the deployment application configurations.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The failure reason if the job fails.' }),
      ]),
    ),
    failureCode: Type.Optional(
      Type.Intersect([
        DeploymentJobErrorCodeSchema,
        Type.Any({
          description:
            '<p>The failure code if the job fails:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the fleet was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'SyncDeploymentJobResponse',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type SyncDeploymentJobResponse = Static<typeof SyncDeploymentJobResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '[a-zA-Z0-9 _.\\-\\/+=:]*',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateRobotApplicationResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the updated robot application.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the robot application.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the robot application.' }),
      ]),
    ),
    sources: Type.Optional(
      Type.Intersect([
        SourcesSchema,
        Type.Any({ description: 'The sources of the robot application.' }),
      ]),
    ),
    robotSoftwareSuite: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteSchema,
        Type.Any({
          description: 'The robot software suite (ROS distribution) used by the robot application.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the robot application was last updated.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision id of the robot application.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description: 'The object that contains the Docker image URI for your robot application.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRobotApplicationResponse' },
)

export type UpdateRobotApplicationResponse = Static<typeof UpdateRobotApplicationResponseSchema>

export const UpdateSimulationApplicationResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the updated simulation application.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the simulation application.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the robot application.' }),
      ]),
    ),
    sources: Type.Optional(
      Type.Intersect([
        SourcesSchema,
        Type.Any({ description: 'The sources of the simulation application.' }),
      ]),
    ),
    simulationSoftwareSuite: Type.Optional(
      Type.Intersect([
        SimulationSoftwareSuiteSchema,
        Type.Any({
          description: 'The simulation software suite used by the simulation application.',
        }),
      ]),
    ),
    robotSoftwareSuite: Type.Optional(
      Type.Intersect([
        RobotSoftwareSuiteSchema,
        Type.Any({ description: 'Information about the robot software suite (ROS distribution).' }),
      ]),
    ),
    renderingEngine: Type.Optional(
      Type.Intersect([
        RenderingEngineSchema,
        Type.Any({ description: 'The rendering engine for the simulation application.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision id of the simulation application.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'The object that contains the Docker image URI used for your simulation application.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSimulationApplicationResponse' },
)

export type UpdateSimulationApplicationResponse = Static<
  typeof UpdateSimulationApplicationResponseSchema
>

export const UpdateWorldTemplateResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the world template.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the world template.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world template was created.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the world template was last updated.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateWorldTemplateResponse' },
)

export type UpdateWorldTemplateResponse = Static<typeof UpdateWorldTemplateResponseSchema>

export const BatchDeleteWorldsRequestSchema = Type.Object(
  {
    worlds: Type.Intersect([
      ArnsSchema,
      Type.Any({
        description: 'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
      }),
    ]),
  },
  { ref: 'BatchDeleteWorldsRequest' },
)

export type BatchDeleteWorldsRequest = Static<typeof BatchDeleteWorldsRequestSchema>

export const BatchDescribeSimulationJobRequestSchema = Type.Object(
  {
    jobs: Type.Intersect([
      ArnsSchema,
      Type.Any({
        description: 'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
      }),
    ]),
  },
  { ref: 'BatchDescribeSimulationJobRequest' },
)

export type BatchDescribeSimulationJobRequest = Static<
  typeof BatchDescribeSimulationJobRequestSchema
>

export const CancelDeploymentJobRequestSchema = Type.Object(
  {
    job: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The deployment job ARN to cancel.' }),
    ]),
  },
  {
    ref: 'CancelDeploymentJobRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type CancelDeploymentJobRequest = Static<typeof CancelDeploymentJobRequestSchema>

export const CancelSimulationJobBatchRequestSchema = Type.Object(
  {
    batch: Type.Intersect([ArnSchema, Type.Any({ description: 'The id of the batch to cancel.' })]),
  },
  { ref: 'CancelSimulationJobBatchRequest' },
)

export type CancelSimulationJobBatchRequest = Static<typeof CancelSimulationJobBatchRequestSchema>

export const CancelSimulationJobRequestSchema = Type.Object(
  {
    job: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The simulation job ARN to cancel.' }),
    ]),
  },
  { ref: 'CancelSimulationJobRequest' },
)

export type CancelSimulationJobRequest = Static<typeof CancelSimulationJobRequestSchema>

export const CancelWorldExportJobRequestSchema = Type.Object(
  {
    job: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (arn) of the world export job to cancel.',
      }),
    ]),
  },
  { ref: 'CancelWorldExportJobRequest' },
)

export type CancelWorldExportJobRequest = Static<typeof CancelWorldExportJobRequestSchema>

export const CancelWorldGenerationJobRequestSchema = Type.Object(
  {
    job: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (arn) of the world generator job to cancel.',
      }),
    ]),
  },
  { ref: 'CancelWorldGenerationJobRequest' },
)

export type CancelWorldGenerationJobRequest = Static<typeof CancelWorldGenerationJobRequestSchema>

export const CreateDeploymentJobRequestSchema = Type.Object(
  {
    deploymentConfig: Type.Optional(
      Type.Intersect([
        DeploymentConfigSchema,
        Type.Any({ description: 'The requested deployment configuration.' }),
      ]),
    ),
    clientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
    fleet: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet to deploy.' }),
    ]),
    deploymentApplicationConfigs: Type.Intersect([
      DeploymentApplicationConfigsSchema,
      Type.Any({ description: 'The deployment application configuration.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the deployment job.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentJobRequest',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type CreateDeploymentJobRequest = Static<typeof CreateDeploymentJobRequestSchema>

export const CreateFleetRequestSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the fleet.' })]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the fleet.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateFleetRequest',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type CreateFleetRequest = Static<typeof CreateFleetRequestSchema>

export const SourceConfigsSchema = Type.Array(SourceConfigSchema, { ref: 'SourceConfigs' })

export type SourceConfigs = Static<typeof SourceConfigsSchema>

export const CreateRobotApplicationRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the robot application.' }),
    ]),
    sources: Type.Optional(
      Type.Intersect([
        SourceConfigsSchema,
        Type.Any({ description: 'The sources of the robot application.' }),
      ]),
    ),
    robotSoftwareSuite: Type.Intersect([
      RobotSoftwareSuiteSchema,
      Type.Any({
        description: 'The robot software suite (ROS distribuition) used by the robot application.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the robot application.',
        }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'The object that contains that URI of the Docker image that you use for your robot application.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRobotApplicationRequest' },
)

export type CreateRobotApplicationRequest = Static<typeof CreateRobotApplicationRequestSchema>

export const S3EtagsSchema = Type.Array(S3EtagSchema, { ref: 'S3Etags' })

export type S3Etags = Static<typeof S3EtagsSchema>

export const CreateRobotApplicationVersionRequestSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The application information for the robot application.' }),
    ]),
    currentRevisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        }),
      ]),
    ),
    s3Etags: Type.Optional(
      Type.Intersect([
        S3EtagsSchema,
        Type.Any({
          description:
            'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
        }),
      ]),
    ),
    imageDigest: Type.Optional(
      Type.Intersect([
        ImageDigestSchema,
        Type.Any({
          description:
            'A SHA256 identifier for the Docker image that you use for your robot application.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRobotApplicationVersionRequest' },
)

export type CreateRobotApplicationVersionRequest = Static<
  typeof CreateRobotApplicationVersionRequestSchema
>

export const CreateRobotRequestSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name for the robot.' })]),
    architecture: Type.Intersect([
      ArchitectureSchema,
      Type.Any({ description: 'The target architecture of the robot.' }),
    ]),
    greengrassGroupId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The Greengrass group id.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the robot.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateRobotRequest',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type CreateRobotRequest = Static<typeof CreateRobotRequestSchema>

export const CreateSimulationApplicationRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the simulation application.' }),
    ]),
    sources: Type.Optional(
      Type.Intersect([
        SourceConfigsSchema,
        Type.Any({ description: 'The sources of the simulation application.' }),
      ]),
    ),
    simulationSoftwareSuite: Type.Intersect([
      SimulationSoftwareSuiteSchema,
      Type.Any({
        description: 'The simulation software suite used by the simulation application.',
      }),
    ]),
    robotSoftwareSuite: Type.Intersect([
      RobotSoftwareSuiteSchema,
      Type.Any({
        description:
          'The robot software suite (ROS distribution) used by the simulation application.',
      }),
    ]),
    renderingEngine: Type.Optional(
      Type.Intersect([
        RenderingEngineSchema,
        Type.Any({ description: 'The rendering engine for the simulation application.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the simulation application.',
        }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'The object that contains the Docker image URI used to create your simulation application.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSimulationApplicationRequest' },
)

export type CreateSimulationApplicationRequest = Static<
  typeof CreateSimulationApplicationRequestSchema
>

export const CreateSimulationApplicationVersionRequestSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The application information for the simulation application.' }),
    ]),
    currentRevisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        }),
      ]),
    ),
    s3Etags: Type.Optional(
      Type.Intersect([
        S3EtagsSchema,
        Type.Any({
          description:
            'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
        }),
      ]),
    ),
    imageDigest: Type.Optional(
      Type.Intersect([
        ImageDigestSchema,
        Type.Any({
          description:
            'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSimulationApplicationVersionRequest' },
)

export type CreateSimulationApplicationVersionRequest = Static<
  typeof CreateSimulationApplicationVersionRequestSchema
>

export const CreateSimulationJobRequestSchema = Type.Object(
  {
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    outputLocation: Type.Optional(
      Type.Intersect([
        OutputLocationSchema,
        Type.Any({ description: 'Location for output files generated by the simulation job.' }),
      ]),
    ),
    loggingConfig: Type.Optional(
      Type.Intersect([
        LoggingConfigSchema,
        Type.Any({ description: 'The logging configuration.' }),
      ]),
    ),
    maxJobDurationInSeconds: Type.Intersect([
      JobDurationSchema,
      Type.Any({
        description:
          'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
      }),
    ]),
    iamRole: Type.Intersect([
      IamRoleSchema,
      Type.Any({
        description:
          'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
      }),
    ]),
    failureBehavior: Type.Optional(
      Type.Intersect([
        FailureBehaviorSchema,
        Type.Any({
          description:
            '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
        }),
      ]),
    ),
    robotApplications: Type.Optional(
      Type.Intersect([
        RobotApplicationConfigsSchema,
        Type.Any({ description: 'The robot application to use in the simulation job.' }),
      ]),
    ),
    simulationApplications: Type.Optional(
      Type.Intersect([
        SimulationApplicationConfigsSchema,
        Type.Any({ description: 'The simulation application to use in the simulation job.' }),
      ]),
    ),
    dataSources: Type.Optional(
      Type.Intersect([
        DataSourceConfigsSchema,
        Type.Any({
          description:
            '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the simulation job.',
        }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VPCConfigSchema,
        Type.Any({
          description:
            'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and one subnet ID. ',
        }),
      ]),
    ),
    compute: Type.Optional(
      Type.Intersect([
        ComputeSchema,
        Type.Any({ description: 'Compute information for the simulation job.' }),
      ]),
    ),
  },
  { ref: 'CreateSimulationJobRequest' },
)

export type CreateSimulationJobRequest = Static<typeof CreateSimulationJobRequestSchema>

export const CreateWorldExportJobRequestSchema = Type.Object(
  {
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    worlds: Type.Intersect([
      ArnsSchema,
      Type.Any({
        description: 'A list of Amazon Resource Names (arns) that correspond to worlds to export.',
      }),
    ]),
    outputLocation: OutputLocationSchema,
    iamRole: Type.Intersect([
      IamRoleSchema,
      Type.Any({
        description:
          'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the world export job.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorldExportJobRequest' },
)

export type CreateWorldExportJobRequest = Static<typeof CreateWorldExportJobRequestSchema>

export const CreateWorldGenerationJobRequestSchema = Type.Object(
  {
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    template: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
      }),
    ]),
    worldCount: Type.Intersect([
      WorldCountSchema,
      Type.Any({ description: 'Information about the world count.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the world generator job.',
        }),
      ]),
    ),
    worldTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the generated worlds.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorldGenerationJobRequest' },
)

export type CreateWorldGenerationJobRequest = Static<typeof CreateWorldGenerationJobRequestSchema>

export const TemplateLocationSchema = Type.Object(
  {
    s3Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: 'The Amazon S3 bucket name.' }),
    ]),
    s3Key: Type.Intersect([
      S3KeySchema,
      Type.Any({ description: 'The list of S3 keys identifying the data source files.' }),
    ]),
  },
  { ref: 'TemplateLocation', description: 'Information about a template location.' },
)

export type TemplateLocation = Static<typeof TemplateLocationSchema>

export const CreateWorldTemplateRequestSchema = Type.Object(
  {
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the world template.' }),
      ]),
    ),
    templateBody: Type.Optional(
      Type.Intersect([JsonSchema, Type.Any({ description: 'The world template body.' })]),
    ),
    templateLocation: Type.Optional(
      Type.Intersect([
        TemplateLocationSchema,
        Type.Any({ description: 'The location of the world template.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the world template.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorldTemplateRequest' },
)

export type CreateWorldTemplateRequest = Static<typeof CreateWorldTemplateRequestSchema>

export const DeleteFleetRequestSchema = Type.Object(
  {
    fleet: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ]),
  },
  {
    ref: 'DeleteFleetRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DeleteFleetRequest = Static<typeof DeleteFleetRequestSchema>

export const DeleteRobotApplicationRequestSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the the robot application.' }),
    ]),
    applicationVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the robot application to delete.' }),
      ]),
    ),
  },
  { ref: 'DeleteRobotApplicationRequest' },
)

export type DeleteRobotApplicationRequest = Static<typeof DeleteRobotApplicationRequestSchema>

export const DeleteRobotRequestSchema = Type.Object(
  {
    robot: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
    ]),
  },
  {
    ref: 'DeleteRobotRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DeleteRobotRequest = Static<typeof DeleteRobotRequestSchema>

export const DeleteSimulationApplicationRequestSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The application information for the simulation application to delete.',
      }),
    ]),
    applicationVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the simulation application to delete.' }),
      ]),
    ),
  },
  { ref: 'DeleteSimulationApplicationRequest' },
)

export type DeleteSimulationApplicationRequest = Static<
  typeof DeleteSimulationApplicationRequestSchema
>

export const DeleteWorldTemplateRequestSchema = Type.Object(
  {
    template: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (arn) of the world template you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteWorldTemplateRequest' },
)

export type DeleteWorldTemplateRequest = Static<typeof DeleteWorldTemplateRequestSchema>

export const DeregisterRobotRequestSchema = Type.Object(
  {
    fleet: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ]),
    robot: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
    ]),
  },
  {
    ref: 'DeregisterRobotRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DeregisterRobotRequest = Static<typeof DeregisterRobotRequestSchema>

export const DescribeDeploymentJobRequestSchema = Type.Object(
  {
    job: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
    ]),
  },
  {
    ref: 'DescribeDeploymentJobRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DescribeDeploymentJobRequest = Static<typeof DescribeDeploymentJobRequestSchema>

export const DescribeFleetRequestSchema = Type.Object(
  {
    fleet: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ]),
  },
  {
    ref: 'DescribeFleetRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DescribeFleetRequest = Static<typeof DescribeFleetRequestSchema>

export const DescribeRobotApplicationRequestSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
    ]),
    applicationVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the robot application to describe.' }),
      ]),
    ),
  },
  { ref: 'DescribeRobotApplicationRequest' },
)

export type DescribeRobotApplicationRequest = Static<typeof DescribeRobotApplicationRequestSchema>

export const DescribeRobotRequestSchema = Type.Object(
  {
    robot: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot to be described.' }),
    ]),
  },
  {
    ref: 'DescribeRobotRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type DescribeRobotRequest = Static<typeof DescribeRobotRequestSchema>

export const DescribeSimulationApplicationRequestSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The application information for the simulation application.' }),
    ]),
    applicationVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the simulation application to describe.' }),
      ]),
    ),
  },
  { ref: 'DescribeSimulationApplicationRequest' },
)

export type DescribeSimulationApplicationRequest = Static<
  typeof DescribeSimulationApplicationRequestSchema
>

export const DescribeSimulationJobBatchRequestSchema = Type.Object(
  {
    batch: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The id of the batch to describe.' }),
    ]),
  },
  { ref: 'DescribeSimulationJobBatchRequest' },
)

export type DescribeSimulationJobBatchRequest = Static<
  typeof DescribeSimulationJobBatchRequestSchema
>

export const DescribeSimulationJobRequestSchema = Type.Object(
  {
    job: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the simulation job to be described.',
      }),
    ]),
  },
  { ref: 'DescribeSimulationJobRequest' },
)

export type DescribeSimulationJobRequest = Static<typeof DescribeSimulationJobRequestSchema>

export const DescribeWorldExportJobRequestSchema = Type.Object(
  {
    job: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (arn) of the world export job to describe.',
      }),
    ]),
  },
  { ref: 'DescribeWorldExportJobRequest' },
)

export type DescribeWorldExportJobRequest = Static<typeof DescribeWorldExportJobRequestSchema>

export const DescribeWorldGenerationJobRequestSchema = Type.Object(
  {
    job: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (arn) of the world generation job to describe.',
      }),
    ]),
  },
  { ref: 'DescribeWorldGenerationJobRequest' },
)

export type DescribeWorldGenerationJobRequest = Static<
  typeof DescribeWorldGenerationJobRequestSchema
>

export const DescribeWorldRequestSchema = Type.Object(
  {
    world: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (arn) of the world you want to describe.',
      }),
    ]),
  },
  { ref: 'DescribeWorldRequest' },
)

export type DescribeWorldRequest = Static<typeof DescribeWorldRequestSchema>

export const DescribeWorldTemplateRequestSchema = Type.Object(
  {
    template: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (arn) of the world template you want to describe.',
      }),
    ]),
  },
  { ref: 'DescribeWorldTemplateRequest' },
)

export type DescribeWorldTemplateRequest = Static<typeof DescribeWorldTemplateRequestSchema>

export const EnvironmentVariableKeySchema = Type.String({
  ref: 'EnvironmentVariableKey',
  pattern: '[A-Z_][A-Z0-9_]*',
  minLength: 1,
  maxLength: 1024,
})

export type EnvironmentVariableKey = Static<typeof EnvironmentVariableKeySchema>

export const FiltersSchema = Type.Array(FilterSchema, { ref: 'Filters', minItems: 1, maxItems: 1 })

export type Filters = Static<typeof FiltersSchema>

export const GetWorldTemplateBodyRequestSchema = Type.Object(
  {
    template: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the world template.' }),
      ]),
    ),
    generationJob: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (arn) of the world generator job.' }),
      ]),
    ),
  },
  { ref: 'GetWorldTemplateBodyRequest' },
)

export type GetWorldTemplateBodyRequest = Static<typeof GetWorldTemplateBodyRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults' })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListDeploymentJobsRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>InProgress</code> or the status <code>Pending</code>.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListDeploymentJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListDeploymentJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListDeploymentJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListDeploymentJobs</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDeploymentJobsRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type ListDeploymentJobsRequest = Static<typeof ListDeploymentJobsRequestSchema>

export const ListFleetsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "<p>If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListFleets</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. </p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListFleets</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListFleets</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListFleets</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListFleetsRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type ListFleetsRequest = Static<typeof ListFleetsRequestSchema>

export const VersionQualifierSchema = Type.String({
  ref: 'VersionQualifier',
  pattern: 'ALL',
  minLength: 1,
  maxLength: 255,
})

export type VersionQualifier = Static<typeof VersionQualifierSchema>

export const ListRobotApplicationsRequestSchema = Type.Object(
  {
    versionQualifier: Type.Optional(
      Type.Intersect([
        VersionQualifierSchema,
        Type.Any({ description: 'The version qualifier of the robot application.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListRobotApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobotApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListRobotApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListRobotApplicationsRequest' },
)

export type ListRobotApplicationsRequest = Static<typeof ListRobotApplicationsRequestSchema>

export const ListRobotsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobots</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListRobots</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobots</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListRobots</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Registered</code> or the status <code>Available</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRobotsRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type ListRobotsRequest = Static<typeof ListRobotsRequestSchema>

export const ListSimulationApplicationsRequestSchema = Type.Object(
  {
    versionQualifier: Type.Optional(
      Type.Intersect([
        VersionQualifierSchema,
        Type.Any({ description: 'The version qualifier of the simulation application.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListSimulationApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListSimulationApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListSimulationApplicationsRequest' },
)

export type ListSimulationApplicationsRequest = Static<
  typeof ListSimulationApplicationsRequestSchema
>

export const ListSimulationJobBatchesRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListSimulationJobBatches</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobBatches</code> request with the returned <code>nextToken</code> value. ',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({ description: 'Optional filters to limit results.' }),
      ]),
    ),
  },
  { ref: 'ListSimulationJobBatchesRequest' },
)

export type ListSimulationJobBatchesRequest = Static<typeof ListSimulationJobBatchesRequestSchema>

export const ListSimulationJobsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListSimulationJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListSimulationJobs</code> returns up to 1000 results and a <code>nextToken</code> value if applicable. ',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>simulationApplicationName</code> and <code>robotApplicationName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Preparing</code> or the status <code>Running</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListSimulationJobsRequest' },
)

export type ListSimulationJobsRequest = Static<typeof ListSimulationJobsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListWorldExportJobsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListWorldExportJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldExportJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldExportJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListWorldExportJobsRequest' },
)

export type ListWorldExportJobsRequest = Static<typeof ListWorldExportJobsRequestSchema>

export const ListWorldGenerationJobsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGenerationJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListWorldGeneratorJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldGeneratorJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldGeneratorJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListWorldGenerationJobsRequest' },
)

export type ListWorldGenerationJobsRequest = Static<typeof ListWorldGenerationJobsRequestSchema>

export const ListWorldTemplatesRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListWorldTemplates</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldTemplates</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldTemplates</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
      ]),
    ),
  },
  { ref: 'ListWorldTemplatesRequest' },
)

export type ListWorldTemplatesRequest = Static<typeof ListWorldTemplatesRequestSchema>

export const ListWorldsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When this parameter is used, <code>ListWorlds</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorlds</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorlds</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description: 'Optional filters to limit results. You can use <code>status</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListWorldsRequest' },
)

export type ListWorldsRequest = Static<typeof ListWorldsRequestSchema>

export const RegisterRobotRequestSchema = Type.Object(
  {
    fleet: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ]),
    robot: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
    ]),
  },
  {
    ref: 'RegisterRobotRequest',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type RegisterRobotRequest = Static<typeof RegisterRobotRequestSchema>

export const RestartSimulationJobRequestSchema = Type.Object(
  {
    job: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
    ]),
  },
  { ref: 'RestartSimulationJobRequest' },
)

export type RestartSimulationJobRequest = Static<typeof RestartSimulationJobRequestSchema>

export const StartSimulationJobBatchRequestSchema = Type.Object(
  {
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    batchPolicy: Type.Optional(
      Type.Intersect([BatchPolicySchema, Type.Any({ description: 'The batch policy.' })]),
    ),
    createSimulationJobRequests: Type.Intersect([
      CreateSimulationJobRequestsSchema,
      Type.Any({ description: 'A list of simulation job requests to create in the batch.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map that contains tag keys and tag values that are attached to the deployment job batch.',
        }),
      ]),
    ),
  },
  { ref: 'StartSimulationJobBatchRequest' },
)

export type StartSimulationJobBatchRequest = Static<typeof StartSimulationJobBatchRequestSchema>

export const SyncDeploymentJobRequestSchema = Type.Object(
  {
    clientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
    fleet: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The target fleet for the synchronization.' }),
    ]),
  },
  {
    ref: 'SyncDeploymentJobRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export type SyncDeploymentJobRequest = Static<typeof SyncDeploymentJobRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'A map that contains tag keys and tag values that are attached to the resource.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateRobotApplicationRequestSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The application information for the robot application.' }),
    ]),
    sources: Type.Optional(
      Type.Intersect([
        SourceConfigsSchema,
        Type.Any({ description: 'The sources of the robot application.' }),
      ]),
    ),
    robotSoftwareSuite: Type.Intersect([
      RobotSoftwareSuiteSchema,
      Type.Any({
        description: 'The robot software suite (ROS distribution) used by the robot application.',
      }),
    ]),
    currentRevisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision id for the robot application.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description: 'The object that contains the Docker image URI for your robot application.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRobotApplicationRequest' },
)

export type UpdateRobotApplicationRequest = Static<typeof UpdateRobotApplicationRequestSchema>

export const UpdateSimulationApplicationRequestSchema = Type.Object(
  {
    application: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The application information for the simulation application.' }),
    ]),
    sources: Type.Optional(
      Type.Intersect([
        SourceConfigsSchema,
        Type.Any({ description: 'The sources of the simulation application.' }),
      ]),
    ),
    simulationSoftwareSuite: Type.Intersect([
      SimulationSoftwareSuiteSchema,
      Type.Any({
        description: 'The simulation software suite used by the simulation application.',
      }),
    ]),
    robotSoftwareSuite: Type.Intersect([
      RobotSoftwareSuiteSchema,
      Type.Any({ description: 'Information about the robot software suite (ROS distribution).' }),
    ]),
    renderingEngine: Type.Optional(
      Type.Intersect([
        RenderingEngineSchema,
        Type.Any({ description: 'The rendering engine for the simulation application.' }),
      ]),
    ),
    currentRevisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The revision id for the robot application.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'The object that contains the Docker image URI for your simulation application.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSimulationApplicationRequest' },
)

export type UpdateSimulationApplicationRequest = Static<
  typeof UpdateSimulationApplicationRequestSchema
>

export const UpdateWorldTemplateRequestSchema = Type.Object(
  {
    template: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (arn) of the world template to update.' }),
    ]),
    name: Type.Optional(
      Type.Intersect([TemplateNameSchema, Type.Any({ description: 'The name of the template.' })]),
    ),
    templateBody: Type.Optional(
      Type.Intersect([JsonSchema, Type.Any({ description: 'The world template body.' })]),
    ),
    templateLocation: Type.Optional(
      Type.Intersect([
        TemplateLocationSchema,
        Type.Any({ description: 'The location of the world template.' }),
      ]),
    ),
  },
  { ref: 'UpdateWorldTemplateRequest' },
)

export type UpdateWorldTemplateRequest = Static<typeof UpdateWorldTemplateRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
