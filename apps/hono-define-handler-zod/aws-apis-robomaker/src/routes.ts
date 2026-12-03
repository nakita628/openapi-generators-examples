import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArnSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(1224)

export type Arn = z.infer<typeof ArnSchema>

export const ArnsSchema = z.array(ArnSchema).min(1).max(100)

export type Arns = z.infer<typeof ArnsSchema>

export const BatchDeleteWorldsResponseSchema = z.object({
  unprocessedWorlds: z
    .intersection(
      ArnsSchema,
      z
        .any()
        .meta({
          description:
            'A list of unprocessed worlds associated with the call. These worlds were not deleted.',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteWorldsResponse = z.infer<typeof BatchDeleteWorldsResponseSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const NameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_\-]*/)
  .min(1)
  .max(255)

export type Name = z.infer<typeof NameSchema>

export const SimulationJobStatusSchema = z.enum([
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

export type SimulationJobStatus = z.infer<typeof SimulationJobStatusSchema>

export const LastStartedAtSchema = z.iso.datetime({ offset: true })

export type LastStartedAt = z.infer<typeof LastStartedAtSchema>

export const LastUpdatedAtSchema = z.iso.datetime({ offset: true })

export type LastUpdatedAt = z.infer<typeof LastUpdatedAtSchema>

export const FailureBehaviorSchema = z.enum(['Fail', 'Continue'])

export type FailureBehavior = z.infer<typeof FailureBehaviorSchema>

export const SimulationJobErrorCodeSchema = z.enum([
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

export type SimulationJobErrorCode = z.infer<typeof SimulationJobErrorCodeSchema>

export const GenericStringSchema = z.string().regex(/.*/).min(0).max(1024)

export type GenericString = z.infer<typeof GenericStringSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9_\-=]*/)
  .min(1)
  .max(64)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const S3BucketSchema = z
  .string()
  .regex(/[a-z0-9][a-z0-9.\-]*[a-z0-9]/)
  .min(3)
  .max(63)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string().regex(/.*/).min(1).max(1024)

export type S3Key = z.infer<typeof S3KeySchema>

export const OutputLocationSchema = z
  .object({
    s3Bucket: z
      .intersection(S3BucketSchema, z.any().meta({ description: 'The S3 bucket for output.' }))
      .exactOptional(),
    s3Prefix: z
      .intersection(
        S3KeySchema,
        z
          .any()
          .meta({
            description:
              'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output location.' })

export type OutputLocation = z.infer<typeof OutputLocationSchema>

export const BoxedBooleanSchema = z.boolean()

export type BoxedBoolean = z.infer<typeof BoxedBooleanSchema>

export const LoggingConfigSchema = z
  .object({
    recordAllRosTopics: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The logging configuration.' })

export type LoggingConfig = z.infer<typeof LoggingConfigSchema>

export const JobDurationSchema = z.int()

export type JobDuration = z.infer<typeof JobDurationSchema>

export const SimulationTimeMillisSchema = z.int()

export type SimulationTimeMillis = z.infer<typeof SimulationTimeMillisSchema>

export const IamRoleSchema = z
  .string()
  .regex(/arn:aws:iam::\w+:role\/.*/)
  .min(1)
  .max(255)

export type IamRole = z.infer<typeof IamRoleSchema>

export const VersionSchema = z
  .string()
  .regex(/(\$LATEST)|[0-9]*/)
  .min(1)
  .max(255)

export type Version = z.infer<typeof VersionSchema>

export const CommandSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-]*/)
  .min(1)
  .max(1024)

export type Command = z.infer<typeof CommandSchema>

export const EnvironmentVariableValueSchema = z.string().regex(/.*/).min(1).max(1024)

export type EnvironmentVariableValue = z.infer<typeof EnvironmentVariableValueSchema>

export const EnvironmentVariableMapSchema = z.record(z.string(), EnvironmentVariableValueSchema)

export type EnvironmentVariableMap = z.infer<typeof EnvironmentVariableMapSchema>

export const PortSchema = z.int().min(1).max(65535)

export type Port = z.infer<typeof PortSchema>

export const NonSystemPortSchema = z.int().min(1024).max(65535)

export type NonSystemPort = z.infer<typeof NonSystemPortSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const PortMappingSchema = z
  .object({
    jobPort: z.intersection(
      PortSchema,
      z
        .any()
        .meta({
          description:
            'The port number on the simulation job instance to use as a remote connection point. ',
        }),
    ),
    applicationPort: z.intersection(
      NonSystemPortSchema,
      z.any().meta({ description: 'The port number on the application.' }),
    ),
    enableOnPublicIp: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A Boolean indicating whether to enable this port mapping on public IP.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing a port mapping.' })

export type PortMapping = z.infer<typeof PortMappingSchema>

export const PortMappingListSchema = z.array(PortMappingSchema).min(0).max(10)

export type PortMappingList = z.infer<typeof PortMappingListSchema>

export const PortForwardingConfigSchema = z
  .object({
    portMappings: z
      .intersection(
        PortMappingListSchema,
        z.any().meta({ description: 'The port mappings for the configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information for port forwarding.' })

export type PortForwardingConfig = z.infer<typeof PortForwardingConfigSchema>

export const NonEmptyStringSchema = z.string().regex(/.+/).min(1).max(255)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const CommandListSchema = z.array(NonEmptyStringSchema)

export type CommandList = z.infer<typeof CommandListSchema>

export const LaunchConfigSchema = z
  .object({
    packageName: z
      .intersection(CommandSchema, z.any().meta({ description: 'The package name.' }))
      .exactOptional(),
    launchFile: z
      .intersection(CommandSchema, z.any().meta({ description: 'The launch file name.' }))
      .exactOptional(),
    environmentVariables: z
      .intersection(
        EnvironmentVariableMapSchema,
        z.any().meta({ description: 'The environment variables for the application launch.' }),
      )
      .exactOptional(),
    portForwardingConfig: z
      .intersection(
        PortForwardingConfigSchema,
        z.any().meta({ description: 'The port forwarding configuration.' }),
      )
      .exactOptional(),
    streamUI: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean indicating whether a streaming session will be configured for the application. If <code>True</code>, AWS RoboMaker will configure a connection so you can interact with your application as it is running in the simulation. You must configure and launch the component. It must have a graphical user interface. ',
          }),
      )
      .exactOptional(),
    command: z
      .intersection(
        CommandListSchema,
        z
          .any()
          .meta({
            description:
              "<p>If you've specified <code>General</code> as the value for your <code>RobotSoftwareSuite</code>, you can use this field to specify a list of commands for your container image.</p> <p>If you've specified <code>SimulationRuntime</code> as the value for your <code>SimulationSoftwareSuite</code>, you can use this field to specify a list of commands for your container image.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a launch configuration.' })

export type LaunchConfig = z.infer<typeof LaunchConfigSchema>

export const PathSchema = z.string().regex(/.*/).min(1).max(1024)

export type Path = z.infer<typeof PathSchema>

export const UploadBehaviorSchema = z.enum(['UPLOAD_ON_TERMINATE', 'UPLOAD_ROLLING_AUTO_REMOVE'])

export type UploadBehavior = z.infer<typeof UploadBehaviorSchema>

export const UploadConfigurationSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p>A prefix that specifies where files will be uploaded in Amazon S3. It is appended to the simulation output location to determine the final path. </p> <p> For example, if your simulation output location is <code>s3://my-bucket</code> and your upload configuration name is <code>robot-test</code>, your files will be uploaded to <code>s3://my-bucket/&lt;simid&gt;/&lt;runid&gt;/robot-test</code>. </p>',
        }),
    ),
    path: z.intersection(
      PathSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the path of the file(s) to upload. Standard Unix glob matching rules are accepted, with the addition of <code>**</code> as a <i>super asterisk</i>. For example, specifying <code>/var/log/**.log</code> causes all .log files in the <code>/var/log</code> directory tree to be collected. For more examples, see <a href="https://github.com/gobwas/glob">Glob Library</a>. ',
        }),
    ),
    uploadBehavior: z.intersection(
      UploadBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies when to upload the files:</p> <dl> <dt>UPLOAD_ON_TERMINATE</dt> <dd> <p>Matching files are uploaded once the simulation enters the <code>TERMINATING</code> state. Matching files are not uploaded until all of your code (including tools) have stopped. </p> <p>If there is a problem uploading a file, the upload is retried. If problems persist, no further upload attempts will be made.</p> </dd> <dt>UPLOAD_ROLLING_AUTO_REMOVE</dt> <dd> <p>Matching files are uploaded as they are created. They are deleted after they are uploaded. The specified path is checked every 5 seconds. A final check is made when all of your code (including tools) have stopped. </p> </dd> </dl>',
        }),
    ),
  })
  .meta({
    description:
      'Provides upload configuration information. Files are uploaded from the simulation job to a location you specify. ',
  })

export type UploadConfiguration = z.infer<typeof UploadConfigurationSchema>

export const UploadConfigurationsSchema = z.array(UploadConfigurationSchema).min(0).max(10)

export type UploadConfigurations = z.infer<typeof UploadConfigurationsSchema>

export const UnrestrictedCommandSchema = z.string().regex(/.*/).min(1).max(1024)

export type UnrestrictedCommand = z.infer<typeof UnrestrictedCommandSchema>

export const ExitBehaviorSchema = z.enum(['FAIL', 'RESTART'])

export type ExitBehavior = z.infer<typeof ExitBehaviorSchema>

export const ToolSchema = z
  .object({
    streamUI: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean indicating whether a streaming session will be configured for the tool. If <code>True</code>, AWS RoboMaker will configure a connection so you can interact with the tool as it is running in the simulation. It must have a graphical user interface. The default is <code>False</code>. ',
          }),
      )
      .exactOptional(),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the tool.' })),
    command: z.intersection(
      UnrestrictedCommandSchema,
      z
        .any()
        .meta({
          description:
            'Command-line arguments for the tool. It must include the tool executable name.',
        }),
    ),
    streamOutputToCloudWatch: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean indicating whether logs will be recorded in CloudWatch for the tool. The default is <code>False</code>. ',
          }),
      )
      .exactOptional(),
    exitBehavior: z
      .intersection(
        ExitBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'Exit behavior determines what happens when your tool quits running. <code>RESTART</code> will cause your tool to be restarted. <code>FAIL</code> will cause your job to exit. The default is <code>RESTART</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a tool. Tools are used in a simulation job.' })

export type Tool = z.infer<typeof ToolSchema>

export const ToolsSchema = z.array(ToolSchema).min(0).max(10)

export type Tools = z.infer<typeof ToolsSchema>

export const RobotApplicationConfigSchema = z
  .object({
    application: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The application information for the robot application.' }),
    ),
    applicationVersion: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the robot application.' }),
      )
      .exactOptional(),
    launchConfig: z.intersection(
      LaunchConfigSchema,
      z.any().meta({ description: 'The launch configuration for the robot application.' }),
    ),
    uploadConfigurations: z
      .intersection(
        UploadConfigurationsSchema,
        z.any().meta({ description: 'The upload configurations for the robot application.' }),
      )
      .exactOptional(),
    useDefaultUploadConfigurations: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>A Boolean indicating whether to use default upload configurations. By default, <code>.ros</code> and <code>.gazebo</code> files are uploaded when the application terminates and all ROS topics will be recorded.</p> <p>If you set this value, you must specify an <code>outputLocation</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    tools: z
      .intersection(
        ToolsSchema,
        z
          .any()
          .meta({ description: 'Information about tools configured for the robot application.' }),
      )
      .exactOptional(),
    useDefaultTools: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>A Boolean indicating whether to use default robot application tools. The default tools are rviz, rqt, terminal and rosbag record. The default is <code>False</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Application configuration information for a robot.' })

export type RobotApplicationConfig = z.infer<typeof RobotApplicationConfigSchema>

export const RobotApplicationConfigsSchema = z.array(RobotApplicationConfigSchema).length(1)

export type RobotApplicationConfigs = z.infer<typeof RobotApplicationConfigsSchema>

export const WorldConfigSchema = z
  .object({
    world: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The world generated by Simulation WorldForge.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information for a world.' })

export type WorldConfig = z.infer<typeof WorldConfigSchema>

export const WorldConfigsSchema = z.array(WorldConfigSchema).min(0).max(1)

export type WorldConfigs = z.infer<typeof WorldConfigsSchema>

export const SimulationApplicationConfigSchema = z
  .object({
    application: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The application information for the simulation application.' }),
    ),
    applicationVersion: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the simulation application.' }),
      )
      .exactOptional(),
    launchConfig: z.intersection(
      LaunchConfigSchema,
      z.any().meta({ description: 'The launch configuration for the simulation application.' }),
    ),
    uploadConfigurations: z
      .intersection(
        UploadConfigurationsSchema,
        z
          .any()
          .meta({
            description: 'Information about upload configurations for the simulation application.',
          }),
      )
      .exactOptional(),
    worldConfigs: z
      .intersection(
        WorldConfigsSchema,
        z.any().meta({ description: 'A list of world configurations.' }),
      )
      .exactOptional(),
    useDefaultUploadConfigurations: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>A Boolean indicating whether to use default upload configurations. By default, <code>.ros</code> and <code>.gazebo</code> files are uploaded when the application terminates and all ROS topics will be recorded.</p> <p>If you set this value, you must specify an <code>outputLocation</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    tools: z
      .intersection(
        ToolsSchema,
        z
          .any()
          .meta({
            description: 'Information about tools configured for the simulation application.',
          }),
      )
      .exactOptional(),
    useDefaultTools: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>A Boolean indicating whether to use default simulation application tools. The default tools are rviz, rqt, terminal and rosbag record. The default is <code>False</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a simulation application configuration.' })

export type SimulationApplicationConfig = z.infer<typeof SimulationApplicationConfigSchema>

export const SimulationApplicationConfigsSchema = z
  .array(SimulationApplicationConfigSchema)
  .length(1)

export type SimulationApplicationConfigs = z.infer<typeof SimulationApplicationConfigsSchema>

export const S3KeyOrPrefixSchema = z.string().regex(/.*/).min(0).max(1024)

export type S3KeyOrPrefix = z.infer<typeof S3KeyOrPrefixSchema>

export const S3EtagSchema = z.string()

export type S3Etag = z.infer<typeof S3EtagSchema>

export const S3KeyOutputSchema = z
  .object({
    s3Key: z
      .intersection(S3KeyOrPrefixSchema, z.any().meta({ description: 'The S3 key.' }))
      .exactOptional(),
    etag: z
      .intersection(S3EtagSchema, z.any().meta({ description: 'The etag for the object.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about S3 keys.' })

export type S3KeyOutput = z.infer<typeof S3KeyOutputSchema>

export const S3KeyOutputsSchema = z.array(S3KeyOutputSchema)

export type S3KeyOutputs = z.infer<typeof S3KeyOutputsSchema>

export const DataSourceTypeSchema = z.enum(['Prefix', 'Archive', 'File'])

export type DataSourceType = z.infer<typeof DataSourceTypeSchema>

export const DataSourceSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the data source.' }))
      .exactOptional(),
    s3Bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: 'The S3 bucket where the data files are located.' }),
      )
      .exactOptional(),
    s3Keys: z
      .intersection(
        S3KeyOutputsSchema,
        z.any().meta({ description: 'The list of S3 keys identifying the data source files.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        DataSourceTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The data type for the data source that you're using for your container image or simulation job. You can use this field to specify whether your data source is an Archive, an Amazon S3 prefix, or a file.</p> <p>If you don't specify a field, the default value is <code>File</code>.</p>",
          }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              "<p>The location where your files are mounted in the container image.</p> <p>If you've specified the <code>type</code> of the data source as an <code>Archive</code>, you must provide an Amazon S3 object key to your archive. The object key must point to either a <code>.zip</code> or <code>.tar.gz</code> file.</p> <p>If you've specified the <code>type</code> of the data source as a <code>Prefix</code>, you provide the Amazon S3 prefix that points to the files that you are using for your data source.</p> <p>If you've specified the <code>type</code> of the data source as a <code>File</code>, you provide the Amazon S3 path to the file that you're using as your data source.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a data source.' })

export type DataSource = z.infer<typeof DataSourceSchema>

export const DataSourcesSchema = z.array(DataSourceSchema)

export type DataSources = z.infer<typeof DataSourcesSchema>

export const TagValueSchema = z
  .string()
  .regex(/[a-zA-Z0-9 _.\-\/+=:]*/)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const SubnetsSchema = z.array(NonEmptyStringSchema).min(1).max(16)

export type Subnets = z.infer<typeof SubnetsSchema>

export const SecurityGroupsSchema = z.array(NonEmptyStringSchema).min(1).max(5)

export type SecurityGroups = z.infer<typeof SecurityGroupsSchema>

export const VPCConfigResponseSchema = z
  .object({
    subnets: z
      .intersection(
        SubnetsSchema,
        z.any().meta({ description: 'A list of subnet IDs associated with the simulation job.' }),
      )
      .exactOptional(),
    securityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z
          .any()
          .meta({
            description: 'A list of security group IDs associated with the simulation job.',
          }),
      )
      .exactOptional(),
    vpcId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The VPC ID associated with your simulation job.' }),
      )
      .exactOptional(),
    assignPublicIp: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'A boolean indicating if a public IP was assigned.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'VPC configuration associated with your simulation job.' })

export type VPCConfigResponse = z.infer<typeof VPCConfigResponseSchema>

export const NetworkInterfaceSchema = z
  .object({
    networkInterfaceId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The ID of the network interface.' }),
      )
      .exactOptional(),
    privateIpAddress: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The IPv4 address of the network interface within the subnet.' }),
      )
      .exactOptional(),
    publicIpAddress: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The IPv4 public address of the network interface.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a network interface.' })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const SimulationUnitSchema = z.int().min(1).max(15)

export type SimulationUnit = z.infer<typeof SimulationUnitSchema>

export const ComputeTypeSchema = z.enum(['CPU', 'GPU_AND_CPU'])

export type ComputeType = z.infer<typeof ComputeTypeSchema>

export const GPUUnitSchema = z.int().min(0).max(1)

export type GPUUnit = z.infer<typeof GPUUnitSchema>

export const ComputeResponseSchema = z
  .object({
    simulationUnitLimit: z
      .intersection(
        SimulationUnitSchema,
        z
          .any()
          .meta({
            description:
              'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
          }),
      )
      .exactOptional(),
    computeType: z
      .intersection(
        ComputeTypeSchema,
        z.any().meta({ description: 'Compute type response information for the simulation job.' }),
      )
      .exactOptional(),
    gpuUnitLimit: z
      .intersection(
        GPUUnitSchema,
        z
          .any()
          .meta({
            description:
              'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Compute information for the simulation job' })

export type ComputeResponse = z.infer<typeof ComputeResponseSchema>

export const SimulationJobSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the simulation job.' }))
      .exactOptional(),
    status: z
      .intersection(
        SimulationJobStatusSchema,
        z.any().meta({ description: 'Status of the simulation job.' }),
      )
      .exactOptional(),
    lastStartedAt: z
      .intersection(
        LastStartedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the simulation job was last started.',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        LastUpdatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the simulation job was last updated.',
          }),
      )
      .exactOptional(),
    failureBehavior: z
      .intersection(
        FailureBehaviorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the host running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        SimulationJobErrorCodeSchema,
        z.any().meta({ description: 'The failure code of the simulation job if it failed.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The reason why the simulation job failed.' }),
      )
      .exactOptional(),
    clientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for this <code>SimulationJob</code> request.',
          }),
      )
      .exactOptional(),
    outputLocation: z
      .intersection(
        OutputLocationSchema,
        z.any().meta({ description: 'Location for output files generated by the simulation job.' }),
      )
      .exactOptional(),
    loggingConfig: z
      .intersection(
        LoggingConfigSchema,
        z.any().meta({ description: 'The logging configuration.' }),
      )
      .exactOptional(),
    maxJobDurationInSeconds: z
      .intersection(
        JobDurationSchema,
        z
          .any()
          .meta({
            description:
              'The maximum simulation job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
          }),
      )
      .exactOptional(),
    simulationTimeMillis: z
      .intersection(
        SimulationTimeMillisSchema,
        z.any().meta({ description: 'The simulation job execution duration in milliseconds.' }),
      )
      .exactOptional(),
    iamRole: z
      .intersection(
        IamRoleSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
          }),
      )
      .exactOptional(),
    robotApplications: z
      .intersection(
        RobotApplicationConfigsSchema,
        z.any().meta({ description: 'A list of robot applications.' }),
      )
      .exactOptional(),
    simulationApplications: z
      .intersection(
        SimulationApplicationConfigsSchema,
        z.any().meta({ description: 'A list of simulation applications.' }),
      )
      .exactOptional(),
    dataSources: z
      .intersection(
        DataSourcesSchema,
        z.any().meta({ description: 'The data sources for the simulation job.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the simulation job.',
          }),
      )
      .exactOptional(),
    vpcConfig: z
      .intersection(
        VPCConfigResponseSchema,
        z.any().meta({ description: 'VPC configuration information.' }),
      )
      .exactOptional(),
    networkInterface: z
      .intersection(
        NetworkInterfaceSchema,
        z.any().meta({ description: 'Information about a network interface.' }),
      )
      .exactOptional(),
    compute: z
      .intersection(
        ComputeResponseSchema,
        z.any().meta({ description: 'Compute information for the simulation job' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a simulation job.' })

export type SimulationJob = z.infer<typeof SimulationJobSchema>

export const SimulationJobsSchema = z.array(SimulationJobSchema)

export type SimulationJobs = z.infer<typeof SimulationJobsSchema>

export const BatchDescribeSimulationJobResponseSchema = z.object({
  jobs: z
    .intersection(SimulationJobsSchema, z.any().meta({ description: 'A list of simulation jobs.' }))
    .exactOptional(),
  unprocessedJobs: z
    .intersection(
      ArnsSchema,
      z
        .any()
        .meta({
          description: 'A list of unprocessed simulation job Amazon Resource Names (ARNs).',
        }),
    )
    .exactOptional(),
})

export type BatchDescribeSimulationJobResponse = z.infer<
  typeof BatchDescribeSimulationJobResponseSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const CancelDeploymentJobResponseSchema = z
  .object({})
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type CancelDeploymentJobResponse = z.infer<typeof CancelDeploymentJobResponseSchema>

export const CancelSimulationJobResponseSchema = z.object({})

export type CancelSimulationJobResponse = z.infer<typeof CancelSimulationJobResponseSchema>

export const CancelSimulationJobBatchResponseSchema = z.object({})

export type CancelSimulationJobBatchResponse = z.infer<
  typeof CancelSimulationJobBatchResponseSchema
>

export const CancelWorldExportJobResponseSchema = z.object({})

export type CancelWorldExportJobResponse = z.infer<typeof CancelWorldExportJobResponseSchema>

export const CancelWorldGenerationJobResponseSchema = z.object({})

export type CancelWorldGenerationJobResponse = z.infer<
  typeof CancelWorldGenerationJobResponseSchema
>

export const DeploymentStatusSchema = z.enum([
  'Pending',
  'Preparing',
  'InProgress',
  'Failed',
  'Succeeded',
  'Canceled',
])

export type DeploymentStatus = z.infer<typeof DeploymentStatusSchema>

export const DeploymentVersionSchema = z
  .string()
  .regex(/[0-9]*/)
  .min(1)
  .max(255)

export type DeploymentVersion = z.infer<typeof DeploymentVersionSchema>

export const DeploymentLaunchConfigSchema = z
  .object({
    packageName: z.intersection(CommandSchema, z.any().meta({ description: 'The package name.' })),
    preLaunchFile: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The deployment pre-launch file. This file will be executed prior to the launch file.',
          }),
      )
      .exactOptional(),
    launchFile: z.intersection(
      CommandSchema,
      z.any().meta({ description: 'The launch file name.' }),
    ),
    postLaunchFile: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The deployment post-launch file. This file will be executed after the launch file.',
          }),
      )
      .exactOptional(),
    environmentVariables: z
      .intersection(
        EnvironmentVariableMapSchema,
        z
          .any()
          .meta({
            description:
              'An array of key/value pairs specifying environment variables for the robot application',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information for a deployment launch.' })

export type DeploymentLaunchConfig = z.infer<typeof DeploymentLaunchConfigSchema>

export const DeploymentApplicationConfigSchema = z
  .object({
    application: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
    ),
    applicationVersion: z.intersection(
      DeploymentVersionSchema,
      z.any().meta({ description: 'The version of the application.' }),
    ),
    launchConfig: z.intersection(
      DeploymentLaunchConfigSchema,
      z.any().meta({ description: 'The launch configuration.' }),
    ),
  })
  .meta({ description: 'Information about a deployment application configuration.' })

export type DeploymentApplicationConfig = z.infer<typeof DeploymentApplicationConfigSchema>

export const DeploymentApplicationConfigsSchema = z
  .array(DeploymentApplicationConfigSchema)
  .length(1)

export type DeploymentApplicationConfigs = z.infer<typeof DeploymentApplicationConfigsSchema>

export const DeploymentJobErrorCodeSchema = z.enum([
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

export type DeploymentJobErrorCode = z.infer<typeof DeploymentJobErrorCodeSchema>

export const CreatedAtSchema = z.iso.datetime({ offset: true })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const PercentageSchema = z.int().min(1).max(100)

export type Percentage = z.infer<typeof PercentageSchema>

export const DeploymentTimeoutSchema = z.int()

export type DeploymentTimeout = z.infer<typeof DeploymentTimeoutSchema>

export const S3ObjectSchema = z
  .object({
    bucket: z.intersection(
      S3BucketSchema,
      z.any().meta({ description: 'The bucket containing the object.' }),
    ),
    key: z.intersection(S3KeySchema, z.any().meta({ description: 'The key of the object.' })),
    etag: z
      .intersection(S3EtagSchema, z.any().meta({ description: 'The etag of the object.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about an S3 object.' })

export type S3Object = z.infer<typeof S3ObjectSchema>

export const DeploymentConfigSchema = z
  .object({
    concurrentDeploymentPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description: 'The percentage of robots receiving the deployment at the same time.',
          }),
      )
      .exactOptional(),
    failureThresholdPercentage: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of deployments that need to fail before stopping deployment.',
          }),
      )
      .exactOptional(),
    robotDeploymentTimeoutInSeconds: z
      .intersection(
        DeploymentTimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
          }),
      )
      .exactOptional(),
    downloadConditionFile: z
      .intersection(S3ObjectSchema, z.any().meta({ description: 'The download condition file.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a deployment configuration.' })

export type DeploymentConfig = z.infer<typeof DeploymentConfigSchema>

export const CreateDeploymentJobResponseSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
      )
      .exactOptional(),
    fleet: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The target fleet for the deployment job.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DeploymentStatusSchema,
        z.any().meta({ description: 'The status of the deployment job.' }),
      )
      .exactOptional(),
    deploymentApplicationConfigs: z
      .intersection(
        DeploymentApplicationConfigsSchema,
        z.any().meta({ description: 'The deployment application configuration.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The failure reason of the deployment job if it failed.' }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        DeploymentJobErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>BadPermissionError</dt> <dd> <p>AWS Greengrass requires a service-level role permission to access other services. The role must include the <a href="https://console.aws.amazon.com/iam/home?#/policies/arn:aws:iam::aws:policy/service-role/AWSGreengrassResourceAccessRolePolicy$jsonEditor"> <code>AWSGreengrassResourceAccessRolePolicy</code> managed policy</a>. </p> </dd> <dt>ExtractingBundleFailure</dt> <dd> <p>The robot application could not be extracted from the bundle.</p> </dd> <dt>FailureThresholdBreached</dt> <dd> <p>The percentage of robots that could not be updated exceeded the percentage set for the deployment.</p> </dd> <dt>GreengrassDeploymentFailed</dt> <dd> <p>The robot application could not be deployed to the robot.</p> </dd> <dt>GreengrassGroupVersionDoesNotExist</dt> <dd> <p>The AWS Greengrass group or version associated with a robot is missing.</p> </dd> <dt>InternalServerError</dt> <dd> <p>An internal error has occurred. Retry your request, but if the problem persists, contact us with details.</p> </dd> <dt>MissingRobotApplicationArchitecture</dt> <dd> <p>The robot application does not have a source that matches the architecture of the robot.</p> </dd> <dt>MissingRobotDeploymentResource</dt> <dd> <p>One or more of the resources specified for the robot application are missing. For example, does the robot application have the correct launch package and launch file?</p> </dd> <dt>PostLaunchFileFailure</dt> <dd> <p>The post-launch script failed.</p> </dd> <dt>PreLaunchFileFailure</dt> <dd> <p>The pre-launch script failed.</p> </dd> <dt>ResourceNotFound</dt> <dd> <p>One or more deployment resources are missing. For example, do robot application source bundles still exist? </p> </dd> <dt>RobotDeploymentNoResponse</dt> <dd> <p>There is no response from the robot. It might not be powered on or connected to the internet.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the fleet was created.',
          }),
      )
      .exactOptional(),
    deploymentConfig: z
      .intersection(
        DeploymentConfigSchema,
        z.any().meta({ description: 'The deployment configuration.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The list of all tags added to the deployment job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type CreateDeploymentJobResponse = z.infer<typeof CreateDeploymentJobResponseSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ConcurrentDeploymentExceptionSchema = z.any()

export type ConcurrentDeploymentException = z.infer<typeof ConcurrentDeploymentExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = z.any()

export type IdempotentParameterMismatchException = z.infer<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const CreateFleetResponseSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the fleet.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the fleet was created.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The list of all tags added to the fleet.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type CreateFleetResponse = z.infer<typeof CreateFleetResponseSchema>

export const IdSchema = z.string().regex(/.*/).min(1).max(1224)

export type Id = z.infer<typeof IdSchema>

export const ArchitectureSchema = z.enum(['X86_64', 'ARM64', 'ARMHF'])

export type Architecture = z.infer<typeof ArchitectureSchema>

export const CreateRobotResponseSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the robot.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the robot was created.',
          }),
      )
      .exactOptional(),
    greengrassGroupId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Greengrass group associated with the robot.',
          }),
      )
      .exactOptional(),
    architecture: z
      .intersection(
        ArchitectureSchema,
        z.any().meta({ description: 'The target architecture of the robot.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The list of all tags added to the robot.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type CreateRobotResponse = z.infer<typeof CreateRobotResponseSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const SourceSchema = z
  .object({
    s3Bucket: z
      .intersection(S3BucketSchema, z.any().meta({ description: 'The s3 bucket name.' }))
      .exactOptional(),
    s3Key: z
      .intersection(S3KeySchema, z.any().meta({ description: 'The s3 object key.' }))
      .exactOptional(),
    etag: z
      .intersection(
        S3EtagSchema,
        z
          .any()
          .meta({
            description:
              'A hash of the object specified by <code>s3Bucket</code> and <code>s3Key</code>.',
          }),
      )
      .exactOptional(),
    architecture: z
      .intersection(
        ArchitectureSchema,
        z.any().meta({ description: 'The taget processor architecture for the application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a source.' })

export type Source = z.infer<typeof SourceSchema>

export const SourcesSchema = z.array(SourceSchema)

export type Sources = z.infer<typeof SourcesSchema>

export const RobotSoftwareSuiteTypeSchema = z.enum(['ROS', 'ROS2', 'General'])

export type RobotSoftwareSuiteType = z.infer<typeof RobotSoftwareSuiteTypeSchema>

export const RobotSoftwareSuiteVersionTypeSchema = z.enum(['Kinetic', 'Melodic', 'Dashing', 'Foxy'])

export type RobotSoftwareSuiteVersionType = z.infer<typeof RobotSoftwareSuiteVersionTypeSchema>

export const RobotSoftwareSuiteSchema = z
  .object({
    name: z
      .intersection(
        RobotSoftwareSuiteTypeSchema,
        z.any().meta({ description: 'The name of the robot software suite (ROS distribution).' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        RobotSoftwareSuiteVersionTypeSchema,
        z
          .any()
          .meta({ description: 'The version of the robot software suite (ROS distribution).' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a robot software suite (ROS distribution).' })

export type RobotSoftwareSuite = z.infer<typeof RobotSoftwareSuiteSchema>

export const RevisionIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-]*/)
  .min(1)
  .max(40)

export type RevisionId = z.infer<typeof RevisionIdSchema>

export const RepositoryUrlSchema = z.string().regex(/.+/).min(1).max(1024)

export type RepositoryUrl = z.infer<typeof RepositoryUrlSchema>

export const EnvironmentSchema = z
  .object({
    uri: z
      .intersection(
        RepositoryUrlSchema,
        z
          .any()
          .meta({
            description: 'The Docker image URI for either your robot or simulation applications.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The object that contains the Docker image URI for either your robot or simulation applications.',
  })

export type Environment = z.infer<typeof EnvironmentSchema>

export const CreateRobotApplicationResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
    )
    .exactOptional(),
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the robot application.' }))
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the robot application.' }),
    )
    .exactOptional(),
  sources: z
    .intersection(
      SourcesSchema,
      z.any().meta({ description: 'The sources of the robot application.' }),
    )
    .exactOptional(),
  robotSoftwareSuite: z
    .intersection(
      RobotSoftwareSuiteSchema,
      z
        .any()
        .meta({
          description: 'The robot software suite (ROS distribution) used by the robot application.',
        }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the robot application was last updated.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision id of the robot application.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The list of all tags added to the robot application.' }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the Docker image URI used to a create your robot application.',
        }),
    )
    .exactOptional(),
})

export type CreateRobotApplicationResponse = z.infer<typeof CreateRobotApplicationResponseSchema>

export const SourceConfigSchema = z
  .object({
    s3Bucket: z
      .intersection(S3BucketSchema, z.any().meta({ description: 'The Amazon S3 bucket name.' }))
      .exactOptional(),
    s3Key: z
      .intersection(S3KeySchema, z.any().meta({ description: 'The s3 object key.' }))
      .exactOptional(),
    architecture: z
      .intersection(
        ArchitectureSchema,
        z.any().meta({ description: 'The target processor architecture for the application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a source configuration.' })

export type SourceConfig = z.infer<typeof SourceConfigSchema>

export const CreateRobotApplicationVersionResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
    )
    .exactOptional(),
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the robot application.' }))
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the robot application.' }),
    )
    .exactOptional(),
  sources: z
    .intersection(
      SourcesSchema,
      z.any().meta({ description: 'The sources of the robot application.' }),
    )
    .exactOptional(),
  robotSoftwareSuite: z
    .intersection(
      RobotSoftwareSuiteSchema,
      z
        .any()
        .meta({
          description: 'The robot software suite (ROS distribution) used by the robot application.',
        }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the robot application was last updated.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision id of the robot application.' }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'The object that contains the Docker image URI used to create your robot application.',
        }),
    )
    .exactOptional(),
})

export type CreateRobotApplicationVersionResponse = z.infer<
  typeof CreateRobotApplicationVersionResponseSchema
>

export const SimulationSoftwareSuiteTypeSchema = z.enum([
  'Gazebo',
  'RosbagPlay',
  'SimulationRuntime',
])

export type SimulationSoftwareSuiteType = z.infer<typeof SimulationSoftwareSuiteTypeSchema>

export const SimulationSoftwareSuiteVersionTypeSchema = z
  .string()
  .regex(/7|9|11|Kinetic|Melodic|Dashing|Foxy/)
  .min(0)
  .max(1024)

export type SimulationSoftwareSuiteVersionType = z.infer<
  typeof SimulationSoftwareSuiteVersionTypeSchema
>

export const SimulationSoftwareSuiteSchema = z
  .object({
    name: z
      .intersection(
        SimulationSoftwareSuiteTypeSchema,
        z.any().meta({ description: 'The name of the simulation software suite.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        SimulationSoftwareSuiteVersionTypeSchema,
        z.any().meta({ description: 'The version of the simulation software suite.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a simulation software suite.' })

export type SimulationSoftwareSuite = z.infer<typeof SimulationSoftwareSuiteSchema>

export const RenderingEngineTypeSchema = z.literal('OGRE')

export type RenderingEngineType = z.infer<typeof RenderingEngineTypeSchema>

export const RenderingEngineVersionTypeSchema = z.string().regex(/1.x/).min(1).max(4)

export type RenderingEngineVersionType = z.infer<typeof RenderingEngineVersionTypeSchema>

export const RenderingEngineSchema = z
  .object({
    name: z
      .intersection(
        RenderingEngineTypeSchema,
        z.any().meta({ description: 'The name of the rendering engine.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        RenderingEngineVersionTypeSchema,
        z.any().meta({ description: 'The version of the rendering engine.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a rendering engine.' })

export type RenderingEngine = z.infer<typeof RenderingEngineSchema>

export const CreateSimulationApplicationResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the simulation application.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the simulation application.' }),
    )
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the simulation application.' }),
    )
    .exactOptional(),
  sources: z
    .intersection(
      SourcesSchema,
      z.any().meta({ description: 'The sources of the simulation application.' }),
    )
    .exactOptional(),
  simulationSoftwareSuite: z
    .intersection(
      SimulationSoftwareSuiteSchema,
      z
        .any()
        .meta({ description: 'The simulation software suite used by the simulation application.' }),
    )
    .exactOptional(),
  robotSoftwareSuite: z
    .intersection(
      RobotSoftwareSuiteSchema,
      z
        .any()
        .meta({ description: 'Information about the robot software suite (ROS distribution).' }),
    )
    .exactOptional(),
  renderingEngine: z
    .intersection(
      RenderingEngineSchema,
      z.any().meta({ description: 'The rendering engine for the simulation application.' }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision id of the simulation application.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The list of all tags added to the simulation application.' }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'The object that contains the Docker image URI that you used to create your simulation application.',
        }),
    )
    .exactOptional(),
})

export type CreateSimulationApplicationResponse = z.infer<
  typeof CreateSimulationApplicationResponseSchema
>

export const CreateSimulationApplicationVersionResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the simulation application.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the simulation application.' }),
    )
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the simulation application.' }),
    )
    .exactOptional(),
  sources: z
    .intersection(
      SourcesSchema,
      z.any().meta({ description: 'The sources of the simulation application.' }),
    )
    .exactOptional(),
  simulationSoftwareSuite: z
    .intersection(
      SimulationSoftwareSuiteSchema,
      z
        .any()
        .meta({ description: 'The simulation software suite used by the simulation application.' }),
    )
    .exactOptional(),
  robotSoftwareSuite: z
    .intersection(
      RobotSoftwareSuiteSchema,
      z
        .any()
        .meta({ description: 'Information about the robot software suite (ROS distribution).' }),
    )
    .exactOptional(),
  renderingEngine: z
    .intersection(
      RenderingEngineSchema,
      z.any().meta({ description: 'The rendering engine for the simulation application.' }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision ID of the simulation application.' }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'The object that contains the Docker image URI used to create the simulation application.',
        }),
    )
    .exactOptional(),
})

export type CreateSimulationApplicationVersionResponse = z.infer<
  typeof CreateSimulationApplicationVersionResponseSchema
>

export const CreateSimulationJobResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      SimulationJobStatusSchema,
      z.any().meta({ description: 'The status of the simulation job.' }),
    )
    .exactOptional(),
  lastStartedAt: z
    .intersection(
      LastStartedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last started.',
        }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last updated.',
        }),
    )
    .exactOptional(),
  failureBehavior: z
    .intersection(
      FailureBehaviorSchema,
      z.any().meta({ description: 'the failure behavior for the simulation job.' }),
    )
    .exactOptional(),
  failureCode: z
    .intersection(
      SimulationJobErrorCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  outputLocation: z
    .intersection(
      OutputLocationSchema,
      z.any().meta({ description: 'Simulation job output files location.' }),
    )
    .exactOptional(),
  loggingConfig: z
    .intersection(LoggingConfigSchema, z.any().meta({ description: 'The logging configuration.' }))
    .exactOptional(),
  maxJobDurationInSeconds: z
    .intersection(
      JobDurationSchema,
      z.any().meta({ description: 'The maximum simulation job duration in seconds. ' }),
    )
    .exactOptional(),
  simulationTimeMillis: z
    .intersection(
      SimulationTimeMillisSchema,
      z.any().meta({ description: 'The simulation job execution duration in milliseconds.' }),
    )
    .exactOptional(),
  iamRole: z
    .intersection(
      IamRoleSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role that allows the simulation job to call the AWS APIs that are specified in its associated policies on your behalf.',
        }),
    )
    .exactOptional(),
  robotApplications: z
    .intersection(
      RobotApplicationConfigsSchema,
      z.any().meta({ description: 'The robot application used by the simulation job.' }),
    )
    .exactOptional(),
  simulationApplications: z
    .intersection(
      SimulationApplicationConfigsSchema,
      z.any().meta({ description: 'The simulation application used by the simulation job.' }),
    )
    .exactOptional(),
  dataSources: z
    .intersection(
      DataSourcesSchema,
      z.any().meta({ description: 'The data sources for the simulation job.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The list of all tags added to the simulation job.' }),
    )
    .exactOptional(),
  vpcConfig: z
    .intersection(
      VPCConfigResponseSchema,
      z.any().meta({ description: 'Information about the vpc configuration.' }),
    )
    .exactOptional(),
  compute: z
    .intersection(
      ComputeResponseSchema,
      z.any().meta({ description: 'Compute information for the simulation job.' }),
    )
    .exactOptional(),
})

export type CreateSimulationJobResponse = z.infer<typeof CreateSimulationJobResponseSchema>

export const S3KeysOrPrefixesSchema = z.array(S3KeyOrPrefixSchema).min(1).max(100)

export type S3KeysOrPrefixes = z.infer<typeof S3KeysOrPrefixesSchema>

export const DataSourceConfigSchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the data source.' })),
    s3Bucket: z.intersection(
      S3BucketSchema,
      z.any().meta({ description: 'The S3 bucket where the data files are located.' }),
    ),
    s3Keys: z.intersection(
      S3KeysOrPrefixesSchema,
      z.any().meta({ description: 'The list of S3 keys identifying the data source files.' }),
    ),
    type: z
      .intersection(
        DataSourceTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The data type for the data source that you're using for your container image or simulation job. You can use this field to specify whether your data source is an Archive, an Amazon S3 prefix, or a file.</p> <p>If you don't specify a field, the default value is <code>File</code>.</p>",
          }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              "<p>The location where your files are mounted in the container image.</p> <p>If you've specified the <code>type</code> of the data source as an <code>Archive</code>, you must provide an Amazon S3 object key to your archive. The object key must point to either a <code>.zip</code> or <code>.tar.gz</code> file.</p> <p>If you've specified the <code>type</code> of the data source as a <code>Prefix</code>, you provide the Amazon S3 prefix that points to the files that you are using for your data source.</p> <p>If you've specified the <code>type</code> of the data source as a <code>File</code>, you provide the Amazon S3 path to the file that you're using as your data source.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a data source.' })

export type DataSourceConfig = z.infer<typeof DataSourceConfigSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const WorldExportJobStatusSchema = z.enum([
  'Pending',
  'Running',
  'Completed',
  'Failed',
  'Canceling',
  'Canceled',
])

export type WorldExportJobStatus = z.infer<typeof WorldExportJobStatusSchema>

export const WorldExportJobErrorCodeSchema = z.enum([
  'InternalServiceError',
  'LimitExceeded',
  'ResourceNotFound',
  'RequestThrottled',
  'InvalidInput',
  'AccessDenied',
])

export type WorldExportJobErrorCode = z.infer<typeof WorldExportJobErrorCodeSchema>

export const CreateWorldExportJobResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the world export job.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      WorldExportJobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      CreatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the world export job was created.',
        }),
    )
    .exactOptional(),
  failureCode: z
    .intersection(
      WorldExportJobErrorCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> <dt>AllWorldGenerationFailed</dt> <dd> <p>All of the worlds in the world generation job failed. This can happen if your <code>worldCount</code> is greater than 50 or less than 1. </p> </dd> </dl> <p>For more information about troubleshooting WorldForge, see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/troubleshooting-worldforge.html">Troubleshooting Simulation WorldForge</a>. </p>',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  outputLocation: OutputLocationSchema.exactOptional(),
  iamRole: z
    .intersection(
      IamRoleSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export. ',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world export job.',
        }),
    )
    .exactOptional(),
})

export type CreateWorldExportJobResponse = z.infer<typeof CreateWorldExportJobResponseSchema>

export const WorldGenerationJobStatusSchema = z.enum([
  'Pending',
  'Running',
  'Completed',
  'Failed',
  'PartialFailed',
  'Canceling',
  'Canceled',
])

export type WorldGenerationJobStatus = z.infer<typeof WorldGenerationJobStatusSchema>

export const WorldGenerationJobErrorCodeSchema = z.enum([
  'InternalServiceError',
  'LimitExceeded',
  'ResourceNotFound',
  'RequestThrottled',
  'InvalidInput',
  'AllWorldGenerationFailed',
])

export type WorldGenerationJobErrorCode = z.infer<typeof WorldGenerationJobErrorCodeSchema>

export const FloorplanCountSchema = z.int()

export type FloorplanCount = z.infer<typeof FloorplanCountSchema>

export const InteriorCountPerFloorplanSchema = z.int()

export type InteriorCountPerFloorplan = z.infer<typeof InteriorCountPerFloorplanSchema>

export const WorldCountSchema = z
  .object({
    floorplanCount: z
      .intersection(
        FloorplanCountSchema,
        z.any().meta({ description: 'The number of unique floorplans.' }),
      )
      .exactOptional(),
    interiorCountPerFloorplan: z
      .intersection(
        InteriorCountPerFloorplanSchema,
        z.any().meta({ description: 'The number of unique interiors per floorplan.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
  })

export type WorldCount = z.infer<typeof WorldCountSchema>

export const CreateWorldGenerationJobResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the world generator job.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      WorldGenerationJobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the world generator job.</p> <dl> <dt>Pending</dt> <dd> <p>The world generator job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generator job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generator job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generator job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generator job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generator job is being cancelled.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      CreatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the world generator job was created.',
        }),
    )
    .exactOptional(),
  failureCode: z
    .intersection(
      WorldGenerationJobErrorCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The failure code of the world generator job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  template: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (arn) of the world template.' }),
    )
    .exactOptional(),
  worldCount: z
    .intersection(
      WorldCountSchema,
      z.any().meta({ description: 'Information about the world count. ' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world generator job.',
        }),
    )
    .exactOptional(),
  worldTags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the generated worlds.',
        }),
    )
    .exactOptional(),
})

export type CreateWorldGenerationJobResponse = z.infer<
  typeof CreateWorldGenerationJobResponseSchema
>

export const TemplateNameSchema = z.string().regex(/.*/).min(0).max(255)

export type TemplateName = z.infer<typeof TemplateNameSchema>

export const CreateWorldTemplateResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the world template.' }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      CreatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the world template was created.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The name of the world template.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world template.',
        }),
    )
    .exactOptional(),
})

export type CreateWorldTemplateResponse = z.infer<typeof CreateWorldTemplateResponseSchema>

export const DeleteFleetResponseSchema = z
  .object({})
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DeleteFleetResponse = z.infer<typeof DeleteFleetResponseSchema>

export const DeleteRobotResponseSchema = z
  .object({})
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DeleteRobotResponse = z.infer<typeof DeleteRobotResponseSchema>

export const DeleteRobotApplicationResponseSchema = z.object({})

export type DeleteRobotApplicationResponse = z.infer<typeof DeleteRobotApplicationResponseSchema>

export const DeleteSimulationApplicationResponseSchema = z.object({})

export type DeleteSimulationApplicationResponse = z.infer<
  typeof DeleteSimulationApplicationResponseSchema
>

export const DeleteWorldTemplateResponseSchema = z.object({})

export type DeleteWorldTemplateResponse = z.infer<typeof DeleteWorldTemplateResponseSchema>

export const DeregisterRobotResponseSchema = z
  .object({
    fleet: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    robot: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DeregisterRobotResponse = z.infer<typeof DeregisterRobotResponseSchema>

export const RobotStatusSchema = z.enum([
  'Available',
  'Registered',
  'PendingNewDeployment',
  'Deploying',
  'Failed',
  'InSync',
  'NoResponse',
])

export type RobotStatus = z.infer<typeof RobotStatusSchema>

export const RobotDeploymentStepSchema = z.enum([
  'Validating',
  'DownloadingExtracting',
  'ExecutingDownloadCondition',
  'ExecutingPreLaunch',
  'Launching',
  'ExecutingPostLaunch',
  'Finished',
])

export type RobotDeploymentStep = z.infer<typeof RobotDeploymentStepSchema>

export const PercentDoneSchema = z.float32().min(0).max(100)

export type PercentDone = z.infer<typeof PercentDoneSchema>

export const GenericIntegerSchema = z.int()

export type GenericInteger = z.infer<typeof GenericIntegerSchema>

export const ProgressDetailSchema = z
  .object({
    currentProgress: z
      .intersection(
        RobotDeploymentStepSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current progress status.</p> <dl> <dt>Validating</dt> <dd> <p>Validating the deployment.</p> </dd> <dt>DownloadingExtracting</dt> <dd> <p>Downloading and extracting the bundle on the robot.</p> </dd> <dt>ExecutingPreLaunch</dt> <dd> <p>Executing pre-launch script(s) if provided.</p> </dd> <dt>Launching</dt> <dd> <p>Launching the robot application.</p> </dd> <dt>ExecutingPostLaunch</dt> <dd> <p>Executing post-launch script(s) if provided.</p> </dd> <dt>Finished</dt> <dd> <p>Deployment is complete.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    percentDone: z
      .intersection(
        PercentDoneSchema,
        z
          .any()
          .meta({
            description:
              'Precentage of the step that is done. This currently only applies to the <code>Downloading/Extracting</code> step of the deployment. It is empty for other steps.',
          }),
      )
      .exactOptional(),
    estimatedTimeRemainingSeconds: z
      .intersection(
        GenericIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Estimated amount of time in seconds remaining in the step. This currently only applies to the <code>Downloading/Extracting</code> step of the deployment. It is empty for other steps.',
          }),
      )
      .exactOptional(),
    targetResource: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the progress of a deployment job.' })

export type ProgressDetail = z.infer<typeof ProgressDetailSchema>

export const RobotDeploymentSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The robot deployment Amazon Resource Name (ARN).' }),
      )
      .exactOptional(),
    deploymentStartTime: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the deployment was started.',
          }),
      )
      .exactOptional(),
    deploymentFinishTime: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the deployment finished.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        RobotStatusSchema,
        z.any().meta({ description: 'The status of the robot deployment.' }),
      )
      .exactOptional(),
    progressDetail: z
      .intersection(
        ProgressDetailSchema,
        z.any().meta({ description: 'Information about how the deployment is progressing.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'A short description of the reason why the robot deployment failed.',
          }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        DeploymentJobErrorCodeSchema,
        z.any().meta({ description: 'The robot deployment failure code.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a robot deployment.' })

export type RobotDeployment = z.infer<typeof RobotDeploymentSchema>

export const RobotDeploymentSummarySchema = z.array(RobotDeploymentSchema)

export type RobotDeploymentSummary = z.infer<typeof RobotDeploymentSummarySchema>

export const DescribeDeploymentJobResponseSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
      )
      .exactOptional(),
    fleet: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DeploymentStatusSchema,
        z.any().meta({ description: 'The status of the deployment job.' }),
      )
      .exactOptional(),
    deploymentConfig: z
      .intersection(
        DeploymentConfigSchema,
        z.any().meta({ description: 'The deployment configuration.' }),
      )
      .exactOptional(),
    deploymentApplicationConfigs: z
      .intersection(
        DeploymentApplicationConfigsSchema,
        z.any().meta({ description: 'The deployment application configuration.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'A short description of the reason why the deployment job failed.',
          }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        DeploymentJobErrorCodeSchema,
        z.any().meta({ description: 'The deployment job failure code.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the deployment job was created.',
          }),
      )
      .exactOptional(),
    robotDeploymentSummary: z
      .intersection(
        RobotDeploymentSummarySchema,
        z.any().meta({ description: 'A list of robot deployment summaries.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({ description: 'The list of all tags added to the specified deployment job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DescribeDeploymentJobResponse = z.infer<typeof DescribeDeploymentJobResponseSchema>

export const RobotSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the robot.' }))
      .exactOptional(),
    fleetArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    status: z
      .intersection(RobotStatusSchema, z.any().meta({ description: 'The status of the robot.' }))
      .exactOptional(),
    greenGrassGroupId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The Greengrass group associated with the robot.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the robot was created.',
          }),
      )
      .exactOptional(),
    architecture: z
      .intersection(
        ArchitectureSchema,
        z.any().meta({ description: 'The architecture of the robot.' }),
      )
      .exactOptional(),
    lastDeploymentJob: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the last deployment job.' }),
      )
      .exactOptional(),
    lastDeploymentTime: z
      .intersection(
        CreatedAtSchema,
        z.any().meta({ description: 'The time of the last deployment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a robot.' })

export type Robot = z.infer<typeof RobotSchema>

export const RobotsSchema = z.array(RobotSchema).min(0).max(1000)

export type Robots = z.infer<typeof RobotsSchema>

export const DescribeFleetResponseSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the fleet.' }))
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    robots: z
      .intersection(RobotsSchema, z.any().meta({ description: 'A list of robots.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the fleet was created.',
          }),
      )
      .exactOptional(),
    lastDeploymentStatus: z
      .intersection(
        DeploymentStatusSchema,
        z.any().meta({ description: 'The status of the last deployment.' }),
      )
      .exactOptional(),
    lastDeploymentJob: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the last deployment job.' }),
      )
      .exactOptional(),
    lastDeploymentTime: z
      .intersection(
        CreatedAtSchema,
        z.any().meta({ description: 'The time of the last deployment.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The list of all tags added to the specified fleet.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DescribeFleetResponse = z.infer<typeof DescribeFleetResponseSchema>

export const DescribeRobotResponseSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the robot.' }))
      .exactOptional(),
    fleetArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    status: z
      .intersection(RobotStatusSchema, z.any().meta({ description: 'The status of the fleet.' }))
      .exactOptional(),
    greengrassGroupId: z
      .intersection(IdSchema, z.any().meta({ description: 'The Greengrass group id.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the robot was created.',
          }),
      )
      .exactOptional(),
    architecture: z
      .intersection(
        ArchitectureSchema,
        z.any().meta({ description: 'The target architecture of the robot application.' }),
      )
      .exactOptional(),
    lastDeploymentJob: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the last deployment job.' }),
      )
      .exactOptional(),
    lastDeploymentTime: z
      .intersection(
        CreatedAtSchema,
        z.any().meta({ description: 'The time of the last deployment job.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The list of all tags added to the specified robot.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DescribeRobotResponse = z.infer<typeof DescribeRobotResponseSchema>

export const ImageDigestSchema = z
  .string()
  .regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
  .min(0)
  .max(72)

export type ImageDigest = z.infer<typeof ImageDigestSchema>

export const DescribeRobotApplicationResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
    )
    .exactOptional(),
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the robot application.' }))
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the robot application.' }),
    )
    .exactOptional(),
  sources: z
    .intersection(
      SourcesSchema,
      z.any().meta({ description: 'The sources of the robot application.' }),
    )
    .exactOptional(),
  robotSoftwareSuite: z
    .intersection(
      RobotSoftwareSuiteSchema,
      z
        .any()
        .meta({
          description: 'The robot software suite (ROS distribution) used by the robot application.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision id of the robot application.' }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the robot application was last updated.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({ description: 'The list of all tags added to the specified robot application.' }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'The object that contains the Docker image URI used to create the robot application.',
        }),
    )
    .exactOptional(),
  imageDigest: z
    .intersection(
      ImageDigestSchema,
      z
        .any()
        .meta({
          description:
            'A SHA256 identifier for the Docker image that you use for your robot application.',
        }),
    )
    .exactOptional(),
})

export type DescribeRobotApplicationResponse = z.infer<
  typeof DescribeRobotApplicationResponseSchema
>

export const DescribeSimulationApplicationResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the robot simulation application.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the simulation application.' }),
    )
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the simulation application.' }),
    )
    .exactOptional(),
  sources: z
    .intersection(
      SourcesSchema,
      z.any().meta({ description: 'The sources of the simulation application.' }),
    )
    .exactOptional(),
  simulationSoftwareSuite: z
    .intersection(
      SimulationSoftwareSuiteSchema,
      z
        .any()
        .meta({ description: 'The simulation software suite used by the simulation application.' }),
    )
    .exactOptional(),
  robotSoftwareSuite: z
    .intersection(
      RobotSoftwareSuiteSchema,
      z
        .any()
        .meta({ description: 'Information about the robot software suite (ROS distribution).' }),
    )
    .exactOptional(),
  renderingEngine: z
    .intersection(
      RenderingEngineSchema,
      z.any().meta({ description: 'The rendering engine for the simulation application.' }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision id of the simulation application.' }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The list of all tags added to the specified simulation application.',
        }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'The object that contains the Docker image URI used to create the simulation application.',
        }),
    )
    .exactOptional(),
  imageDigest: z
    .intersection(
      ImageDigestSchema,
      z
        .any()
        .meta({
          description:
            'A SHA256 identifier for the Docker image that you use for your simulation application.',
        }),
    )
    .exactOptional(),
})

export type DescribeSimulationApplicationResponse = z.infer<
  typeof DescribeSimulationApplicationResponseSchema
>

export const DescribeSimulationJobResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
    )
    .exactOptional(),
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the simulation job.' }))
    .exactOptional(),
  status: z
    .intersection(
      SimulationJobStatusSchema,
      z.any().meta({ description: 'The status of the simulation job.' }),
    )
    .exactOptional(),
  lastStartedAt: z
    .intersection(
      LastStartedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last started.',
        }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation job was last updated.',
        }),
    )
    .exactOptional(),
  failureBehavior: z
    .intersection(
      FailureBehaviorSchema,
      z.any().meta({ description: 'The failure behavior for the simulation job.' }),
    )
    .exactOptional(),
  failureCode: z
    .intersection(
      SimulationJobErrorCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'Details about why the simulation job failed. For more information about troubleshooting, see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/troubleshooting.html">Troubleshooting</a>.',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  outputLocation: z
    .intersection(
      OutputLocationSchema,
      z.any().meta({ description: 'Location for output files generated by the simulation job.' }),
    )
    .exactOptional(),
  loggingConfig: z
    .intersection(LoggingConfigSchema, z.any().meta({ description: 'The logging configuration.' }))
    .exactOptional(),
  maxJobDurationInSeconds: z
    .intersection(
      JobDurationSchema,
      z
        .any()
        .meta({
          description:
            'The maximum job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
        }),
    )
    .exactOptional(),
  simulationTimeMillis: z
    .intersection(
      SimulationTimeMillisSchema,
      z.any().meta({ description: 'The simulation job execution duration in milliseconds.' }),
    )
    .exactOptional(),
  iamRole: z
    .intersection(
      IamRoleSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf.',
        }),
    )
    .exactOptional(),
  robotApplications: z
    .intersection(
      RobotApplicationConfigsSchema,
      z.any().meta({ description: 'A list of robot applications.' }),
    )
    .exactOptional(),
  simulationApplications: z
    .intersection(
      SimulationApplicationConfigsSchema,
      z.any().meta({ description: 'A list of simulation applications.' }),
    )
    .exactOptional(),
  dataSources: z
    .intersection(
      DataSourcesSchema,
      z.any().meta({ description: 'The data sources for the simulation job.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The list of all tags added to the specified simulation job.' }),
    )
    .exactOptional(),
  vpcConfig: z
    .intersection(VPCConfigResponseSchema, z.any().meta({ description: 'The VPC configuration.' }))
    .exactOptional(),
  networkInterface: z
    .intersection(
      NetworkInterfaceSchema,
      z.any().meta({ description: 'The network interface information for the simulation job.' }),
    )
    .exactOptional(),
  compute: z
    .intersection(
      ComputeResponseSchema,
      z.any().meta({ description: 'Compute information for the simulation job.' }),
    )
    .exactOptional(),
})

export type DescribeSimulationJobResponse = z.infer<typeof DescribeSimulationJobResponseSchema>

export const SimulationJobBatchStatusSchema = z.enum([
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

export type SimulationJobBatchStatus = z.infer<typeof SimulationJobBatchStatusSchema>

export const BatchTimeoutInSecondsSchema = z.int()

export type BatchTimeoutInSeconds = z.infer<typeof BatchTimeoutInSecondsSchema>

export const MaxConcurrencySchema = z.int()

export type MaxConcurrency = z.infer<typeof MaxConcurrencySchema>

export const BatchPolicySchema = z
  .object({
    timeoutInSeconds: z
      .intersection(
        BatchTimeoutInSecondsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
          }),
      )
      .exactOptional(),
    maxConcurrency: z
      .intersection(
        MaxConcurrencySchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the batch policy.' })

export type BatchPolicy = z.infer<typeof BatchPolicySchema>

export const SimulationJobBatchErrorCodeSchema = z.literal('InternalServiceError')

export type SimulationJobBatchErrorCode = z.infer<typeof SimulationJobBatchErrorCodeSchema>

export const DataSourceConfigsSchema = z.array(DataSourceConfigSchema).min(1).max(6)

export type DataSourceConfigs = z.infer<typeof DataSourceConfigsSchema>

export const VPCConfigSchema = z
  .object({
    subnets: z.intersection(
      SubnetsSchema,
      z.any().meta({ description: 'A list of one or more subnet IDs in your VPC.' }),
    ),
    securityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z.any().meta({ description: 'A list of one or more security groups IDs in your VPC.' }),
      )
      .exactOptional(),
    assignPublicIp: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'A boolean indicating whether to assign a public IP address.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
  })

export type VPCConfig = z.infer<typeof VPCConfigSchema>

export const ComputeSchema = z
  .object({
    simulationUnitLimit: z
      .intersection(
        SimulationUnitSchema,
        z
          .any()
          .meta({
            description:
              'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
          }),
      )
      .exactOptional(),
    computeType: z
      .intersection(
        ComputeTypeSchema,
        z.any().meta({ description: 'Compute type information for the simulation job.' }),
      )
      .exactOptional(),
    gpuUnitLimit: z
      .intersection(
        GPUUnitSchema,
        z
          .any()
          .meta({
            description:
              'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Compute information for the simulation job.' })

export type Compute = z.infer<typeof ComputeSchema>

export const SimulationJobRequestSchema = z
  .object({
    outputLocation: OutputLocationSchema.exactOptional(),
    loggingConfig: LoggingConfigSchema.exactOptional(),
    maxJobDurationInSeconds: z.intersection(
      JobDurationSchema,
      z
        .any()
        .meta({
          description:
            'The maximum simulation job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
        }),
    ),
    iamRole: z
      .intersection(
        IamRoleSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
          }),
      )
      .exactOptional(),
    failureBehavior: z
      .intersection(
        FailureBehaviorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the host running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    useDefaultApplications: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean indicating whether to use default applications in the simulation job. Default applications include Gazebo, rqt, rviz and terminal access. ',
          }),
      )
      .exactOptional(),
    robotApplications: z
      .intersection(
        RobotApplicationConfigsSchema,
        z.any().meta({ description: 'The robot applications to use in the simulation job.' }),
      )
      .exactOptional(),
    simulationApplications: z
      .intersection(
        SimulationApplicationConfigsSchema,
        z.any().meta({ description: 'The simulation applications to use in the simulation job.' }),
      )
      .exactOptional(),
    dataSources: z
      .intersection(
        DataSourceConfigsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
          }),
      )
      .exactOptional(),
    vpcConfig: VPCConfigSchema.exactOptional(),
    compute: z
      .intersection(
        ComputeSchema,
        z.any().meta({ description: 'Compute information for the simulation job' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the simulation job request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a simulation job request.' })

export type SimulationJobRequest = z.infer<typeof SimulationJobRequestSchema>

export const FailedAtSchema = z.iso.datetime({ offset: true })

export type FailedAt = z.infer<typeof FailedAtSchema>

export const FailedCreateSimulationJobRequestSchema = z
  .object({
    request: z
      .intersection(
        SimulationJobRequestSchema,
        z.any().meta({ description: 'The simulation job request.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The failure reason of the simulation job request.' }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        SimulationJobErrorCodeSchema,
        z.any().meta({ description: 'The failure code.' }),
      )
      .exactOptional(),
    failedAt: z
      .intersection(
        FailedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the simulation job batch failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a failed create simulation job request.' })

export type FailedCreateSimulationJobRequest = z.infer<
  typeof FailedCreateSimulationJobRequestSchema
>

export const FailedCreateSimulationJobRequestsSchema = z.array(
  FailedCreateSimulationJobRequestSchema,
)

export type FailedCreateSimulationJobRequests = z.infer<
  typeof FailedCreateSimulationJobRequestsSchema
>

export const CreateSimulationJobRequestsSchema = z
  .array(SimulationJobRequestSchema)
  .min(1)
  .max(1000)

export type CreateSimulationJobRequests = z.infer<typeof CreateSimulationJobRequestsSchema>

export const SimulationApplicationNamesSchema = z.array(NameSchema)

export type SimulationApplicationNames = z.infer<typeof SimulationApplicationNamesSchema>

export const RobotApplicationNamesSchema = z.array(NameSchema)

export type RobotApplicationNames = z.infer<typeof RobotApplicationNamesSchema>

export const DataSourceNamesSchema = z.array(NameSchema)

export type DataSourceNames = z.infer<typeof DataSourceNamesSchema>

export const SimulationJobSummarySchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        LastUpdatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the simulation job was last updated.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the simulation job.' }))
      .exactOptional(),
    status: z
      .intersection(
        SimulationJobStatusSchema,
        z.any().meta({ description: 'The status of the simulation job.' }),
      )
      .exactOptional(),
    simulationApplicationNames: z
      .intersection(
        SimulationApplicationNamesSchema,
        z.any().meta({ description: 'A list of simulation job simulation application names.' }),
      )
      .exactOptional(),
    robotApplicationNames: z
      .intersection(
        RobotApplicationNamesSchema,
        z.any().meta({ description: 'A list of simulation job robot application names.' }),
      )
      .exactOptional(),
    dataSourceNames: z
      .intersection(
        DataSourceNamesSchema,
        z.any().meta({ description: 'The names of the data sources.' }),
      )
      .exactOptional(),
    computeType: z
      .intersection(
        ComputeTypeSchema,
        z.any().meta({ description: 'The compute type for the simulation job summary.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information for a simulation job.' })

export type SimulationJobSummary = z.infer<typeof SimulationJobSummarySchema>

export const SimulationJobSummariesSchema = z.array(SimulationJobSummarySchema).min(0).max(100)

export type SimulationJobSummaries = z.infer<typeof SimulationJobSummariesSchema>

export const DescribeSimulationJobBatchResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the batch.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      SimulationJobBatchStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation job batch was last updated.',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      CreatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation job batch was created.',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  batchPolicy: z
    .intersection(BatchPolicySchema, z.any().meta({ description: 'The batch policy.' }))
    .exactOptional(),
  failureCode: z
    .intersection(
      SimulationJobBatchErrorCodeSchema,
      z.any().meta({ description: 'The failure code of the simulation job batch.' }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The reason the simulation job batch failed.' }),
    )
    .exactOptional(),
  failedRequests: z
    .intersection(
      FailedCreateSimulationJobRequestsSchema,
      z
        .any()
        .meta({
          description:
            'A list of failed create simulation job requests. The request failed to be created into a simulation job. Failed requests do not have a simulation job ID. ',
        }),
    )
    .exactOptional(),
  pendingRequests: z
    .intersection(
      CreateSimulationJobRequestsSchema,
      z
        .any()
        .meta({
          description:
            'A list of pending simulation job requests. These requests have not yet been created into simulation jobs.',
        }),
    )
    .exactOptional(),
  createdRequests: z
    .intersection(
      SimulationJobSummariesSchema,
      z.any().meta({ description: 'A list of created simulation job summaries.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the simulation job batch.',
        }),
    )
    .exactOptional(),
})

export type DescribeSimulationJobBatchResponse = z.infer<
  typeof DescribeSimulationJobBatchResponseSchema
>

export const JsonSchema = z
  .string()
  .regex(/[\S\s]+/)
  .min(1)
  .max(262144)

export type Json = z.infer<typeof JsonSchema>

export const DescribeWorldResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (arn) of the world.' }),
    )
    .exactOptional(),
  generationJob: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (arn) of the world generation job that generated the world.',
        }),
    )
    .exactOptional(),
  template: z
    .intersection(ArnSchema, z.any().meta({ description: 'The world template.' }))
    .exactOptional(),
  createdAt: z
    .intersection(
      CreatedAtSchema,
      z
        .any()
        .meta({
          description: 'The time, in milliseconds since the epoch, when the world was created.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world.',
        }),
    )
    .exactOptional(),
  worldDescriptionBody: z
    .intersection(
      JsonSchema,
      z
        .any()
        .meta({
          description:
            'Returns the JSON formatted string that describes the contents of your world.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorldResponse = z.infer<typeof DescribeWorldResponseSchema>

export const DescribeWorldExportJobResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the world export job.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      WorldExportJobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> and <code>failureReason</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      CreatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the world export job was created.',
        }),
    )
    .exactOptional(),
  failureCode: z
    .intersection(
      WorldExportJobErrorCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The reason why the world export job failed.' }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  worlds: z
    .intersection(
      ArnsSchema,
      z
        .any()
        .meta({
          description:
            'A list of Amazon Resource Names (arns) that correspond to worlds to be exported.',
        }),
    )
    .exactOptional(),
  outputLocation: OutputLocationSchema.exactOptional(),
  iamRole: z
    .intersection(
      IamRoleSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world export job.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorldExportJobResponse = z.infer<typeof DescribeWorldExportJobResponseSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const WorldFailureSchema = z
  .object({
    failureCode: z
      .intersection(
        WorldGenerationJobErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    sampleFailureReason: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The sample reason why the world failed. World errors are aggregated. A sample is used as the <code>sampleFailureReason</code>. ',
          }),
      )
      .exactOptional(),
    failureCount: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of failed worlds.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a failed world.' })

export type WorldFailure = z.infer<typeof WorldFailureSchema>

export const WorldFailuresSchema = z.array(WorldFailureSchema).min(0).max(100)

export type WorldFailures = z.infer<typeof WorldFailuresSchema>

export const FailureSummarySchema = z
  .object({
    totalFailureCount: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The total number of failures.' }))
      .exactOptional(),
    failures: z
      .intersection(WorldFailuresSchema, z.any().meta({ description: 'The worlds that failed.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about worlds that failed.' })

export type FailureSummary = z.infer<typeof FailureSummarySchema>

export const FinishedWorldsSummarySchema = z
  .object({
    finishedCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The total number of finished worlds.' }),
      )
      .exactOptional(),
    succeededWorlds: z
      .intersection(ArnsSchema, z.any().meta({ description: 'A list of worlds that succeeded.' }))
      .exactOptional(),
    failureSummary: z
      .intersection(
        FailureSummarySchema,
        z.any().meta({ description: 'Information about worlds that failed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about worlds that finished.' })

export type FinishedWorldsSummary = z.infer<typeof FinishedWorldsSummarySchema>

export const DescribeWorldGenerationJobResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the world generation job.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      WorldGenerationJobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the world generation job:</p> <dl> <dt>Pending</dt> <dd> <p>The world generation job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generation job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generation job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generation job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generation job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generation job is being cancelled.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      CreatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the world generation job was created.',
        }),
    )
    .exactOptional(),
  failureCode: z
    .intersection(
      WorldGenerationJobErrorCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The failure code of the world generation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The reason why the world generation job failed.' }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  template: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (arn) of the world template.' }),
    )
    .exactOptional(),
  worldCount: z
    .intersection(
      WorldCountSchema,
      z.any().meta({ description: 'Information about the world count.' }),
    )
    .exactOptional(),
  finishedWorldsSummary: z
    .intersection(
      FinishedWorldsSummarySchema,
      z.any().meta({ description: 'Summary information about finished worlds.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world generation job.',
        }),
    )
    .exactOptional(),
  worldTags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the generated worlds.',
        }),
    )
    .exactOptional(),
})

export type DescribeWorldGenerationJobResponse = z.infer<
  typeof DescribeWorldGenerationJobResponseSchema
>

export const DescribeWorldTemplateResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the world template.' }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The name of the world template.' }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      CreatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the world template was created.',
        }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the world template was last updated.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world template.',
        }),
    )
    .exactOptional(),
  version: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: "The version of the world template that you're using." }),
    )
    .exactOptional(),
})

export type DescribeWorldTemplateResponse = z.infer<typeof DescribeWorldTemplateResponseSchema>

export const GetWorldTemplateBodyResponseSchema = z.object({
  templateBody: z
    .intersection(JsonSchema, z.any().meta({ description: 'The world template body.' }))
    .exactOptional(),
})

export type GetWorldTemplateBodyResponse = z.infer<typeof GetWorldTemplateBodyResponseSchema>

export const DeploymentJobSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
      )
      .exactOptional(),
    fleet: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DeploymentStatusSchema,
        z.any().meta({ description: 'The status of the deployment job.' }),
      )
      .exactOptional(),
    deploymentApplicationConfigs: z
      .intersection(
        DeploymentApplicationConfigsSchema,
        z.any().meta({ description: 'The deployment application configuration.' }),
      )
      .exactOptional(),
    deploymentConfig: z
      .intersection(
        DeploymentConfigSchema,
        z.any().meta({ description: 'The deployment configuration.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'A short description of the reason why the deployment job failed.',
          }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        DeploymentJobErrorCodeSchema,
        z.any().meta({ description: 'The deployment job failure code.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the deployment job was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a deployment job.' })

export type DeploymentJob = z.infer<typeof DeploymentJobSchema>

export const DeploymentJobsSchema = z.array(DeploymentJobSchema).min(0).max(200)

export type DeploymentJobs = z.infer<typeof DeploymentJobsSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-\/+=]*/)
  .min(1)
  .max(2048)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListDeploymentJobsResponseSchema = z
  .object({
    deploymentJobs: z
      .intersection(
        DeploymentJobsSchema,
        z
          .any()
          .meta({
            description: 'A list of deployment jobs that meet the criteria of the request.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListDeploymentJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type ListDeploymentJobsResponse = z.infer<typeof ListDeploymentJobsResponseSchema>

export const FilterValuesSchema = z.array(NameSchema).length(1)

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const FilterSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the filter.' }))
      .exactOptional(),
    values: z
      .intersection(FilterValuesSchema, z.any().meta({ description: 'A list of values.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a filter.' })

export type Filter = z.infer<typeof FilterSchema>

export const FleetSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the fleet.' }))
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the fleet was created.',
          }),
      )
      .exactOptional(),
    lastDeploymentStatus: z
      .intersection(
        DeploymentStatusSchema,
        z.any().meta({ description: 'The status of the last fleet deployment.' }),
      )
      .exactOptional(),
    lastDeploymentJob: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the last deployment job.' }),
      )
      .exactOptional(),
    lastDeploymentTime: z
      .intersection(
        CreatedAtSchema,
        z.any().meta({ description: 'The time of the last deployment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a fleet.' })

export type Fleet = z.infer<typeof FleetSchema>

export const FleetsSchema = z.array(FleetSchema).min(0).max(200)

export type Fleets = z.infer<typeof FleetsSchema>

export const ListFleetsResponseSchema = z
  .object({
    fleetDetails: z
      .intersection(
        FleetsSchema,
        z.any().meta({ description: 'A list of fleet details meeting the request criteria.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListFleets</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type ListFleetsResponse = z.infer<typeof ListFleetsResponseSchema>

export const RobotApplicationSummarySchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the robot application.' }))
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the robot application.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        LastUpdatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the robot application was last updated.',
          }),
      )
      .exactOptional(),
    robotSoftwareSuite: z
      .intersection(
        RobotSoftwareSuiteSchema,
        z
          .any()
          .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information for a robot application.' })

export type RobotApplicationSummary = z.infer<typeof RobotApplicationSummarySchema>

export const RobotApplicationSummariesSchema = z
  .array(RobotApplicationSummarySchema)
  .min(0)
  .max(100)

export type RobotApplicationSummaries = z.infer<typeof RobotApplicationSummariesSchema>

export const ListRobotApplicationsResponseSchema = z.object({
  robotApplicationSummaries: z
    .intersection(
      RobotApplicationSummariesSchema,
      z
        .any()
        .meta({
          description:
            'A list of robot application summaries that meet the criteria of the request.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
})

export type ListRobotApplicationsResponse = z.infer<typeof ListRobotApplicationsResponseSchema>

export const ListRobotsResponseSchema = z
  .object({
    robots: z
      .intersection(
        RobotsSchema,
        z.any().meta({ description: 'A list of robots that meet the criteria of the request.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobots</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type ListRobotsResponse = z.infer<typeof ListRobotsResponseSchema>

export const SimulationApplicationSummarySchema = z
  .object({
    name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the simulation application.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the simulation application.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the simulation application.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        LastUpdatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the simulation application was last updated.',
          }),
      )
      .exactOptional(),
    robotSoftwareSuite: z
      .intersection(
        RobotSoftwareSuiteSchema,
        z
          .any()
          .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
      )
      .exactOptional(),
    simulationSoftwareSuite: z
      .intersection(
        SimulationSoftwareSuiteSchema,
        z.any().meta({ description: 'Information about a simulation software suite.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information for a simulation application.' })

export type SimulationApplicationSummary = z.infer<typeof SimulationApplicationSummarySchema>

export const SimulationApplicationSummariesSchema = z
  .array(SimulationApplicationSummarySchema)
  .min(0)
  .max(100)

export type SimulationApplicationSummaries = z.infer<typeof SimulationApplicationSummariesSchema>

export const ListSimulationApplicationsResponseSchema = z.object({
  simulationApplicationSummaries: z
    .intersection(
      SimulationApplicationSummariesSchema,
      z
        .any()
        .meta({
          description:
            'A list of simulation application summaries that meet the criteria of the request.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
})

export type ListSimulationApplicationsResponse = z.infer<
  typeof ListSimulationApplicationsResponseSchema
>

export const SimulationJobBatchSummarySchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the batch.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        LastUpdatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the simulation job batch was last updated.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the simulation job batch was created.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        SimulationJobBatchStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the simulation job batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    failedRequestCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of failed simulation job requests.' }),
      )
      .exactOptional(),
    pendingRequestCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of pending simulation job requests.' }),
      )
      .exactOptional(),
    createdRequestCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of created simulation job requests.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a simulation job batch.' })

export type SimulationJobBatchSummary = z.infer<typeof SimulationJobBatchSummarySchema>

export const SimulationJobBatchSummariesSchema = z.array(SimulationJobBatchSummarySchema)

export type SimulationJobBatchSummaries = z.infer<typeof SimulationJobBatchSummariesSchema>

export const ListSimulationJobBatchesResponseSchema = z.object({
  simulationJobBatchSummaries: z
    .intersection(
      SimulationJobBatchSummariesSchema,
      z.any().meta({ description: 'A list of simulation job batch summaries.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
})

export type ListSimulationJobBatchesResponse = z.infer<
  typeof ListSimulationJobBatchesResponseSchema
>

export const ListSimulationJobsResponseSchema = z.object({
  simulationJobSummaries: z.intersection(
    SimulationJobSummariesSchema,
    z
      .any()
      .meta({
        description: 'A list of simulation job summaries that meet the criteria of the request.',
      }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
})

export type ListSimulationJobsResponse = z.infer<typeof ListSimulationJobsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The list of all tags added to the specified resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const WorldExportJobSummarySchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the world export job.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        WorldExportJobStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the world export job was created.',
          }),
      )
      .exactOptional(),
    worlds: z
      .intersection(ArnsSchema, z.any().meta({ description: 'A list of worlds.' }))
      .exactOptional(),
    outputLocation: OutputLocationSchema.exactOptional(),
  })
  .meta({ description: 'Information about a world export job.' })

export type WorldExportJobSummary = z.infer<typeof WorldExportJobSummarySchema>

export const WorldExportJobSummariesSchema = z.array(WorldExportJobSummarySchema).min(0).max(100)

export type WorldExportJobSummaries = z.infer<typeof WorldExportJobSummariesSchema>

export const ListWorldExportJobsResponseSchema = z.object({
  worldExportJobSummaries: z.intersection(
    WorldExportJobSummariesSchema,
    z.any().meta({ description: 'Summary information for world export jobs.' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
})

export type ListWorldExportJobsResponse = z.infer<typeof ListWorldExportJobsResponseSchema>

export const WorldGenerationJobSummarySchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the world generator job.' }),
      )
      .exactOptional(),
    template: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (arn) of the world template.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the world generator job was created.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        WorldGenerationJobStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the world generator job:</p> <dl> <dt>Pending</dt> <dd> <p>The world generator job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generator job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generator job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generator job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generator job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generator job is being cancelled.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    worldCount: z
      .intersection(
        WorldCountSchema,
        z.any().meta({ description: 'Information about the world count.' }),
      )
      .exactOptional(),
    succeededWorldCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of worlds that were generated.' }),
      )
      .exactOptional(),
    failedWorldCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of worlds that failed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a world generator job.' })

export type WorldGenerationJobSummary = z.infer<typeof WorldGenerationJobSummarySchema>

export const WorldGenerationJobSummariesSchema = z
  .array(WorldGenerationJobSummarySchema)
  .min(0)
  .max(100)

export type WorldGenerationJobSummaries = z.infer<typeof WorldGenerationJobSummariesSchema>

export const ListWorldGenerationJobsResponseSchema = z.object({
  worldGenerationJobSummaries: z.intersection(
    WorldGenerationJobSummariesSchema,
    z.any().meta({ description: 'Summary information for world generator jobs.' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGeneratorJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
})

export type ListWorldGenerationJobsResponse = z.infer<typeof ListWorldGenerationJobsResponseSchema>

export const TemplateSummarySchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the template.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the template was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        LastUpdatedAtSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the template was last updated.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(TemplateNameSchema, z.any().meta({ description: 'The name of the template.' }))
      .exactOptional(),
    version: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: "The version of the template that you're using." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information for a template.' })

export type TemplateSummary = z.infer<typeof TemplateSummarySchema>

export const TemplateSummariesSchema = z.array(TemplateSummarySchema)

export type TemplateSummaries = z.infer<typeof TemplateSummariesSchema>

export const ListWorldTemplatesResponseSchema = z.object({
  templateSummaries: z
    .intersection(
      TemplateSummariesSchema,
      z.any().meta({ description: 'Summary information for templates.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
})

export type ListWorldTemplatesResponse = z.infer<typeof ListWorldTemplatesResponseSchema>

export const WorldSummarySchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the world.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the world was created.',
          }),
      )
      .exactOptional(),
    generationJob: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (arn) of the world generation job.' }),
      )
      .exactOptional(),
    template: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (arn) of the world template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a world.' })

export type WorldSummary = z.infer<typeof WorldSummarySchema>

export const WorldSummariesSchema = z.array(WorldSummarySchema)

export type WorldSummaries = z.infer<typeof WorldSummariesSchema>

export const ListWorldsResponseSchema = z.object({
  worldSummaries: z
    .intersection(
      WorldSummariesSchema,
      z.any().meta({ description: 'Summary information for worlds.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
})

export type ListWorldsResponse = z.infer<typeof ListWorldsResponseSchema>

export const RegisterRobotResponseSchema = z
  .object({
    fleet: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the fleet that the robot will join.',
          }),
      )
      .exactOptional(),
    robot: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'Information about the robot registration.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type RegisterRobotResponse = z.infer<typeof RegisterRobotResponseSchema>

export const RestartSimulationJobResponseSchema = z.object({})

export type RestartSimulationJobResponse = z.infer<typeof RestartSimulationJobResponseSchema>

export const StartSimulationJobBatchResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (arn) of the batch.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      SimulationJobBatchStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the simulation job batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      CreatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation job batch was created.',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  batchPolicy: z
    .intersection(BatchPolicySchema, z.any().meta({ description: 'The batch policy.' }))
    .exactOptional(),
  failureCode: z
    .intersection(
      SimulationJobBatchErrorCodeSchema,
      z.any().meta({ description: 'The failure code if the simulation job batch failed.' }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The reason the simulation job batch failed.' }),
    )
    .exactOptional(),
  failedRequests: z
    .intersection(
      FailedCreateSimulationJobRequestsSchema,
      z
        .any()
        .meta({
          description:
            'A list of failed simulation job requests. The request failed to be created into a simulation job. Failed requests do not have a simulation job ID. ',
        }),
    )
    .exactOptional(),
  pendingRequests: z
    .intersection(
      CreateSimulationJobRequestsSchema,
      z
        .any()
        .meta({
          description:
            'A list of pending simulation job requests. These requests have not yet been created into simulation jobs.',
        }),
    )
    .exactOptional(),
  createdRequests: z
    .intersection(
      SimulationJobSummariesSchema,
      z.any().meta({ description: 'A list of created simulation job request summaries.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the deployment job batch.',
        }),
    )
    .exactOptional(),
})

export type StartSimulationJobBatchResponse = z.infer<typeof StartSimulationJobBatchResponseSchema>

export const SyncDeploymentJobResponseSchema = z
  .object({
    arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the synchronization request.' }),
      )
      .exactOptional(),
    fleet: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DeploymentStatusSchema,
        z.any().meta({ description: 'The status of the synchronization job.' }),
      )
      .exactOptional(),
    deploymentConfig: z
      .intersection(
        DeploymentConfigSchema,
        z.any().meta({ description: 'Information about the deployment configuration.' }),
      )
      .exactOptional(),
    deploymentApplicationConfigs: z
      .intersection(
        DeploymentApplicationConfigsSchema,
        z
          .any()
          .meta({ description: 'Information about the deployment application configurations.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The failure reason if the job fails.' }),
      )
      .exactOptional(),
    failureCode: z
      .intersection(
        DeploymentJobErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The failure code if the job fails:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the fleet was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type SyncDeploymentJobResponse = z.infer<typeof SyncDeploymentJobResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/[a-zA-Z0-9 _.\-\/+=:]*/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateRobotApplicationResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the updated robot application.' }),
    )
    .exactOptional(),
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the robot application.' }))
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the robot application.' }),
    )
    .exactOptional(),
  sources: z
    .intersection(
      SourcesSchema,
      z.any().meta({ description: 'The sources of the robot application.' }),
    )
    .exactOptional(),
  robotSoftwareSuite: z
    .intersection(
      RobotSoftwareSuiteSchema,
      z
        .any()
        .meta({
          description: 'The robot software suite (ROS distribution) used by the robot application.',
        }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the robot application was last updated.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision id of the robot application.' }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description: 'The object that contains the Docker image URI for your robot application.',
        }),
    )
    .exactOptional(),
})

export type UpdateRobotApplicationResponse = z.infer<typeof UpdateRobotApplicationResponseSchema>

export const UpdateSimulationApplicationResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the updated simulation application.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the simulation application.' }),
    )
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the robot application.' }),
    )
    .exactOptional(),
  sources: z
    .intersection(
      SourcesSchema,
      z.any().meta({ description: 'The sources of the simulation application.' }),
    )
    .exactOptional(),
  simulationSoftwareSuite: z
    .intersection(
      SimulationSoftwareSuiteSchema,
      z
        .any()
        .meta({ description: 'The simulation software suite used by the simulation application.' }),
    )
    .exactOptional(),
  robotSoftwareSuite: z
    .intersection(
      RobotSoftwareSuiteSchema,
      z
        .any()
        .meta({ description: 'Information about the robot software suite (ROS distribution).' }),
    )
    .exactOptional(),
  renderingEngine: z
    .intersection(
      RenderingEngineSchema,
      z.any().meta({ description: 'The rendering engine for the simulation application.' }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the simulation application was last updated.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision id of the simulation application.' }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'The object that contains the Docker image URI used for your simulation application.',
        }),
    )
    .exactOptional(),
})

export type UpdateSimulationApplicationResponse = z.infer<
  typeof UpdateSimulationApplicationResponseSchema
>

export const UpdateWorldTemplateResponseSchema = z.object({
  arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (arn) of the world template.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The name of the world template.' }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      CreatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the world template was created.',
        }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      LastUpdatedAtSchema,
      z
        .any()
        .meta({
          description:
            'The time, in milliseconds since the epoch, when the world template was last updated.',
        }),
    )
    .exactOptional(),
})

export type UpdateWorldTemplateResponse = z.infer<typeof UpdateWorldTemplateResponseSchema>

export const BatchDeleteWorldsRequestSchema = z.object({
  worlds: z.intersection(
    ArnsSchema,
    z
      .any()
      .meta({
        description: 'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
      }),
  ),
})

export type BatchDeleteWorldsRequest = z.infer<typeof BatchDeleteWorldsRequestSchema>

export const BatchDescribeSimulationJobRequestSchema = z.object({
  jobs: z.intersection(
    ArnsSchema,
    z
      .any()
      .meta({
        description: 'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
      }),
  ),
})

export type BatchDescribeSimulationJobRequest = z.infer<
  typeof BatchDescribeSimulationJobRequestSchema
>

export const CancelDeploymentJobRequestSchema = z
  .object({
    job: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The deployment job ARN to cancel.' }),
    ),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type CancelDeploymentJobRequest = z.infer<typeof CancelDeploymentJobRequestSchema>

export const CancelSimulationJobBatchRequestSchema = z.object({
  batch: z.intersection(ArnSchema, z.any().meta({ description: 'The id of the batch to cancel.' })),
})

export type CancelSimulationJobBatchRequest = z.infer<typeof CancelSimulationJobBatchRequestSchema>

export const CancelSimulationJobRequestSchema = z.object({
  job: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The simulation job ARN to cancel.' }),
  ),
})

export type CancelSimulationJobRequest = z.infer<typeof CancelSimulationJobRequestSchema>

export const CancelWorldExportJobRequestSchema = z.object({
  job: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (arn) of the world export job to cancel.' }),
  ),
})

export type CancelWorldExportJobRequest = z.infer<typeof CancelWorldExportJobRequestSchema>

export const CancelWorldGenerationJobRequestSchema = z.object({
  job: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (arn) of the world generator job to cancel.',
      }),
  ),
})

export type CancelWorldGenerationJobRequest = z.infer<typeof CancelWorldGenerationJobRequestSchema>

export const CreateDeploymentJobRequestSchema = z
  .object({
    deploymentConfig: z
      .intersection(
        DeploymentConfigSchema,
        z.any().meta({ description: 'The requested deployment configuration.' }),
      )
      .exactOptional(),
    clientRequestToken: z.intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
    fleet: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet to deploy.' }),
    ),
    deploymentApplicationConfigs: z.intersection(
      DeploymentApplicationConfigsSchema,
      z.any().meta({ description: 'The deployment application configuration.' }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the deployment job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type CreateDeploymentJobRequest = z.infer<typeof CreateDeploymentJobRequestSchema>

export const CreateFleetRequestSchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the fleet.' })),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the fleet.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type CreateFleetRequest = z.infer<typeof CreateFleetRequestSchema>

export const SourceConfigsSchema = z.array(SourceConfigSchema)

export type SourceConfigs = z.infer<typeof SourceConfigsSchema>

export const CreateRobotApplicationRequestSchema = z.object({
  name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the robot application.' }),
  ),
  sources: z
    .intersection(
      SourceConfigsSchema,
      z.any().meta({ description: 'The sources of the robot application.' }),
    )
    .exactOptional(),
  robotSoftwareSuite: z.intersection(
    RobotSoftwareSuiteSchema,
    z
      .any()
      .meta({
        description: 'The robot software suite (ROS distribuition) used by the robot application.',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the robot application.',
        }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'The object that contains that URI of the Docker image that you use for your robot application.',
        }),
    )
    .exactOptional(),
})

export type CreateRobotApplicationRequest = z.infer<typeof CreateRobotApplicationRequestSchema>

export const S3EtagsSchema = z.array(S3EtagSchema)

export type S3Etags = z.infer<typeof S3EtagsSchema>

export const CreateRobotApplicationVersionRequestSchema = z.object({
  application: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The application information for the robot application.' }),
  ),
  currentRevisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        }),
    )
    .exactOptional(),
  s3Etags: z
    .intersection(
      S3EtagsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
        }),
    )
    .exactOptional(),
  imageDigest: z
    .intersection(
      ImageDigestSchema,
      z
        .any()
        .meta({
          description:
            'A SHA256 identifier for the Docker image that you use for your robot application.',
        }),
    )
    .exactOptional(),
})

export type CreateRobotApplicationVersionRequest = z.infer<
  typeof CreateRobotApplicationVersionRequestSchema
>

export const CreateRobotRequestSchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name for the robot.' })),
    architecture: z.intersection(
      ArchitectureSchema,
      z.any().meta({ description: 'The target architecture of the robot.' }),
    ),
    greengrassGroupId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The Greengrass group id.' }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the robot.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type CreateRobotRequest = z.infer<typeof CreateRobotRequestSchema>

export const CreateSimulationApplicationRequestSchema = z.object({
  name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the simulation application.' }),
  ),
  sources: z
    .intersection(
      SourceConfigsSchema,
      z.any().meta({ description: 'The sources of the simulation application.' }),
    )
    .exactOptional(),
  simulationSoftwareSuite: z.intersection(
    SimulationSoftwareSuiteSchema,
    z
      .any()
      .meta({ description: 'The simulation software suite used by the simulation application.' }),
  ),
  robotSoftwareSuite: z.intersection(
    RobotSoftwareSuiteSchema,
    z
      .any()
      .meta({
        description:
          'The robot software suite (ROS distribution) used by the simulation application.',
      }),
  ),
  renderingEngine: z
    .intersection(
      RenderingEngineSchema,
      z.any().meta({ description: 'The rendering engine for the simulation application.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the simulation application.',
        }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'The object that contains the Docker image URI used to create your simulation application.',
        }),
    )
    .exactOptional(),
})

export type CreateSimulationApplicationRequest = z.infer<
  typeof CreateSimulationApplicationRequestSchema
>

export const CreateSimulationApplicationVersionRequestSchema = z.object({
  application: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The application information for the simulation application.' }),
  ),
  currentRevisionId: z
    .intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        }),
    )
    .exactOptional(),
  s3Etags: z
    .intersection(
      S3EtagsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
        }),
    )
    .exactOptional(),
  imageDigest: z
    .intersection(
      ImageDigestSchema,
      z
        .any()
        .meta({
          description:
            'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
        }),
    )
    .exactOptional(),
})

export type CreateSimulationApplicationVersionRequest = z.infer<
  typeof CreateSimulationApplicationVersionRequestSchema
>

export const CreateSimulationJobRequestSchema = z.object({
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  outputLocation: z
    .intersection(
      OutputLocationSchema,
      z.any().meta({ description: 'Location for output files generated by the simulation job.' }),
    )
    .exactOptional(),
  loggingConfig: z
    .intersection(LoggingConfigSchema, z.any().meta({ description: 'The logging configuration.' }))
    .exactOptional(),
  maxJobDurationInSeconds: z.intersection(
    JobDurationSchema,
    z
      .any()
      .meta({
        description:
          'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
      }),
  ),
  iamRole: z.intersection(
    IamRoleSchema,
    z
      .any()
      .meta({
        description:
          'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
      }),
  ),
  failureBehavior: z
    .intersection(
      FailureBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
        }),
    )
    .exactOptional(),
  robotApplications: z
    .intersection(
      RobotApplicationConfigsSchema,
      z.any().meta({ description: 'The robot application to use in the simulation job.' }),
    )
    .exactOptional(),
  simulationApplications: z
    .intersection(
      SimulationApplicationConfigsSchema,
      z.any().meta({ description: 'The simulation application to use in the simulation job.' }),
    )
    .exactOptional(),
  dataSources: z
    .intersection(
      DataSourceConfigsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the simulation job.',
        }),
    )
    .exactOptional(),
  vpcConfig: z
    .intersection(
      VPCConfigSchema,
      z
        .any()
        .meta({
          description:
            'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and one subnet ID. ',
        }),
    )
    .exactOptional(),
  compute: z
    .intersection(
      ComputeSchema,
      z.any().meta({ description: 'Compute information for the simulation job.' }),
    )
    .exactOptional(),
})

export type CreateSimulationJobRequest = z.infer<typeof CreateSimulationJobRequestSchema>

export const CreateWorldExportJobRequestSchema = z.object({
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  worlds: z.intersection(
    ArnsSchema,
    z
      .any()
      .meta({
        description: 'A list of Amazon Resource Names (arns) that correspond to worlds to export.',
      }),
  ),
  outputLocation: OutputLocationSchema,
  iamRole: z.intersection(
    IamRoleSchema,
    z
      .any()
      .meta({
        description:
          'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world export job.',
        }),
    )
    .exactOptional(),
})

export type CreateWorldExportJobRequest = z.infer<typeof CreateWorldExportJobRequestSchema>

export const CreateWorldGenerationJobRequestSchema = z.object({
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  template: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
      }),
  ),
  worldCount: z.intersection(
    WorldCountSchema,
    z.any().meta({ description: 'Information about the world count.' }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world generator job.',
        }),
    )
    .exactOptional(),
  worldTags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the generated worlds.',
        }),
    )
    .exactOptional(),
})

export type CreateWorldGenerationJobRequest = z.infer<typeof CreateWorldGenerationJobRequestSchema>

export const TemplateLocationSchema = z
  .object({
    s3Bucket: z.intersection(
      S3BucketSchema,
      z.any().meta({ description: 'The Amazon S3 bucket name.' }),
    ),
    s3Key: z.intersection(
      S3KeySchema,
      z.any().meta({ description: 'The list of S3 keys identifying the data source files.' }),
    ),
  })
  .meta({ description: 'Information about a template location.' })

export type TemplateLocation = z.infer<typeof TemplateLocationSchema>

export const CreateWorldTemplateRequestSchema = z.object({
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The name of the world template.' }),
    )
    .exactOptional(),
  templateBody: z
    .intersection(JsonSchema, z.any().meta({ description: 'The world template body.' }))
    .exactOptional(),
  templateLocation: z
    .intersection(
      TemplateLocationSchema,
      z.any().meta({ description: 'The location of the world template.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world template.',
        }),
    )
    .exactOptional(),
})

export type CreateWorldTemplateRequest = z.infer<typeof CreateWorldTemplateRequestSchema>

export const DeleteFleetRequestSchema = z
  .object({
    fleet: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DeleteFleetRequest = z.infer<typeof DeleteFleetRequestSchema>

export const DeleteRobotApplicationRequestSchema = z.object({
  application: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the the robot application.' }),
  ),
  applicationVersion: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the robot application to delete.' }),
    )
    .exactOptional(),
})

export type DeleteRobotApplicationRequest = z.infer<typeof DeleteRobotApplicationRequestSchema>

export const DeleteRobotRequestSchema = z
  .object({
    robot: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
    ),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DeleteRobotRequest = z.infer<typeof DeleteRobotRequestSchema>

export const DeleteSimulationApplicationRequestSchema = z.object({
  application: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The application information for the simulation application to delete.',
      }),
  ),
  applicationVersion: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the simulation application to delete.' }),
    )
    .exactOptional(),
})

export type DeleteSimulationApplicationRequest = z.infer<
  typeof DeleteSimulationApplicationRequestSchema
>

export const DeleteWorldTemplateRequestSchema = z.object({
  template: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (arn) of the world template you want to delete.',
      }),
  ),
})

export type DeleteWorldTemplateRequest = z.infer<typeof DeleteWorldTemplateRequestSchema>

export const DeregisterRobotRequestSchema = z
  .object({
    fleet: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ),
    robot: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
    ),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DeregisterRobotRequest = z.infer<typeof DeregisterRobotRequestSchema>

export const DescribeDeploymentJobRequestSchema = z
  .object({
    job: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
    ),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DescribeDeploymentJobRequest = z.infer<typeof DescribeDeploymentJobRequestSchema>

export const DescribeFleetRequestSchema = z
  .object({
    fleet: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DescribeFleetRequest = z.infer<typeof DescribeFleetRequestSchema>

export const DescribeRobotApplicationRequestSchema = z.object({
  application: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
  ),
  applicationVersion: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the robot application to describe.' }),
    )
    .exactOptional(),
})

export type DescribeRobotApplicationRequest = z.infer<typeof DescribeRobotApplicationRequestSchema>

export const DescribeRobotRequestSchema = z
  .object({
    robot: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot to be described.' }),
    ),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type DescribeRobotRequest = z.infer<typeof DescribeRobotRequestSchema>

export const DescribeSimulationApplicationRequestSchema = z.object({
  application: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The application information for the simulation application.' }),
  ),
  applicationVersion: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the simulation application to describe.' }),
    )
    .exactOptional(),
})

export type DescribeSimulationApplicationRequest = z.infer<
  typeof DescribeSimulationApplicationRequestSchema
>

export const DescribeSimulationJobBatchRequestSchema = z.object({
  batch: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The id of the batch to describe.' }),
  ),
})

export type DescribeSimulationJobBatchRequest = z.infer<
  typeof DescribeSimulationJobBatchRequestSchema
>

export const DescribeSimulationJobRequestSchema = z.object({
  job: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the simulation job to be described.',
      }),
  ),
})

export type DescribeSimulationJobRequest = z.infer<typeof DescribeSimulationJobRequestSchema>

export const DescribeWorldExportJobRequestSchema = z.object({
  job: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (arn) of the world export job to describe.' }),
  ),
})

export type DescribeWorldExportJobRequest = z.infer<typeof DescribeWorldExportJobRequestSchema>

export const DescribeWorldGenerationJobRequestSchema = z.object({
  job: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (arn) of the world generation job to describe.',
      }),
  ),
})

export type DescribeWorldGenerationJobRequest = z.infer<
  typeof DescribeWorldGenerationJobRequestSchema
>

export const DescribeWorldRequestSchema = z.object({
  world: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (arn) of the world you want to describe.' }),
  ),
})

export type DescribeWorldRequest = z.infer<typeof DescribeWorldRequestSchema>

export const DescribeWorldTemplateRequestSchema = z.object({
  template: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (arn) of the world template you want to describe.',
      }),
  ),
})

export type DescribeWorldTemplateRequest = z.infer<typeof DescribeWorldTemplateRequestSchema>

export const EnvironmentVariableKeySchema = z
  .string()
  .regex(/[A-Z_][A-Z0-9_]*/)
  .min(1)
  .max(1024)

export type EnvironmentVariableKey = z.infer<typeof EnvironmentVariableKeySchema>

export const FiltersSchema = z.array(FilterSchema).length(1)

export type Filters = z.infer<typeof FiltersSchema>

export const GetWorldTemplateBodyRequestSchema = z.object({
  template: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (arn) of the world template.' }),
    )
    .exactOptional(),
  generationJob: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (arn) of the world generator job.' }),
    )
    .exactOptional(),
})

export type GetWorldTemplateBodyRequest = z.infer<typeof GetWorldTemplateBodyRequestSchema>

export const MaxResultsSchema = z.int()

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListDeploymentJobsRequestSchema = z
  .object({
    filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>InProgress</code> or the status <code>Pending</code>.</p>',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListDeploymentJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'When this parameter is used, <code>ListDeploymentJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListDeploymentJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListDeploymentJobs</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type ListDeploymentJobsRequest = z.infer<typeof ListDeploymentJobsRequestSchema>

export const ListFleetsRequestSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              "<p>If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListFleets</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. </p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'When this parameter is used, <code>ListFleets</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListFleets</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListFleets</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
          }),
      )
      .exactOptional(),
    filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type ListFleetsRequest = z.infer<typeof ListFleetsRequestSchema>

export const VersionQualifierSchema = z.string().regex(/ALL/).min(1).max(255)

export type VersionQualifier = z.infer<typeof VersionQualifierSchema>

export const ListRobotApplicationsRequestSchema = z.object({
  versionQualifier: z
    .intersection(
      VersionQualifierSchema,
      z.any().meta({ description: 'The version qualifier of the robot application.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'When this parameter is used, <code>ListRobotApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobotApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListRobotApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        }),
    )
    .exactOptional(),
})

export type ListRobotApplicationsRequest = z.infer<typeof ListRobotApplicationsRequestSchema>

export const ListRobotsRequestSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobots</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'When this parameter is used, <code>ListRobots</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobots</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListRobots</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
          }),
      )
      .exactOptional(),
    filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Registered</code> or the status <code>Available</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type ListRobotsRequest = z.infer<typeof ListRobotsRequestSchema>

export const ListSimulationApplicationsRequestSchema = z.object({
  versionQualifier: z
    .intersection(
      VersionQualifierSchema,
      z.any().meta({ description: 'The version qualifier of the simulation application.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'When this parameter is used, <code>ListSimulationApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListSimulationApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        }),
    )
    .exactOptional(),
})

export type ListSimulationApplicationsRequest = z.infer<
  typeof ListSimulationApplicationsRequestSchema
>

export const ListSimulationJobBatchesRequestSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'When this parameter is used, <code>ListSimulationJobBatches</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobBatches</code> request with the returned <code>nextToken</code> value. ',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z.any().meta({ description: 'Optional filters to limit results.' }),
    )
    .exactOptional(),
})

export type ListSimulationJobBatchesRequest = z.infer<typeof ListSimulationJobBatchesRequestSchema>

export const ListSimulationJobsRequestSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'When this parameter is used, <code>ListSimulationJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListSimulationJobs</code> returns up to 1000 results and a <code>nextToken</code> value if applicable. ',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>simulationApplicationName</code> and <code>robotApplicationName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Preparing</code> or the status <code>Running</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type ListSimulationJobsRequest = z.infer<typeof ListSimulationJobsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListWorldExportJobsRequestSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'When this parameter is used, <code>ListWorldExportJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldExportJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldExportJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
        }),
    )
    .exactOptional(),
})

export type ListWorldExportJobsRequest = z.infer<typeof ListWorldExportJobsRequestSchema>

export const ListWorldGenerationJobsRequestSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGenerationJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'When this parameter is used, <code>ListWorldGeneratorJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldGeneratorJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldGeneratorJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
        }),
    )
    .exactOptional(),
})

export type ListWorldGenerationJobsRequest = z.infer<typeof ListWorldGenerationJobsRequestSchema>

export const ListWorldTemplatesRequestSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'When this parameter is used, <code>ListWorldTemplates</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldTemplates</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldTemplates</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
    )
    .exactOptional(),
})

export type ListWorldTemplatesRequest = z.infer<typeof ListWorldTemplatesRequestSchema>

export const ListWorldsRequestSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'When this parameter is used, <code>ListWorlds</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorlds</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorlds</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description: 'Optional filters to limit results. You can use <code>status</code>.',
        }),
    )
    .exactOptional(),
})

export type ListWorldsRequest = z.infer<typeof ListWorldsRequestSchema>

export const RegisterRobotRequestSchema = z
  .object({
    fleet: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ),
    robot: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
    ),
  })
  .meta({
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type RegisterRobotRequest = z.infer<typeof RegisterRobotRequestSchema>

export const RestartSimulationJobRequestSchema = z.object({
  job: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
  ),
})

export type RestartSimulationJobRequest = z.infer<typeof RestartSimulationJobRequestSchema>

export const StartSimulationJobBatchRequestSchema = z.object({
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  batchPolicy: z
    .intersection(BatchPolicySchema, z.any().meta({ description: 'The batch policy.' }))
    .exactOptional(),
  createSimulationJobRequests: z.intersection(
    CreateSimulationJobRequestsSchema,
    z.any().meta({ description: 'A list of simulation job requests to create in the batch.' }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the deployment job batch.',
        }),
    )
    .exactOptional(),
})

export type StartSimulationJobBatchRequest = z.infer<typeof StartSimulationJobBatchRequestSchema>

export const SyncDeploymentJobRequestSchema = z
  .object({
    clientRequestToken: z.intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
    fleet: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The target fleet for the synchronization.' }),
    ),
  })
  .meta({
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  })

export type SyncDeploymentJobRequest = z.infer<typeof SyncDeploymentJobRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the resource.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateRobotApplicationRequestSchema = z.object({
  application: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The application information for the robot application.' }),
  ),
  sources: z
    .intersection(
      SourceConfigsSchema,
      z.any().meta({ description: 'The sources of the robot application.' }),
    )
    .exactOptional(),
  robotSoftwareSuite: z.intersection(
    RobotSoftwareSuiteSchema,
    z
      .any()
      .meta({
        description: 'The robot software suite (ROS distribution) used by the robot application.',
      }),
  ),
  currentRevisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision id for the robot application.' }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description: 'The object that contains the Docker image URI for your robot application.',
        }),
    )
    .exactOptional(),
})

export type UpdateRobotApplicationRequest = z.infer<typeof UpdateRobotApplicationRequestSchema>

export const UpdateSimulationApplicationRequestSchema = z.object({
  application: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The application information for the simulation application.' }),
  ),
  sources: z
    .intersection(
      SourceConfigsSchema,
      z.any().meta({ description: 'The sources of the simulation application.' }),
    )
    .exactOptional(),
  simulationSoftwareSuite: z.intersection(
    SimulationSoftwareSuiteSchema,
    z
      .any()
      .meta({ description: 'The simulation software suite used by the simulation application.' }),
  ),
  robotSoftwareSuite: z.intersection(
    RobotSoftwareSuiteSchema,
    z.any().meta({ description: 'Information about the robot software suite (ROS distribution).' }),
  ),
  renderingEngine: z
    .intersection(
      RenderingEngineSchema,
      z.any().meta({ description: 'The rendering engine for the simulation application.' }),
    )
    .exactOptional(),
  currentRevisionId: z
    .intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The revision id for the robot application.' }),
    )
    .exactOptional(),
  environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'The object that contains the Docker image URI for your simulation application.',
        }),
    )
    .exactOptional(),
})

export type UpdateSimulationApplicationRequest = z.infer<
  typeof UpdateSimulationApplicationRequestSchema
>

export const UpdateWorldTemplateRequestSchema = z.object({
  template: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (arn) of the world template to update.' }),
  ),
  name: z
    .intersection(TemplateNameSchema, z.any().meta({ description: 'The name of the template.' }))
    .exactOptional(),
  templateBody: z
    .intersection(JsonSchema, z.any().meta({ description: 'The world template body.' }))
    .exactOptional(),
  templateLocation: z
    .intersection(
      TemplateLocationSchema,
      z.any().meta({ description: 'The location of the world template.' }),
    )
    .exactOptional(),
})

export type UpdateWorldTemplateRequest = z.infer<typeof UpdateWorldTemplateRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postBatchDeleteWorldsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    worlds: z
      .array(ArnSchema)
      .min(1)
      .max(100)
      .meta({
        description: 'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
      }),
  }),
  response: BatchDeleteWorldsResponseSchema,
})

export const postBatchDescribeSimulationJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    jobs: z
      .array(ArnSchema)
      .min(1)
      .max(100)
      .meta({
        description: 'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
      }),
  }),
  response: BatchDescribeSimulationJobResponseSchema,
})

export const postCancelDeploymentJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    job: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The deployment job ARN to cancel.' }),
  }),
  response: CancelDeploymentJobResponseSchema,
})

export const postCancelSimulationJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    job: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The simulation job ARN to cancel.' }),
  }),
  response: CancelSimulationJobResponseSchema,
})

export const postCancelSimulationJobBatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    batch: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The id of the batch to cancel.' }),
  }),
  response: CancelSimulationJobBatchResponseSchema,
})

export const postCancelWorldExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    job: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (arn) of the world export job to cancel.' }),
  }),
  response: CancelWorldExportJobResponseSchema,
})

export const postCancelWorldGenerationJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    job: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({
        description: 'The Amazon Resource Name (arn) of the world generator job to cancel.',
      }),
  }),
  response: CancelWorldGenerationJobResponseSchema,
})

export const postCreateDeploymentJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    deploymentConfig: z
      .object({
        concurrentDeploymentPercentage: z
          .intersection(
            PercentageSchema,
            z
              .any()
              .meta({
                description: 'The percentage of robots receiving the deployment at the same time.',
              }),
          )
          .exactOptional(),
        failureThresholdPercentage: z
          .intersection(
            PercentageSchema,
            z
              .any()
              .meta({
                description:
                  'The percentage of deployments that need to fail before stopping deployment.',
              }),
          )
          .exactOptional(),
        robotDeploymentTimeoutInSeconds: z
          .intersection(
            DeploymentTimeoutSchema,
            z
              .any()
              .meta({
                description:
                  'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
              }),
          )
          .exactOptional(),
        downloadConditionFile: z
          .intersection(
            S3ObjectSchema,
            z.any().meta({ description: 'The download condition file.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a deployment configuration.' })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9_\-=]*/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    fleet: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the fleet to deploy.' }),
    deploymentApplicationConfigs: z
      .array(DeploymentApplicationConfigSchema)
      .length(1)
      .meta({ description: 'The deployment application configuration.' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the deployment job.',
      })
      .exactOptional(),
  }),
  response: CreateDeploymentJobResponseSchema,
})

export const postCreateFleetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the fleet.' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description: 'A map that contains tag keys and tag values that are attached to the fleet.',
      })
      .exactOptional(),
  }),
  response: CreateFleetResponseSchema,
})

export const postCreateRobotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The name for the robot.' }),
    architecture: z
      .enum(['X86_64', 'ARM64', 'ARMHF'])
      .meta({ description: 'The target architecture of the robot.' }),
    greengrassGroupId: z
      .string()
      .regex(/.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Greengrass group id.' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description: 'A map that contains tag keys and tag values that are attached to the robot.',
      })
      .exactOptional(),
  }),
  response: CreateRobotResponseSchema,
})

export const postCreateRobotApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the robot application.' }),
    sources: z
      .array(SourceConfigSchema)
      .meta({ description: 'The sources of the robot application.' })
      .exactOptional(),
    robotSoftwareSuite: z
      .object({
        name: z
          .intersection(
            RobotSoftwareSuiteTypeSchema,
            z
              .any()
              .meta({ description: 'The name of the robot software suite (ROS distribution).' }),
          )
          .exactOptional(),
        version: z
          .intersection(
            RobotSoftwareSuiteVersionTypeSchema,
            z
              .any()
              .meta({ description: 'The version of the robot software suite (ROS distribution).' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the robot application.',
      })
      .exactOptional(),
    environment: z
      .object({
        uri: z
          .intersection(
            RepositoryUrlSchema,
            z
              .any()
              .meta({
                description:
                  'The Docker image URI for either your robot or simulation applications.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The object that contains the Docker image URI for either your robot or simulation applications.',
      })
      .exactOptional(),
  }),
  response: CreateRobotApplicationResponseSchema,
})

export const postCreateRobotApplicationVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    application: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The application information for the robot application.' }),
    currentRevisionId: z
      .string()
      .regex(/[a-zA-Z0-9_.\-]*/)
      .min(1)
      .max(40)
      .meta({
        description:
          'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
      })
      .exactOptional(),
    s3Etags: z
      .array(S3EtagSchema)
      .meta({
        description:
          'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
      })
      .exactOptional(),
    imageDigest: z
      .string()
      .regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
      .min(0)
      .max(72)
      .meta({
        description:
          'A SHA256 identifier for the Docker image that you use for your robot application.',
      })
      .exactOptional(),
  }),
  response: CreateRobotApplicationVersionResponseSchema,
})

export const postCreateSimulationApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the simulation application.' }),
    sources: z
      .array(SourceConfigSchema)
      .meta({ description: 'The sources of the simulation application.' })
      .exactOptional(),
    simulationSoftwareSuite: z
      .object({
        name: z
          .intersection(
            SimulationSoftwareSuiteTypeSchema,
            z.any().meta({ description: 'The name of the simulation software suite.' }),
          )
          .exactOptional(),
        version: z
          .intersection(
            SimulationSoftwareSuiteVersionTypeSchema,
            z.any().meta({ description: 'The version of the simulation software suite.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a simulation software suite.' }),
    robotSoftwareSuite: z
      .object({
        name: z
          .intersection(
            RobotSoftwareSuiteTypeSchema,
            z
              .any()
              .meta({ description: 'The name of the robot software suite (ROS distribution).' }),
          )
          .exactOptional(),
        version: z
          .intersection(
            RobotSoftwareSuiteVersionTypeSchema,
            z
              .any()
              .meta({ description: 'The version of the robot software suite (ROS distribution).' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
    renderingEngine: z
      .object({
        name: z
          .intersection(
            RenderingEngineTypeSchema,
            z.any().meta({ description: 'The name of the rendering engine.' }),
          )
          .exactOptional(),
        version: z
          .intersection(
            RenderingEngineVersionTypeSchema,
            z.any().meta({ description: 'The version of the rendering engine.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a rendering engine.' })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the simulation application.',
      })
      .exactOptional(),
    environment: z
      .object({
        uri: z
          .intersection(
            RepositoryUrlSchema,
            z
              .any()
              .meta({
                description:
                  'The Docker image URI for either your robot or simulation applications.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The object that contains the Docker image URI for either your robot or simulation applications.',
      })
      .exactOptional(),
  }),
  response: CreateSimulationApplicationResponseSchema,
})

export const postCreateSimulationApplicationVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    application: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The application information for the simulation application.' }),
    currentRevisionId: z
      .string()
      .regex(/[a-zA-Z0-9_.\-]*/)
      .min(1)
      .max(40)
      .meta({
        description:
          'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
      })
      .exactOptional(),
    s3Etags: z
      .array(S3EtagSchema)
      .meta({
        description:
          'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
      })
      .exactOptional(),
    imageDigest: z
      .string()
      .regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
      .min(0)
      .max(72)
      .meta({
        description:
          'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
      })
      .exactOptional(),
  }),
  response: CreateSimulationApplicationVersionResponseSchema,
})

export const postCreateSimulationJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9_\-=]*/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    outputLocation: z
      .object({
        s3Bucket: z
          .intersection(S3BucketSchema, z.any().meta({ description: 'The S3 bucket for output.' }))
          .exactOptional(),
        s3Prefix: z
          .intersection(
            S3KeySchema,
            z
              .any()
              .meta({
                description:
                  'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The output location.' })
      .exactOptional(),
    loggingConfig: z
      .object({
        recordAllRosTopics: z
          .intersection(
            BoxedBooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
                deprecated: true,
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The logging configuration.' })
      .exactOptional(),
    maxJobDurationInSeconds: z
      .int()
      .meta({
        description:
          'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
      }),
    iamRole: z
      .string()
      .regex(/arn:aws:iam::\w+:role\/.*/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
      }),
    failureBehavior: z
      .enum(['Fail', 'Continue'])
      .meta({
        description:
          '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
      })
      .exactOptional(),
    robotApplications: z
      .array(RobotApplicationConfigSchema)
      .length(1)
      .meta({ description: 'The robot application to use in the simulation job.' })
      .exactOptional(),
    simulationApplications: z
      .array(SimulationApplicationConfigSchema)
      .length(1)
      .meta({ description: 'The simulation application to use in the simulation job.' })
      .exactOptional(),
    dataSources: z
      .array(DataSourceConfigSchema)
      .min(1)
      .max(6)
      .meta({
        description:
          '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the simulation job.',
      })
      .exactOptional(),
    vpcConfig: z
      .object({
        subnets: z
          .intersection(
            SubnetsSchema,
            z.any().meta({ description: 'A list of one or more subnet IDs in your VPC.' }),
          )
          .exactOptional(),
        securityGroups: z
          .intersection(
            SecurityGroupsSchema,
            z.any().meta({ description: 'A list of one or more security groups IDs in your VPC.' }),
          )
          .exactOptional(),
        assignPublicIp: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({ description: 'A boolean indicating whether to assign a public IP address.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
      })
      .exactOptional(),
    compute: z
      .object({
        simulationUnitLimit: z
          .intersection(
            SimulationUnitSchema,
            z
              .any()
              .meta({
                description:
                  'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
              }),
          )
          .exactOptional(),
        computeType: z
          .intersection(
            ComputeTypeSchema,
            z.any().meta({ description: 'Compute type information for the simulation job.' }),
          )
          .exactOptional(),
        gpuUnitLimit: z
          .intersection(
            GPUUnitSchema,
            z
              .any()
              .meta({
                description:
                  'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Compute information for the simulation job.' })
      .exactOptional(),
  }),
  response: CreateSimulationJobResponseSchema,
})

export const postCreateWorldExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9_\-=]*/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    worlds: z
      .array(ArnSchema)
      .min(1)
      .max(100)
      .meta({
        description: 'A list of Amazon Resource Names (arns) that correspond to worlds to export.',
      }),
    outputLocation: z
      .object({
        s3Bucket: z
          .intersection(S3BucketSchema, z.any().meta({ description: 'The S3 bucket for output.' }))
          .exactOptional(),
        s3Prefix: z
          .intersection(
            S3KeySchema,
            z
              .any()
              .meta({
                description:
                  'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The output location.' }),
    iamRole: z
      .string()
      .regex(/arn:aws:iam::\w+:role\/.*/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
      }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the world export job.',
      })
      .exactOptional(),
  }),
  response: CreateWorldExportJobResponseSchema,
})

export const postCreateWorldGenerationJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9_\-=]*/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    template: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({
        description:
          'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
      }),
    worldCount: z
      .object({
        floorplanCount: z
          .intersection(
            FloorplanCountSchema,
            z.any().meta({ description: 'The number of unique floorplans.' }),
          )
          .exactOptional(),
        interiorCountPerFloorplan: z
          .intersection(
            InteriorCountPerFloorplanSchema,
            z.any().meta({ description: 'The number of unique interiors per floorplan.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
      }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the world generator job.',
      })
      .exactOptional(),
    worldTags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the generated worlds.',
      })
      .exactOptional(),
  }),
  response: CreateWorldGenerationJobResponseSchema,
})

export const postCreateWorldTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9_\-=]*/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    name: z
      .string()
      .regex(/.*/)
      .min(0)
      .max(255)
      .meta({ description: 'The name of the world template.' })
      .exactOptional(),
    templateBody: z
      .string()
      .regex(/[\S\s]+/)
      .min(1)
      .max(262144)
      .meta({ description: 'The world template body.' })
      .exactOptional(),
    templateLocation: z
      .object({
        s3Bucket: z
          .intersection(S3BucketSchema, z.any().meta({ description: 'The Amazon S3 bucket name.' }))
          .exactOptional(),
        s3Key: z
          .intersection(
            S3KeySchema,
            z.any().meta({ description: 'The list of S3 keys identifying the data source files.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a template location.' })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the world template.',
      })
      .exactOptional(),
  }),
  response: CreateWorldTemplateResponseSchema,
})

export const postDeleteFleetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    fleet: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
  }),
  response: DeleteFleetResponseSchema,
})

export const postDeleteRobotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    robot: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
  }),
  response: DeleteRobotResponseSchema,
})

export const postDeleteRobotApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    application: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the the robot application.' }),
    applicationVersion: z
      .string()
      .regex(/(\$LATEST)|[0-9]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The version of the robot application to delete.' })
      .exactOptional(),
  }),
  response: DeleteRobotApplicationResponseSchema,
})

export const postDeleteSimulationApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    application: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({
        description: 'The application information for the simulation application to delete.',
      }),
    applicationVersion: z
      .string()
      .regex(/(\$LATEST)|[0-9]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The version of the simulation application to delete.' })
      .exactOptional(),
  }),
  response: DeleteSimulationApplicationResponseSchema,
})

export const postDeleteWorldTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    template: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({
        description: 'The Amazon Resource Name (arn) of the world template you want to delete.',
      }),
  }),
  response: DeleteWorldTemplateResponseSchema,
})

export const postDeregisterRobotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    fleet: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    robot: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
  }),
  response: DeregisterRobotResponseSchema,
})

export const postDescribeDeploymentJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    job: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
  }),
  response: DescribeDeploymentJobResponseSchema,
})

export const postDescribeFleetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    fleet: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
  }),
  response: DescribeFleetResponseSchema,
})

export const postDescribeRobotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    robot: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the robot to be described.' }),
  }),
  response: DescribeRobotResponseSchema,
})

export const postDescribeRobotApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    application: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
    applicationVersion: z
      .string()
      .regex(/(\$LATEST)|[0-9]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The version of the robot application to describe.' })
      .exactOptional(),
  }),
  response: DescribeRobotApplicationResponseSchema,
})

export const postDescribeSimulationApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    application: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The application information for the simulation application.' }),
    applicationVersion: z
      .string()
      .regex(/(\$LATEST)|[0-9]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The version of the simulation application to describe.' })
      .exactOptional(),
  }),
  response: DescribeSimulationApplicationResponseSchema,
})

export const postDescribeSimulationJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    job: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({
        description: 'The Amazon Resource Name (ARN) of the simulation job to be described.',
      }),
  }),
  response: DescribeSimulationJobResponseSchema,
})

export const postDescribeSimulationJobBatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    batch: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The id of the batch to describe.' }),
  }),
  response: DescribeSimulationJobBatchResponseSchema,
})

export const postDescribeWorldHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    world: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (arn) of the world you want to describe.' }),
  }),
  response: DescribeWorldResponseSchema,
})

export const postDescribeWorldExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    job: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (arn) of the world export job to describe.' }),
  }),
  response: DescribeWorldExportJobResponseSchema,
})

export const postDescribeWorldGenerationJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    job: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({
        description: 'The Amazon Resource Name (arn) of the world generation job to describe.',
      }),
  }),
  response: DescribeWorldGenerationJobResponseSchema,
})

export const postDescribeWorldTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    template: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({
        description: 'The Amazon Resource Name (arn) of the world template you want to describe.',
      }),
  }),
  response: DescribeWorldTemplateResponseSchema,
})

export const postGetWorldTemplateBodyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    template: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (arn) of the world template.' })
      .exactOptional(),
    generationJob: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (arn) of the world generator job.' })
      .exactOptional(),
  }),
  response: GetWorldTemplateBodyResponseSchema,
})

export const postListDeploymentJobsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    filters: z
      .array(FilterSchema)
      .length(1)
      .meta({
        description:
          '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>InProgress</code> or the status <code>Pending</code>.</p>',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListDeploymentJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListDeploymentJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListDeploymentJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListDeploymentJobs</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
      })
      .exactOptional(),
  }),
  response: ListDeploymentJobsResponseSchema,
})

export const postListFleetsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "<p>If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListFleets</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. </p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListFleets</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListFleets</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListFleets</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .length(1)
      .meta({
        description:
          '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
      })
      .exactOptional(),
  }),
  response: ListFleetsResponseSchema,
})

export const postListRobotApplicationsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    versionQualifier: z
      .string()
      .regex(/ALL/)
      .min(1)
      .max(255)
      .meta({ description: 'The version qualifier of the robot application.' })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListRobotApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobotApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListRobotApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .length(1)
      .meta({
        description:
          '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
      })
      .exactOptional(),
  }),
  response: ListRobotApplicationsResponseSchema,
})

export const postListRobotsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobots</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListRobots</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobots</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListRobots</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .length(1)
      .meta({
        description:
          '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Registered</code> or the status <code>Available</code>.</p>',
      })
      .exactOptional(),
  }),
  response: ListRobotsResponseSchema,
})

export const postListSimulationApplicationsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    versionQualifier: z
      .string()
      .regex(/ALL/)
      .min(1)
      .max(255)
      .meta({ description: 'The version qualifier of the simulation application.' })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListSimulationApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListSimulationApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .length(1)
      .meta({
        description:
          '<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
      })
      .exactOptional(),
  }),
  response: ListSimulationApplicationsResponseSchema,
})

export const postListSimulationJobBatchesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListSimulationJobBatches</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobBatches</code> request with the returned <code>nextToken</code> value. ',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .length(1)
      .meta({ description: 'Optional filters to limit results.' })
      .exactOptional(),
  }),
  response: ListSimulationJobBatchesResponseSchema,
})

export const postListSimulationJobsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListSimulationJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListSimulationJobs</code> returns up to 1000 results and a <code>nextToken</code> value if applicable. ',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .length(1)
      .meta({
        description:
          '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>simulationApplicationName</code> and <code>robotApplicationName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Preparing</code> or the status <code>Running</code>.</p>',
      })
      .exactOptional(),
  }),
  response: ListSimulationJobsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the resource.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})

export const postListWorldExportJobsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListWorldExportJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldExportJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldExportJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .length(1)
      .meta({
        description:
          'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
      })
      .exactOptional(),
  }),
  response: ListWorldExportJobsResponseSchema,
})

export const postListWorldGenerationJobsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGenerationJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListWorldGeneratorJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldGeneratorJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldGeneratorJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .length(1)
      .meta({
        description:
          'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
      })
      .exactOptional(),
  }),
  response: ListWorldGenerationJobsResponseSchema,
})

export const postListWorldTemplatesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListWorldTemplates</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldTemplates</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldTemplates</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
      })
      .exactOptional(),
  }),
  response: ListWorldTemplatesResponseSchema,
})

export const postListWorldsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nextToken: z
      .string()
      .regex(/[a-zA-Z0-9_.\-\/+=]*/)
      .min(1)
      .max(2048)
      .meta({
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'When this parameter is used, <code>ListWorlds</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorlds</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorlds</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
      })
      .exactOptional(),
    filters: z
      .array(FilterSchema)
      .length(1)
      .meta({ description: 'Optional filters to limit results. You can use <code>status</code>.' })
      .exactOptional(),
  }),
  response: ListWorldsResponseSchema,
})

export const postRegisterRobotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    fleet: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    robot: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
  }),
  response: RegisterRobotResponseSchema,
})

export const postRestartSimulationJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    job: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
  }),
  response: RestartSimulationJobResponseSchema,
})

export const postStartSimulationJobBatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9_\-=]*/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    batchPolicy: z
      .object({
        timeoutInSeconds: z
          .intersection(
            BatchTimeoutInSecondsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
              }),
          )
          .exactOptional(),
        maxConcurrency: z
          .intersection(
            MaxConcurrencySchema,
            z
              .any()
              .meta({
                description:
                  '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about the batch policy.' })
      .exactOptional(),
    createSimulationJobRequests: z
      .array(SimulationJobRequestSchema)
      .min(1)
      .max(1000)
      .meta({ description: 'A list of simulation job requests to create in the batch.' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A map that contains tag keys and tag values that are attached to the deployment job batch.',
      })
      .exactOptional(),
  }),
  response: StartSimulationJobBatchResponseSchema,
})

export const postSyncDeploymentJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientRequestToken: z
      .string()
      .regex(/[a-zA-Z0-9_\-=]*/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    fleet: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The target fleet for the synchronization.' }),
  }),
  response: SyncDeploymentJobResponseSchema,
})

export const postUpdateRobotApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    application: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The application information for the robot application.' }),
    sources: z
      .array(SourceConfigSchema)
      .meta({ description: 'The sources of the robot application.' })
      .exactOptional(),
    robotSoftwareSuite: z
      .object({
        name: z
          .intersection(
            RobotSoftwareSuiteTypeSchema,
            z
              .any()
              .meta({ description: 'The name of the robot software suite (ROS distribution).' }),
          )
          .exactOptional(),
        version: z
          .intersection(
            RobotSoftwareSuiteVersionTypeSchema,
            z
              .any()
              .meta({ description: 'The version of the robot software suite (ROS distribution).' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
    currentRevisionId: z
      .string()
      .regex(/[a-zA-Z0-9_.\-]*/)
      .min(1)
      .max(40)
      .meta({ description: 'The revision id for the robot application.' })
      .exactOptional(),
    environment: z
      .object({
        uri: z
          .intersection(
            RepositoryUrlSchema,
            z
              .any()
              .meta({
                description:
                  'The Docker image URI for either your robot or simulation applications.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The object that contains the Docker image URI for either your robot or simulation applications.',
      })
      .exactOptional(),
  }),
  response: UpdateRobotApplicationResponseSchema,
})

export const postUpdateSimulationApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    application: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The application information for the simulation application.' }),
    sources: z
      .array(SourceConfigSchema)
      .meta({ description: 'The sources of the simulation application.' })
      .exactOptional(),
    simulationSoftwareSuite: z
      .object({
        name: z
          .intersection(
            SimulationSoftwareSuiteTypeSchema,
            z.any().meta({ description: 'The name of the simulation software suite.' }),
          )
          .exactOptional(),
        version: z
          .intersection(
            SimulationSoftwareSuiteVersionTypeSchema,
            z.any().meta({ description: 'The version of the simulation software suite.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a simulation software suite.' }),
    robotSoftwareSuite: z
      .object({
        name: z
          .intersection(
            RobotSoftwareSuiteTypeSchema,
            z
              .any()
              .meta({ description: 'The name of the robot software suite (ROS distribution).' }),
          )
          .exactOptional(),
        version: z
          .intersection(
            RobotSoftwareSuiteVersionTypeSchema,
            z
              .any()
              .meta({ description: 'The version of the robot software suite (ROS distribution).' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
    renderingEngine: z
      .object({
        name: z
          .intersection(
            RenderingEngineTypeSchema,
            z.any().meta({ description: 'The name of the rendering engine.' }),
          )
          .exactOptional(),
        version: z
          .intersection(
            RenderingEngineVersionTypeSchema,
            z.any().meta({ description: 'The version of the rendering engine.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a rendering engine.' })
      .exactOptional(),
    currentRevisionId: z
      .string()
      .regex(/[a-zA-Z0-9_.\-]*/)
      .min(1)
      .max(40)
      .meta({ description: 'The revision id for the robot application.' })
      .exactOptional(),
    environment: z
      .object({
        uri: z
          .intersection(
            RepositoryUrlSchema,
            z
              .any()
              .meta({
                description:
                  'The Docker image URI for either your robot or simulation applications.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The object that contains the Docker image URI for either your robot or simulation applications.',
      })
      .exactOptional(),
  }),
  response: UpdateSimulationApplicationResponseSchema,
})

export const postUpdateWorldTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    template: z
      .string()
      .regex(/arn:.*/)
      .min(1)
      .max(1224)
      .meta({ description: 'The Amazon Resource Name (arn) of the world template to update.' }),
    name: z
      .string()
      .regex(/.*/)
      .min(0)
      .max(255)
      .meta({ description: 'The name of the template.' })
      .exactOptional(),
    templateBody: z
      .string()
      .regex(/[\S\s]+/)
      .min(1)
      .max(262144)
      .meta({ description: 'The world template body.' })
      .exactOptional(),
    templateLocation: z
      .object({
        s3Bucket: z
          .intersection(S3BucketSchema, z.any().meta({ description: 'The Amazon S3 bucket name.' }))
          .exactOptional(),
        s3Key: z
          .intersection(
            S3KeySchema,
            z.any().meta({ description: 'The list of S3 keys identifying the data source files.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about a template location.' })
      .exactOptional(),
  }),
  response: UpdateWorldTemplateResponseSchema,
})
