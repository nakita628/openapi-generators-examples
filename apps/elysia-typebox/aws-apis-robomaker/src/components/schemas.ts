import { t } from 'elysia'

export const ArnSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 1224 })

export const ArnsSchema = t.Array(ArnSchema, { minItems: 1, maxItems: 100 })

export const BatchDeleteWorldsResponseSchema = t.Object({
  unprocessedWorlds: t.Optional(t.Intersect([ArnsSchema, t.Unknown()])),
})

export const InvalidParameterExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const NameSchema = t.String({ pattern: '[a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 })

export const SimulationJobStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LastStartedAtSchema = t.Date()

export const LastUpdatedAtSchema = t.Date()

export const FailureBehaviorSchema = t.UnionEnum(['Fail', 'Continue'], { default: undefined })

export const SimulationJobErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const GenericStringSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 1024 })

export const ClientRequestTokenSchema = t.String({
  pattern: '[a-zA-Z0-9_\\-=]*',
  minLength: 1,
  maxLength: 64,
})

export const S3BucketSchema = t.String({
  pattern: '[a-z0-9][a-z0-9.\\-]*[a-z0-9]',
  minLength: 3,
  maxLength: 63,
})

export const S3KeySchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1024 })

export const OutputLocationSchema = t.Object(
  {
    s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    s3Prefix: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
  },
  { description: 'The output location.' },
)

export const BoxedBooleanSchema = t.Boolean()

export const LoggingConfigSchema = t.Object(
  { recordAllRosTopics: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])) },
  { description: 'The logging configuration.' },
)

export const JobDurationSchema = t.Integer({ maximum: 9007199254740991 })

export const SimulationTimeMillisSchema = t.Integer({ maximum: 9007199254740991 })

export const IamRoleSchema = t.String({
  pattern: 'arn:aws:iam::\\w+:role/.*',
  minLength: 1,
  maxLength: 255,
})

export const VersionSchema = t.String({
  pattern: '(\\$LATEST)|[0-9]*',
  minLength: 1,
  maxLength: 255,
})

export const CommandSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-]*',
  minLength: 1,
  maxLength: 1024,
})

export const EnvironmentVariableValueSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 1024,
})

export const EnvironmentVariableMapSchema = t.Record(t.String(), EnvironmentVariableValueSchema, {
  minProperties: 0,
  maxProperties: 20,
})

export const PortSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const NonSystemPortSchema = t.Integer({ minimum: 1024, maximum: 65535 })

export const BooleanSchema = t.Boolean()

export const PortMappingSchema = t.Object(
  {
    jobPort: t.Intersect([PortSchema, t.Unknown()]),
    applicationPort: t.Intersect([NonSystemPortSchema, t.Unknown()]),
    enableOnPublicIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'An object representing a port mapping.' },
)

export const PortMappingListSchema = t.Array(PortMappingSchema, { minItems: 0, maxItems: 10 })

export const PortForwardingConfigSchema = t.Object(
  { portMappings: t.Optional(t.Intersect([PortMappingListSchema, t.Unknown()])) },
  { description: 'Configuration information for port forwarding.' },
)

export const NonEmptyStringSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 255 })

export const CommandListSchema = t.Array(NonEmptyStringSchema)

export const LaunchConfigSchema = t.Object(
  {
    packageName: t.Optional(t.Intersect([CommandSchema, t.Unknown()])),
    launchFile: t.Optional(t.Intersect([CommandSchema, t.Unknown()])),
    environmentVariables: t.Optional(t.Intersect([EnvironmentVariableMapSchema, t.Unknown()])),
    portForwardingConfig: t.Optional(t.Intersect([PortForwardingConfigSchema, t.Unknown()])),
    streamUI: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([CommandListSchema, t.Unknown()])),
  },
  { description: 'Information about a launch configuration.' },
)

export const PathSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1024 })

export const UploadBehaviorSchema = t.UnionEnum(
  ['UPLOAD_ON_TERMINATE', 'UPLOAD_ROLLING_AUTO_REMOVE'],
  { default: undefined },
)

export const UploadConfigurationSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    path: t.Intersect([PathSchema, t.Unknown()]),
    uploadBehavior: t.Intersect([UploadBehaviorSchema, t.Unknown()]),
  },
  {
    description:
      'Provides upload configuration information. Files are uploaded from the simulation job to a location you specify. ',
  },
)

export const UploadConfigurationsSchema = t.Array(UploadConfigurationSchema, {
  minItems: 0,
  maxItems: 10,
})

export const UnrestrictedCommandSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1024 })

export const ExitBehaviorSchema = t.UnionEnum(['FAIL', 'RESTART'], { default: undefined })

export const ToolSchema = t.Object(
  {
    streamUI: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    name: t.Intersect([NameSchema, t.Unknown()]),
    command: t.Intersect([UnrestrictedCommandSchema, t.Unknown()]),
    streamOutputToCloudWatch: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    exitBehavior: t.Optional(t.Intersect([ExitBehaviorSchema, t.Unknown()])),
  },
  { description: 'Information about a tool. Tools are used in a simulation job.' },
)

export const ToolsSchema = t.Array(ToolSchema, { minItems: 0, maxItems: 10 })

export const RobotApplicationConfigSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    applicationVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    launchConfig: t.Intersect([LaunchConfigSchema, t.Unknown()]),
    uploadConfigurations: t.Optional(t.Intersect([UploadConfigurationsSchema, t.Unknown()])),
    useDefaultUploadConfigurations: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    tools: t.Optional(t.Intersect([ToolsSchema, t.Unknown()])),
    useDefaultTools: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { description: 'Application configuration information for a robot.' },
)

export const RobotApplicationConfigsSchema = t.Array(RobotApplicationConfigSchema, {
  minItems: 1,
  maxItems: 1,
})

export const WorldConfigSchema = t.Object(
  { world: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { description: 'Configuration information for a world.' },
)

export const WorldConfigsSchema = t.Array(WorldConfigSchema, { minItems: 0, maxItems: 1 })

export const SimulationApplicationConfigSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    applicationVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    launchConfig: t.Intersect([LaunchConfigSchema, t.Unknown()]),
    uploadConfigurations: t.Optional(t.Intersect([UploadConfigurationsSchema, t.Unknown()])),
    worldConfigs: t.Optional(t.Intersect([WorldConfigsSchema, t.Unknown()])),
    useDefaultUploadConfigurations: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    tools: t.Optional(t.Intersect([ToolsSchema, t.Unknown()])),
    useDefaultTools: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { description: 'Information about a simulation application configuration.' },
)

export const SimulationApplicationConfigsSchema = t.Array(SimulationApplicationConfigSchema, {
  minItems: 1,
  maxItems: 1,
})

export const S3KeyOrPrefixSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 1024 })

export const S3EtagSchema = t.String()

export const S3KeyOutputSchema = t.Object(
  {
    s3Key: t.Optional(t.Intersect([S3KeyOrPrefixSchema, t.Unknown()])),
    etag: t.Optional(t.Intersect([S3EtagSchema, t.Unknown()])),
  },
  { description: 'Information about S3 keys.' },
)

export const S3KeyOutputsSchema = t.Array(S3KeyOutputSchema)

export const DataSourceTypeSchema = t.UnionEnum(['Prefix', 'Archive', 'File'], {
  default: undefined,
})

export const DataSourceSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    s3Keys: t.Optional(t.Intersect([S3KeyOutputsSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([DataSourceTypeSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
  },
  { description: 'Information about a data source.' },
)

export const DataSourcesSchema = t.Array(DataSourceSchema)

export const TagValueSchema = t.String({
  pattern: '[a-zA-Z0-9 _.\\-\\/+=:]*',
  minLength: 0,
  maxLength: 256,
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const SubnetsSchema = t.Array(NonEmptyStringSchema, { minItems: 1, maxItems: 16 })

export const SecurityGroupsSchema = t.Array(NonEmptyStringSchema, { minItems: 1, maxItems: 5 })

export const VPCConfigResponseSchema = t.Object(
  {
    subnets: t.Optional(t.Intersect([SubnetsSchema, t.Unknown()])),
    securityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
    vpcId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    assignPublicIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'VPC configuration associated with your simulation job.' },
)

export const NetworkInterfaceSchema = t.Object(
  {
    networkInterfaceId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    privateIpAddress: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    publicIpAddress: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Describes a network interface.' },
)

export const SimulationUnitSchema = t.Integer({ minimum: 1, maximum: 15 })

export const ComputeTypeSchema = t.UnionEnum(['CPU', 'GPU_AND_CPU'], { default: undefined })

export const GPUUnitSchema = t.Integer({ minimum: 0, maximum: 1 })

export const ComputeResponseSchema = t.Object(
  {
    simulationUnitLimit: t.Optional(t.Intersect([SimulationUnitSchema, t.Unknown()])),
    computeType: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
    gpuUnitLimit: t.Optional(t.Intersect([GPUUnitSchema, t.Unknown()])),
  },
  { description: 'Compute information for the simulation job' },
)

export const SimulationJobSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([SimulationJobStatusSchema, t.Unknown()])),
    lastStartedAt: t.Optional(t.Intersect([LastStartedAtSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
    failureBehavior: t.Optional(t.Intersect([FailureBehaviorSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([SimulationJobErrorCodeSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    outputLocation: t.Optional(t.Intersect([OutputLocationSchema, t.Unknown()])),
    loggingConfig: t.Optional(t.Intersect([LoggingConfigSchema, t.Unknown()])),
    maxJobDurationInSeconds: t.Optional(t.Intersect([JobDurationSchema, t.Unknown()])),
    simulationTimeMillis: t.Optional(t.Intersect([SimulationTimeMillisSchema, t.Unknown()])),
    iamRole: t.Optional(t.Intersect([IamRoleSchema, t.Unknown()])),
    robotApplications: t.Optional(t.Intersect([RobotApplicationConfigsSchema, t.Unknown()])),
    simulationApplications: t.Optional(
      t.Intersect([SimulationApplicationConfigsSchema, t.Unknown()]),
    ),
    dataSources: t.Optional(t.Intersect([DataSourcesSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VPCConfigResponseSchema, t.Unknown()])),
    networkInterface: t.Optional(t.Intersect([NetworkInterfaceSchema, t.Unknown()])),
    compute: t.Optional(t.Intersect([ComputeResponseSchema, t.Unknown()])),
  },
  { description: 'Information about a simulation job.' },
)

export const SimulationJobsSchema = t.Array(SimulationJobSchema)

export const BatchDescribeSimulationJobResponseSchema = t.Object({
  jobs: t.Optional(t.Intersect([SimulationJobsSchema, t.Unknown()])),
  unprocessedJobs: t.Optional(t.Intersect([ArnsSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const CancelDeploymentJobResponseSchema = t.Object(
  {},
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const CancelSimulationJobResponseSchema = t.Object({})

export const CancelSimulationJobBatchResponseSchema = t.Object({})

export const CancelWorldExportJobResponseSchema = t.Object({})

export const CancelWorldGenerationJobResponseSchema = t.Object({})

export const DeploymentStatusSchema = t.UnionEnum(
  ['Pending', 'Preparing', 'InProgress', 'Failed', 'Succeeded', 'Canceled'],
  { default: undefined },
)

export const DeploymentVersionSchema = t.String({ pattern: '[0-9]*', minLength: 1, maxLength: 255 })

export const DeploymentLaunchConfigSchema = t.Object(
  {
    packageName: t.Intersect([CommandSchema, t.Unknown()]),
    preLaunchFile: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    launchFile: t.Intersect([CommandSchema, t.Unknown()]),
    postLaunchFile: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    environmentVariables: t.Optional(t.Intersect([EnvironmentVariableMapSchema, t.Unknown()])),
  },
  { description: 'Configuration information for a deployment launch.' },
)

export const DeploymentApplicationConfigSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    applicationVersion: t.Intersect([DeploymentVersionSchema, t.Unknown()]),
    launchConfig: t.Intersect([DeploymentLaunchConfigSchema, t.Unknown()]),
  },
  { description: 'Information about a deployment application configuration.' },
)

export const DeploymentApplicationConfigsSchema = t.Array(DeploymentApplicationConfigSchema, {
  minItems: 1,
  maxItems: 1,
})

export const DeploymentJobErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const CreatedAtSchema = t.Date()

export const PercentageSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DeploymentTimeoutSchema = t.Integer({ maximum: 9007199254740991 })

export const S3ObjectSchema = t.Object(
  {
    bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    key: t.Intersect([S3KeySchema, t.Unknown()]),
    etag: t.Optional(t.Intersect([S3EtagSchema, t.Unknown()])),
  },
  { description: 'Information about an S3 object.' },
)

export const DeploymentConfigSchema = t.Object(
  {
    concurrentDeploymentPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    failureThresholdPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    robotDeploymentTimeoutInSeconds: t.Optional(
      t.Intersect([DeploymentTimeoutSchema, t.Unknown()]),
    ),
    downloadConditionFile: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])),
  },
  { description: 'Information about a deployment configuration.' },
)

export const CreateDeploymentJobResponseSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    fleet: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    deploymentApplicationConfigs: t.Optional(
      t.Intersect([DeploymentApplicationConfigsSchema, t.Unknown()]),
    ),
    failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([DeploymentJobErrorCodeSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    deploymentConfig: t.Optional(t.Intersect([DeploymentConfigSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const ConcurrentDeploymentExceptionSchema = t.Unknown()

export const IdempotentParameterMismatchExceptionSchema = t.Unknown()

export const CreateFleetResponseSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const IdSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1224 })

export const ArchitectureSchema = t.UnionEnum(['X86_64', 'ARM64', 'ARMHF'], { default: undefined })

export const CreateRobotResponseSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    greengrassGroupId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    architecture: t.Optional(t.Intersect([ArchitectureSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const SourceSchema = t.Object(
  {
    s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    s3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
    etag: t.Optional(t.Intersect([S3EtagSchema, t.Unknown()])),
    architecture: t.Optional(t.Intersect([ArchitectureSchema, t.Unknown()])),
  },
  { description: 'Information about a source.' },
)

export const SourcesSchema = t.Array(SourceSchema)

export const RobotSoftwareSuiteTypeSchema = t.UnionEnum(['ROS', 'ROS2', 'General'], {
  default: undefined,
})

export const RobotSoftwareSuiteVersionTypeSchema = t.UnionEnum(
  ['Kinetic', 'Melodic', 'Dashing', 'Foxy'],
  { default: undefined },
)

export const RobotSoftwareSuiteSchema = t.Object(
  {
    name: t.Optional(t.Intersect([RobotSoftwareSuiteTypeSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([RobotSoftwareSuiteVersionTypeSchema, t.Unknown()])),
  },
  { description: 'Information about a robot software suite (ROS distribution).' },
)

export const RevisionIdSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-]*',
  minLength: 1,
  maxLength: 40,
})

export const RepositoryUrlSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 1024 })

export const EnvironmentSchema = t.Object(
  { uri: t.Optional(t.Intersect([RepositoryUrlSchema, t.Unknown()])) },
  {
    description:
      'The object that contains the Docker image URI for either your robot or simulation applications.',
  },
)

export const CreateRobotApplicationResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  sources: t.Optional(t.Intersect([SourcesSchema, t.Unknown()])),
  robotSoftwareSuite: t.Optional(t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
})

export const SourceConfigSchema = t.Object(
  {
    s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    s3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
    architecture: t.Optional(t.Intersect([ArchitectureSchema, t.Unknown()])),
  },
  { description: 'Information about a source configuration.' },
)

export const CreateRobotApplicationVersionResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  sources: t.Optional(t.Intersect([SourcesSchema, t.Unknown()])),
  robotSoftwareSuite: t.Optional(t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
})

export const SimulationSoftwareSuiteTypeSchema = t.UnionEnum(
  ['Gazebo', 'RosbagPlay', 'SimulationRuntime'],
  { default: undefined },
)

export const SimulationSoftwareSuiteVersionTypeSchema = t.String({
  pattern: '7|9|11|Kinetic|Melodic|Dashing|Foxy',
  minLength: 0,
  maxLength: 1024,
})

export const SimulationSoftwareSuiteSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SimulationSoftwareSuiteTypeSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([SimulationSoftwareSuiteVersionTypeSchema, t.Unknown()])),
  },
  { description: 'Information about a simulation software suite.' },
)

export const RenderingEngineTypeSchema = t.Literal('OGRE')

export const RenderingEngineVersionTypeSchema = t.String({
  pattern: '1.x',
  minLength: 1,
  maxLength: 4,
})

export const RenderingEngineSchema = t.Object(
  {
    name: t.Optional(t.Intersect([RenderingEngineTypeSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([RenderingEngineVersionTypeSchema, t.Unknown()])),
  },
  { description: 'Information about a rendering engine.' },
)

export const CreateSimulationApplicationResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  sources: t.Optional(t.Intersect([SourcesSchema, t.Unknown()])),
  simulationSoftwareSuite: t.Optional(t.Intersect([SimulationSoftwareSuiteSchema, t.Unknown()])),
  robotSoftwareSuite: t.Optional(t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()])),
  renderingEngine: t.Optional(t.Intersect([RenderingEngineSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
})

export const CreateSimulationApplicationVersionResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  sources: t.Optional(t.Intersect([SourcesSchema, t.Unknown()])),
  simulationSoftwareSuite: t.Optional(t.Intersect([SimulationSoftwareSuiteSchema, t.Unknown()])),
  robotSoftwareSuite: t.Optional(t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()])),
  renderingEngine: t.Optional(t.Intersect([RenderingEngineSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
})

export const CreateSimulationJobResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([SimulationJobStatusSchema, t.Unknown()])),
  lastStartedAt: t.Optional(t.Intersect([LastStartedAtSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  failureBehavior: t.Optional(t.Intersect([FailureBehaviorSchema, t.Unknown()])),
  failureCode: t.Optional(t.Intersect([SimulationJobErrorCodeSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  outputLocation: t.Optional(t.Intersect([OutputLocationSchema, t.Unknown()])),
  loggingConfig: t.Optional(t.Intersect([LoggingConfigSchema, t.Unknown()])),
  maxJobDurationInSeconds: t.Optional(t.Intersect([JobDurationSchema, t.Unknown()])),
  simulationTimeMillis: t.Optional(t.Intersect([SimulationTimeMillisSchema, t.Unknown()])),
  iamRole: t.Optional(t.Intersect([IamRoleSchema, t.Unknown()])),
  robotApplications: t.Optional(t.Intersect([RobotApplicationConfigsSchema, t.Unknown()])),
  simulationApplications: t.Optional(
    t.Intersect([SimulationApplicationConfigsSchema, t.Unknown()]),
  ),
  dataSources: t.Optional(t.Intersect([DataSourcesSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  vpcConfig: t.Optional(t.Intersect([VPCConfigResponseSchema, t.Unknown()])),
  compute: t.Optional(t.Intersect([ComputeResponseSchema, t.Unknown()])),
})

export const S3KeysOrPrefixesSchema = t.Array(S3KeyOrPrefixSchema, { minItems: 1, maxItems: 100 })

export const DataSourceConfigSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    s3Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    s3Keys: t.Intersect([S3KeysOrPrefixesSchema, t.Unknown()]),
    type: t.Optional(t.Intersect([DataSourceTypeSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
  },
  { description: 'Information about a data source.' },
)

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const WorldExportJobStatusSchema = t.UnionEnum(
  ['Pending', 'Running', 'Completed', 'Failed', 'Canceling', 'Canceled'],
  { default: undefined },
)

export const WorldExportJobErrorCodeSchema = t.UnionEnum(
  [
    'InternalServiceError',
    'LimitExceeded',
    'ResourceNotFound',
    'RequestThrottled',
    'InvalidInput',
    'AccessDenied',
  ],
  { default: undefined },
)

export const CreateWorldExportJobResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([WorldExportJobStatusSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  failureCode: t.Optional(t.Intersect([WorldExportJobErrorCodeSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  outputLocation: t.Optional(OutputLocationSchema),
  iamRole: t.Optional(t.Intersect([IamRoleSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const WorldGenerationJobStatusSchema = t.UnionEnum(
  ['Pending', 'Running', 'Completed', 'Failed', 'PartialFailed', 'Canceling', 'Canceled'],
  { default: undefined },
)

export const WorldGenerationJobErrorCodeSchema = t.UnionEnum(
  [
    'InternalServiceError',
    'LimitExceeded',
    'ResourceNotFound',
    'RequestThrottled',
    'InvalidInput',
    'AllWorldGenerationFailed',
  ],
  { default: undefined },
)

export const FloorplanCountSchema = t.Integer({ maximum: 9007199254740991 })

export const InteriorCountPerFloorplanSchema = t.Integer({ maximum: 9007199254740991 })

export const WorldCountSchema = t.Object(
  {
    floorplanCount: t.Optional(t.Intersect([FloorplanCountSchema, t.Unknown()])),
    interiorCountPerFloorplan: t.Optional(
      t.Intersect([InteriorCountPerFloorplanSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
  },
)

export const CreateWorldGenerationJobResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([WorldGenerationJobStatusSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  failureCode: t.Optional(t.Intersect([WorldGenerationJobErrorCodeSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  template: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  worldCount: t.Optional(t.Intersect([WorldCountSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  worldTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TemplateNameSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 255 })

export const CreateWorldTemplateResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const DeleteFleetResponseSchema = t.Object(
  {},
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const DeleteRobotResponseSchema = t.Object(
  {},
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const DeleteRobotApplicationResponseSchema = t.Object({})

export const DeleteSimulationApplicationResponseSchema = t.Object({})

export const DeleteWorldTemplateResponseSchema = t.Object({})

export const DeregisterRobotResponseSchema = t.Object(
  {
    fleet: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    robot: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const RobotStatusSchema = t.UnionEnum(
  [
    'Available',
    'Registered',
    'PendingNewDeployment',
    'Deploying',
    'Failed',
    'InSync',
    'NoResponse',
  ],
  { default: undefined },
)

export const RobotDeploymentStepSchema = t.UnionEnum(
  [
    'Validating',
    'DownloadingExtracting',
    'ExecutingDownloadCondition',
    'ExecutingPreLaunch',
    'Launching',
    'ExecutingPostLaunch',
    'Finished',
  ],
  { default: undefined },
)

export const PercentDoneSchema = t.Number({ format: 'float', minimum: 0, maximum: 100 })

export const GenericIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ProgressDetailSchema = t.Object(
  {
    currentProgress: t.Optional(t.Intersect([RobotDeploymentStepSchema, t.Unknown()])),
    percentDone: t.Optional(t.Intersect([PercentDoneSchema, t.Unknown()])),
    estimatedTimeRemainingSeconds: t.Optional(t.Intersect([GenericIntegerSchema, t.Unknown()])),
    targetResource: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Information about the progress of a deployment job.' },
)

export const RobotDeploymentSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    deploymentStartTime: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    deploymentFinishTime: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([RobotStatusSchema, t.Unknown()])),
    progressDetail: t.Optional(t.Intersect([ProgressDetailSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([DeploymentJobErrorCodeSchema, t.Unknown()])),
  },
  { description: 'Information about a robot deployment.' },
)

export const RobotDeploymentSummarySchema = t.Array(RobotDeploymentSchema)

export const DescribeDeploymentJobResponseSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    fleet: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    deploymentConfig: t.Optional(t.Intersect([DeploymentConfigSchema, t.Unknown()])),
    deploymentApplicationConfigs: t.Optional(
      t.Intersect([DeploymentApplicationConfigsSchema, t.Unknown()]),
    ),
    failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([DeploymentJobErrorCodeSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    robotDeploymentSummary: t.Optional(t.Intersect([RobotDeploymentSummarySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const RobotSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    fleetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([RobotStatusSchema, t.Unknown()])),
    greenGrassGroupId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    architecture: t.Optional(t.Intersect([ArchitectureSchema, t.Unknown()])),
    lastDeploymentJob: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    lastDeploymentTime: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  },
  { description: 'Information about a robot.' },
)

export const RobotsSchema = t.Array(RobotSchema, { minItems: 0, maxItems: 1000 })

export const DescribeFleetResponseSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    robots: t.Optional(t.Intersect([RobotsSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    lastDeploymentStatus: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    lastDeploymentJob: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    lastDeploymentTime: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const DescribeRobotResponseSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    fleetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([RobotStatusSchema, t.Unknown()])),
    greengrassGroupId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    architecture: t.Optional(t.Intersect([ArchitectureSchema, t.Unknown()])),
    lastDeploymentJob: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    lastDeploymentTime: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const ImageDigestSchema = t.String({
  pattern: '[Ss][Hh][Aa]256:[0-9a-fA-F]{64}',
  minLength: 0,
  maxLength: 72,
})

export const DescribeRobotApplicationResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  sources: t.Optional(t.Intersect([SourcesSchema, t.Unknown()])),
  robotSoftwareSuite: t.Optional(t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
  imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
})

export const DescribeSimulationApplicationResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  sources: t.Optional(t.Intersect([SourcesSchema, t.Unknown()])),
  simulationSoftwareSuite: t.Optional(t.Intersect([SimulationSoftwareSuiteSchema, t.Unknown()])),
  robotSoftwareSuite: t.Optional(t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()])),
  renderingEngine: t.Optional(t.Intersect([RenderingEngineSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
  imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
})

export const DescribeSimulationJobResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([SimulationJobStatusSchema, t.Unknown()])),
  lastStartedAt: t.Optional(t.Intersect([LastStartedAtSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  failureBehavior: t.Optional(t.Intersect([FailureBehaviorSchema, t.Unknown()])),
  failureCode: t.Optional(t.Intersect([SimulationJobErrorCodeSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  outputLocation: t.Optional(t.Intersect([OutputLocationSchema, t.Unknown()])),
  loggingConfig: t.Optional(t.Intersect([LoggingConfigSchema, t.Unknown()])),
  maxJobDurationInSeconds: t.Optional(t.Intersect([JobDurationSchema, t.Unknown()])),
  simulationTimeMillis: t.Optional(t.Intersect([SimulationTimeMillisSchema, t.Unknown()])),
  iamRole: t.Optional(t.Intersect([IamRoleSchema, t.Unknown()])),
  robotApplications: t.Optional(t.Intersect([RobotApplicationConfigsSchema, t.Unknown()])),
  simulationApplications: t.Optional(
    t.Intersect([SimulationApplicationConfigsSchema, t.Unknown()]),
  ),
  dataSources: t.Optional(t.Intersect([DataSourcesSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  vpcConfig: t.Optional(t.Intersect([VPCConfigResponseSchema, t.Unknown()])),
  networkInterface: t.Optional(t.Intersect([NetworkInterfaceSchema, t.Unknown()])),
  compute: t.Optional(t.Intersect([ComputeResponseSchema, t.Unknown()])),
})

export const SimulationJobBatchStatusSchema = t.UnionEnum(
  [
    'Pending',
    'InProgress',
    'Failed',
    'Completed',
    'Canceled',
    'Canceling',
    'Completing',
    'TimingOut',
    'TimedOut',
  ],
  { default: undefined },
)

export const BatchTimeoutInSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const MaxConcurrencySchema = t.Integer({ maximum: 9007199254740991 })

export const BatchPolicySchema = t.Object(
  {
    timeoutInSeconds: t.Optional(t.Intersect([BatchTimeoutInSecondsSchema, t.Unknown()])),
    maxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
  },
  { description: 'Information about the batch policy.' },
)

export const SimulationJobBatchErrorCodeSchema = t.Literal('InternalServiceError')

export const DataSourceConfigsSchema = t.Array(DataSourceConfigSchema, { minItems: 1, maxItems: 6 })

export const VPCConfigSchema = t.Object(
  {
    subnets: t.Intersect([SubnetsSchema, t.Unknown()]),
    securityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
    assignPublicIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
  },
)

export const ComputeSchema = t.Object(
  {
    simulationUnitLimit: t.Optional(t.Intersect([SimulationUnitSchema, t.Unknown()])),
    computeType: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
    gpuUnitLimit: t.Optional(t.Intersect([GPUUnitSchema, t.Unknown()])),
  },
  { description: 'Compute information for the simulation job.' },
)

export const SimulationJobRequestSchema = t.Object(
  {
    outputLocation: t.Optional(OutputLocationSchema),
    loggingConfig: t.Optional(LoggingConfigSchema),
    maxJobDurationInSeconds: t.Intersect([JobDurationSchema, t.Unknown()]),
    iamRole: t.Optional(t.Intersect([IamRoleSchema, t.Unknown()])),
    failureBehavior: t.Optional(t.Intersect([FailureBehaviorSchema, t.Unknown()])),
    useDefaultApplications: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    robotApplications: t.Optional(t.Intersect([RobotApplicationConfigsSchema, t.Unknown()])),
    simulationApplications: t.Optional(
      t.Intersect([SimulationApplicationConfigsSchema, t.Unknown()]),
    ),
    dataSources: t.Optional(t.Intersect([DataSourceConfigsSchema, t.Unknown()])),
    vpcConfig: t.Optional(VPCConfigSchema),
    compute: t.Optional(t.Intersect([ComputeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Information about a simulation job request.' },
)

export const FailedAtSchema = t.Date()

export const FailedCreateSimulationJobRequestSchema = t.Object(
  {
    request: t.Optional(t.Intersect([SimulationJobRequestSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([SimulationJobErrorCodeSchema, t.Unknown()])),
    failedAt: t.Optional(t.Intersect([FailedAtSchema, t.Unknown()])),
  },
  { description: 'Information about a failed create simulation job request.' },
)

export const FailedCreateSimulationJobRequestsSchema = t.Array(
  FailedCreateSimulationJobRequestSchema,
)

export const CreateSimulationJobRequestsSchema = t.Array(SimulationJobRequestSchema, {
  minItems: 1,
  maxItems: 1000,
})

export const SimulationApplicationNamesSchema = t.Array(NameSchema)

export const RobotApplicationNamesSchema = t.Array(NameSchema)

export const DataSourceNamesSchema = t.Array(NameSchema)

export const SimulationJobSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([SimulationJobStatusSchema, t.Unknown()])),
    simulationApplicationNames: t.Optional(
      t.Intersect([SimulationApplicationNamesSchema, t.Unknown()]),
    ),
    robotApplicationNames: t.Optional(t.Intersect([RobotApplicationNamesSchema, t.Unknown()])),
    dataSourceNames: t.Optional(t.Intersect([DataSourceNamesSchema, t.Unknown()])),
    computeType: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
  },
  { description: 'Summary information for a simulation job.' },
)

export const SimulationJobSummariesSchema = t.Array(SimulationJobSummarySchema, {
  minItems: 0,
  maxItems: 100,
})

export const DescribeSimulationJobBatchResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([SimulationJobBatchStatusSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  batchPolicy: t.Optional(t.Intersect([BatchPolicySchema, t.Unknown()])),
  failureCode: t.Optional(t.Intersect([SimulationJobBatchErrorCodeSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  failedRequests: t.Optional(t.Intersect([FailedCreateSimulationJobRequestsSchema, t.Unknown()])),
  pendingRequests: t.Optional(t.Intersect([CreateSimulationJobRequestsSchema, t.Unknown()])),
  createdRequests: t.Optional(t.Intersect([SimulationJobSummariesSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const JsonSchema = t.String({ pattern: '[\\S\\s]+', minLength: 1, maxLength: 262144 })

export const DescribeWorldResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  generationJob: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  template: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  worldDescriptionBody: t.Optional(t.Intersect([JsonSchema, t.Unknown()])),
})

export const DescribeWorldExportJobResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([WorldExportJobStatusSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  failureCode: t.Optional(t.Intersect([WorldExportJobErrorCodeSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  worlds: t.Optional(t.Intersect([ArnsSchema, t.Unknown()])),
  outputLocation: t.Optional(OutputLocationSchema),
  iamRole: t.Optional(t.Intersect([IamRoleSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const WorldFailureSchema = t.Object(
  {
    failureCode: t.Optional(t.Intersect([WorldGenerationJobErrorCodeSchema, t.Unknown()])),
    sampleFailureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    failureCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Information about a failed world.' },
)

export const WorldFailuresSchema = t.Array(WorldFailureSchema, { minItems: 0, maxItems: 100 })

export const FailureSummarySchema = t.Object(
  {
    totalFailureCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    failures: t.Optional(t.Intersect([WorldFailuresSchema, t.Unknown()])),
  },
  { description: 'Information about worlds that failed.' },
)

export const FinishedWorldsSummarySchema = t.Object(
  {
    finishedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    succeededWorlds: t.Optional(t.Intersect([ArnsSchema, t.Unknown()])),
    failureSummary: t.Optional(t.Intersect([FailureSummarySchema, t.Unknown()])),
  },
  { description: 'Information about worlds that finished.' },
)

export const DescribeWorldGenerationJobResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([WorldGenerationJobStatusSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  failureCode: t.Optional(t.Intersect([WorldGenerationJobErrorCodeSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  template: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  worldCount: t.Optional(t.Intersect([WorldCountSchema, t.Unknown()])),
  finishedWorldsSummary: t.Optional(t.Intersect([FinishedWorldsSummarySchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  worldTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const DescribeWorldTemplateResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const GetWorldTemplateBodyResponseSchema = t.Object({
  templateBody: t.Optional(t.Intersect([JsonSchema, t.Unknown()])),
})

export const DeploymentJobSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    fleet: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    deploymentApplicationConfigs: t.Optional(
      t.Intersect([DeploymentApplicationConfigsSchema, t.Unknown()]),
    ),
    deploymentConfig: t.Optional(t.Intersect([DeploymentConfigSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([DeploymentJobErrorCodeSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  },
  { description: 'Information about a deployment job.' },
)

export const DeploymentJobsSchema = t.Array(DeploymentJobSchema, { minItems: 0, maxItems: 200 })

export const PaginationTokenSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-\\/+=]*',
  minLength: 1,
  maxLength: 2048,
})

export const ListDeploymentJobsResponseSchema = t.Object(
  {
    deploymentJobs: t.Optional(t.Intersect([DeploymentJobsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const FilterValuesSchema = t.Array(NameSchema, { minItems: 1, maxItems: 1 })

export const FilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  { description: 'Information about a filter.' },
)

export const FleetSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    lastDeploymentStatus: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    lastDeploymentJob: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    lastDeploymentTime: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  },
  { description: 'Information about a fleet.' },
)

export const FleetsSchema = t.Array(FleetSchema, { minItems: 0, maxItems: 200 })

export const ListFleetsResponseSchema = t.Object(
  {
    fleetDetails: t.Optional(t.Intersect([FleetsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const RobotApplicationSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
    robotSoftwareSuite: t.Optional(t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()])),
  },
  { description: 'Summary information for a robot application.' },
)

export const RobotApplicationSummariesSchema = t.Array(RobotApplicationSummarySchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListRobotApplicationsResponseSchema = t.Object({
  robotApplicationSummaries: t.Optional(
    t.Intersect([RobotApplicationSummariesSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListRobotsResponseSchema = t.Object(
  {
    robots: t.Optional(t.Intersect([RobotsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const SimulationApplicationSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
    robotSoftwareSuite: t.Optional(t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()])),
    simulationSoftwareSuite: t.Optional(t.Intersect([SimulationSoftwareSuiteSchema, t.Unknown()])),
  },
  { description: 'Summary information for a simulation application.' },
)

export const SimulationApplicationSummariesSchema = t.Array(SimulationApplicationSummarySchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListSimulationApplicationsResponseSchema = t.Object({
  simulationApplicationSummaries: t.Optional(
    t.Intersect([SimulationApplicationSummariesSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const SimulationJobBatchSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([SimulationJobBatchStatusSchema, t.Unknown()])),
    failedRequestCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    pendingRequestCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    createdRequestCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Information about a simulation job batch.' },
)

export const SimulationJobBatchSummariesSchema = t.Array(SimulationJobBatchSummarySchema)

export const ListSimulationJobBatchesResponseSchema = t.Object({
  simulationJobBatchSummaries: t.Optional(
    t.Intersect([SimulationJobBatchSummariesSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListSimulationJobsResponseSchema = t.Object({
  simulationJobSummaries: t.Intersect([SimulationJobSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const WorldExportJobSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([WorldExportJobStatusSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    worlds: t.Optional(t.Intersect([ArnsSchema, t.Unknown()])),
    outputLocation: t.Optional(OutputLocationSchema),
  },
  { description: 'Information about a world export job.' },
)

export const WorldExportJobSummariesSchema = t.Array(WorldExportJobSummarySchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListWorldExportJobsResponseSchema = t.Object({
  worldExportJobSummaries: t.Intersect([WorldExportJobSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const WorldGenerationJobSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    template: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([WorldGenerationJobStatusSchema, t.Unknown()])),
    worldCount: t.Optional(t.Intersect([WorldCountSchema, t.Unknown()])),
    succeededWorldCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    failedWorldCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Information about a world generator job.' },
)

export const WorldGenerationJobSummariesSchema = t.Array(WorldGenerationJobSummarySchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListWorldGenerationJobsResponseSchema = t.Object({
  worldGenerationJobSummaries: t.Intersect([WorldGenerationJobSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const TemplateSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Summary information for a template.' },
)

export const TemplateSummariesSchema = t.Array(TemplateSummarySchema)

export const ListWorldTemplatesResponseSchema = t.Object({
  templateSummaries: t.Optional(t.Intersect([TemplateSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const WorldSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    generationJob: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    template: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'Information about a world.' },
)

export const WorldSummariesSchema = t.Array(WorldSummarySchema)

export const ListWorldsResponseSchema = t.Object({
  worldSummaries: t.Optional(t.Intersect([WorldSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const RegisterRobotResponseSchema = t.Object(
  {
    fleet: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    robot: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const RestartSimulationJobResponseSchema = t.Object({})

export const StartSimulationJobBatchResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([SimulationJobBatchStatusSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  batchPolicy: t.Optional(t.Intersect([BatchPolicySchema, t.Unknown()])),
  failureCode: t.Optional(t.Intersect([SimulationJobBatchErrorCodeSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  failedRequests: t.Optional(t.Intersect([FailedCreateSimulationJobRequestsSchema, t.Unknown()])),
  pendingRequests: t.Optional(t.Intersect([CreateSimulationJobRequestsSchema, t.Unknown()])),
  createdRequests: t.Optional(t.Intersect([SimulationJobSummariesSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const SyncDeploymentJobResponseSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    fleet: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    deploymentConfig: t.Optional(t.Intersect([DeploymentConfigSchema, t.Unknown()])),
    deploymentApplicationConfigs: t.Optional(
      t.Intersect([DeploymentApplicationConfigsSchema, t.Unknown()]),
    ),
    failureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    failureCode: t.Optional(t.Intersect([DeploymentJobErrorCodeSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  },
  {
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '[a-zA-Z0-9 _.\\-\\/+=:]*',
  minLength: 1,
  maxLength: 128,
})

export const UpdateRobotApplicationResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  sources: t.Optional(t.Intersect([SourcesSchema, t.Unknown()])),
  robotSoftwareSuite: t.Optional(t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
})

export const UpdateSimulationApplicationResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  sources: t.Optional(t.Intersect([SourcesSchema, t.Unknown()])),
  simulationSoftwareSuite: t.Optional(t.Intersect([SimulationSoftwareSuiteSchema, t.Unknown()])),
  robotSoftwareSuite: t.Optional(t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()])),
  renderingEngine: t.Optional(t.Intersect([RenderingEngineSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
})

export const UpdateWorldTemplateResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtSchema, t.Unknown()])),
})

export const BatchDeleteWorldsRequestSchema = t.Object(
  { worlds: t.Intersect([ArnsSchema, t.Unknown()]) },
  { title: 'BatchDeleteWorldsRequest' },
)

export const BatchDescribeSimulationJobRequestSchema = t.Object(
  { jobs: t.Intersect([ArnsSchema, t.Unknown()]) },
  { title: 'BatchDescribeSimulationJobRequest' },
)

export const CancelDeploymentJobRequestSchema = t.Object(
  { job: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    title: 'CancelDeploymentJobRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const CancelSimulationJobBatchRequestSchema = t.Object(
  { batch: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'CancelSimulationJobBatchRequest' },
)

export const CancelSimulationJobRequestSchema = t.Object(
  { job: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'CancelSimulationJobRequest' },
)

export const CancelWorldExportJobRequestSchema = t.Object(
  { job: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'CancelWorldExportJobRequest' },
)

export const CancelWorldGenerationJobRequestSchema = t.Object(
  { job: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'CancelWorldGenerationJobRequest' },
)

export const CreateDeploymentJobRequestSchema = t.Object(
  {
    deploymentConfig: t.Optional(t.Intersect([DeploymentConfigSchema, t.Unknown()])),
    clientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    fleet: t.Intersect([ArnSchema, t.Unknown()]),
    deploymentApplicationConfigs: t.Intersect([DeploymentApplicationConfigsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    title: 'CreateDeploymentJobRequest',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const CreateFleetRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    title: 'CreateFleetRequest',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const SourceConfigsSchema = t.Array(SourceConfigSchema)

export const CreateRobotApplicationRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    sources: t.Optional(t.Intersect([SourceConfigsSchema, t.Unknown()])),
    robotSoftwareSuite: t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
  },
  { title: 'CreateRobotApplicationRequest' },
)

export const S3EtagsSchema = t.Array(S3EtagSchema)

export const CreateRobotApplicationVersionRequestSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    currentRevisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
    s3Etags: t.Optional(t.Intersect([S3EtagsSchema, t.Unknown()])),
    imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
  },
  { title: 'CreateRobotApplicationVersionRequest' },
)

export const CreateRobotRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    architecture: t.Intersect([ArchitectureSchema, t.Unknown()]),
    greengrassGroupId: t.Intersect([IdSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    title: 'CreateRobotRequest',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const CreateSimulationApplicationRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    sources: t.Optional(t.Intersect([SourceConfigsSchema, t.Unknown()])),
    simulationSoftwareSuite: t.Intersect([SimulationSoftwareSuiteSchema, t.Unknown()]),
    robotSoftwareSuite: t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()]),
    renderingEngine: t.Optional(t.Intersect([RenderingEngineSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
  },
  { title: 'CreateSimulationApplicationRequest' },
)

export const CreateSimulationApplicationVersionRequestSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    currentRevisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
    s3Etags: t.Optional(t.Intersect([S3EtagsSchema, t.Unknown()])),
    imageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
  },
  { title: 'CreateSimulationApplicationVersionRequest' },
)

export const CreateSimulationJobRequestSchema = t.Object(
  {
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    outputLocation: t.Optional(t.Intersect([OutputLocationSchema, t.Unknown()])),
    loggingConfig: t.Optional(t.Intersect([LoggingConfigSchema, t.Unknown()])),
    maxJobDurationInSeconds: t.Intersect([JobDurationSchema, t.Unknown()]),
    iamRole: t.Intersect([IamRoleSchema, t.Unknown()]),
    failureBehavior: t.Optional(t.Intersect([FailureBehaviorSchema, t.Unknown()])),
    robotApplications: t.Optional(t.Intersect([RobotApplicationConfigsSchema, t.Unknown()])),
    simulationApplications: t.Optional(
      t.Intersect([SimulationApplicationConfigsSchema, t.Unknown()]),
    ),
    dataSources: t.Optional(t.Intersect([DataSourceConfigsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VPCConfigSchema, t.Unknown()])),
    compute: t.Optional(t.Intersect([ComputeSchema, t.Unknown()])),
  },
  { title: 'CreateSimulationJobRequest' },
)

export const CreateWorldExportJobRequestSchema = t.Object(
  {
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    worlds: t.Intersect([ArnsSchema, t.Unknown()]),
    outputLocation: OutputLocationSchema,
    iamRole: t.Intersect([IamRoleSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateWorldExportJobRequest' },
)

export const CreateWorldGenerationJobRequestSchema = t.Object(
  {
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    template: t.Intersect([ArnSchema, t.Unknown()]),
    worldCount: t.Intersect([WorldCountSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    worldTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateWorldGenerationJobRequest' },
)

export const TemplateLocationSchema = t.Object(
  {
    s3Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    s3Key: t.Intersect([S3KeySchema, t.Unknown()]),
  },
  { description: 'Information about a template location.' },
)

export const CreateWorldTemplateRequestSchema = t.Object(
  {
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    templateBody: t.Optional(t.Intersect([JsonSchema, t.Unknown()])),
    templateLocation: t.Optional(t.Intersect([TemplateLocationSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateWorldTemplateRequest' },
)

export const DeleteFleetRequestSchema = t.Object(
  { fleet: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    title: 'DeleteFleetRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const DeleteRobotApplicationRequestSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    applicationVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'DeleteRobotApplicationRequest' },
)

export const DeleteRobotRequestSchema = t.Object(
  { robot: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    title: 'DeleteRobotRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const DeleteSimulationApplicationRequestSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    applicationVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'DeleteSimulationApplicationRequest' },
)

export const DeleteWorldTemplateRequestSchema = t.Object(
  { template: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteWorldTemplateRequest' },
)

export const DeregisterRobotRequestSchema = t.Object(
  { fleet: t.Intersect([ArnSchema, t.Unknown()]), robot: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    title: 'DeregisterRobotRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const DescribeDeploymentJobRequestSchema = t.Object(
  { job: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    title: 'DescribeDeploymentJobRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const DescribeFleetRequestSchema = t.Object(
  { fleet: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    title: 'DescribeFleetRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const DescribeRobotApplicationRequestSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    applicationVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'DescribeRobotApplicationRequest' },
)

export const DescribeRobotRequestSchema = t.Object(
  { robot: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    title: 'DescribeRobotRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const DescribeSimulationApplicationRequestSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    applicationVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'DescribeSimulationApplicationRequest' },
)

export const DescribeSimulationJobBatchRequestSchema = t.Object(
  { batch: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeSimulationJobBatchRequest' },
)

export const DescribeSimulationJobRequestSchema = t.Object(
  { job: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeSimulationJobRequest' },
)

export const DescribeWorldExportJobRequestSchema = t.Object(
  { job: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeWorldExportJobRequest' },
)

export const DescribeWorldGenerationJobRequestSchema = t.Object(
  { job: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeWorldGenerationJobRequest' },
)

export const DescribeWorldRequestSchema = t.Object(
  { world: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeWorldRequest' },
)

export const DescribeWorldTemplateRequestSchema = t.Object(
  { template: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeWorldTemplateRequest' },
)

export const EnvironmentVariableKeySchema = t.String({
  pattern: '[A-Z_][A-Z0-9_]*',
  minLength: 1,
  maxLength: 1024,
})

export const FiltersSchema = t.Array(FilterSchema, { minItems: 1, maxItems: 1 })

export const GetWorldTemplateBodyRequestSchema = t.Object(
  {
    template: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    generationJob: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'GetWorldTemplateBodyRequest' },
)

export const MaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const ListDeploymentJobsRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  {
    title: 'ListDeploymentJobsRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const ListFleetsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  {
    title: 'ListFleetsRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const VersionQualifierSchema = t.String({ pattern: 'ALL', minLength: 1, maxLength: 255 })

export const ListRobotApplicationsRequestSchema = t.Object(
  {
    versionQualifier: t.Optional(t.Intersect([VersionQualifierSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListRobotApplicationsRequest' },
)

export const ListRobotsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  {
    title: 'ListRobotsRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const ListSimulationApplicationsRequestSchema = t.Object(
  {
    versionQualifier: t.Optional(t.Intersect([VersionQualifierSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListSimulationApplicationsRequest' },
)

export const ListSimulationJobBatchesRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListSimulationJobBatchesRequest' },
)

export const ListSimulationJobsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListSimulationJobsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListWorldExportJobsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListWorldExportJobsRequest' },
)

export const ListWorldGenerationJobsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListWorldGenerationJobsRequest' },
)

export const ListWorldTemplatesRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListWorldTemplatesRequest' },
)

export const ListWorldsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListWorldsRequest' },
)

export const RegisterRobotRequestSchema = t.Object(
  { fleet: t.Intersect([ArnSchema, t.Unknown()]), robot: t.Intersect([ArnSchema, t.Unknown()]) },
  {
    title: 'RegisterRobotRequest',
    description:
      'AWS RoboMaker is unable to process this request as the support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const RestartSimulationJobRequestSchema = t.Object(
  { job: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'RestartSimulationJobRequest' },
)

export const StartSimulationJobBatchRequestSchema = t.Object(
  {
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    batchPolicy: t.Optional(t.Intersect([BatchPolicySchema, t.Unknown()])),
    createSimulationJobRequests: t.Intersect([CreateSimulationJobRequestsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'StartSimulationJobBatchRequest' },
)

export const SyncDeploymentJobRequestSchema = t.Object(
  {
    clientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    fleet: t.Intersect([ArnSchema, t.Unknown()]),
  },
  {
    title: 'SyncDeploymentJobRequest',
    description:
      'Support for the AWS RoboMaker application deployment feature has ended. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/fleets.html.',
    deprecated: true,
  },
)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateRobotApplicationRequestSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    sources: t.Optional(t.Intersect([SourceConfigsSchema, t.Unknown()])),
    robotSoftwareSuite: t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()]),
    currentRevisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
  },
  { title: 'UpdateRobotApplicationRequest' },
)

export const UpdateSimulationApplicationRequestSchema = t.Object(
  {
    application: t.Intersect([ArnSchema, t.Unknown()]),
    sources: t.Optional(t.Intersect([SourceConfigsSchema, t.Unknown()])),
    simulationSoftwareSuite: t.Intersect([SimulationSoftwareSuiteSchema, t.Unknown()]),
    robotSoftwareSuite: t.Intersect([RobotSoftwareSuiteSchema, t.Unknown()]),
    renderingEngine: t.Optional(t.Intersect([RenderingEngineSchema, t.Unknown()])),
    currentRevisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
  },
  { title: 'UpdateSimulationApplicationRequest' },
)

export const UpdateWorldTemplateRequestSchema = t.Object(
  {
    template: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    templateBody: t.Optional(t.Intersect([JsonSchema, t.Unknown()])),
    templateLocation: t.Optional(t.Intersect([TemplateLocationSchema, t.Unknown()])),
  },
  { title: 'UpdateWorldTemplateRequest' },
)
