import { t } from 'elysia'

export const AppIdSchema = t.String()

export const ImportedAppIdSchema = t.String()

export const AppNameSchema = t.String()

export const AppDescriptionSchema = t.String()

export const AppStatusSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'DELETED', 'DELETE_FAILED'],
  { default: undefined },
)

export const AppStatusMessageSchema = t.String()

export const AppReplicationConfigurationStatusSchema = t.UnionEnum(
  ['NOT_CONFIGURED', 'CONFIGURED'],
  { default: undefined },
)

export const AppReplicationStatusSchema = t.UnionEnum(
  [
    'READY_FOR_CONFIGURATION',
    'CONFIGURATION_IN_PROGRESS',
    'CONFIGURATION_INVALID',
    'READY_FOR_REPLICATION',
    'VALIDATION_IN_PROGRESS',
    'REPLICATION_PENDING',
    'REPLICATION_IN_PROGRESS',
    'REPLICATED',
    'PARTIALLY_REPLICATED',
    'DELTA_REPLICATION_IN_PROGRESS',
    'DELTA_REPLICATED',
    'DELTA_REPLICATION_FAILED',
    'REPLICATION_FAILED',
    'REPLICATION_STOPPING',
    'REPLICATION_STOP_FAILED',
    'REPLICATION_STOPPED',
  ],
  { default: undefined },
)

export const AppReplicationStatusMessageSchema = t.String()

export const TimestampSchema = t.Date()

export const AppLaunchConfigurationStatusSchema = t.UnionEnum(['NOT_CONFIGURED', 'CONFIGURED'], {
  default: undefined,
})

export const AppLaunchStatusSchema = t.UnionEnum(
  [
    'READY_FOR_CONFIGURATION',
    'CONFIGURATION_IN_PROGRESS',
    'CONFIGURATION_INVALID',
    'READY_FOR_LAUNCH',
    'VALIDATION_IN_PROGRESS',
    'LAUNCH_PENDING',
    'LAUNCH_IN_PROGRESS',
    'LAUNCHED',
    'PARTIALLY_LAUNCHED',
    'DELTA_LAUNCH_IN_PROGRESS',
    'DELTA_LAUNCH_FAILED',
    'LAUNCH_FAILED',
    'TERMINATE_IN_PROGRESS',
    'TERMINATE_FAILED',
    'TERMINATED',
  ],
  { default: undefined },
)

export const AppLaunchStatusMessageSchema = t.String()

export const StackNameSchema = t.String()

export const StackIdSchema = t.String()

export const LaunchDetailsSchema = t.Object(
  {
    latestLaunchTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    stackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    stackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
  },
  { description: 'Details about the latest launch of an application.' },
)

export const RoleNameSchema = t.String()

export const TotalServerGroupsSchema = t.Integer({ maximum: 9007199254740991 })

export const TotalServersSchema = t.Integer({ maximum: 9007199254740991 })

export const AppSummarySchema = t.Object(
  {
    appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])),
    importedAppId: t.Optional(t.Intersect([ImportedAppIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([AppNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([AppDescriptionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AppStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([AppStatusMessageSchema, t.Unknown()])),
    replicationConfigurationStatus: t.Optional(
      t.Intersect([AppReplicationConfigurationStatusSchema, t.Unknown()]),
    ),
    replicationStatus: t.Optional(t.Intersect([AppReplicationStatusSchema, t.Unknown()])),
    replicationStatusMessage: t.Optional(
      t.Intersect([AppReplicationStatusMessageSchema, t.Unknown()]),
    ),
    latestReplicationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    launchConfigurationStatus: t.Optional(
      t.Intersect([AppLaunchConfigurationStatusSchema, t.Unknown()]),
    ),
    launchStatus: t.Optional(t.Intersect([AppLaunchStatusSchema, t.Unknown()])),
    launchStatusMessage: t.Optional(t.Intersect([AppLaunchStatusMessageSchema, t.Unknown()])),
    launchDetails: t.Optional(t.Intersect([LaunchDetailsSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    roleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    totalServerGroups: t.Optional(t.Intersect([TotalServerGroupsSchema, t.Unknown()])),
    totalServers: t.Optional(t.Intersect([TotalServersSchema, t.Unknown()])),
  },
  { description: 'Information about the application.' },
)

export const ServerGroupIdSchema = t.String()

export const ServerGroupNameSchema = t.String()

export const ServerIdSchema = t.String()

export const ServerTypeSchema = t.Literal('VIRTUAL_MACHINE')

export const VmManagerIdSchema = t.String()

export const VmIdSchema = t.String()

export const VmServerAddressSchema = t.Object(
  {
    vmManagerId: t.Optional(t.Intersect([VmManagerIdSchema, t.Unknown()])),
    vmId: t.Optional(t.Intersect([VmIdSchema, t.Unknown()])),
  },
  { description: 'Represents a VM server location.' },
)

export const VmNameSchema = t.String()

export const VmManagerNameSchema = t.String()

export const VmManagerTypeSchema = t.UnionEnum(['VSPHERE', 'SCVMM', 'HYPERV-MANAGER'], {
  default: undefined,
})

export const VmPathSchema = t.String()

export const VmServerSchema = t.Object(
  {
    vmServerAddress: t.Optional(t.Intersect([VmServerAddressSchema, t.Unknown()])),
    vmName: t.Optional(t.Intersect([VmNameSchema, t.Unknown()])),
    vmManagerName: t.Optional(t.Intersect([VmManagerNameSchema, t.Unknown()])),
    vmManagerType: t.Optional(t.Intersect([VmManagerTypeSchema, t.Unknown()])),
    vmPath: t.Optional(t.Intersect([VmPathSchema, t.Unknown()])),
  },
  { description: 'Represents a VM server.' },
)

export const ReplicationJobIdSchema = t.String()

export const ReplicationJobTerminatedSchema = t.Boolean()

export const ServerSchema = t.Object(
  {
    serverId: t.Optional(t.Intersect([ServerIdSchema, t.Unknown()])),
    serverType: t.Optional(t.Intersect([ServerTypeSchema, t.Unknown()])),
    vmServer: t.Optional(t.Intersect([VmServerSchema, t.Unknown()])),
    replicationJobId: t.Optional(t.Intersect([ReplicationJobIdSchema, t.Unknown()])),
    replicationJobTerminated: t.Optional(
      t.Intersect([ReplicationJobTerminatedSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents a server.' },
)

export const ServerListSchema = t.Array(ServerSchema)

export const ServerGroupSchema = t.Object(
  {
    serverGroupId: t.Optional(t.Intersect([ServerGroupIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ServerGroupNameSchema, t.Unknown()])),
    serverList: t.Optional(t.Intersect([ServerListSchema, t.Unknown()])),
  },
  { description: 'Logical grouping of servers.' },
)

export const ServerGroupsSchema = t.Array(ServerGroupSchema)

export const TagKeySchema = t.String()

export const TagValueSchema = t.String()

export const TagSchema = t.Object(
  {
    key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'Key/value pair that can be assigned to an application.' },
)

export const TagsSchema = t.Array(TagSchema)

export const CreateAppResponseSchema = t.Object({
  appSummary: t.Optional(t.Intersect([AppSummarySchema, t.Unknown()])),
  serverGroups: t.Optional(t.Intersect([ServerGroupsSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ClientTokenSchema = t.String()

export const CreateAppRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([AppNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([AppDescriptionSchema, t.Unknown()])),
    roleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    serverGroups: t.Optional(t.Intersect([ServerGroupsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateAppRequest' },
)

export const UnauthorizedOperationExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const MissingRequiredParameterExceptionSchema = t.Unknown()

export const InternalErrorSchema = t.Unknown()

export const OperationNotPermittedExceptionSchema = t.Unknown()

export const CreateReplicationJobResponseSchema = t.Object({
  replicationJobId: t.Optional(t.Intersect([ReplicationJobIdSchema, t.Unknown()])),
})

export const FrequencySchema = t.Integer({ maximum: 9007199254740991 })

export const RunOnceSchema = t.Boolean()

export const LicenseTypeSchema = t.UnionEnum(['AWS', 'BYOL'], { default: undefined })

export const DescriptionSchema = t.String()

export const NumberOfRecentAmisToKeepSchema = t.Integer({ maximum: 9007199254740991 })

export const EncryptedSchema = t.Boolean()

export const KmsKeyIdSchema = t.String()

export const CreateReplicationJobRequestSchema = t.Object(
  {
    serverId: t.Intersect([ServerIdSchema, t.Unknown()]),
    seedReplicationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    frequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
    runOnce: t.Optional(t.Intersect([RunOnceSchema, t.Unknown()])),
    licenseType: t.Optional(t.Intersect([LicenseTypeSchema, t.Unknown()])),
    roleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    numberOfRecentAmisToKeep: t.Optional(
      t.Intersect([NumberOfRecentAmisToKeepSchema, t.Unknown()]),
    ),
    encrypted: t.Optional(t.Intersect([EncryptedSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { title: 'CreateReplicationJobRequest' },
)

export const ServerCannotBeReplicatedExceptionSchema = t.Unknown()

export const ReplicationJobAlreadyExistsExceptionSchema = t.Unknown()

export const NoConnectorsAvailableExceptionSchema = t.Unknown()

export const TemporarilyUnavailableExceptionSchema = t.Unknown()

export const DeleteAppResponseSchema = t.Object({})

export const ForceStopAppReplicationSchema = t.Boolean()

export const ForceTerminateAppSchema = t.Boolean()

export const DeleteAppRequestSchema = t.Object(
  {
    appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])),
    forceStopAppReplication: t.Optional(t.Intersect([ForceStopAppReplicationSchema, t.Unknown()])),
    forceTerminateApp: t.Optional(t.Intersect([ForceTerminateAppSchema, t.Unknown()])),
  },
  { title: 'DeleteAppRequest' },
)

export const DeleteAppLaunchConfigurationResponseSchema = t.Object({})

export const DeleteAppLaunchConfigurationRequestSchema = t.Object(
  { appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])) },
  { title: 'DeleteAppLaunchConfigurationRequest' },
)

export const DeleteAppReplicationConfigurationResponseSchema = t.Object({})

export const DeleteAppReplicationConfigurationRequestSchema = t.Object(
  { appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])) },
  { title: 'DeleteAppReplicationConfigurationRequest' },
)

export const DeleteAppValidationConfigurationResponseSchema = t.Object({})

export const AppIdWithValidationSchema = t.String({ pattern: '^app-[0-9a-f]{17}$' })

export const DeleteAppValidationConfigurationRequestSchema = t.Object(
  { appId: t.Intersect([AppIdWithValidationSchema, t.Unknown()]) },
  { title: 'DeleteAppValidationConfigurationRequest' },
)

export const DeleteReplicationJobResponseSchema = t.Object({})

export const DeleteReplicationJobRequestSchema = t.Object(
  { replicationJobId: t.Intersect([ReplicationJobIdSchema, t.Unknown()]) },
  { title: 'DeleteReplicationJobRequest' },
)

export const ReplicationJobNotFoundExceptionSchema = t.Unknown()

export const DeleteServerCatalogResponseSchema = t.Object({})

export const DeleteServerCatalogRequestSchema = t.Object(
  {},
  { title: 'DeleteServerCatalogRequest' },
)

export const DisassociateConnectorResponseSchema = t.Object({})

export const ConnectorIdSchema = t.String()

export const DisassociateConnectorRequestSchema = t.Object(
  { connectorId: t.Intersect([ConnectorIdSchema, t.Unknown()]) },
  { title: 'DisassociateConnectorRequest' },
)

export const S3BucketNameSchema = t.String({ minLength: 3, maxLength: 63 })

export const S3KeyNameSchema = t.String({ maxLength: 1024 })

export const S3LocationSchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([S3KeyNameSchema, t.Unknown()])),
  },
  { description: 'Location of an Amazon S3 object.' },
)

export const GenerateChangeSetResponseSchema = t.Object({
  s3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
})

export const OutputFormatSchema = t.UnionEnum(['JSON', 'YAML'], { default: undefined })

export const GenerateChangeSetRequestSchema = t.Object(
  {
    appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])),
    changesetFormat: t.Optional(t.Intersect([OutputFormatSchema, t.Unknown()])),
  },
  { title: 'GenerateChangeSetRequest' },
)

export const GenerateTemplateResponseSchema = t.Object({
  s3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
})

export const GenerateTemplateRequestSchema = t.Object(
  {
    appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])),
    templateFormat: t.Optional(t.Intersect([OutputFormatSchema, t.Unknown()])),
  },
  { title: 'GenerateTemplateRequest' },
)

export const GetAppResponseSchema = t.Object({
  appSummary: t.Optional(t.Intersect([AppSummarySchema, t.Unknown()])),
  serverGroups: t.Optional(t.Intersect([ServerGroupsSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const GetAppRequestSchema = t.Object(
  { appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])) },
  { title: 'GetAppRequest' },
)

export const AutoLaunchSchema = t.Boolean()

export const LaunchOrderSchema = t.Integer({ maximum: 9007199254740991 })

export const LogicalIdSchema = t.String()

export const VPCSchema = t.String()

export const SubnetSchema = t.String()

export const SecurityGroupSchema = t.String()

export const EC2KeyNameSchema = t.String()

export const UserDataSchema = t.Object(
  { s3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])) },
  {
    description:
      'A script that runs on first launch of an Amazon EC2 instance. Used for configuring the server during launch.',
  },
)

export const InstanceTypeSchema = t.String()

export const AssociatePublicIpAddressSchema = t.Boolean()

export const ScriptTypeSchema = t.UnionEnum(['SHELL_SCRIPT', 'POWERSHELL_SCRIPT'], {
  default: undefined,
})

export const ServerLaunchConfigurationSchema = t.Object(
  {
    server: t.Optional(t.Intersect([ServerSchema, t.Unknown()])),
    logicalId: t.Optional(t.Intersect([LogicalIdSchema, t.Unknown()])),
    vpc: t.Optional(t.Intersect([VPCSchema, t.Unknown()])),
    subnet: t.Optional(t.Intersect([SubnetSchema, t.Unknown()])),
    securityGroup: t.Optional(t.Intersect([SecurityGroupSchema, t.Unknown()])),
    ec2KeyName: t.Optional(t.Intersect([EC2KeyNameSchema, t.Unknown()])),
    userData: t.Optional(t.Intersect([UserDataSchema, t.Unknown()])),
    instanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    associatePublicIpAddress: t.Optional(
      t.Intersect([AssociatePublicIpAddressSchema, t.Unknown()]),
    ),
    iamInstanceProfileName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    configureScript: t.Optional(S3LocationSchema),
    configureScriptType: t.Optional(t.Intersect([ScriptTypeSchema, t.Unknown()])),
  },
  { description: 'Launch configuration for a server.' },
)

export const ServerLaunchConfigurationsSchema = t.Array(ServerLaunchConfigurationSchema)

export const ServerGroupLaunchConfigurationSchema = t.Object(
  {
    serverGroupId: t.Optional(t.Intersect([ServerGroupIdSchema, t.Unknown()])),
    launchOrder: t.Optional(t.Intersect([LaunchOrderSchema, t.Unknown()])),
    serverLaunchConfigurations: t.Optional(
      t.Intersect([ServerLaunchConfigurationsSchema, t.Unknown()]),
    ),
  },
  { description: 'Launch configuration for a server group.' },
)

export const ServerGroupLaunchConfigurationsSchema = t.Array(ServerGroupLaunchConfigurationSchema)

export const GetAppLaunchConfigurationResponseSchema = t.Object({
  appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])),
  roleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
  autoLaunch: t.Optional(t.Intersect([AutoLaunchSchema, t.Unknown()])),
  serverGroupLaunchConfigurations: t.Optional(
    t.Intersect([ServerGroupLaunchConfigurationsSchema, t.Unknown()]),
  ),
})

export const GetAppLaunchConfigurationRequestSchema = t.Object(
  { appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])) },
  { title: 'GetAppLaunchConfigurationRequest' },
)

export const ServerReplicationParametersSchema = t.Object(
  {
    seedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    frequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
    runOnce: t.Optional(t.Intersect([RunOnceSchema, t.Unknown()])),
    licenseType: t.Optional(t.Intersect([LicenseTypeSchema, t.Unknown()])),
    numberOfRecentAmisToKeep: t.Optional(
      t.Intersect([NumberOfRecentAmisToKeepSchema, t.Unknown()]),
    ),
    encrypted: t.Optional(t.Intersect([EncryptedSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { description: 'The replication parameters for replicating a server.' },
)

export const ServerReplicationConfigurationSchema = t.Object(
  {
    server: t.Optional(t.Intersect([ServerSchema, t.Unknown()])),
    serverReplicationParameters: t.Optional(
      t.Intersect([ServerReplicationParametersSchema, t.Unknown()]),
    ),
  },
  { description: 'Replication configuration of a server.' },
)

export const ServerReplicationConfigurationsSchema = t.Array(ServerReplicationConfigurationSchema)

export const ServerGroupReplicationConfigurationSchema = t.Object(
  {
    serverGroupId: t.Optional(t.Intersect([ServerGroupIdSchema, t.Unknown()])),
    serverReplicationConfigurations: t.Optional(
      t.Intersect([ServerReplicationConfigurationsSchema, t.Unknown()]),
    ),
  },
  { description: 'Replication configuration for a server group.' },
)

export const ServerGroupReplicationConfigurationsSchema = t.Array(
  ServerGroupReplicationConfigurationSchema,
)

export const GetAppReplicationConfigurationResponseSchema = t.Object({
  serverGroupReplicationConfigurations: t.Optional(
    t.Intersect([ServerGroupReplicationConfigurationsSchema, t.Unknown()]),
  ),
})

export const GetAppReplicationConfigurationRequestSchema = t.Object(
  { appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])) },
  { title: 'GetAppReplicationConfigurationRequest' },
)

export const ValidationIdSchema = t.String({ pattern: '^val-[0-9a-f]{17}$' })

export const NonEmptyStringWithMaxLen255Schema = t.String({
  pattern: '^[\\S]+$',
  minLength: 1,
  maxLength: 255,
})

export const AppValidationStrategySchema = t.Literal('SSM')

export const SourceSchema = t.Object(
  { s3Location: t.Optional(S3LocationSchema) },
  { description: 'Contains the location of a validation script.' },
)

export const InstanceIdSchema = t.String({ pattern: '(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)' })

export const CommandSchema = t.String({ minLength: 1, maxLength: 64000 })

export const ExecutionTimeoutSecondsSchema = t.Integer({ minimum: 60, maximum: 28800 })

export const BucketNameSchema = t.String()

export const SSMValidationParametersSchema = t.Object(
  {
    source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    instanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    scriptType: t.Optional(t.Intersect([ScriptTypeSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([CommandSchema, t.Unknown()])),
    executionTimeoutSeconds: t.Optional(t.Intersect([ExecutionTimeoutSecondsSchema, t.Unknown()])),
    outputS3BucketName: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
  },
  { description: 'Contains validation parameters.' },
)

export const AppValidationConfigurationSchema = t.Object(
  {
    validationId: t.Optional(t.Intersect([ValidationIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NonEmptyStringWithMaxLen255Schema, t.Unknown()])),
    appValidationStrategy: t.Optional(t.Intersect([AppValidationStrategySchema, t.Unknown()])),
    ssmValidationParameters: t.Optional(t.Intersect([SSMValidationParametersSchema, t.Unknown()])),
  },
  { description: 'Configuration for validating an application.' },
)

export const AppValidationConfigurationsSchema = t.Array(AppValidationConfigurationSchema)

export const ServerValidationStrategySchema = t.Literal('USERDATA')

export const UserDataValidationParametersSchema = t.Object(
  {
    source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    scriptType: t.Optional(t.Intersect([ScriptTypeSchema, t.Unknown()])),
  },
  { description: 'Contains validation parameters.' },
)

export const ServerValidationConfigurationSchema = t.Object(
  {
    server: t.Optional(ServerSchema),
    validationId: t.Optional(t.Intersect([ValidationIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NonEmptyStringWithMaxLen255Schema, t.Unknown()])),
    serverValidationStrategy: t.Optional(
      t.Intersect([ServerValidationStrategySchema, t.Unknown()]),
    ),
    userDataValidationParameters: t.Optional(
      t.Intersect([UserDataValidationParametersSchema, t.Unknown()]),
    ),
  },
  { description: 'Configuration for validating an instance.' },
)

export const ServerValidationConfigurationsSchema = t.Array(ServerValidationConfigurationSchema)

export const ServerGroupValidationConfigurationSchema = t.Object(
  {
    serverGroupId: t.Optional(t.Intersect([ServerGroupIdSchema, t.Unknown()])),
    serverValidationConfigurations: t.Optional(
      t.Intersect([ServerValidationConfigurationsSchema, t.Unknown()]),
    ),
  },
  { description: 'Configuration for validating an instance.' },
)

export const ServerGroupValidationConfigurationsSchema = t.Array(
  ServerGroupValidationConfigurationSchema,
)

export const GetAppValidationConfigurationResponseSchema = t.Object({
  appValidationConfigurations: t.Optional(
    t.Intersect([AppValidationConfigurationsSchema, t.Unknown()]),
  ),
  serverGroupValidationConfigurations: t.Optional(
    t.Intersect([ServerGroupValidationConfigurationsSchema, t.Unknown()]),
  ),
})

export const GetAppValidationConfigurationRequestSchema = t.Object(
  { appId: t.Intersect([AppIdWithValidationSchema, t.Unknown()]) },
  { title: 'GetAppValidationConfigurationRequest' },
)

export const ValidationStatusSchema = t.UnionEnum(
  ['READY_FOR_VALIDATION', 'PENDING', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED'],
  { default: undefined },
)

export const ValidationStatusMessageSchema = t.String({ maxLength: 2500 })

export const SSMOutputSchema = t.Object(
  { s3Location: t.Optional(S3LocationSchema) },
  { description: 'Contains the location of validation output.' },
)

export const AppValidationOutputSchema = t.Object(
  { ssmOutput: t.Optional(t.Intersect([SSMOutputSchema, t.Unknown()])) },
  { description: 'Output from validating an application.' },
)

export const ServerValidationOutputSchema = t.Object(
  { server: t.Optional(ServerSchema) },
  { description: 'Contains output from validating an instance.' },
)

export const ValidationOutputSchema = t.Object(
  {
    validationId: t.Optional(t.Intersect([ValidationIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NonEmptyStringWithMaxLen255Schema, t.Unknown()])),
    status: t.Optional(t.Intersect([ValidationStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([ValidationStatusMessageSchema, t.Unknown()])),
    latestValidationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    appValidationOutput: t.Optional(t.Intersect([AppValidationOutputSchema, t.Unknown()])),
    serverValidationOutput: t.Optional(t.Intersect([ServerValidationOutputSchema, t.Unknown()])),
  },
  { description: 'Contains validation output.' },
)

export const ValidationOutputListSchema = t.Array(ValidationOutputSchema)

export const GetAppValidationOutputResponseSchema = t.Object({
  validationOutputList: t.Optional(t.Intersect([ValidationOutputListSchema, t.Unknown()])),
})

export const GetAppValidationOutputRequestSchema = t.Object(
  { appId: t.Intersect([AppIdWithValidationSchema, t.Unknown()]) },
  { title: 'GetAppValidationOutputRequest' },
)

export const ConnectorVersionSchema = t.String()

export const ConnectorStatusSchema = t.UnionEnum(['HEALTHY', 'UNHEALTHY'], { default: undefined })

export const ConnectorCapabilitySchema = t.UnionEnum(
  ['VSPHERE', 'SCVMM', 'HYPERV-MANAGER', 'SNAPSHOT_BATCHING', 'SMS_OPTIMIZED'],
  { default: undefined },
)

export const ConnectorCapabilityListSchema = t.Array(ConnectorCapabilitySchema)

export const IpAddressSchema = t.String()

export const MacAddressSchema = t.String()

export const ConnectorSchema = t.Object(
  {
    connectorId: t.Optional(t.Intersect([ConnectorIdSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([ConnectorVersionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ConnectorStatusSchema, t.Unknown()])),
    capabilityList: t.Optional(t.Intersect([ConnectorCapabilityListSchema, t.Unknown()])),
    vmManagerName: t.Optional(t.Intersect([VmManagerNameSchema, t.Unknown()])),
    vmManagerType: t.Optional(t.Intersect([VmManagerTypeSchema, t.Unknown()])),
    vmManagerId: t.Optional(t.Intersect([VmManagerIdSchema, t.Unknown()])),
    ipAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    macAddress: t.Optional(t.Intersect([MacAddressSchema, t.Unknown()])),
    associatedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Represents a connector.' },
)

export const ConnectorListSchema = t.Array(ConnectorSchema)

export const NextTokenSchema = t.String()

export const GetConnectorsResponseSchema = t.Object({
  connectorList: t.Optional(t.Intersect([ConnectorListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const GetConnectorsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetConnectorsRequest' },
)

export const AmiIdSchema = t.String()

export const ReplicationJobStateSchema = t.UnionEnum(
  [
    'PENDING',
    'ACTIVE',
    'FAILED',
    'DELETING',
    'DELETED',
    'COMPLETED',
    'PAUSED_ON_FAILURE',
    'FAILING',
  ],
  { default: undefined },
)

export const ReplicationJobStatusMessageSchema = t.String()

export const ReplicationRunIdSchema = t.String()

export const ReplicationRunStateSchema = t.UnionEnum(
  ['PENDING', 'MISSED', 'ACTIVE', 'FAILED', 'COMPLETED', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const ReplicationRunTypeSchema = t.UnionEnum(['ON_DEMAND', 'AUTOMATIC'], {
  default: undefined,
})

export const ReplicationRunStageSchema = t.String()

export const ReplicationRunStageProgressSchema = t.String()

export const ReplicationRunStageDetailsSchema = t.Object(
  {
    stage: t.Optional(t.Intersect([ReplicationRunStageSchema, t.Unknown()])),
    stageProgress: t.Optional(t.Intersect([ReplicationRunStageProgressSchema, t.Unknown()])),
  },
  { description: 'Details of the current stage of a replication run.' },
)

export const ReplicationRunStatusMessageSchema = t.String()

export const ReplicationRunSchema = t.Object(
  {
    replicationRunId: t.Optional(t.Intersect([ReplicationRunIdSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ReplicationRunStateSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ReplicationRunTypeSchema, t.Unknown()])),
    stageDetails: t.Optional(t.Intersect([ReplicationRunStageDetailsSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([ReplicationRunStatusMessageSchema, t.Unknown()])),
    amiId: t.Optional(t.Intersect([AmiIdSchema, t.Unknown()])),
    scheduledStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    completedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    encrypted: t.Optional(t.Intersect([EncryptedSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { description: 'Represents a replication run.' },
)

export const ReplicationRunListSchema = t.Array(ReplicationRunSchema)

export const ReplicationJobSchema = t.Object(
  {
    replicationJobId: t.Optional(t.Intersect([ReplicationJobIdSchema, t.Unknown()])),
    serverId: t.Optional(t.Intersect([ServerIdSchema, t.Unknown()])),
    serverType: t.Optional(t.Intersect([ServerTypeSchema, t.Unknown()])),
    vmServer: t.Optional(t.Intersect([VmServerSchema, t.Unknown()])),
    seedReplicationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    frequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
    runOnce: t.Optional(t.Intersect([RunOnceSchema, t.Unknown()])),
    nextReplicationRunStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    licenseType: t.Optional(t.Intersect([LicenseTypeSchema, t.Unknown()])),
    roleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    latestAmiId: t.Optional(t.Intersect([AmiIdSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ReplicationJobStateSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([ReplicationJobStatusMessageSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    numberOfRecentAmisToKeep: t.Optional(
      t.Intersect([NumberOfRecentAmisToKeepSchema, t.Unknown()]),
    ),
    encrypted: t.Optional(t.Intersect([EncryptedSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    replicationRunList: t.Optional(t.Intersect([ReplicationRunListSchema, t.Unknown()])),
  },
  { description: 'Represents a replication job.' },
)

export const ReplicationJobListSchema = t.Array(ReplicationJobSchema)

export const GetReplicationJobsResponseSchema = t.Object({
  replicationJobList: t.Optional(t.Intersect([ReplicationJobListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetReplicationJobsRequestSchema = t.Object(
  {
    replicationJobId: t.Optional(t.Intersect([ReplicationJobIdSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetReplicationJobsRequest' },
)

export const GetReplicationRunsResponseSchema = t.Object({
  replicationJob: t.Optional(t.Intersect([ReplicationJobSchema, t.Unknown()])),
  replicationRunList: t.Optional(t.Intersect([ReplicationRunListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetReplicationRunsRequestSchema = t.Object(
  {
    replicationJobId: t.Intersect([ReplicationJobIdSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetReplicationRunsRequest' },
)

export const ServerCatalogStatusSchema = t.UnionEnum(
  ['NOT_IMPORTED', 'IMPORTING', 'AVAILABLE', 'DELETED', 'EXPIRED'],
  { default: undefined },
)

export const GetServersResponseSchema = t.Object({
  lastModifiedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  serverCatalogStatus: t.Optional(t.Intersect([ServerCatalogStatusSchema, t.Unknown()])),
  serverList: t.Optional(t.Intersect([ServerListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const VmServerAddressListSchema = t.Array(VmServerAddressSchema)

export const GetServersRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    vmServerAddressList: t.Optional(t.Intersect([VmServerAddressListSchema, t.Unknown()])),
  },
  { title: 'GetServersRequest' },
)

export const ImportAppCatalogResponseSchema = t.Object({})

export const ImportAppCatalogRequestSchema = t.Object(
  { roleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])) },
  { title: 'ImportAppCatalogRequest' },
)

export const ImportServerCatalogResponseSchema = t.Object({})

export const ImportServerCatalogRequestSchema = t.Object(
  {},
  { title: 'ImportServerCatalogRequest' },
)

export const LaunchAppResponseSchema = t.Object({})

export const LaunchAppRequestSchema = t.Object(
  { appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])) },
  { title: 'LaunchAppRequest' },
)

export const AppsSchema = t.Array(AppSummarySchema)

export const ListAppsResponseSchema = t.Object({
  apps: t.Optional(t.Intersect([AppsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AppIdsSchema = t.Array(AppIdSchema)

export const ListAppsRequestSchema = t.Object(
  {
    appIds: t.Optional(t.Intersect([AppIdsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAppsRequest' },
)

export const NotifyAppValidationOutputResponseSchema = t.Object({})

export const NotificationContextSchema = t.Object(
  {
    validationId: t.Optional(t.Intersect([ValidationIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ValidationStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([ValidationStatusMessageSchema, t.Unknown()])),
  },
  { description: 'Contains the status of validating an application.' },
)

export const NotifyAppValidationOutputRequestSchema = t.Object(
  {
    appId: t.Intersect([AppIdWithValidationSchema, t.Unknown()]),
    notificationContext: t.Optional(t.Intersect([NotificationContextSchema, t.Unknown()])),
  },
  { title: 'NotifyAppValidationOutputRequest' },
)

export const PutAppLaunchConfigurationResponseSchema = t.Object({})

export const PutAppLaunchConfigurationRequestSchema = t.Object(
  {
    appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])),
    roleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    autoLaunch: t.Optional(t.Intersect([AutoLaunchSchema, t.Unknown()])),
    serverGroupLaunchConfigurations: t.Optional(
      t.Intersect([ServerGroupLaunchConfigurationsSchema, t.Unknown()]),
    ),
  },
  { title: 'PutAppLaunchConfigurationRequest' },
)

export const PutAppReplicationConfigurationResponseSchema = t.Object({})

export const PutAppReplicationConfigurationRequestSchema = t.Object(
  {
    appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])),
    serverGroupReplicationConfigurations: t.Optional(
      t.Intersect([ServerGroupReplicationConfigurationsSchema, t.Unknown()]),
    ),
  },
  { title: 'PutAppReplicationConfigurationRequest' },
)

export const PutAppValidationConfigurationResponseSchema = t.Object({})

export const PutAppValidationConfigurationRequestSchema = t.Object(
  {
    appId: t.Intersect([AppIdWithValidationSchema, t.Unknown()]),
    appValidationConfigurations: t.Optional(
      t.Intersect([AppValidationConfigurationsSchema, t.Unknown()]),
    ),
    serverGroupValidationConfigurations: t.Optional(
      t.Intersect([ServerGroupValidationConfigurationsSchema, t.Unknown()]),
    ),
  },
  { title: 'PutAppValidationConfigurationRequest' },
)

export const StartAppReplicationResponseSchema = t.Object({})

export const StartAppReplicationRequestSchema = t.Object(
  { appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])) },
  { title: 'StartAppReplicationRequest' },
)

export const StartOnDemandAppReplicationResponseSchema = t.Object({})

export const StartOnDemandAppReplicationRequestSchema = t.Object(
  {
    appId: t.Intersect([AppIdSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'StartOnDemandAppReplicationRequest' },
)

export const StartOnDemandReplicationRunResponseSchema = t.Object({
  replicationRunId: t.Optional(t.Intersect([ReplicationRunIdSchema, t.Unknown()])),
})

export const StartOnDemandReplicationRunRequestSchema = t.Object(
  {
    replicationJobId: t.Intersect([ReplicationJobIdSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'StartOnDemandReplicationRunRequest' },
)

export const ReplicationRunLimitExceededExceptionSchema = t.Unknown()

export const DryRunOperationExceptionSchema = t.Unknown()

export const StopAppReplicationResponseSchema = t.Object({})

export const StopAppReplicationRequestSchema = t.Object(
  { appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])) },
  { title: 'StopAppReplicationRequest' },
)

export const TerminateAppResponseSchema = t.Object({})

export const TerminateAppRequestSchema = t.Object(
  { appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])) },
  { title: 'TerminateAppRequest' },
)

export const UpdateAppResponseSchema = t.Object({
  appSummary: t.Optional(t.Intersect([AppSummarySchema, t.Unknown()])),
  serverGroups: t.Optional(t.Intersect([ServerGroupsSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UpdateAppRequestSchema = t.Object(
  {
    appId: t.Optional(t.Intersect([AppIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([AppNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([AppDescriptionSchema, t.Unknown()])),
    roleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    serverGroups: t.Optional(t.Intersect([ServerGroupsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'UpdateAppRequest' },
)

export const UpdateReplicationJobResponseSchema = t.Object({})

export const UpdateReplicationJobRequestSchema = t.Object(
  {
    replicationJobId: t.Intersect([ReplicationJobIdSchema, t.Unknown()]),
    frequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
    nextReplicationRunStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    licenseType: t.Optional(t.Intersect([LicenseTypeSchema, t.Unknown()])),
    roleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    numberOfRecentAmisToKeep: t.Optional(
      t.Intersect([NumberOfRecentAmisToKeepSchema, t.Unknown()]),
    ),
    encrypted: t.Optional(t.Intersect([EncryptedSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { title: 'UpdateReplicationJobRequest' },
)
