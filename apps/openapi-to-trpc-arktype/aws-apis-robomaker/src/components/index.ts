import { type } from 'arktype'

export const ArnSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type ArnSchema = typeof ArnSchema.infer

export const ArnsSchema = type(type(ArnSchema).array()).and(type('1 <= unknown[] <= 100'))

export type ArnsSchema = typeof ArnsSchema.infer

export const BatchDeleteWorldsResponseSchema = type({
  'unprocessedWorlds?': type(ArnsSchema).and(
    type('unknown').describe(
      'A list of unprocessed worlds associated with the call. These worlds were not deleted.',
    ),
  ),
})

export type BatchDeleteWorldsResponseSchema = typeof BatchDeleteWorldsResponseSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterExceptionSchema = typeof InvalidParameterExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingExceptionSchema = typeof ThrottlingExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerExceptionSchema = typeof InternalServerExceptionSchema.infer

export const NameSchema = type('string')
  .and(/[a-zA-Z0-9_\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type NameSchema = typeof NameSchema.infer

export const SimulationJobStatusSchema = type(
  "'Pending' | 'Preparing' | 'Running' | 'Restarting' | 'Completed' | 'Failed' | 'RunningFailed' | 'Terminating' | 'Terminated' | 'Canceled'",
)

export type SimulationJobStatusSchema = typeof SimulationJobStatusSchema.infer

export const LastStartedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastStartedAtSchema = typeof LastStartedAtSchema.infer

export const LastUpdatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdatedAtSchema = typeof LastUpdatedAtSchema.infer

export const FailureBehaviorSchema = type("'Fail' | 'Continue'")

export type FailureBehaviorSchema = typeof FailureBehaviorSchema.infer

export const SimulationJobErrorCodeSchema = type.enumerated(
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
)

export type SimulationJobErrorCodeSchema = typeof SimulationJobErrorCodeSchema.infer

export const GenericStringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type GenericStringSchema = typeof GenericStringSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/[a-zA-Z0-9_\-=]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestTokenSchema = typeof ClientRequestTokenSchema.infer

export const S3BucketSchema = type('string')
  .and(/[a-z0-9][a-z0-9.\-]*[a-z0-9]/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketSchema = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3KeySchema = typeof S3KeySchema.infer

export const OutputLocationSchema = type({
  's3Bucket?': type(S3BucketSchema).and(type('unknown').describe('The S3 bucket for output.')),
  's3Prefix?': type(S3KeySchema).and(
    type('unknown').describe(
      'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
    ),
  ),
}).describe('The output location.')

export type OutputLocationSchema = typeof OutputLocationSchema.infer

export const BoxedBooleanSchema = type('boolean')

export type BoxedBooleanSchema = typeof BoxedBooleanSchema.infer

export const LoggingConfigSchema = type({
  'recordAllRosTopics?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
    ),
  ),
}).describe('The logging configuration.')

export type LoggingConfigSchema = typeof LoggingConfigSchema.infer

export const JobDurationSchema = type('number.integer')

export type JobDurationSchema = typeof JobDurationSchema.infer

export const SimulationTimeMillisSchema = type('number.integer')

export type SimulationTimeMillisSchema = typeof SimulationTimeMillisSchema.infer

export const IamRoleSchema = type('string')
  .and(/arn:aws:iam::\w+:role\/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type IamRoleSchema = typeof IamRoleSchema.infer

export const VersionSchema = type('string')
  .and(/(\$LATEST)|[0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type VersionSchema = typeof VersionSchema.infer

export const CommandSchema = type('string')
  .and(/[a-zA-Z0-9_.\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type CommandSchema = typeof CommandSchema.infer

export const EnvironmentVariableValueSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type EnvironmentVariableValueSchema = typeof EnvironmentVariableValueSchema.infer

export const EnvironmentVariableMapSchema = type({ '[string]': EnvironmentVariableValueSchema })

export type EnvironmentVariableMapSchema = typeof EnvironmentVariableMapSchema.infer

export const PortSchema = type('number.integer >= 1 & number.integer <= 65535')

export type PortSchema = typeof PortSchema.infer

export const NonSystemPortSchema = type('number.integer >= 1024 & number.integer <= 65535')

export type NonSystemPortSchema = typeof NonSystemPortSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const PortMappingSchema = type({
  jobPort: type(PortSchema).and(
    type('unknown').describe(
      'The port number on the simulation job instance to use as a remote connection point. ',
    ),
  ),
  applicationPort: type(NonSystemPortSchema).and(
    type('unknown').describe('The port number on the application.'),
  ),
  'enableOnPublicIp?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean indicating whether to enable this port mapping on public IP.',
    ),
  ),
}).describe('An object representing a port mapping.')

export type PortMappingSchema = typeof PortMappingSchema.infer

export const PortMappingListSchema = type(type(PortMappingSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type PortMappingListSchema = typeof PortMappingListSchema.infer

export const PortForwardingConfigSchema = type({
  'portMappings?': type(PortMappingListSchema).and(
    type('unknown').describe('The port mappings for the configuration.'),
  ),
}).describe('Configuration information for port forwarding.')

export type PortForwardingConfigSchema = typeof PortForwardingConfigSchema.infer

export const NonEmptyStringSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type NonEmptyStringSchema = typeof NonEmptyStringSchema.infer

export const CommandListSchema = type(NonEmptyStringSchema).array()

export type CommandListSchema = typeof CommandListSchema.infer

export const LaunchConfigSchema = type({
  'packageName?': type(CommandSchema).and(type('unknown').describe('The package name.')),
  'launchFile?': type(CommandSchema).and(type('unknown').describe('The launch file name.')),
  'environmentVariables?': type(EnvironmentVariableMapSchema).and(
    type('unknown').describe('The environment variables for the application launch.'),
  ),
  'portForwardingConfig?': type(PortForwardingConfigSchema).and(
    type('unknown').describe('The port forwarding configuration.'),
  ),
  'streamUI?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean indicating whether a streaming session will be configured for the application. If <code>True</code>, AWS RoboMaker will configure a connection so you can interact with your application as it is running in the simulation. You must configure and launch the component. It must have a graphical user interface. ',
    ),
  ),
  'command?': type(CommandListSchema).and(
    type('unknown').describe(
      "<p>If you've specified <code>General</code> as the value for your <code>RobotSoftwareSuite</code>, you can use this field to specify a list of commands for your container image.</p> <p>If you've specified <code>SimulationRuntime</code> as the value for your <code>SimulationSoftwareSuite</code>, you can use this field to specify a list of commands for your container image.</p>",
    ),
  ),
}).describe('Information about a launch configuration.')

export type LaunchConfigSchema = typeof LaunchConfigSchema.infer

export const PathSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PathSchema = typeof PathSchema.infer

export const UploadBehaviorSchema = type("'UPLOAD_ON_TERMINATE' | 'UPLOAD_ROLLING_AUTO_REMOVE'")

export type UploadBehaviorSchema = typeof UploadBehaviorSchema.infer

export const UploadConfigurationSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>A prefix that specifies where files will be uploaded in Amazon S3. It is appended to the simulation output location to determine the final path. </p> <p> For example, if your simulation output location is <code>s3://my-bucket</code> and your upload configuration name is <code>robot-test</code>, your files will be uploaded to <code>s3://my-bucket/&lt;simid&gt;/&lt;runid&gt;/robot-test</code>. </p>',
    ),
  ),
  path: type(PathSchema).and(
    type('unknown').describe(
      ' Specifies the path of the file(s) to upload. Standard Unix glob matching rules are accepted, with the addition of <code>**</code> as a <i>super asterisk</i>. For example, specifying <code>/var/log/**.log</code> causes all .log files in the <code>/var/log</code> directory tree to be collected. For more examples, see <a href="https://github.com/gobwas/glob">Glob Library</a>. ',
    ),
  ),
  uploadBehavior: type(UploadBehaviorSchema).and(
    type('unknown').describe(
      '<p>Specifies when to upload the files:</p> <dl> <dt>UPLOAD_ON_TERMINATE</dt> <dd> <p>Matching files are uploaded once the simulation enters the <code>TERMINATING</code> state. Matching files are not uploaded until all of your code (including tools) have stopped. </p> <p>If there is a problem uploading a file, the upload is retried. If problems persist, no further upload attempts will be made.</p> </dd> <dt>UPLOAD_ROLLING_AUTO_REMOVE</dt> <dd> <p>Matching files are uploaded as they are created. They are deleted after they are uploaded. The specified path is checked every 5 seconds. A final check is made when all of your code (including tools) have stopped. </p> </dd> </dl>',
    ),
  ),
}).describe(
  'Provides upload configuration information. Files are uploaded from the simulation job to a location you specify. ',
)

export type UploadConfigurationSchema = typeof UploadConfigurationSchema.infer

export const UploadConfigurationsSchema = type(type(UploadConfigurationSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type UploadConfigurationsSchema = typeof UploadConfigurationsSchema.infer

export const UnrestrictedCommandSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type UnrestrictedCommandSchema = typeof UnrestrictedCommandSchema.infer

export const ExitBehaviorSchema = type("'FAIL' | 'RESTART'")

export type ExitBehaviorSchema = typeof ExitBehaviorSchema.infer

export const ToolSchema = type({
  'streamUI?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Boolean indicating whether a streaming session will be configured for the tool. If <code>True</code>, AWS RoboMaker will configure a connection so you can interact with the tool as it is running in the simulation. It must have a graphical user interface. The default is <code>False</code>. ',
    ),
  ),
  name: type(NameSchema).and(type('unknown').describe('The name of the tool.')),
  command: type(UnrestrictedCommandSchema).and(
    type('unknown').describe(
      'Command-line arguments for the tool. It must include the tool executable name.',
    ),
  ),
  'streamOutputToCloudWatch?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Boolean indicating whether logs will be recorded in CloudWatch for the tool. The default is <code>False</code>. ',
    ),
  ),
  'exitBehavior?': type(ExitBehaviorSchema).and(
    type('unknown').describe(
      'Exit behavior determines what happens when your tool quits running. <code>RESTART</code> will cause your tool to be restarted. <code>FAIL</code> will cause your job to exit. The default is <code>RESTART</code>. ',
    ),
  ),
}).describe('Information about a tool. Tools are used in a simulation job.')

export type ToolSchema = typeof ToolSchema.infer

export const ToolsSchema = type(type(ToolSchema).array()).and(type('0 <= unknown[] <= 10'))

export type ToolsSchema = typeof ToolsSchema.infer

export const RobotApplicationConfigSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe('The application information for the robot application.'),
  ),
  'applicationVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the robot application.'),
  ),
  launchConfig: type(LaunchConfigSchema).and(
    type('unknown').describe('The launch configuration for the robot application.'),
  ),
  'uploadConfigurations?': type(UploadConfigurationsSchema).and(
    type('unknown').describe('The upload configurations for the robot application.'),
  ),
  'useDefaultUploadConfigurations?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean indicating whether to use default upload configurations. By default, <code>.ros</code> and <code>.gazebo</code> files are uploaded when the application terminates and all ROS topics will be recorded.</p> <p>If you set this value, you must specify an <code>outputLocation</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
    ),
  ),
  'tools?': type(ToolsSchema).and(
    type('unknown').describe('Information about tools configured for the robot application.'),
  ),
  'useDefaultTools?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean indicating whether to use default robot application tools. The default tools are rviz, rqt, terminal and rosbag record. The default is <code>False</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
    ),
  ),
}).describe('Application configuration information for a robot.')

export type RobotApplicationConfigSchema = typeof RobotApplicationConfigSchema.infer

export const RobotApplicationConfigsSchema = type(type(RobotApplicationConfigSchema).array()).and(
  type('unknown[] == 1'),
)

export type RobotApplicationConfigsSchema = typeof RobotApplicationConfigsSchema.infer

export const WorldConfigSchema = type({
  'world?': type(ArnSchema).and(
    type('unknown').describe('The world generated by Simulation WorldForge.'),
  ),
}).describe('Configuration information for a world.')

export type WorldConfigSchema = typeof WorldConfigSchema.infer

export const WorldConfigsSchema = type(type(WorldConfigSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type WorldConfigsSchema = typeof WorldConfigsSchema.infer

export const SimulationApplicationConfigSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe('The application information for the simulation application.'),
  ),
  'applicationVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the simulation application.'),
  ),
  launchConfig: type(LaunchConfigSchema).and(
    type('unknown').describe('The launch configuration for the simulation application.'),
  ),
  'uploadConfigurations?': type(UploadConfigurationsSchema).and(
    type('unknown').describe(
      'Information about upload configurations for the simulation application.',
    ),
  ),
  'worldConfigs?': type(WorldConfigsSchema).and(
    type('unknown').describe('A list of world configurations.'),
  ),
  'useDefaultUploadConfigurations?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean indicating whether to use default upload configurations. By default, <code>.ros</code> and <code>.gazebo</code> files are uploaded when the application terminates and all ROS topics will be recorded.</p> <p>If you set this value, you must specify an <code>outputLocation</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
    ),
  ),
  'tools?': type(ToolsSchema).and(
    type('unknown').describe('Information about tools configured for the simulation application.'),
  ),
  'useDefaultTools?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean indicating whether to use default simulation application tools. The default tools are rviz, rqt, terminal and rosbag record. The default is <code>False</code>.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
    ),
  ),
}).describe('Information about a simulation application configuration.')

export type SimulationApplicationConfigSchema = typeof SimulationApplicationConfigSchema.infer

export const SimulationApplicationConfigsSchema = type(
  type(SimulationApplicationConfigSchema).array(),
).and(type('unknown[] == 1'))

export type SimulationApplicationConfigsSchema = typeof SimulationApplicationConfigsSchema.infer

export const S3KeyOrPrefixSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3KeyOrPrefixSchema = typeof S3KeyOrPrefixSchema.infer

export const S3EtagSchema = type('string')

export type S3EtagSchema = typeof S3EtagSchema.infer

export const S3KeyOutputSchema = type({
  's3Key?': type(S3KeyOrPrefixSchema).and(type('unknown').describe('The S3 key.')),
  'etag?': type(S3EtagSchema).and(type('unknown').describe('The etag for the object.')),
}).describe('Information about S3 keys.')

export type S3KeyOutputSchema = typeof S3KeyOutputSchema.infer

export const S3KeyOutputsSchema = type(S3KeyOutputSchema).array()

export type S3KeyOutputsSchema = typeof S3KeyOutputsSchema.infer

export const DataSourceTypeSchema = type("'Prefix' | 'Archive' | 'File'")

export type DataSourceTypeSchema = typeof DataSourceTypeSchema.infer

export const DataSourceSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the data source.')),
  's3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe('The S3 bucket where the data files are located.'),
  ),
  's3Keys?': type(S3KeyOutputsSchema).and(
    type('unknown').describe('The list of S3 keys identifying the data source files.'),
  ),
  'type?': type(DataSourceTypeSchema).and(
    type('unknown').describe(
      "<p>The data type for the data source that you're using for your container image or simulation job. You can use this field to specify whether your data source is an Archive, an Amazon S3 prefix, or a file.</p> <p>If you don't specify a field, the default value is <code>File</code>.</p>",
    ),
  ),
  'destination?': type(PathSchema).and(
    type('unknown').describe(
      "<p>The location where your files are mounted in the container image.</p> <p>If you've specified the <code>type</code> of the data source as an <code>Archive</code>, you must provide an Amazon S3 object key to your archive. The object key must point to either a <code>.zip</code> or <code>.tar.gz</code> file.</p> <p>If you've specified the <code>type</code> of the data source as a <code>Prefix</code>, you provide the Amazon S3 prefix that points to the files that you are using for your data source.</p> <p>If you've specified the <code>type</code> of the data source as a <code>File</code>, you provide the Amazon S3 path to the file that you're using as your data source.</p>",
    ),
  ),
}).describe('Information about a data source.')

export type DataSourceSchema = typeof DataSourceSchema.infer

export const DataSourcesSchema = type(DataSourceSchema).array()

export type DataSourcesSchema = typeof DataSourcesSchema.infer

export const TagValueSchema = type('string')
  .and(/[a-zA-Z0-9 _.\-\/+=:]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMapSchema = typeof TagMapSchema.infer

export const SubnetsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 16'),
)

export type SubnetsSchema = typeof SubnetsSchema.infer

export const SecurityGroupsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type SecurityGroupsSchema = typeof SecurityGroupsSchema.infer

export const VPCConfigResponseSchema = type({
  'subnets?': type(SubnetsSchema).and(
    type('unknown').describe('A list of subnet IDs associated with the simulation job.'),
  ),
  'securityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe('A list of security group IDs associated with the simulation job.'),
  ),
  'vpcId?': type(GenericStringSchema).and(
    type('unknown').describe('The VPC ID associated with your simulation job.'),
  ),
  'assignPublicIp?': type(BooleanSchema).and(
    type('unknown').describe('A boolean indicating if a public IP was assigned.'),
  ),
}).describe('VPC configuration associated with your simulation job.')

export type VPCConfigResponseSchema = typeof VPCConfigResponseSchema.infer

export const NetworkInterfaceSchema = type({
  'networkInterfaceId?': type(GenericStringSchema).and(
    type('unknown').describe('The ID of the network interface.'),
  ),
  'privateIpAddress?': type(GenericStringSchema).and(
    type('unknown').describe('The IPv4 address of the network interface within the subnet.'),
  ),
  'publicIpAddress?': type(GenericStringSchema).and(
    type('unknown').describe('The IPv4 public address of the network interface.'),
  ),
}).describe('Describes a network interface.')

export type NetworkInterfaceSchema = typeof NetworkInterfaceSchema.infer

export const SimulationUnitSchema = type('number.integer >= 1 & number.integer <= 15')

export type SimulationUnitSchema = typeof SimulationUnitSchema.infer

export const ComputeTypeSchema = type("'CPU' | 'GPU_AND_CPU'")

export type ComputeTypeSchema = typeof ComputeTypeSchema.infer

export const GPUUnitSchema = type('number.integer >= 0 & number.integer <= 1')

export type GPUUnitSchema = typeof GPUUnitSchema.infer

export const ComputeResponseSchema = type({
  'simulationUnitLimit?': type(SimulationUnitSchema).and(
    type('unknown').describe(
      'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
    ),
  ),
  'computeType?': type(ComputeTypeSchema).and(
    type('unknown').describe('Compute type response information for the simulation job.'),
  ),
  'gpuUnitLimit?': type(GPUUnitSchema).and(
    type('unknown').describe(
      'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
    ),
  ),
}).describe('Compute information for the simulation job')

export type ComputeResponseSchema = typeof ComputeResponseSchema.infer

export const SimulationJobSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the simulation job.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the simulation job.')),
  'status?': type(SimulationJobStatusSchema).and(
    type('unknown').describe('Status of the simulation job.'),
  ),
  'lastStartedAt?': type(LastStartedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job was last started.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job was last updated.',
    ),
  ),
  'failureBehavior?': type(FailureBehaviorSchema).and(
    type('unknown').describe(
      '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the host running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
    ),
  ),
  'failureCode?': type(SimulationJobErrorCodeSchema).and(
    type('unknown').describe('The failure code of the simulation job if it failed.'),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('The reason why the simulation job failed.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('A unique identifier for this <code>SimulationJob</code> request.'),
  ),
  'outputLocation?': type(OutputLocationSchema).and(
    type('unknown').describe('Location for output files generated by the simulation job.'),
  ),
  'loggingConfig?': type(LoggingConfigSchema).and(
    type('unknown').describe('The logging configuration.'),
  ),
  'maxJobDurationInSeconds?': type(JobDurationSchema).and(
    type('unknown').describe(
      'The maximum simulation job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
    ),
  ),
  'simulationTimeMillis?': type(SimulationTimeMillisSchema).and(
    type('unknown').describe('The simulation job execution duration in milliseconds.'),
  ),
  'iamRole?': type(IamRoleSchema).and(
    type('unknown').describe(
      'The IAM role that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
    ),
  ),
  'robotApplications?': type(RobotApplicationConfigsSchema).and(
    type('unknown').describe('A list of robot applications.'),
  ),
  'simulationApplications?': type(SimulationApplicationConfigsSchema).and(
    type('unknown').describe('A list of simulation applications.'),
  ),
  'dataSources?': type(DataSourcesSchema).and(
    type('unknown').describe('The data sources for the simulation job.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the simulation job.',
    ),
  ),
  'vpcConfig?': type(VPCConfigResponseSchema).and(
    type('unknown').describe('VPC configuration information.'),
  ),
  'networkInterface?': type(NetworkInterfaceSchema).and(
    type('unknown').describe('Information about a network interface.'),
  ),
  'compute?': type(ComputeResponseSchema).and(
    type('unknown').describe('Compute information for the simulation job'),
  ),
}).describe('Information about a simulation job.')

export type SimulationJobSchema = typeof SimulationJobSchema.infer

export const SimulationJobsSchema = type(SimulationJobSchema).array()

export type SimulationJobsSchema = typeof SimulationJobsSchema.infer

export const BatchDescribeSimulationJobResponseSchema = type({
  'jobs?': type(SimulationJobsSchema).and(type('unknown').describe('A list of simulation jobs.')),
  'unprocessedJobs?': type(ArnsSchema).and(
    type('unknown').describe('A list of unprocessed simulation job Amazon Resource Names (ARNs).'),
  ),
})

export type BatchDescribeSimulationJobResponseSchema =
  typeof BatchDescribeSimulationJobResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const CancelDeploymentJobResponseSchema = type({}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type CancelDeploymentJobResponseSchema = typeof CancelDeploymentJobResponseSchema.infer

export const CancelSimulationJobResponseSchema = type({})

export type CancelSimulationJobResponseSchema = typeof CancelSimulationJobResponseSchema.infer

export const CancelSimulationJobBatchResponseSchema = type({})

export type CancelSimulationJobBatchResponseSchema =
  typeof CancelSimulationJobBatchResponseSchema.infer

export const CancelWorldExportJobResponseSchema = type({})

export type CancelWorldExportJobResponseSchema = typeof CancelWorldExportJobResponseSchema.infer

export const CancelWorldGenerationJobResponseSchema = type({})

export type CancelWorldGenerationJobResponseSchema =
  typeof CancelWorldGenerationJobResponseSchema.infer

export const DeploymentStatusSchema = type(
  "'Pending' | 'Preparing' | 'InProgress' | 'Failed' | 'Succeeded' | 'Canceled'",
)

export type DeploymentStatusSchema = typeof DeploymentStatusSchema.infer

export const DeploymentVersionSchema = type('string')
  .and(/[0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DeploymentVersionSchema = typeof DeploymentVersionSchema.infer

export const DeploymentLaunchConfigSchema = type({
  packageName: type(CommandSchema).and(type('unknown').describe('The package name.')),
  'preLaunchFile?': type(PathSchema).and(
    type('unknown').describe(
      'The deployment pre-launch file. This file will be executed prior to the launch file.',
    ),
  ),
  launchFile: type(CommandSchema).and(type('unknown').describe('The launch file name.')),
  'postLaunchFile?': type(PathSchema).and(
    type('unknown').describe(
      'The deployment post-launch file. This file will be executed after the launch file.',
    ),
  ),
  'environmentVariables?': type(EnvironmentVariableMapSchema).and(
    type('unknown').describe(
      'An array of key/value pairs specifying environment variables for the robot application',
    ),
  ),
}).describe('Configuration information for a deployment launch.')

export type DeploymentLaunchConfigSchema = typeof DeploymentLaunchConfigSchema.infer

export const DeploymentApplicationConfigSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot application.'),
  ),
  applicationVersion: type(DeploymentVersionSchema).and(
    type('unknown').describe('The version of the application.'),
  ),
  launchConfig: type(DeploymentLaunchConfigSchema).and(
    type('unknown').describe('The launch configuration.'),
  ),
}).describe('Information about a deployment application configuration.')

export type DeploymentApplicationConfigSchema = typeof DeploymentApplicationConfigSchema.infer

export const DeploymentApplicationConfigsSchema = type(
  type(DeploymentApplicationConfigSchema).array(),
).and(type('unknown[] == 1'))

export type DeploymentApplicationConfigsSchema = typeof DeploymentApplicationConfigsSchema.infer

export const DeploymentJobErrorCodeSchema = type.enumerated(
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
)

export type DeploymentJobErrorCodeSchema = typeof DeploymentJobErrorCodeSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedAtSchema = typeof CreatedAtSchema.infer

export const PercentageSchema = type('number.integer >= 1 & number.integer <= 100')

export type PercentageSchema = typeof PercentageSchema.infer

export const DeploymentTimeoutSchema = type('number.integer')

export type DeploymentTimeoutSchema = typeof DeploymentTimeoutSchema.infer

export const S3ObjectSchema = type({
  bucket: type(S3BucketSchema).and(type('unknown').describe('The bucket containing the object.')),
  key: type(S3KeySchema).and(type('unknown').describe('The key of the object.')),
  'etag?': type(S3EtagSchema).and(type('unknown').describe('The etag of the object.')),
}).describe('Information about an S3 object.')

export type S3ObjectSchema = typeof S3ObjectSchema.infer

export const DeploymentConfigSchema = type({
  'concurrentDeploymentPercentage?': type(PercentageSchema).and(
    type('unknown').describe('The percentage of robots receiving the deployment at the same time.'),
  ),
  'failureThresholdPercentage?': type(PercentageSchema).and(
    type('unknown').describe(
      'The percentage of deployments that need to fail before stopping deployment.',
    ),
  ),
  'robotDeploymentTimeoutInSeconds?': type(DeploymentTimeoutSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
    ),
  ),
  'downloadConditionFile?': type(S3ObjectSchema).and(
    type('unknown').describe('The download condition file.'),
  ),
}).describe('Information about a deployment configuration.')

export type DeploymentConfigSchema = typeof DeploymentConfigSchema.infer

export const CreateDeploymentJobResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deployment job.'),
  ),
  'fleet?': type(ArnSchema).and(
    type('unknown').describe('The target fleet for the deployment job.'),
  ),
  'status?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the deployment job.'),
  ),
  'deploymentApplicationConfigs?': type(DeploymentApplicationConfigsSchema).and(
    type('unknown').describe('The deployment application configuration.'),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('The failure reason of the deployment job if it failed.'),
  ),
  'failureCode?': type(DeploymentJobErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>BadPermissionError</dt> <dd> <p>AWS Greengrass requires a service-level role permission to access other services. The role must include the <a href="https://console.aws.amazon.com/iam/home?#/policies/arn:aws:iam::aws:policy/service-role/AWSGreengrassResourceAccessRolePolicy$jsonEditor"> <code>AWSGreengrassResourceAccessRolePolicy</code> managed policy</a>. </p> </dd> <dt>ExtractingBundleFailure</dt> <dd> <p>The robot application could not be extracted from the bundle.</p> </dd> <dt>FailureThresholdBreached</dt> <dd> <p>The percentage of robots that could not be updated exceeded the percentage set for the deployment.</p> </dd> <dt>GreengrassDeploymentFailed</dt> <dd> <p>The robot application could not be deployed to the robot.</p> </dd> <dt>GreengrassGroupVersionDoesNotExist</dt> <dd> <p>The AWS Greengrass group or version associated with a robot is missing.</p> </dd> <dt>InternalServerError</dt> <dd> <p>An internal error has occurred. Retry your request, but if the problem persists, contact us with details.</p> </dd> <dt>MissingRobotApplicationArchitecture</dt> <dd> <p>The robot application does not have a source that matches the architecture of the robot.</p> </dd> <dt>MissingRobotDeploymentResource</dt> <dd> <p>One or more of the resources specified for the robot application are missing. For example, does the robot application have the correct launch package and launch file?</p> </dd> <dt>PostLaunchFileFailure</dt> <dd> <p>The post-launch script failed.</p> </dd> <dt>PreLaunchFileFailure</dt> <dd> <p>The pre-launch script failed.</p> </dd> <dt>ResourceNotFound</dt> <dd> <p>One or more deployment resources are missing. For example, do robot application source bundles still exist? </p> </dd> <dt>RobotDeploymentNoResponse</dt> <dd> <p>There is no response from the robot. It might not be powered on or connected to the internet.</p> </dd> </dl>',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the fleet was created.',
    ),
  ),
  'deploymentConfig?': type(DeploymentConfigSchema).and(
    type('unknown').describe('The deployment configuration.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the deployment job.'),
  ),
}).describe(
  'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type CreateDeploymentJobResponseSchema = typeof CreateDeploymentJobResponseSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const ConcurrentDeploymentExceptionSchema = type('unknown')

export type ConcurrentDeploymentExceptionSchema = typeof ConcurrentDeploymentExceptionSchema.infer

export const IdempotentParameterMismatchExceptionSchema = type('unknown')

export type IdempotentParameterMismatchExceptionSchema =
  typeof IdempotentParameterMismatchExceptionSchema.infer

export const CreateFleetResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the fleet.')),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the fleet was created.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the fleet.'),
  ),
}).describe(
  'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type CreateFleetResponseSchema = typeof CreateFleetResponseSchema.infer

export const IdSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type IdSchema = typeof IdSchema.infer

export const ArchitectureSchema = type("'X86_64' | 'ARM64' | 'ARMHF'")

export type ArchitectureSchema = typeof ArchitectureSchema.infer

export const CreateRobotResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the robot.')),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the robot was created.',
    ),
  ),
  'greengrassGroupId?': type(IdSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Greengrass group associated with the robot.',
    ),
  ),
  'architecture?': type(ArchitectureSchema).and(
    type('unknown').describe('The target architecture of the robot.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the robot.'),
  ),
}).describe(
  'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type CreateRobotResponseSchema = typeof CreateRobotResponseSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsExceptionSchema = typeof ResourceAlreadyExistsExceptionSchema.infer

export const SourceSchema = type({
  's3Bucket?': type(S3BucketSchema).and(type('unknown').describe('The s3 bucket name.')),
  's3Key?': type(S3KeySchema).and(type('unknown').describe('The s3 object key.')),
  'etag?': type(S3EtagSchema).and(
    type('unknown').describe(
      'A hash of the object specified by <code>s3Bucket</code> and <code>s3Key</code>.',
    ),
  ),
  'architecture?': type(ArchitectureSchema).and(
    type('unknown').describe('The taget processor architecture for the application.'),
  ),
}).describe('Information about a source.')

export type SourceSchema = typeof SourceSchema.infer

export const SourcesSchema = type(SourceSchema).array()

export type SourcesSchema = typeof SourcesSchema.infer

export const RobotSoftwareSuiteTypeSchema = type("'ROS' | 'ROS2' | 'General'")

export type RobotSoftwareSuiteTypeSchema = typeof RobotSoftwareSuiteTypeSchema.infer

export const RobotSoftwareSuiteVersionTypeSchema = type(
  "'Kinetic' | 'Melodic' | 'Dashing' | 'Foxy'",
)

export type RobotSoftwareSuiteVersionTypeSchema = typeof RobotSoftwareSuiteVersionTypeSchema.infer

export const RobotSoftwareSuiteSchema = type({
  'name?': type(RobotSoftwareSuiteTypeSchema).and(
    type('unknown').describe('The name of the robot software suite (ROS distribution).'),
  ),
  'version?': type(RobotSoftwareSuiteVersionTypeSchema).and(
    type('unknown').describe('The version of the robot software suite (ROS distribution).'),
  ),
}).describe('Information about a robot software suite (ROS distribution).')

export type RobotSoftwareSuiteSchema = typeof RobotSoftwareSuiteSchema.infer

export const RevisionIdSchema = type('string')
  .and(/[a-zA-Z0-9_.\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type RevisionIdSchema = typeof RevisionIdSchema.infer

export const RepositoryUrlSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type RepositoryUrlSchema = typeof RepositoryUrlSchema.infer

export const EnvironmentSchema = type({
  'uri?': type(RepositoryUrlSchema).and(
    type('unknown').describe(
      'The Docker image URI for either your robot or simulation applications.',
    ),
  ),
}).describe(
  'The object that contains the Docker image URI for either your robot or simulation applications.',
)

export type EnvironmentSchema = typeof EnvironmentSchema.infer

export const CreateRobotApplicationResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot application.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the robot application.')),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the robot application.'),
  ),
  'sources?': type(SourcesSchema).and(
    type('unknown').describe('The sources of the robot application.'),
  ),
  'robotSoftwareSuite?': type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe(
      'The robot software suite (ROS distribution) used by the robot application.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the robot application was last updated.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision id of the robot application.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the robot application.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'An object that contains the Docker image URI used to a create your robot application.',
    ),
  ),
})

export type CreateRobotApplicationResponseSchema = typeof CreateRobotApplicationResponseSchema.infer

export const SourceConfigSchema = type({
  's3Bucket?': type(S3BucketSchema).and(type('unknown').describe('The Amazon S3 bucket name.')),
  's3Key?': type(S3KeySchema).and(type('unknown').describe('The s3 object key.')),
  'architecture?': type(ArchitectureSchema).and(
    type('unknown').describe('The target processor architecture for the application.'),
  ),
}).describe('Information about a source configuration.')

export type SourceConfigSchema = typeof SourceConfigSchema.infer

export const CreateRobotApplicationVersionResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot application.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the robot application.')),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the robot application.'),
  ),
  'sources?': type(SourcesSchema).and(
    type('unknown').describe('The sources of the robot application.'),
  ),
  'robotSoftwareSuite?': type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe(
      'The robot software suite (ROS distribution) used by the robot application.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the robot application was last updated.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision id of the robot application.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains the Docker image URI used to create your robot application.',
    ),
  ),
})

export type CreateRobotApplicationVersionResponseSchema =
  typeof CreateRobotApplicationVersionResponseSchema.infer

export const SimulationSoftwareSuiteTypeSchema = type(
  "'Gazebo' | 'RosbagPlay' | 'SimulationRuntime'",
)

export type SimulationSoftwareSuiteTypeSchema = typeof SimulationSoftwareSuiteTypeSchema.infer

export const SimulationSoftwareSuiteVersionTypeSchema = type('string')
  .and(/7|9|11|Kinetic|Melodic|Dashing|Foxy/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SimulationSoftwareSuiteVersionTypeSchema =
  typeof SimulationSoftwareSuiteVersionTypeSchema.infer

export const SimulationSoftwareSuiteSchema = type({
  'name?': type(SimulationSoftwareSuiteTypeSchema).and(
    type('unknown').describe('The name of the simulation software suite.'),
  ),
  'version?': type(SimulationSoftwareSuiteVersionTypeSchema).and(
    type('unknown').describe('The version of the simulation software suite.'),
  ),
}).describe('Information about a simulation software suite.')

export type SimulationSoftwareSuiteSchema = typeof SimulationSoftwareSuiteSchema.infer

export const RenderingEngineTypeSchema = type("'OGRE'")

export type RenderingEngineTypeSchema = typeof RenderingEngineTypeSchema.infer

export const RenderingEngineVersionTypeSchema = type('string')
  .and(/1.x/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))

export type RenderingEngineVersionTypeSchema = typeof RenderingEngineVersionTypeSchema.infer

export const RenderingEngineSchema = type({
  'name?': type(RenderingEngineTypeSchema).and(
    type('unknown').describe('The name of the rendering engine.'),
  ),
  'version?': type(RenderingEngineVersionTypeSchema).and(
    type('unknown').describe('The version of the rendering engine.'),
  ),
}).describe('Information about a rendering engine.')

export type RenderingEngineSchema = typeof RenderingEngineSchema.infer

export const CreateSimulationApplicationResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the simulation application.'),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe('The name of the simulation application.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the simulation application.'),
  ),
  'sources?': type(SourcesSchema).and(
    type('unknown').describe('The sources of the simulation application.'),
  ),
  'simulationSoftwareSuite?': type(SimulationSoftwareSuiteSchema).and(
    type('unknown').describe('The simulation software suite used by the simulation application.'),
  ),
  'robotSoftwareSuite?': type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe('Information about the robot software suite (ROS distribution).'),
  ),
  'renderingEngine?': type(RenderingEngineSchema).and(
    type('unknown').describe('The rendering engine for the simulation application.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation application was last updated.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision id of the simulation application.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the simulation application.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains the Docker image URI that you used to create your simulation application.',
    ),
  ),
})

export type CreateSimulationApplicationResponseSchema =
  typeof CreateSimulationApplicationResponseSchema.infer

export const CreateSimulationApplicationVersionResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the simulation application.'),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe('The name of the simulation application.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the simulation application.'),
  ),
  'sources?': type(SourcesSchema).and(
    type('unknown').describe('The sources of the simulation application.'),
  ),
  'simulationSoftwareSuite?': type(SimulationSoftwareSuiteSchema).and(
    type('unknown').describe('The simulation software suite used by the simulation application.'),
  ),
  'robotSoftwareSuite?': type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe('Information about the robot software suite (ROS distribution).'),
  ),
  'renderingEngine?': type(RenderingEngineSchema).and(
    type('unknown').describe('The rendering engine for the simulation application.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation application was last updated.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision ID of the simulation application.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains the Docker image URI used to create the simulation application.',
    ),
  ),
})

export type CreateSimulationApplicationVersionResponseSchema =
  typeof CreateSimulationApplicationVersionResponseSchema.infer

export const CreateSimulationJobResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the simulation job.'),
  ),
  'status?': type(SimulationJobStatusSchema).and(
    type('unknown').describe('The status of the simulation job.'),
  ),
  'lastStartedAt?': type(LastStartedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job was last started.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job was last updated.',
    ),
  ),
  'failureBehavior?': type(FailureBehaviorSchema).and(
    type('unknown').describe('the failure behavior for the simulation job.'),
  ),
  'failureCode?': type(SimulationJobErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'outputLocation?': type(OutputLocationSchema).and(
    type('unknown').describe('Simulation job output files location.'),
  ),
  'loggingConfig?': type(LoggingConfigSchema).and(
    type('unknown').describe('The logging configuration.'),
  ),
  'maxJobDurationInSeconds?': type(JobDurationSchema).and(
    type('unknown').describe('The maximum simulation job duration in seconds. '),
  ),
  'simulationTimeMillis?': type(SimulationTimeMillisSchema).and(
    type('unknown').describe('The simulation job execution duration in milliseconds.'),
  ),
  'iamRole?': type(IamRoleSchema).and(
    type('unknown').describe(
      'The IAM role that allows the simulation job to call the AWS APIs that are specified in its associated policies on your behalf.',
    ),
  ),
  'robotApplications?': type(RobotApplicationConfigsSchema).and(
    type('unknown').describe('The robot application used by the simulation job.'),
  ),
  'simulationApplications?': type(SimulationApplicationConfigsSchema).and(
    type('unknown').describe('The simulation application used by the simulation job.'),
  ),
  'dataSources?': type(DataSourcesSchema).and(
    type('unknown').describe('The data sources for the simulation job.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the simulation job.'),
  ),
  'vpcConfig?': type(VPCConfigResponseSchema).and(
    type('unknown').describe('Information about the vpc configuration.'),
  ),
  'compute?': type(ComputeResponseSchema).and(
    type('unknown').describe('Compute information for the simulation job.'),
  ),
})

export type CreateSimulationJobResponseSchema = typeof CreateSimulationJobResponseSchema.infer

export const S3KeysOrPrefixesSchema = type(type(S3KeyOrPrefixSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type S3KeysOrPrefixesSchema = typeof S3KeysOrPrefixesSchema.infer

export const DataSourceConfigSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the data source.')),
  s3Bucket: type(S3BucketSchema).and(
    type('unknown').describe('The S3 bucket where the data files are located.'),
  ),
  s3Keys: type(S3KeysOrPrefixesSchema).and(
    type('unknown').describe('The list of S3 keys identifying the data source files.'),
  ),
  'type?': type(DataSourceTypeSchema).and(
    type('unknown').describe(
      "<p>The data type for the data source that you're using for your container image or simulation job. You can use this field to specify whether your data source is an Archive, an Amazon S3 prefix, or a file.</p> <p>If you don't specify a field, the default value is <code>File</code>.</p>",
    ),
  ),
  'destination?': type(PathSchema).and(
    type('unknown').describe(
      "<p>The location where your files are mounted in the container image.</p> <p>If you've specified the <code>type</code> of the data source as an <code>Archive</code>, you must provide an Amazon S3 object key to your archive. The object key must point to either a <code>.zip</code> or <code>.tar.gz</code> file.</p> <p>If you've specified the <code>type</code> of the data source as a <code>Prefix</code>, you provide the Amazon S3 prefix that points to the files that you are using for your data source.</p> <p>If you've specified the <code>type</code> of the data source as a <code>File</code>, you provide the Amazon S3 path to the file that you're using as your data source.</p>",
    ),
  ),
}).describe('Information about a data source.')

export type DataSourceConfigSchema = typeof DataSourceConfigSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableExceptionSchema = typeof ServiceUnavailableExceptionSchema.infer

export const WorldExportJobStatusSchema = type(
  "'Pending' | 'Running' | 'Completed' | 'Failed' | 'Canceling' | 'Canceled'",
)

export type WorldExportJobStatusSchema = typeof WorldExportJobStatusSchema.infer

export const WorldExportJobErrorCodeSchema = type(
  "'InternalServiceError' | 'LimitExceeded' | 'ResourceNotFound' | 'RequestThrottled' | 'InvalidInput' | 'AccessDenied'",
)

export type WorldExportJobErrorCodeSchema = typeof WorldExportJobErrorCodeSchema.infer

export const CreateWorldExportJobResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the world export job.'),
  ),
  'status?': type(WorldExportJobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world export job was created.',
    ),
  ),
  'failureCode?': type(WorldExportJobErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> <dt>AllWorldGenerationFailed</dt> <dd> <p>All of the worlds in the world generation job failed. This can happen if your <code>worldCount</code> is greater than 50 or less than 1. </p> </dd> </dl> <p>For more information about troubleshooting WorldForge, see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/troubleshooting-worldforge.html">Troubleshooting Simulation WorldForge</a>. </p>',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'outputLocation?': OutputLocationSchema,
  'iamRole?': type(IamRoleSchema).and(
    type('unknown').describe(
      'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export. ',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the world export job.',
    ),
  ),
})

export type CreateWorldExportJobResponseSchema = typeof CreateWorldExportJobResponseSchema.infer

export const WorldGenerationJobStatusSchema = type(
  "'Pending' | 'Running' | 'Completed' | 'Failed' | 'PartialFailed' | 'Canceling' | 'Canceled'",
)

export type WorldGenerationJobStatusSchema = typeof WorldGenerationJobStatusSchema.infer

export const WorldGenerationJobErrorCodeSchema = type(
  "'InternalServiceError' | 'LimitExceeded' | 'ResourceNotFound' | 'RequestThrottled' | 'InvalidInput' | 'AllWorldGenerationFailed'",
)

export type WorldGenerationJobErrorCodeSchema = typeof WorldGenerationJobErrorCodeSchema.infer

export const FloorplanCountSchema = type('number.integer')

export type FloorplanCountSchema = typeof FloorplanCountSchema.infer

export const InteriorCountPerFloorplanSchema = type('number.integer')

export type InteriorCountPerFloorplanSchema = typeof InteriorCountPerFloorplanSchema.infer

export const WorldCountSchema = type({
  'floorplanCount?': type(FloorplanCountSchema).and(
    type('unknown').describe('The number of unique floorplans.'),
  ),
  'interiorCountPerFloorplan?': type(InteriorCountPerFloorplanSchema).and(
    type('unknown').describe('The number of unique interiors per floorplan.'),
  ),
}).describe(
  '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
)

export type WorldCountSchema = typeof WorldCountSchema.infer

export const CreateWorldGenerationJobResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the world generator job.'),
  ),
  'status?': type(WorldGenerationJobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the world generator job.</p> <dl> <dt>Pending</dt> <dd> <p>The world generator job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generator job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generator job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generator job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generator job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generator job is being cancelled.</p> </dd> </dl>',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world generator job was created.',
    ),
  ),
  'failureCode?': type(WorldGenerationJobErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The failure code of the world generator job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'template?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world template.'),
  ),
  'worldCount?': type(WorldCountSchema).and(
    type('unknown').describe('Information about the world count. '),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the world generator job.',
    ),
  ),
  'worldTags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the generated worlds.',
    ),
  ),
})

export type CreateWorldGenerationJobResponseSchema =
  typeof CreateWorldGenerationJobResponseSchema.infer

export const TemplateNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TemplateNameSchema = typeof TemplateNameSchema.infer

export const CreateWorldTemplateResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the world template.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world template was created.',
    ),
  ),
  'name?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the world template.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the world template.',
    ),
  ),
})

export type CreateWorldTemplateResponseSchema = typeof CreateWorldTemplateResponseSchema.infer

export const DeleteFleetResponseSchema = type({}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DeleteFleetResponseSchema = typeof DeleteFleetResponseSchema.infer

export const DeleteRobotResponseSchema = type({}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DeleteRobotResponseSchema = typeof DeleteRobotResponseSchema.infer

export const DeleteRobotApplicationResponseSchema = type({})

export type DeleteRobotApplicationResponseSchema = typeof DeleteRobotApplicationResponseSchema.infer

export const DeleteSimulationApplicationResponseSchema = type({})

export type DeleteSimulationApplicationResponseSchema =
  typeof DeleteSimulationApplicationResponseSchema.infer

export const DeleteWorldTemplateResponseSchema = type({})

export type DeleteWorldTemplateResponseSchema = typeof DeleteWorldTemplateResponseSchema.infer

export const DeregisterRobotResponseSchema = type({
  'fleet?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  'robot?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot.'),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DeregisterRobotResponseSchema = typeof DeregisterRobotResponseSchema.infer

export const RobotStatusSchema = type(
  "'Available' | 'Registered' | 'PendingNewDeployment' | 'Deploying' | 'Failed' | 'InSync' | 'NoResponse'",
)

export type RobotStatusSchema = typeof RobotStatusSchema.infer

export const RobotDeploymentStepSchema = type(
  "'Validating' | 'DownloadingExtracting' | 'ExecutingDownloadCondition' | 'ExecutingPreLaunch' | 'Launching' | 'ExecutingPostLaunch' | 'Finished'",
)

export type RobotDeploymentStepSchema = typeof RobotDeploymentStepSchema.infer

export const PercentDoneSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(100)

export type PercentDoneSchema = typeof PercentDoneSchema.infer

export const GenericIntegerSchema = type('number.integer')

export type GenericIntegerSchema = typeof GenericIntegerSchema.infer

export const ProgressDetailSchema = type({
  'currentProgress?': type(RobotDeploymentStepSchema).and(
    type('unknown').describe(
      '<p>The current progress status.</p> <dl> <dt>Validating</dt> <dd> <p>Validating the deployment.</p> </dd> <dt>DownloadingExtracting</dt> <dd> <p>Downloading and extracting the bundle on the robot.</p> </dd> <dt>ExecutingPreLaunch</dt> <dd> <p>Executing pre-launch script(s) if provided.</p> </dd> <dt>Launching</dt> <dd> <p>Launching the robot application.</p> </dd> <dt>ExecutingPostLaunch</dt> <dd> <p>Executing post-launch script(s) if provided.</p> </dd> <dt>Finished</dt> <dd> <p>Deployment is complete.</p> </dd> </dl>',
    ),
  ),
  'percentDone?': type(PercentDoneSchema).and(
    type('unknown').describe(
      'Precentage of the step that is done. This currently only applies to the <code>Downloading/Extracting</code> step of the deployment. It is empty for other steps.',
    ),
  ),
  'estimatedTimeRemainingSeconds?': type(GenericIntegerSchema).and(
    type('unknown').describe(
      'Estimated amount of time in seconds remaining in the step. This currently only applies to the <code>Downloading/Extracting</code> step of the deployment. It is empty for other steps.',
    ),
  ),
  'targetResource?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deployment job.'),
  ),
}).describe('Information about the progress of a deployment job.')

export type ProgressDetailSchema = typeof ProgressDetailSchema.infer

export const RobotDeploymentSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The robot deployment Amazon Resource Name (ARN).'),
  ),
  'deploymentStartTime?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the deployment was started.',
    ),
  ),
  'deploymentFinishTime?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the deployment finished.',
    ),
  ),
  'status?': type(RobotStatusSchema).and(
    type('unknown').describe('The status of the robot deployment.'),
  ),
  'progressDetail?': type(ProgressDetailSchema).and(
    type('unknown').describe('Information about how the deployment is progressing.'),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('A short description of the reason why the robot deployment failed.'),
  ),
  'failureCode?': type(DeploymentJobErrorCodeSchema).and(
    type('unknown').describe('The robot deployment failure code.'),
  ),
}).describe('Information about a robot deployment.')

export type RobotDeploymentSchema = typeof RobotDeploymentSchema.infer

export const RobotDeploymentSummarySchema = type(RobotDeploymentSchema).array()

export type RobotDeploymentSummarySchema = typeof RobotDeploymentSummarySchema.infer

export const DescribeDeploymentJobResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deployment job.'),
  ),
  'fleet?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  'status?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the deployment job.'),
  ),
  'deploymentConfig?': type(DeploymentConfigSchema).and(
    type('unknown').describe('The deployment configuration.'),
  ),
  'deploymentApplicationConfigs?': type(DeploymentApplicationConfigsSchema).and(
    type('unknown').describe('The deployment application configuration.'),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('A short description of the reason why the deployment job failed.'),
  ),
  'failureCode?': type(DeploymentJobErrorCodeSchema).and(
    type('unknown').describe('The deployment job failure code.'),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the deployment job was created.',
    ),
  ),
  'robotDeploymentSummary?': type(RobotDeploymentSummarySchema).and(
    type('unknown').describe('A list of robot deployment summaries.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the specified deployment job.'),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DescribeDeploymentJobResponseSchema = typeof DescribeDeploymentJobResponseSchema.infer

export const RobotSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the robot.')),
  'fleetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  'status?': type(RobotStatusSchema).and(type('unknown').describe('The status of the robot.')),
  'greenGrassGroupId?': type(IdSchema).and(
    type('unknown').describe('The Greengrass group associated with the robot.'),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the robot was created.',
    ),
  ),
  'architecture?': type(ArchitectureSchema).and(
    type('unknown').describe('The architecture of the robot.'),
  ),
  'lastDeploymentJob?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the last deployment job.'),
  ),
  'lastDeploymentTime?': type(CreatedAtSchema).and(
    type('unknown').describe('The time of the last deployment.'),
  ),
}).describe('Information about a robot.')

export type RobotSchema = typeof RobotSchema.infer

export const RobotsSchema = type(type(RobotSchema).array()).and(type('0 <= unknown[] <= 1000'))

export type RobotsSchema = typeof RobotsSchema.infer

export const DescribeFleetResponseSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the fleet.')),
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  'robots?': type(RobotsSchema).and(type('unknown').describe('A list of robots.')),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the fleet was created.',
    ),
  ),
  'lastDeploymentStatus?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the last deployment.'),
  ),
  'lastDeploymentJob?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the last deployment job.'),
  ),
  'lastDeploymentTime?': type(CreatedAtSchema).and(
    type('unknown').describe('The time of the last deployment.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the specified fleet.'),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DescribeFleetResponseSchema = typeof DescribeFleetResponseSchema.infer

export const DescribeRobotResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the robot.')),
  'fleetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  'status?': type(RobotStatusSchema).and(type('unknown').describe('The status of the fleet.')),
  'greengrassGroupId?': type(IdSchema).and(type('unknown').describe('The Greengrass group id.')),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the robot was created.',
    ),
  ),
  'architecture?': type(ArchitectureSchema).and(
    type('unknown').describe('The target architecture of the robot application.'),
  ),
  'lastDeploymentJob?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the last deployment job.'),
  ),
  'lastDeploymentTime?': type(CreatedAtSchema).and(
    type('unknown').describe('The time of the last deployment job.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the specified robot.'),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DescribeRobotResponseSchema = typeof DescribeRobotResponseSchema.infer

export const ImageDigestSchema = type('string')
  .and(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'))

export type ImageDigestSchema = typeof ImageDigestSchema.infer

export const DescribeRobotApplicationResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot application.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the robot application.')),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the robot application.'),
  ),
  'sources?': type(SourcesSchema).and(
    type('unknown').describe('The sources of the robot application.'),
  ),
  'robotSoftwareSuite?': type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe(
      'The robot software suite (ROS distribution) used by the robot application.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision id of the robot application.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the robot application was last updated.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the specified robot application.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains the Docker image URI used to create the robot application.',
    ),
  ),
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe(
      'A SHA256 identifier for the Docker image that you use for your robot application.',
    ),
  ),
})

export type DescribeRobotApplicationResponseSchema =
  typeof DescribeRobotApplicationResponseSchema.infer

export const DescribeSimulationApplicationResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot simulation application.'),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe('The name of the simulation application.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the simulation application.'),
  ),
  'sources?': type(SourcesSchema).and(
    type('unknown').describe('The sources of the simulation application.'),
  ),
  'simulationSoftwareSuite?': type(SimulationSoftwareSuiteSchema).and(
    type('unknown').describe('The simulation software suite used by the simulation application.'),
  ),
  'robotSoftwareSuite?': type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe('Information about the robot software suite (ROS distribution).'),
  ),
  'renderingEngine?': type(RenderingEngineSchema).and(
    type('unknown').describe('The rendering engine for the simulation application.'),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision id of the simulation application.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation application was last updated.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the specified simulation application.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains the Docker image URI used to create the simulation application.',
    ),
  ),
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe(
      'A SHA256 identifier for the Docker image that you use for your simulation application.',
    ),
  ),
})

export type DescribeSimulationApplicationResponseSchema =
  typeof DescribeSimulationApplicationResponseSchema.infer

export const DescribeSimulationJobResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the simulation job.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the simulation job.')),
  'status?': type(SimulationJobStatusSchema).and(
    type('unknown').describe('The status of the simulation job.'),
  ),
  'lastStartedAt?': type(LastStartedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job was last started.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job was last updated.',
    ),
  ),
  'failureBehavior?': type(FailureBehaviorSchema).and(
    type('unknown').describe('The failure behavior for the simulation job.'),
  ),
  'failureCode?': type(SimulationJobErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The failure code of the simulation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
    ),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe(
      'Details about why the simulation job failed. For more information about troubleshooting, see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/troubleshooting.html">Troubleshooting</a>.',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'outputLocation?': type(OutputLocationSchema).and(
    type('unknown').describe('Location for output files generated by the simulation job.'),
  ),
  'loggingConfig?': type(LoggingConfigSchema).and(
    type('unknown').describe('The logging configuration.'),
  ),
  'maxJobDurationInSeconds?': type(JobDurationSchema).and(
    type('unknown').describe(
      'The maximum job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
    ),
  ),
  'simulationTimeMillis?': type(SimulationTimeMillisSchema).and(
    type('unknown').describe('The simulation job execution duration in milliseconds.'),
  ),
  'iamRole?': type(IamRoleSchema).and(
    type('unknown').describe(
      'The IAM role that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf.',
    ),
  ),
  'robotApplications?': type(RobotApplicationConfigsSchema).and(
    type('unknown').describe('A list of robot applications.'),
  ),
  'simulationApplications?': type(SimulationApplicationConfigsSchema).and(
    type('unknown').describe('A list of simulation applications.'),
  ),
  'dataSources?': type(DataSourcesSchema).and(
    type('unknown').describe('The data sources for the simulation job.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the specified simulation job.'),
  ),
  'vpcConfig?': type(VPCConfigResponseSchema).and(
    type('unknown').describe('The VPC configuration.'),
  ),
  'networkInterface?': type(NetworkInterfaceSchema).and(
    type('unknown').describe('The network interface information for the simulation job.'),
  ),
  'compute?': type(ComputeResponseSchema).and(
    type('unknown').describe('Compute information for the simulation job.'),
  ),
})

export type DescribeSimulationJobResponseSchema = typeof DescribeSimulationJobResponseSchema.infer

export const SimulationJobBatchStatusSchema = type(
  "'Pending' | 'InProgress' | 'Failed' | 'Completed' | 'Canceled' | 'Canceling' | 'Completing' | 'TimingOut' | 'TimedOut'",
)

export type SimulationJobBatchStatusSchema = typeof SimulationJobBatchStatusSchema.infer

export const BatchTimeoutInSecondsSchema = type('number.integer')

export type BatchTimeoutInSecondsSchema = typeof BatchTimeoutInSecondsSchema.infer

export const MaxConcurrencySchema = type('number.integer')

export type MaxConcurrencySchema = typeof MaxConcurrencySchema.infer

export const BatchPolicySchema = type({
  'timeoutInSeconds?': type(BatchTimeoutInSecondsSchema).and(
    type('unknown').describe(
      '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
    ),
  ),
  'maxConcurrency?': type(MaxConcurrencySchema).and(
    type('unknown').describe(
      '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
    ),
  ),
}).describe('Information about the batch policy.')

export type BatchPolicySchema = typeof BatchPolicySchema.infer

export const SimulationJobBatchErrorCodeSchema = type("'InternalServiceError'")

export type SimulationJobBatchErrorCodeSchema = typeof SimulationJobBatchErrorCodeSchema.infer

export const DataSourceConfigsSchema = type(type(DataSourceConfigSchema).array()).and(
  type('1 <= unknown[] <= 6'),
)

export type DataSourceConfigsSchema = typeof DataSourceConfigsSchema.infer

export const VPCConfigSchema = type({
  subnets: type(SubnetsSchema).and(
    type('unknown').describe('A list of one or more subnet IDs in your VPC.'),
  ),
  'securityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe('A list of one or more security groups IDs in your VPC.'),
  ),
  'assignPublicIp?': type(BooleanSchema).and(
    type('unknown').describe('A boolean indicating whether to assign a public IP address.'),
  ),
}).describe(
  'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
)

export type VPCConfigSchema = typeof VPCConfigSchema.infer

export const ComputeSchema = type({
  'simulationUnitLimit?': type(SimulationUnitSchema).and(
    type('unknown').describe(
      'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
    ),
  ),
  'computeType?': type(ComputeTypeSchema).and(
    type('unknown').describe('Compute type information for the simulation job.'),
  ),
  'gpuUnitLimit?': type(GPUUnitSchema).and(
    type('unknown').describe(
      'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
    ),
  ),
}).describe('Compute information for the simulation job.')

export type ComputeSchema = typeof ComputeSchema.infer

export const SimulationJobRequestSchema = type({
  'outputLocation?': OutputLocationSchema,
  'loggingConfig?': LoggingConfigSchema,
  maxJobDurationInSeconds: type(JobDurationSchema).and(
    type('unknown').describe(
      'The maximum simulation job duration in seconds. The value must be 8 days (691,200 seconds) or less.',
    ),
  ),
  'iamRole?': type(IamRoleSchema).and(
    type('unknown').describe(
      'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
    ),
  ),
  'failureBehavior?': type(FailureBehaviorSchema).and(
    type('unknown').describe(
      '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the host running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
    ),
  ),
  'useDefaultApplications?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'A Boolean indicating whether to use default applications in the simulation job. Default applications include Gazebo, rqt, rviz and terminal access. ',
    ),
  ),
  'robotApplications?': type(RobotApplicationConfigsSchema).and(
    type('unknown').describe('The robot applications to use in the simulation job.'),
  ),
  'simulationApplications?': type(SimulationApplicationConfigsSchema).and(
    type('unknown').describe('The simulation applications to use in the simulation job.'),
  ),
  'dataSources?': type(DataSourceConfigsSchema).and(
    type('unknown').describe(
      '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
    ),
  ),
  'vpcConfig?': VPCConfigSchema,
  'compute?': type(ComputeSchema).and(
    type('unknown').describe('Compute information for the simulation job'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the simulation job request.',
    ),
  ),
}).describe('Information about a simulation job request.')

export type SimulationJobRequestSchema = typeof SimulationJobRequestSchema.infer

export const FailedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type FailedAtSchema = typeof FailedAtSchema.infer

export const FailedCreateSimulationJobRequestSchema = type({
  'request?': type(SimulationJobRequestSchema).and(
    type('unknown').describe('The simulation job request.'),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('The failure reason of the simulation job request.'),
  ),
  'failureCode?': type(SimulationJobErrorCodeSchema).and(
    type('unknown').describe('The failure code.'),
  ),
  'failedAt?': type(FailedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job batch failed.',
    ),
  ),
}).describe('Information about a failed create simulation job request.')

export type FailedCreateSimulationJobRequestSchema =
  typeof FailedCreateSimulationJobRequestSchema.infer

export const FailedCreateSimulationJobRequestsSchema = type(
  FailedCreateSimulationJobRequestSchema,
).array()

export type FailedCreateSimulationJobRequestsSchema =
  typeof FailedCreateSimulationJobRequestsSchema.infer

export const CreateSimulationJobRequestsSchema = type(type(SimulationJobRequestSchema).array()).and(
  type('1 <= unknown[] <= 1000'),
)

export type CreateSimulationJobRequestsSchema = typeof CreateSimulationJobRequestsSchema.infer

export const SimulationApplicationNamesSchema = type(NameSchema).array()

export type SimulationApplicationNamesSchema = typeof SimulationApplicationNamesSchema.infer

export const RobotApplicationNamesSchema = type(NameSchema).array()

export type RobotApplicationNamesSchema = typeof RobotApplicationNamesSchema.infer

export const DataSourceNamesSchema = type(NameSchema).array()

export type DataSourceNamesSchema = typeof DataSourceNamesSchema.infer

export const SimulationJobSummarySchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the simulation job.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job was last updated.',
    ),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the simulation job.')),
  'status?': type(SimulationJobStatusSchema).and(
    type('unknown').describe('The status of the simulation job.'),
  ),
  'simulationApplicationNames?': type(SimulationApplicationNamesSchema).and(
    type('unknown').describe('A list of simulation job simulation application names.'),
  ),
  'robotApplicationNames?': type(RobotApplicationNamesSchema).and(
    type('unknown').describe('A list of simulation job robot application names.'),
  ),
  'dataSourceNames?': type(DataSourceNamesSchema).and(
    type('unknown').describe('The names of the data sources.'),
  ),
  'computeType?': type(ComputeTypeSchema).and(
    type('unknown').describe('The compute type for the simulation job summary.'),
  ),
}).describe('Summary information for a simulation job.')

export type SimulationJobSummarySchema = typeof SimulationJobSummarySchema.infer

export const SimulationJobSummariesSchema = type(type(SimulationJobSummarySchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type SimulationJobSummariesSchema = typeof SimulationJobSummariesSchema.infer

export const DescribeSimulationJobBatchResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the batch.'),
  ),
  'status?': type(SimulationJobBatchStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job batch was last updated.',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job batch was created.',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'batchPolicy?': type(BatchPolicySchema).and(type('unknown').describe('The batch policy.')),
  'failureCode?': type(SimulationJobBatchErrorCodeSchema).and(
    type('unknown').describe('The failure code of the simulation job batch.'),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('The reason the simulation job batch failed.'),
  ),
  'failedRequests?': type(FailedCreateSimulationJobRequestsSchema).and(
    type('unknown').describe(
      'A list of failed create simulation job requests. The request failed to be created into a simulation job. Failed requests do not have a simulation job ID. ',
    ),
  ),
  'pendingRequests?': type(CreateSimulationJobRequestsSchema).and(
    type('unknown').describe(
      'A list of pending simulation job requests. These requests have not yet been created into simulation jobs.',
    ),
  ),
  'createdRequests?': type(SimulationJobSummariesSchema).and(
    type('unknown').describe('A list of created simulation job summaries.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the simulation job batch.',
    ),
  ),
})

export type DescribeSimulationJobBatchResponseSchema =
  typeof DescribeSimulationJobBatchResponseSchema.infer

export const JsonSchema = type('string')
  .and(/[\S\s]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'))

export type JsonSchema = typeof JsonSchema.infer

export const DescribeWorldResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world.'),
  ),
  'generationJob?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (arn) of the world generation job that generated the world.',
    ),
  ),
  'template?': type(ArnSchema).and(type('unknown').describe('The world template.')),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world was created.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the world.',
    ),
  ),
  'worldDescriptionBody?': type(JsonSchema).and(
    type('unknown').describe(
      'Returns the JSON formatted string that describes the contents of your world.',
    ),
  ),
})

export type DescribeWorldResponseSchema = typeof DescribeWorldResponseSchema.infer

export const DescribeWorldExportJobResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the world export job.'),
  ),
  'status?': type(WorldExportJobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> and <code>failureReason</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world export job was created.',
    ),
  ),
  'failureCode?': type(WorldExportJobErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
    ),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('The reason why the world export job failed.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'worlds?': type(ArnsSchema).and(
    type('unknown').describe(
      'A list of Amazon Resource Names (arns) that correspond to worlds to be exported.',
    ),
  ),
  'outputLocation?': OutputLocationSchema,
  'iamRole?': type(IamRoleSchema).and(
    type('unknown').describe(
      'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the world export job.',
    ),
  ),
})

export type DescribeWorldExportJobResponseSchema = typeof DescribeWorldExportJobResponseSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const WorldFailureSchema = type({
  'failureCode?': type(WorldGenerationJobErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The failure code of the world export job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
    ),
  ),
  'sampleFailureReason?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The sample reason why the world failed. World errors are aggregated. A sample is used as the <code>sampleFailureReason</code>. ',
    ),
  ),
  'failureCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of failed worlds.'),
  ),
}).describe('Information about a failed world.')

export type WorldFailureSchema = typeof WorldFailureSchema.infer

export const WorldFailuresSchema = type(type(WorldFailureSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type WorldFailuresSchema = typeof WorldFailuresSchema.infer

export const FailureSummarySchema = type({
  'totalFailureCount?': type(IntegerSchema).and(
    type('unknown').describe('The total number of failures.'),
  ),
  'failures?': type(WorldFailuresSchema).and(type('unknown').describe('The worlds that failed.')),
}).describe('Information about worlds that failed.')

export type FailureSummarySchema = typeof FailureSummarySchema.infer

export const FinishedWorldsSummarySchema = type({
  'finishedCount?': type(IntegerSchema).and(
    type('unknown').describe('The total number of finished worlds.'),
  ),
  'succeededWorlds?': type(ArnsSchema).and(
    type('unknown').describe('A list of worlds that succeeded.'),
  ),
  'failureSummary?': type(FailureSummarySchema).and(
    type('unknown').describe('Information about worlds that failed.'),
  ),
}).describe('Information about worlds that finished.')

export type FinishedWorldsSummarySchema = typeof FinishedWorldsSummarySchema.infer

export const DescribeWorldGenerationJobResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the world generation job.'),
  ),
  'status?': type(WorldGenerationJobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the world generation job:</p> <dl> <dt>Pending</dt> <dd> <p>The world generation job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generation job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generation job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generation job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generation job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generation job is being cancelled.</p> </dd> </dl>',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world generation job was created.',
    ),
  ),
  'failureCode?': type(WorldGenerationJobErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The failure code of the world generation job if it failed:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>LimitExceeded</dt> <dd> <p>The requested resource exceeds the maximum number allowed, or the number of concurrent stream requests exceeds the maximum number allowed. </p> </dd> <dt>ResourceNotFound</dt> <dd> <p>The specified resource could not be found. </p> </dd> <dt>RequestThrottled</dt> <dd> <p>The request was throttled.</p> </dd> <dt>InvalidInput</dt> <dd> <p>An input parameter in the request is not valid.</p> </dd> </dl>',
    ),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('The reason why the world generation job failed.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'template?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world template.'),
  ),
  'worldCount?': type(WorldCountSchema).and(
    type('unknown').describe('Information about the world count.'),
  ),
  'finishedWorldsSummary?': type(FinishedWorldsSummarySchema).and(
    type('unknown').describe('Summary information about finished worlds.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the world generation job.',
    ),
  ),
  'worldTags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the generated worlds.',
    ),
  ),
})

export type DescribeWorldGenerationJobResponseSchema =
  typeof DescribeWorldGenerationJobResponseSchema.infer

export const DescribeWorldTemplateResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the world template.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'name?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the world template.'),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world template was created.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world template was last updated.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the world template.',
    ),
  ),
  'version?': type(GenericStringSchema).and(
    type('unknown').describe("The version of the world template that you're using."),
  ),
})

export type DescribeWorldTemplateResponseSchema = typeof DescribeWorldTemplateResponseSchema.infer

export const GetWorldTemplateBodyResponseSchema = type({
  'templateBody?': type(JsonSchema).and(type('unknown').describe('The world template body.')),
})

export type GetWorldTemplateBodyResponseSchema = typeof GetWorldTemplateBodyResponseSchema.infer

export const DeploymentJobSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deployment job.'),
  ),
  'fleet?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  'status?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the deployment job.'),
  ),
  'deploymentApplicationConfigs?': type(DeploymentApplicationConfigsSchema).and(
    type('unknown').describe('The deployment application configuration.'),
  ),
  'deploymentConfig?': type(DeploymentConfigSchema).and(
    type('unknown').describe('The deployment configuration.'),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('A short description of the reason why the deployment job failed.'),
  ),
  'failureCode?': type(DeploymentJobErrorCodeSchema).and(
    type('unknown').describe('The deployment job failure code.'),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the deployment job was created.',
    ),
  ),
}).describe('Information about a deployment job.')

export type DeploymentJobSchema = typeof DeploymentJobSchema.infer

export const DeploymentJobsSchema = type(type(DeploymentJobSchema).array()).and(
  type('0 <= unknown[] <= 200'),
)

export type DeploymentJobsSchema = typeof DeploymentJobsSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/[a-zA-Z0-9_.\-\/+=]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PaginationTokenSchema = typeof PaginationTokenSchema.infer

export const ListDeploymentJobsResponseSchema = type({
  'deploymentJobs?': type(DeploymentJobsSchema).and(
    type('unknown').describe('A list of deployment jobs that meet the criteria of the request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListDeploymentJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type ListDeploymentJobsResponseSchema = typeof ListDeploymentJobsResponseSchema.infer

export const FilterValuesSchema = type(type(NameSchema).array()).and(type('unknown[] == 1'))

export type FilterValuesSchema = typeof FilterValuesSchema.infer

export const FilterSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the filter.')),
  'values?': type(FilterValuesSchema).and(type('unknown').describe('A list of values.')),
}).describe('Information about a filter.')

export type FilterSchema = typeof FilterSchema.infer

export const FleetSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the fleet.')),
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the fleet was created.',
    ),
  ),
  'lastDeploymentStatus?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the last fleet deployment.'),
  ),
  'lastDeploymentJob?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the last deployment job.'),
  ),
  'lastDeploymentTime?': type(CreatedAtSchema).and(
    type('unknown').describe('The time of the last deployment.'),
  ),
}).describe('Information about a fleet.')

export type FleetSchema = typeof FleetSchema.infer

export const FleetsSchema = type(type(FleetSchema).array()).and(type('0 <= unknown[] <= 200'))

export type FleetsSchema = typeof FleetsSchema.infer

export const ListFleetsResponseSchema = type({
  'fleetDetails?': type(FleetsSchema).and(
    type('unknown').describe('A list of fleet details meeting the request criteria.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListFleets</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type ListFleetsResponseSchema = typeof ListFleetsResponseSchema.infer

export const RobotApplicationSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the robot application.')),
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the robot application.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the robot application was last updated.',
    ),
  ),
  'robotSoftwareSuite?': type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe('Information about a robot software suite (ROS distribution).'),
  ),
}).describe('Summary information for a robot application.')

export type RobotApplicationSummarySchema = typeof RobotApplicationSummarySchema.infer

export const RobotApplicationSummariesSchema = type(
  type(RobotApplicationSummarySchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type RobotApplicationSummariesSchema = typeof RobotApplicationSummariesSchema.infer

export const ListRobotApplicationsResponseSchema = type({
  'robotApplicationSummaries?': type(RobotApplicationSummariesSchema).and(
    type('unknown').describe(
      'A list of robot application summaries that meet the criteria of the request.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
})

export type ListRobotApplicationsResponseSchema = typeof ListRobotApplicationsResponseSchema.infer

export const ListRobotsResponseSchema = type({
  'robots?': type(RobotsSchema).and(
    type('unknown').describe('A list of robots that meet the criteria of the request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobots</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type ListRobotsResponseSchema = typeof ListRobotsResponseSchema.infer

export const SimulationApplicationSummarySchema = type({
  'name?': type(NameSchema).and(
    type('unknown').describe('The name of the simulation application.'),
  ),
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the simulation application.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the simulation application.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation application was last updated.',
    ),
  ),
  'robotSoftwareSuite?': type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe('Information about a robot software suite (ROS distribution).'),
  ),
  'simulationSoftwareSuite?': type(SimulationSoftwareSuiteSchema).and(
    type('unknown').describe('Information about a simulation software suite.'),
  ),
}).describe('Summary information for a simulation application.')

export type SimulationApplicationSummarySchema = typeof SimulationApplicationSummarySchema.infer

export const SimulationApplicationSummariesSchema = type(
  type(SimulationApplicationSummarySchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type SimulationApplicationSummariesSchema = typeof SimulationApplicationSummariesSchema.infer

export const ListSimulationApplicationsResponseSchema = type({
  'simulationApplicationSummaries?': type(SimulationApplicationSummariesSchema).and(
    type('unknown').describe(
      'A list of simulation application summaries that meet the criteria of the request.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
})

export type ListSimulationApplicationsResponseSchema =
  typeof ListSimulationApplicationsResponseSchema.infer

export const SimulationJobBatchSummarySchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the batch.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job batch was last updated.',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job batch was created.',
    ),
  ),
  'status?': type(SimulationJobBatchStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the simulation job batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
    ),
  ),
  'failedRequestCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of failed simulation job requests.'),
  ),
  'pendingRequestCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of pending simulation job requests.'),
  ),
  'createdRequestCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of created simulation job requests.'),
  ),
}).describe('Information about a simulation job batch.')

export type SimulationJobBatchSummarySchema = typeof SimulationJobBatchSummarySchema.infer

export const SimulationJobBatchSummariesSchema = type(SimulationJobBatchSummarySchema).array()

export type SimulationJobBatchSummariesSchema = typeof SimulationJobBatchSummariesSchema.infer

export const ListSimulationJobBatchesResponseSchema = type({
  'simulationJobBatchSummaries?': type(SimulationJobBatchSummariesSchema).and(
    type('unknown').describe('A list of simulation job batch summaries.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
})

export type ListSimulationJobBatchesResponseSchema =
  typeof ListSimulationJobBatchesResponseSchema.infer

export const ListSimulationJobsResponseSchema = type({
  simulationJobSummaries: type(SimulationJobSummariesSchema).and(
    type('unknown').describe(
      'A list of simulation job summaries that meet the criteria of the request.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
})

export type ListSimulationJobsResponseSchema = typeof ListSimulationJobsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of all tags added to the specified resource.'),
  ),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const WorldExportJobSummarySchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the world export job.'),
  ),
  'status?': type(WorldExportJobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the world export job.</p> <dl> <dt>Pending</dt> <dd> <p>The world export job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world export job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world export job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world export job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>Canceled</dt> <dd> <p>The world export job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world export job is being cancelled.</p> </dd> </dl>',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world export job was created.',
    ),
  ),
  'worlds?': type(ArnsSchema).and(type('unknown').describe('A list of worlds.')),
  'outputLocation?': OutputLocationSchema,
}).describe('Information about a world export job.')

export type WorldExportJobSummarySchema = typeof WorldExportJobSummarySchema.infer

export const WorldExportJobSummariesSchema = type(type(WorldExportJobSummarySchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type WorldExportJobSummariesSchema = typeof WorldExportJobSummariesSchema.infer

export const ListWorldExportJobsResponseSchema = type({
  worldExportJobSummaries: type(WorldExportJobSummariesSchema).and(
    type('unknown').describe('Summary information for world export jobs.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
})

export type ListWorldExportJobsResponseSchema = typeof ListWorldExportJobsResponseSchema.infer

export const WorldGenerationJobSummarySchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the world generator job.'),
  ),
  'template?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world template.'),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world generator job was created.',
    ),
  ),
  'status?': type(WorldGenerationJobStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the world generator job:</p> <dl> <dt>Pending</dt> <dd> <p>The world generator job request is pending.</p> </dd> <dt>Running</dt> <dd> <p>The world generator job is running. </p> </dd> <dt>Completed</dt> <dd> <p>The world generator job completed. </p> </dd> <dt>Failed</dt> <dd> <p>The world generator job failed. See <code>failureCode</code> for more information. </p> </dd> <dt>PartialFailed</dt> <dd> <p>Some worlds did not generate.</p> </dd> <dt>Canceled</dt> <dd> <p>The world generator job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The world generator job is being cancelled.</p> </dd> </dl>',
    ),
  ),
  'worldCount?': type(WorldCountSchema).and(
    type('unknown').describe('Information about the world count.'),
  ),
  'succeededWorldCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of worlds that were generated.'),
  ),
  'failedWorldCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of worlds that failed.'),
  ),
}).describe('Information about a world generator job.')

export type WorldGenerationJobSummarySchema = typeof WorldGenerationJobSummarySchema.infer

export const WorldGenerationJobSummariesSchema = type(
  type(WorldGenerationJobSummarySchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type WorldGenerationJobSummariesSchema = typeof WorldGenerationJobSummariesSchema.infer

export const ListWorldGenerationJobsResponseSchema = type({
  worldGenerationJobSummaries: type(WorldGenerationJobSummariesSchema).and(
    type('unknown').describe('Summary information for world generator jobs.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGeneratorJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
})

export type ListWorldGenerationJobsResponseSchema =
  typeof ListWorldGenerationJobsResponseSchema.infer

export const TemplateSummarySchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template.'),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the template was created.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the template was last updated.',
    ),
  ),
  'name?': type(TemplateNameSchema).and(type('unknown').describe('The name of the template.')),
  'version?': type(GenericStringSchema).and(
    type('unknown').describe("The version of the template that you're using."),
  ),
}).describe('Summary information for a template.')

export type TemplateSummarySchema = typeof TemplateSummarySchema.infer

export const TemplateSummariesSchema = type(TemplateSummarySchema).array()

export type TemplateSummariesSchema = typeof TemplateSummariesSchema.infer

export const ListWorldTemplatesResponseSchema = type({
  'templateSummaries?': type(TemplateSummariesSchema).and(
    type('unknown').describe('Summary information for templates.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
})

export type ListWorldTemplatesResponseSchema = typeof ListWorldTemplatesResponseSchema.infer

export const WorldSummarySchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the world.'),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world was created.',
    ),
  ),
  'generationJob?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world generation job.'),
  ),
  'template?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world template.'),
  ),
}).describe('Information about a world.')

export type WorldSummarySchema = typeof WorldSummarySchema.infer

export const WorldSummariesSchema = type(WorldSummarySchema).array()

export type WorldSummariesSchema = typeof WorldSummariesSchema.infer

export const ListWorldsResponseSchema = type({
  'worldSummaries?': type(WorldSummariesSchema).and(
    type('unknown').describe('Summary information for worlds.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
})

export type ListWorldsResponseSchema = typeof ListWorldsResponseSchema.infer

export const RegisterRobotResponseSchema = type({
  'fleet?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the fleet that the robot will join.',
    ),
  ),
  'robot?': type(ArnSchema).and(
    type('unknown').describe('Information about the robot registration.'),
  ),
}).describe(
  'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type RegisterRobotResponseSchema = typeof RegisterRobotResponseSchema.infer

export const RestartSimulationJobResponseSchema = type({})

export type RestartSimulationJobResponseSchema = typeof RestartSimulationJobResponseSchema.infer

export const StartSimulationJobBatchResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the batch.'),
  ),
  'status?': type(SimulationJobBatchStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the simulation job batch.</p> <dl> <dt>Pending</dt> <dd> <p>The simulation job batch request is pending.</p> </dd> <dt>InProgress</dt> <dd> <p>The simulation job batch is in progress. </p> </dd> <dt>Failed</dt> <dd> <p>The simulation job batch failed. One or more simulation job requests could not be completed due to an internal failure (like <code>InternalServiceError</code>). See <code>failureCode</code> and <code>failureReason</code> for more information.</p> </dd> <dt>Completed</dt> <dd> <p>The simulation batch job completed. A batch is complete when (1) there are no pending simulation job requests in the batch and none of the failed simulation job requests are due to <code>InternalServiceError</code> and (2) when all created simulation jobs have reached a terminal state (for example, <code>Completed</code> or <code>Failed</code>). </p> </dd> <dt>Canceled</dt> <dd> <p>The simulation batch job was cancelled.</p> </dd> <dt>Canceling</dt> <dd> <p>The simulation batch job is being cancelled.</p> </dd> <dt>Completing</dt> <dd> <p>The simulation batch job is completing.</p> </dd> <dt>TimingOut</dt> <dd> <p>The simulation job batch is timing out.</p> <p>If a batch timing out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), the batch status will be <code>Failed</code>. If there are no such failing request, the batch status will be <code>TimedOut</code>. </p> </dd> <dt>TimedOut</dt> <dd> <p>The simulation batch job timed out.</p> </dd> </dl>',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation job batch was created.',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'batchPolicy?': type(BatchPolicySchema).and(type('unknown').describe('The batch policy.')),
  'failureCode?': type(SimulationJobBatchErrorCodeSchema).and(
    type('unknown').describe('The failure code if the simulation job batch failed.'),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('The reason the simulation job batch failed.'),
  ),
  'failedRequests?': type(FailedCreateSimulationJobRequestsSchema).and(
    type('unknown').describe(
      'A list of failed simulation job requests. The request failed to be created into a simulation job. Failed requests do not have a simulation job ID. ',
    ),
  ),
  'pendingRequests?': type(CreateSimulationJobRequestsSchema).and(
    type('unknown').describe(
      'A list of pending simulation job requests. These requests have not yet been created into simulation jobs.',
    ),
  ),
  'createdRequests?': type(SimulationJobSummariesSchema).and(
    type('unknown').describe('A list of created simulation job request summaries.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the deployment job batch.',
    ),
  ),
})

export type StartSimulationJobBatchResponseSchema =
  typeof StartSimulationJobBatchResponseSchema.infer

export const SyncDeploymentJobResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the synchronization request.'),
  ),
  'fleet?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  'status?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the synchronization job.'),
  ),
  'deploymentConfig?': type(DeploymentConfigSchema).and(
    type('unknown').describe('Information about the deployment configuration.'),
  ),
  'deploymentApplicationConfigs?': type(DeploymentApplicationConfigsSchema).and(
    type('unknown').describe('Information about the deployment application configurations.'),
  ),
  'failureReason?': type(GenericStringSchema).and(
    type('unknown').describe('The failure reason if the job fails.'),
  ),
  'failureCode?': type(DeploymentJobErrorCodeSchema).and(
    type('unknown').describe(
      '<p>The failure code if the job fails:</p> <dl> <dt>InternalServiceError</dt> <dd> <p>Internal service error.</p> </dd> <dt>RobotApplicationCrash</dt> <dd> <p>Robot application exited abnormally.</p> </dd> <dt>SimulationApplicationCrash</dt> <dd> <p> Simulation application exited abnormally.</p> </dd> <dt>BadPermissionsRobotApplication</dt> <dd> <p>Robot application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsSimulationApplication</dt> <dd> <p>Simulation application bundle could not be downloaded.</p> </dd> <dt>BadPermissionsS3Output</dt> <dd> <p>Unable to publish outputs to customer-provided S3 bucket.</p> </dd> <dt>BadPermissionsCloudwatchLogs</dt> <dd> <p>Unable to publish logs to customer-provided CloudWatch Logs resource.</p> </dd> <dt>SubnetIpLimitExceeded</dt> <dd> <p>Subnet IP limit exceeded.</p> </dd> <dt>ENILimitExceeded</dt> <dd> <p>ENI limit exceeded.</p> </dd> <dt>BadPermissionsUserCredentials</dt> <dd> <p>Unable to use the Role provided.</p> </dd> <dt>InvalidBundleRobotApplication</dt> <dd> <p>Robot bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>InvalidBundleSimulationApplication</dt> <dd> <p>Simulation bundle cannot be extracted (invalid format, bundling error, or other issue).</p> </dd> <dt>RobotApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for RobotApplication does not match value during version creation.</p> </dd> <dt>SimulationApplicationVersionMismatchedEtag</dt> <dd> <p>Etag for SimulationApplication does not match value during version creation.</p> </dd> </dl>',
    ),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the fleet was created.',
    ),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type SyncDeploymentJobResponseSchema = typeof SyncDeploymentJobResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/[a-zA-Z0-9 _.\-\/+=:]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const UpdateRobotApplicationResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the updated robot application.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the robot application.')),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the robot application.'),
  ),
  'sources?': type(SourcesSchema).and(
    type('unknown').describe('The sources of the robot application.'),
  ),
  'robotSoftwareSuite?': type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe(
      'The robot software suite (ROS distribution) used by the robot application.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the robot application was last updated.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision id of the robot application.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains the Docker image URI for your robot application.',
    ),
  ),
})

export type UpdateRobotApplicationResponseSchema = typeof UpdateRobotApplicationResponseSchema.infer

export const UpdateSimulationApplicationResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the updated simulation application.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe('The name of the simulation application.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the robot application.'),
  ),
  'sources?': type(SourcesSchema).and(
    type('unknown').describe('The sources of the simulation application.'),
  ),
  'simulationSoftwareSuite?': type(SimulationSoftwareSuiteSchema).and(
    type('unknown').describe('The simulation software suite used by the simulation application.'),
  ),
  'robotSoftwareSuite?': type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe('Information about the robot software suite (ROS distribution).'),
  ),
  'renderingEngine?': type(RenderingEngineSchema).and(
    type('unknown').describe('The rendering engine for the simulation application.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the simulation application was last updated.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision id of the simulation application.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains the Docker image URI used for your simulation application.',
    ),
  ),
})

export type UpdateSimulationApplicationResponseSchema =
  typeof UpdateSimulationApplicationResponseSchema.infer

export const UpdateWorldTemplateResponseSchema = type({
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world template.'),
  ),
  'name?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the world template.'),
  ),
  'createdAt?': type(CreatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world template was created.',
    ),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the world template was last updated.',
    ),
  ),
})

export type UpdateWorldTemplateResponseSchema = typeof UpdateWorldTemplateResponseSchema.infer

export const BatchDeleteWorldsRequestSchema = type({
  worlds: type(ArnsSchema).and(
    type('unknown').describe(
      'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
    ),
  ),
})

export type BatchDeleteWorldsRequestSchema = typeof BatchDeleteWorldsRequestSchema.infer

export const BatchDescribeSimulationJobRequestSchema = type({
  jobs: type(ArnsSchema).and(
    type('unknown').describe(
      'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
    ),
  ),
})

export type BatchDescribeSimulationJobRequestSchema =
  typeof BatchDescribeSimulationJobRequestSchema.infer

export const CancelDeploymentJobRequestSchema = type({
  job: type(ArnSchema).and(type('unknown').describe('The deployment job ARN to cancel.')),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type CancelDeploymentJobRequestSchema = typeof CancelDeploymentJobRequestSchema.infer

export const CancelSimulationJobBatchRequestSchema = type({
  batch: type(ArnSchema).and(type('unknown').describe('The id of the batch to cancel.')),
})

export type CancelSimulationJobBatchRequestSchema =
  typeof CancelSimulationJobBatchRequestSchema.infer

export const CancelSimulationJobRequestSchema = type({
  job: type(ArnSchema).and(type('unknown').describe('The simulation job ARN to cancel.')),
})

export type CancelSimulationJobRequestSchema = typeof CancelSimulationJobRequestSchema.infer

export const CancelWorldExportJobRequestSchema = type({
  job: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world export job to cancel.'),
  ),
})

export type CancelWorldExportJobRequestSchema = typeof CancelWorldExportJobRequestSchema.infer

export const CancelWorldGenerationJobRequestSchema = type({
  job: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (arn) of the world generator job to cancel.',
    ),
  ),
})

export type CancelWorldGenerationJobRequestSchema =
  typeof CancelWorldGenerationJobRequestSchema.infer

export const CreateDeploymentJobRequestSchema = type({
  'deploymentConfig?': type(DeploymentConfigSchema).and(
    type('unknown').describe('The requested deployment configuration.'),
  ),
  clientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  fleet: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet to deploy.'),
  ),
  deploymentApplicationConfigs: type(DeploymentApplicationConfigsSchema).and(
    type('unknown').describe('The deployment application configuration.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the deployment job.',
    ),
  ),
}).describe(
  'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type CreateDeploymentJobRequestSchema = typeof CreateDeploymentJobRequestSchema.infer

export const CreateFleetRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the fleet.')),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the fleet.',
    ),
  ),
}).describe(
  'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type CreateFleetRequestSchema = typeof CreateFleetRequestSchema.infer

export const SourceConfigsSchema = type(SourceConfigSchema).array()

export type SourceConfigsSchema = typeof SourceConfigsSchema.infer

export const CreateRobotApplicationRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the robot application.')),
  'sources?': type(SourceConfigsSchema).and(
    type('unknown').describe('The sources of the robot application.'),
  ),
  robotSoftwareSuite: type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe(
      'The robot software suite (ROS distribuition) used by the robot application.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the robot application.',
    ),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains that URI of the Docker image that you use for your robot application.',
    ),
  ),
})

export type CreateRobotApplicationRequestSchema = typeof CreateRobotApplicationRequestSchema.infer

export const S3EtagsSchema = type(S3EtagSchema).array()

export type S3EtagsSchema = typeof S3EtagsSchema.infer

export const CreateRobotApplicationVersionRequestSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe('The application information for the robot application.'),
  ),
  'currentRevisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
    ),
  ),
  's3Etags?': type(S3EtagsSchema).and(
    type('unknown').describe(
      'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
    ),
  ),
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe(
      'A SHA256 identifier for the Docker image that you use for your robot application.',
    ),
  ),
})

export type CreateRobotApplicationVersionRequestSchema =
  typeof CreateRobotApplicationVersionRequestSchema.infer

export const CreateRobotRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name for the robot.')),
  architecture: type(ArchitectureSchema).and(
    type('unknown').describe('The target architecture of the robot.'),
  ),
  greengrassGroupId: type(IdSchema).and(type('unknown').describe('The Greengrass group id.')),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the robot.',
    ),
  ),
}).describe(
  'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type CreateRobotRequestSchema = typeof CreateRobotRequestSchema.infer

export const CreateSimulationApplicationRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the simulation application.')),
  'sources?': type(SourceConfigsSchema).and(
    type('unknown').describe('The sources of the simulation application.'),
  ),
  simulationSoftwareSuite: type(SimulationSoftwareSuiteSchema).and(
    type('unknown').describe('The simulation software suite used by the simulation application.'),
  ),
  robotSoftwareSuite: type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe(
      'The robot software suite (ROS distribution) used by the simulation application.',
    ),
  ),
  'renderingEngine?': type(RenderingEngineSchema).and(
    type('unknown').describe('The rendering engine for the simulation application.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the simulation application.',
    ),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains the Docker image URI used to create your simulation application.',
    ),
  ),
})

export type CreateSimulationApplicationRequestSchema =
  typeof CreateSimulationApplicationRequestSchema.infer

export const CreateSimulationApplicationVersionRequestSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe('The application information for the simulation application.'),
  ),
  'currentRevisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
    ),
  ),
  's3Etags?': type(S3EtagsSchema).and(
    type('unknown').describe(
      'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
    ),
  ),
  'imageDigest?': type(ImageDigestSchema).and(
    type('unknown').describe(
      'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
    ),
  ),
})

export type CreateSimulationApplicationVersionRequestSchema =
  typeof CreateSimulationApplicationVersionRequestSchema.infer

export const CreateSimulationJobRequestSchema = type({
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'outputLocation?': type(OutputLocationSchema).and(
    type('unknown').describe('Location for output files generated by the simulation job.'),
  ),
  'loggingConfig?': type(LoggingConfigSchema).and(
    type('unknown').describe('The logging configuration.'),
  ),
  maxJobDurationInSeconds: type(JobDurationSchema).and(
    type('unknown').describe(
      'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
    ),
  ),
  iamRole: type(IamRoleSchema).and(
    type('unknown').describe(
      'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
    ),
  ),
  'failureBehavior?': type(FailureBehaviorSchema).and(
    type('unknown').describe(
      '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
    ),
  ),
  'robotApplications?': type(RobotApplicationConfigsSchema).and(
    type('unknown').describe('The robot application to use in the simulation job.'),
  ),
  'simulationApplications?': type(SimulationApplicationConfigsSchema).and(
    type('unknown').describe('The simulation application to use in the simulation job.'),
  ),
  'dataSources?': type(DataSourceConfigsSchema).and(
    type('unknown').describe(
      '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the simulation job.',
    ),
  ),
  'vpcConfig?': type(VPCConfigSchema).and(
    type('unknown').describe(
      'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and one subnet ID. ',
    ),
  ),
  'compute?': type(ComputeSchema).and(
    type('unknown').describe('Compute information for the simulation job.'),
  ),
})

export type CreateSimulationJobRequestSchema = typeof CreateSimulationJobRequestSchema.infer

export const CreateWorldExportJobRequestSchema = type({
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  worlds: type(ArnsSchema).and(
    type('unknown').describe(
      'A list of Amazon Resource Names (arns) that correspond to worlds to export.',
    ),
  ),
  outputLocation: OutputLocationSchema,
  iamRole: type(IamRoleSchema).and(
    type('unknown').describe(
      'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the world export job.',
    ),
  ),
})

export type CreateWorldExportJobRequestSchema = typeof CreateWorldExportJobRequestSchema.infer

export const CreateWorldGenerationJobRequestSchema = type({
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  template: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
    ),
  ),
  worldCount: type(WorldCountSchema).and(
    type('unknown').describe('Information about the world count.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the world generator job.',
    ),
  ),
  'worldTags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the generated worlds.',
    ),
  ),
})

export type CreateWorldGenerationJobRequestSchema =
  typeof CreateWorldGenerationJobRequestSchema.infer

export const TemplateLocationSchema = type({
  s3Bucket: type(S3BucketSchema).and(type('unknown').describe('The Amazon S3 bucket name.')),
  s3Key: type(S3KeySchema).and(
    type('unknown').describe('The list of S3 keys identifying the data source files.'),
  ),
}).describe('Information about a template location.')

export type TemplateLocationSchema = typeof TemplateLocationSchema.infer

export const CreateWorldTemplateRequestSchema = type({
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'name?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the world template.'),
  ),
  'templateBody?': type(JsonSchema).and(type('unknown').describe('The world template body.')),
  'templateLocation?': type(TemplateLocationSchema).and(
    type('unknown').describe('The location of the world template.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the world template.',
    ),
  ),
})

export type CreateWorldTemplateRequestSchema = typeof CreateWorldTemplateRequestSchema.infer

export const DeleteFleetRequestSchema = type({
  fleet: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DeleteFleetRequestSchema = typeof DeleteFleetRequestSchema.infer

export const DeleteRobotApplicationRequestSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the the robot application.'),
  ),
  'applicationVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the robot application to delete.'),
  ),
})

export type DeleteRobotApplicationRequestSchema = typeof DeleteRobotApplicationRequestSchema.infer

export const DeleteRobotRequestSchema = type({
  robot: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot.'),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DeleteRobotRequestSchema = typeof DeleteRobotRequestSchema.infer

export const DeleteSimulationApplicationRequestSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe(
      'The application information for the simulation application to delete.',
    ),
  ),
  'applicationVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the simulation application to delete.'),
  ),
})

export type DeleteSimulationApplicationRequestSchema =
  typeof DeleteSimulationApplicationRequestSchema.infer

export const DeleteWorldTemplateRequestSchema = type({
  template: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (arn) of the world template you want to delete.',
    ),
  ),
})

export type DeleteWorldTemplateRequestSchema = typeof DeleteWorldTemplateRequestSchema.infer

export const DeregisterRobotRequestSchema = type({
  fleet: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  robot: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot.'),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DeregisterRobotRequestSchema = typeof DeregisterRobotRequestSchema.infer

export const DescribeDeploymentJobRequestSchema = type({
  job: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deployment job.'),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DescribeDeploymentJobRequestSchema = typeof DescribeDeploymentJobRequestSchema.infer

export const DescribeFleetRequestSchema = type({
  fleet: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DescribeFleetRequestSchema = typeof DescribeFleetRequestSchema.infer

export const DescribeRobotApplicationRequestSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot application.'),
  ),
  'applicationVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the robot application to describe.'),
  ),
})

export type DescribeRobotApplicationRequestSchema =
  typeof DescribeRobotApplicationRequestSchema.infer

export const DescribeRobotRequestSchema = type({
  robot: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot to be described.'),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type DescribeRobotRequestSchema = typeof DescribeRobotRequestSchema.infer

export const DescribeSimulationApplicationRequestSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe('The application information for the simulation application.'),
  ),
  'applicationVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the simulation application to describe.'),
  ),
})

export type DescribeSimulationApplicationRequestSchema =
  typeof DescribeSimulationApplicationRequestSchema.infer

export const DescribeSimulationJobBatchRequestSchema = type({
  batch: type(ArnSchema).and(type('unknown').describe('The id of the batch to describe.')),
})

export type DescribeSimulationJobBatchRequestSchema =
  typeof DescribeSimulationJobBatchRequestSchema.infer

export const DescribeSimulationJobRequestSchema = type({
  job: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the simulation job to be described.',
    ),
  ),
})

export type DescribeSimulationJobRequestSchema = typeof DescribeSimulationJobRequestSchema.infer

export const DescribeWorldExportJobRequestSchema = type({
  job: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world export job to describe.'),
  ),
})

export type DescribeWorldExportJobRequestSchema = typeof DescribeWorldExportJobRequestSchema.infer

export const DescribeWorldGenerationJobRequestSchema = type({
  job: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (arn) of the world generation job to describe.',
    ),
  ),
})

export type DescribeWorldGenerationJobRequestSchema =
  typeof DescribeWorldGenerationJobRequestSchema.infer

export const DescribeWorldRequestSchema = type({
  world: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world you want to describe.'),
  ),
})

export type DescribeWorldRequestSchema = typeof DescribeWorldRequestSchema.infer

export const DescribeWorldTemplateRequestSchema = type({
  template: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (arn) of the world template you want to describe.',
    ),
  ),
})

export type DescribeWorldTemplateRequestSchema = typeof DescribeWorldTemplateRequestSchema.infer

export const EnvironmentVariableKeySchema = type('string')
  .and(/[A-Z_][A-Z0-9_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type EnvironmentVariableKeySchema = typeof EnvironmentVariableKeySchema.infer

export const FiltersSchema = type(type(FilterSchema).array()).and(type('unknown[] == 1'))

export type FiltersSchema = typeof FiltersSchema.infer

export const GetWorldTemplateBodyRequestSchema = type({
  'template?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world template.'),
  ),
  'generationJob?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world generator job.'),
  ),
})

export type GetWorldTemplateBodyRequestSchema = typeof GetWorldTemplateBodyRequestSchema.infer

export const MaxResultsSchema = type('number.integer')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListDeploymentJobsRequestSchema = type({
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>InProgress</code> or the status <code>Pending</code>.</p>',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListDeploymentJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListDeploymentJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListDeploymentJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListDeploymentJobs</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
    ),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type ListDeploymentJobsRequestSchema = typeof ListDeploymentJobsRequestSchema.infer

export const ListFleetsRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "<p>If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListFleets</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. </p> <note> <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListFleets</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListFleets</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListFleets</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
    ),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type ListFleetsRequestSchema = typeof ListFleetsRequestSchema.infer

export const VersionQualifierSchema = type('string')
  .and(/ALL/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type VersionQualifierSchema = typeof VersionQualifierSchema.infer

export const ListRobotApplicationsRequestSchema = type({
  'versionQualifier?': type(VersionQualifierSchema).and(
    type('unknown').describe('The version qualifier of the robot application.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobotApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListRobotApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobotApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListRobotApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
    ),
  ),
})

export type ListRobotApplicationsRequestSchema = typeof ListRobotApplicationsRequestSchema.infer

export const ListRobotsRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListRobots</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListRobots</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListRobots</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 200. If this parameter is not used, then <code>ListRobots</code> returns up to 200 results and a <code>nextToken</code> value if applicable. ',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Registered</code> or the status <code>Available</code>.</p>',
    ),
  ),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type ListRobotsRequestSchema = typeof ListRobotsRequestSchema.infer

export const ListSimulationApplicationsRequestSchema = type({
  'versionQualifier?': type(VersionQualifierSchema).and(
    type('unknown').describe('The version qualifier of the simulation application.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationApplications</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListSimulationApplications</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationApplications</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListSimulationApplications</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
    ),
  ),
})

export type ListSimulationApplicationsRequestSchema =
  typeof ListSimulationApplicationsRequestSchema.infer

export const ListSimulationJobBatchesRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListSimulationJobBatches</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobBatches</code> request with the returned <code>nextToken</code> value. ',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe('Optional filters to limit results.'),
  ),
})

export type ListSimulationJobBatchesRequestSchema =
  typeof ListSimulationJobBatchesRequestSchema.infer

export const ListSimulationJobsRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListSimulationJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 1000. If this parameter is not used, then <code>ListSimulationJobs</code> returns up to 1000 results and a <code>nextToken</code> value if applicable. ',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>simulationApplicationName</code> and <code>robotApplicationName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Preparing</code> or the status <code>Running</code>.</p>',
    ),
  ),
})

export type ListSimulationJobsRequestSchema = typeof ListSimulationJobsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const ListWorldExportJobsRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldExportJobs</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListWorldExportJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldExportJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldExportJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
    ),
  ),
})

export type ListWorldExportJobsRequestSchema = typeof ListWorldExportJobsRequestSchema.infer

export const ListWorldGenerationJobsRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldGenerationJobsRequest</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListWorldGeneratorJobs</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldGeneratorJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldGeneratorJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
    ),
  ),
})

export type ListWorldGenerationJobsRequestSchema = typeof ListWorldGenerationJobsRequestSchema.infer

export const ListWorldTemplatesRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorldTemplates</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListWorldTemplates</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorldTemplates</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorldTemplates</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
    ),
  ),
})

export type ListWorldTemplatesRequestSchema = typeof ListWorldTemplatesRequestSchema.infer

export const ListWorldsRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListWorlds</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When this parameter is used, <code>ListWorlds</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListWorlds</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter is not used, then <code>ListWorlds</code> returns up to 100 results and a <code>nextToken</code> value if applicable. ',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe('Optional filters to limit results. You can use <code>status</code>.'),
  ),
})

export type ListWorldsRequestSchema = typeof ListWorldsRequestSchema.infer

export const RegisterRobotRequestSchema = type({
  fleet: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  robot: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the robot.'),
  ),
}).describe(
  'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type RegisterRobotRequestSchema = typeof RegisterRobotRequestSchema.infer

export const RestartSimulationJobRequestSchema = type({
  job: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the simulation job.'),
  ),
})

export type RestartSimulationJobRequestSchema = typeof RestartSimulationJobRequestSchema.infer

export const StartSimulationJobBatchRequestSchema = type({
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'batchPolicy?': type(BatchPolicySchema).and(type('unknown').describe('The batch policy.')),
  createSimulationJobRequests: type(CreateSimulationJobRequestsSchema).and(
    type('unknown').describe('A list of simulation job requests to create in the batch.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the deployment job batch.',
    ),
  ),
})

export type StartSimulationJobBatchRequestSchema = typeof StartSimulationJobBatchRequestSchema.infer

export const SyncDeploymentJobRequestSchema = type({
  clientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  fleet: type(ArnSchema).and(type('unknown').describe('The target fleet for the synchronization.')),
}).describe(
  'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
)

export type SyncDeploymentJobRequestSchema = typeof SyncDeploymentJobRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'A map that contains tag keys and tag values that are attached to the resource.',
    ),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateRobotApplicationRequestSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe('The application information for the robot application.'),
  ),
  'sources?': type(SourceConfigsSchema).and(
    type('unknown').describe('The sources of the robot application.'),
  ),
  robotSoftwareSuite: type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe(
      'The robot software suite (ROS distribution) used by the robot application.',
    ),
  ),
  'currentRevisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision id for the robot application.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains the Docker image URI for your robot application.',
    ),
  ),
})

export type UpdateRobotApplicationRequestSchema = typeof UpdateRobotApplicationRequestSchema.infer

export const UpdateSimulationApplicationRequestSchema = type({
  application: type(ArnSchema).and(
    type('unknown').describe('The application information for the simulation application.'),
  ),
  'sources?': type(SourceConfigsSchema).and(
    type('unknown').describe('The sources of the simulation application.'),
  ),
  simulationSoftwareSuite: type(SimulationSoftwareSuiteSchema).and(
    type('unknown').describe('The simulation software suite used by the simulation application.'),
  ),
  robotSoftwareSuite: type(RobotSoftwareSuiteSchema).and(
    type('unknown').describe('Information about the robot software suite (ROS distribution).'),
  ),
  'renderingEngine?': type(RenderingEngineSchema).and(
    type('unknown').describe('The rendering engine for the simulation application.'),
  ),
  'currentRevisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The revision id for the robot application.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'The object that contains the Docker image URI for your simulation application.',
    ),
  ),
})

export type UpdateSimulationApplicationRequestSchema =
  typeof UpdateSimulationApplicationRequestSchema.infer

export const UpdateWorldTemplateRequestSchema = type({
  template: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (arn) of the world template to update.'),
  ),
  'name?': type(TemplateNameSchema).and(type('unknown').describe('The name of the template.')),
  'templateBody?': type(JsonSchema).and(type('unknown').describe('The world template body.')),
  'templateLocation?': type(TemplateLocationSchema).and(
    type('unknown').describe('The location of the world template.'),
  ),
})

export type UpdateWorldTemplateRequestSchema = typeof UpdateWorldTemplateRequestSchema.infer
