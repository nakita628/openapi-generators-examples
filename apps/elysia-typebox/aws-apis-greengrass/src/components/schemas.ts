import { t } from 'elysia'

export const StringSchema = t.String()

export const AssociateRoleToGroupResponseSchema = t.Object({
  AssociatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BadRequestExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const AssociateServiceRoleToAccountResponseSchema = t.Object({
  AssociatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateConnectorDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const ConnectorSchema = t.Object(
  {
    ConnectorArn: t.Intersect([StringSchema, t.Unknown()]),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a connector. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services.',
  },
)

export const ListOfConnectorSchema = t.Array(ConnectorSchema)

export const CreateConnectorDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateCoreDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BooleanSchema = t.Boolean()

export const CoreSchema = t.Object(
  {
    CertificateArn: t.Intersect([StringSchema, t.Unknown()]),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    SyncShadow: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ThingArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Information about a core.' },
)

export const ListOfCoreSchema = t.Array(CoreSchema)

export const CreateCoreDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateDeploymentResponseSchema = t.Object({
  DeploymentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateDeviceDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeviceSchema = t.Object(
  {
    CertificateArn: t.Intersect([StringSchema, t.Unknown()]),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    SyncShadow: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ThingArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Information about a device.' },
)

export const ListOfDeviceSchema = t.Array(DeviceSchema)

export const CreateDeviceDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateFunctionDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FunctionIsolationModeSchema = t.UnionEnum(['GreengrassContainer', 'NoContainer'], {
  description:
    'Specifies whether the Lambda function runs in a Greengrass container (default) or without containerization. Unless your scenario requires that you run without containerization, we recommend that you run in a Greengrass container. Omit this value to run the Lambda function with the default containerization for the group.',
  default: undefined,
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const FunctionRunAsConfigSchema = t.Object(
  {
    Gid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Uid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the user and group whose permissions are used when running the Lambda function. You can specify one or both values to override the default values. We recommend that you avoid running as root unless absolutely necessary to minimize the risk of unintended changes or malicious attacks. To run as root, you must set ''IsolationMode'' to ''NoContainer'' and update config.json in ''greengrass-root/config'' to set ''allowFunctionsToRunAsRoot'' to ''yes''.",
  },
)

export const FunctionDefaultExecutionConfigSchema = t.Object(
  {
    IsolationMode: t.Optional(FunctionIsolationModeSchema),
    RunAs: t.Optional(FunctionRunAsConfigSchema),
  },
  { description: 'Configuration information that specifies how a Lambda function runs. ' },
)

export const FunctionDefaultConfigSchema = t.Object(
  { Execution: t.Optional(FunctionDefaultExecutionConfigSchema) },
  {
    description:
      'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
  },
)

export const EncodingTypeSchema = t.UnionEnum(['binary', 'json'], { default: undefined })

export const FunctionExecutionConfigSchema = t.Object(
  {
    IsolationMode: t.Optional(FunctionIsolationModeSchema),
    RunAs: t.Optional(FunctionRunAsConfigSchema),
  },
  { description: 'Configuration information that specifies how a Lambda function runs. ' },
)

export const PermissionSchema = t.UnionEnum(['ro', 'rw'], {
  description: 'The type of permission a function has to access a resource.',
  default: undefined,
})

export const ResourceAccessPolicySchema = t.Object(
  {
    Permission: t.Optional(t.Intersect([PermissionSchema, t.Unknown()])),
    ResourceId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A policy used by the function to access a resource.' },
)

export const ListOfResourceAccessPolicySchema = t.Array(ResourceAccessPolicySchema)

export const FunctionConfigurationEnvironmentSchema = t.Object(
  {
    AccessSysfs: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Execution: t.Optional(t.Intersect([FunctionExecutionConfigSchema, t.Unknown()])),
    ResourceAccessPolicies: t.Optional(
      t.Intersect([ListOfResourceAccessPolicySchema, t.Unknown()]),
    ),
    Variables: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { description: 'The environment configuration of the function.' },
)

export const FunctionConfigurationSchema = t.Object(
  {
    EncodingType: t.Optional(t.Intersect([EncodingTypeSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([FunctionConfigurationEnvironmentSchema, t.Unknown()])),
    ExecArgs: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Executable: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MemorySize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Pinned: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FunctionRuntimeOverride: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The configuration of the Lambda function.' },
)

export const FunctionSchema = t.Object(
  {
    FunctionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FunctionConfiguration: t.Optional(t.Intersect([FunctionConfigurationSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Information about a Lambda function.' },
)

export const ListOfFunctionSchema = t.Array(FunctionSchema)

export const CreateFunctionDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateGroupResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateGroupCertificateAuthorityResponseSchema = t.Object({
  GroupCertificateAuthorityArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateGroupVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateLoggerDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LoggerComponentSchema = t.UnionEnum(['GreengrassSystem', 'Lambda'], {
  default: undefined,
})

export const LoggerLevelSchema = t.UnionEnum(['DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'], {
  default: undefined,
})

export const LoggerTypeSchema = t.UnionEnum(['FileSystem', 'AWSCloudWatch'], { default: undefined })

export const LoggerSchema = t.Object(
  {
    Component: t.Intersect([LoggerComponentSchema, t.Unknown()]),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Level: t.Intersect([LoggerLevelSchema, t.Unknown()]),
    Space: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Type: t.Intersect([LoggerTypeSchema, t.Unknown()]),
  },
  { description: 'Information about a logger' },
)

export const ListOfLoggerSchema = t.Array(LoggerSchema)

export const CreateLoggerDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateResourceDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GroupOwnerSettingSchema = t.Object(
  {
    AutoAddGroupOwner: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GroupOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Group owner related settings for local resources.' },
)

export const LocalDeviceResourceDataSchema = t.Object(
  {
    GroupOwnerSetting: t.Optional(t.Intersect([GroupOwnerSettingSchema, t.Unknown()])),
    SourcePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Attributes that define a local device resource.' },
)

export const LocalVolumeResourceDataSchema = t.Object(
  {
    DestinationPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupOwnerSetting: t.Optional(t.Intersect([GroupOwnerSettingSchema, t.Unknown()])),
    SourcePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Attributes that define a local volume resource.' },
)

export const ResourceDownloadOwnerSettingSchema = t.Object(
  {
    GroupOwner: t.Intersect([StringSchema, t.Unknown()]),
    GroupPermission: t.Intersect([PermissionSchema, t.Unknown()]),
  },
  { description: 'The owner setting for downloaded machine learning resources.' },
)

export const S3MachineLearningModelResourceDataSchema = t.Object(
  {
    DestinationPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerSetting: t.Optional(ResourceDownloadOwnerSettingSchema),
    S3Uri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Attributes that define an Amazon S3 machine learning resource.' },
)

export const SageMakerMachineLearningModelResourceDataSchema = t.Object(
  {
    DestinationPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerSetting: t.Optional(ResourceDownloadOwnerSettingSchema),
    SageMakerJobArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Attributes that define an Amazon SageMaker machine learning resource.' },
)

export const ListOfStringSchema = t.Array(StringSchema)

export const SecretsManagerSecretResourceDataSchema = t.Object(
  {
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AdditionalStagingLabelsToDownload: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Attributes that define a secret resource, which references a secret from AWS Secrets Manager. AWS IoT Greengrass stores a local, encrypted copy of the secret on the Greengrass core, where it can be securely accessed by connectors and Lambda functions.',
  },
)

export const ResourceDataContainerSchema = t.Object(
  {
    LocalDeviceResourceData: t.Optional(t.Intersect([LocalDeviceResourceDataSchema, t.Unknown()])),
    LocalVolumeResourceData: t.Optional(t.Intersect([LocalVolumeResourceDataSchema, t.Unknown()])),
    S3MachineLearningModelResourceData: t.Optional(
      t.Intersect([S3MachineLearningModelResourceDataSchema, t.Unknown()]),
    ),
    SageMakerMachineLearningModelResourceData: t.Optional(
      t.Intersect([SageMakerMachineLearningModelResourceDataSchema, t.Unknown()]),
    ),
    SecretsManagerSecretResourceData: t.Optional(
      t.Intersect([SecretsManagerSecretResourceDataSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "A container for resource data. The container takes only one of the following supported resource data types: ''LocalDeviceResourceData'', ''LocalVolumeResourceData'', ''SageMakerMachineLearningModelResourceData'', ''S3MachineLearningModelResourceData'', ''SecretsManagerSecretResourceData''.",
  },
)

export const ResourceSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    ResourceDataContainer: t.Intersect([ResourceDataContainerSchema, t.Unknown()]),
  },
  { description: 'Information about a resource.' },
)

export const ListOfResourceSchema = t.Array(ResourceSchema)

export const CreateResourceDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateSoftwareUpdateJobResponseSchema = t.Object({
  IotJobArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IotJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PlatformSoftwareVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateSubscriptionDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SubscriptionSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Source: t.Intersect([StringSchema, t.Unknown()]),
    Subject: t.Intersect([StringSchema, t.Unknown()]),
    Target: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Information about a subscription.' },
)

export const ListOfSubscriptionSchema = t.Array(SubscriptionSchema)

export const CreateSubscriptionDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteConnectorDefinitionResponseSchema = t.Object({})

export const DeleteCoreDefinitionResponseSchema = t.Object({})

export const DeleteDeviceDefinitionResponseSchema = t.Object({})

export const DeleteFunctionDefinitionResponseSchema = t.Object({})

export const DeleteGroupResponseSchema = t.Object({})

export const DeleteLoggerDefinitionResponseSchema = t.Object({})

export const DeleteResourceDefinitionResponseSchema = t.Object({})

export const DeleteSubscriptionDefinitionResponseSchema = t.Object({})

export const DisassociateRoleFromGroupResponseSchema = t.Object({
  DisassociatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DisassociateServiceRoleFromAccountResponseSchema = t.Object({
  DisassociatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetAssociatedRoleResponseSchema = t.Object({
  AssociatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BulkDeploymentMetricsSchema = t.Object(
  {
    InvalidInputRecords: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RecordsProcessed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RetryAttempts: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Relevant metrics on input records processed during bulk deployment.' },
)

export const BulkDeploymentStatusSchema = t.UnionEnum(
  ['Initializing', 'Running', 'Completed', 'Stopping', 'Stopped', 'Failed'],
  { description: 'The current status of the bulk deployment.', default: undefined },
)

export const ErrorDetailSchema = t.Object(
  {
    DetailedErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DetailedErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details about the error.' },
)

export const ErrorDetailsSchema = t.Array(ErrorDetailSchema, {
  description: 'A list of error details.',
})

export const TagsSchema = t.Record(t.String(), StringSchema, {
  description: 'The key-value pair for the resource tag.',
})

export const GetBulkDeploymentStatusResponseSchema = t.Object({
  BulkDeploymentMetrics: t.Optional(t.Intersect([BulkDeploymentMetricsSchema, t.Unknown()])),
  BulkDeploymentStatus: t.Optional(t.Intersect([BulkDeploymentStatusSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ErrorDetails: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ConnectivityInfoSchema = t.Object(
  {
    HostAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PortNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: "Information about a Greengrass core's connectivity." },
)

export const ListOfConnectivityInfoSchema = t.Array(ConnectivityInfoSchema)

export const GetConnectivityInfoResponseSchema = t.Object({
  ConnectivityInfo: t.Optional(t.Intersect([ListOfConnectivityInfoSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetConnectorDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ConnectorDefinitionVersionSchema = t.Object(
  { Connectors: t.Optional(t.Intersect([ListOfConnectorSchema, t.Unknown()])) },
  {
    description:
      'Information about the connector definition version, which is a container for connectors.',
  },
)

export const GetConnectorDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([ConnectorDefinitionVersionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetCoreDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const CoreDefinitionVersionSchema = t.Object(
  { Cores: t.Optional(t.Intersect([ListOfCoreSchema, t.Unknown()])) },
  { description: 'Information about a core definition version.' },
)

export const GetCoreDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([CoreDefinitionVersionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeploymentTypeSchema = t.UnionEnum(
  ['NewDeployment', 'Redeployment', 'ResetDeployment', 'ForceResetDeployment'],
  {
    description:
      "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
    default: undefined,
  },
)

export const GetDeploymentStatusResponseSchema = t.Object({
  DeploymentStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DeploymentType: t.Optional(t.Intersect([DeploymentTypeSchema, t.Unknown()])),
  ErrorDetails: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetDeviceDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const DeviceDefinitionVersionSchema = t.Object(
  { Devices: t.Optional(t.Intersect([ListOfDeviceSchema, t.Unknown()])) },
  { description: 'Information about a device definition version.' },
)

export const GetDeviceDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([DeviceDefinitionVersionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetFunctionDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const FunctionDefinitionVersionSchema = t.Object(
  {
    DefaultConfig: t.Optional(t.Intersect([FunctionDefaultConfigSchema, t.Unknown()])),
    Functions: t.Optional(t.Intersect([ListOfFunctionSchema, t.Unknown()])),
  },
  { description: 'Information about a function definition version.' },
)

export const GetFunctionDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([FunctionDefinitionVersionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetGroupResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const GetGroupCertificateAuthorityResponseSchema = t.Object({
  GroupCertificateAuthorityArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  GroupCertificateAuthorityId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PemEncodedCertificate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetGroupCertificateConfigurationResponseSchema = t.Object({
  CertificateAuthorityExpiryInMilliseconds: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CertificateExpiryInMilliseconds: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GroupVersionSchema = t.Object(
  {
    ConnectorDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CoreDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FunctionDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LoggerDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubscriptionDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a group version.' },
)

export const GetGroupVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([GroupVersionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetLoggerDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const LoggerDefinitionVersionSchema = t.Object(
  { Loggers: t.Optional(t.Intersect([ListOfLoggerSchema, t.Unknown()])) },
  { description: 'Information about a logger definition version.' },
)

export const GetLoggerDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([LoggerDefinitionVersionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetResourceDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ResourceDefinitionVersionSchema = t.Object(
  { Resources: t.Optional(t.Intersect([ListOfResourceSchema, t.Unknown()])) },
  { description: 'Information about a resource definition version.' },
)

export const GetResourceDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([ResourceDefinitionVersionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetServiceRoleForAccountResponseSchema = t.Object({
  AssociatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetSubscriptionDefinitionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const SubscriptionDefinitionVersionSchema = t.Object(
  { Subscriptions: t.Optional(t.Intersect([ListOfSubscriptionSchema, t.Unknown()])) },
  { description: 'Information about a subscription definition version.' },
)

export const GetSubscriptionDefinitionVersionResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Definition: t.Optional(t.Intersect([SubscriptionDefinitionVersionSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ConfigurationSyncStatusSchema = t.UnionEnum(['InSync', 'OutOfSync'], {
  default: undefined,
})

export const TelemetrySchema = t.UnionEnum(['On', 'Off'], { default: undefined })

export const TelemetryConfigurationSchema = t.Object(
  {
    ConfigurationSyncStatus: t.Optional(t.Intersect([ConfigurationSyncStatusSchema, t.Unknown()])),
    Telemetry: t.Intersect([TelemetrySchema, t.Unknown()]),
  },
  { description: 'Configuration settings for running telemetry.' },
)

export const RuntimeConfigurationSchema = t.Object(
  { TelemetryConfiguration: t.Optional(t.Intersect([TelemetryConfigurationSchema, t.Unknown()])) },
  { description: 'Runtime configuration for a thing.' },
)

export const GetThingRuntimeConfigurationResponseSchema = t.Object({
  RuntimeConfiguration: t.Optional(t.Intersect([RuntimeConfigurationSchema, t.Unknown()])),
})

export const BulkDeploymentResultSchema = t.Object(
  {
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentType: t.Optional(t.Intersect([DeploymentTypeSchema, t.Unknown()])),
    ErrorDetails: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'Information about an individual group deployment in a bulk deployment operation.',
  },
)

export const BulkDeploymentResultsSchema = t.Array(BulkDeploymentResultSchema)

export const ListBulkDeploymentDetailedReportsResponseSchema = t.Object({
  Deployments: t.Optional(t.Intersect([BulkDeploymentResultsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BulkDeploymentSchema = t.Object(
  {
    BulkDeploymentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BulkDeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a bulk deployment. You cannot start a new bulk deployment while another one is still running or in a non-terminal state.',
  },
)

export const BulkDeploymentsSchema = t.Array(BulkDeploymentSchema)

export const ListBulkDeploymentsResponseSchema = t.Object({
  BulkDeployments: t.Optional(t.Intersect([BulkDeploymentsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VersionInformationSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a version.' },
)

export const ListOfVersionInformationSchema = t.Array(VersionInformationSchema)

export const ListConnectorDefinitionVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([ListOfVersionInformationSchema, t.Unknown()])),
})

export const DefinitionInformationSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Information about a definition.' },
)

export const ListOfDefinitionInformationSchema = t.Array(DefinitionInformationSchema)

export const ListConnectorDefinitionsResponseSchema = t.Object({
  Definitions: t.Optional(t.Intersect([ListOfDefinitionInformationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListCoreDefinitionVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([ListOfVersionInformationSchema, t.Unknown()])),
})

export const ListCoreDefinitionsResponseSchema = t.Object({
  Definitions: t.Optional(t.Intersect([ListOfDefinitionInformationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeploymentSchema = t.Object(
  {
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentType: t.Optional(t.Intersect([DeploymentTypeSchema, t.Unknown()])),
    GroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a deployment.' },
)

export const DeploymentsSchema = t.Array(DeploymentSchema)

export const ListDeploymentsResponseSchema = t.Object({
  Deployments: t.Optional(t.Intersect([DeploymentsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListDeviceDefinitionVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([ListOfVersionInformationSchema, t.Unknown()])),
})

export const ListDeviceDefinitionsResponseSchema = t.Object({
  Definitions: t.Optional(t.Intersect([ListOfDefinitionInformationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListFunctionDefinitionVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([ListOfVersionInformationSchema, t.Unknown()])),
})

export const ListFunctionDefinitionsResponseSchema = t.Object({
  Definitions: t.Optional(t.Intersect([ListOfDefinitionInformationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GroupCertificateAuthorityPropertiesSchema = t.Object(
  {
    GroupCertificateAuthorityArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupCertificateAuthorityId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a certificate authority for a group.' },
)

export const ListOfGroupCertificateAuthorityPropertiesSchema = t.Array(
  GroupCertificateAuthorityPropertiesSchema,
)

export const ListGroupCertificateAuthoritiesResponseSchema = t.Object({
  GroupCertificateAuthorities: t.Optional(
    t.Intersect([ListOfGroupCertificateAuthorityPropertiesSchema, t.Unknown()]),
  ),
})

export const ListGroupVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([ListOfVersionInformationSchema, t.Unknown()])),
})

export const GroupInformationSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LatestVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a group.' },
)

export const ListOfGroupInformationSchema = t.Array(GroupInformationSchema)

export const ListGroupsResponseSchema = t.Object({
  Groups: t.Optional(t.Intersect([ListOfGroupInformationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListLoggerDefinitionVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([ListOfVersionInformationSchema, t.Unknown()])),
})

export const ListLoggerDefinitionsResponseSchema = t.Object({
  Definitions: t.Optional(t.Intersect([ListOfDefinitionInformationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListResourceDefinitionVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([ListOfVersionInformationSchema, t.Unknown()])),
})

export const ListResourceDefinitionsResponseSchema = t.Object({
  Definitions: t.Optional(t.Intersect([ListOfDefinitionInformationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListSubscriptionDefinitionVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([ListOfVersionInformationSchema, t.Unknown()])),
})

export const ListSubscriptionDefinitionsResponseSchema = t.Object({
  Definitions: t.Optional(t.Intersect([ListOfDefinitionInformationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({ tags: t.Optional(TagsSchema) })

export const ResetDeploymentsResponseSchema = t.Object({
  DeploymentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StartBulkDeploymentResponseSchema = t.Object({
  BulkDeploymentArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BulkDeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StopBulkDeploymentResponseSchema = t.Object({})

export const UpdateConnectivityInfoResponseSchema = t.Object({
  Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateConnectorDefinitionResponseSchema = t.Object({})

export const UpdateCoreDefinitionResponseSchema = t.Object({})

export const UpdateDeviceDefinitionResponseSchema = t.Object({})

export const UpdateFunctionDefinitionResponseSchema = t.Object({})

export const UpdateGroupResponseSchema = t.Object({})

export const UpdateGroupCertificateConfigurationResponseSchema = t.Object({
  CertificateAuthorityExpiryInMilliseconds: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CertificateExpiryInMilliseconds: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateLoggerDefinitionResponseSchema = t.Object({})

export const UpdateResourceDefinitionResponseSchema = t.Object({})

export const UpdateSubscriptionDefinitionResponseSchema = t.Object({})

export const UpdateThingRuntimeConfigurationResponseSchema = t.Object({})

export const AssociateRoleToGroupRequestSchema = t.Object(
  { RoleArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'AssociateRoleToGroupRequest' },
)

export const AssociateServiceRoleToAccountRequestSchema = t.Object(
  { RoleArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'AssociateServiceRoleToAccountRequest' },
)

export const CreateConnectorDefinitionRequestSchema = t.Object(
  {
    InitialVersion: t.Optional(t.Intersect([ConnectorDefinitionVersionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateConnectorDefinitionRequest' },
)

export const CreateConnectorDefinitionVersionRequestSchema = t.Object(
  { Connectors: t.Optional(t.Intersect([ListOfConnectorSchema, t.Unknown()])) },
  { title: 'CreateConnectorDefinitionVersionRequest' },
)

export const CreateCoreDefinitionRequestSchema = t.Object(
  {
    InitialVersion: t.Optional(t.Intersect([CoreDefinitionVersionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'CreateCoreDefinitionRequest',
    description: 'Information needed to create a core definition.',
  },
)

export const CreateCoreDefinitionVersionRequestSchema = t.Object(
  { Cores: t.Optional(t.Intersect([ListOfCoreSchema, t.Unknown()])) },
  { title: 'CreateCoreDefinitionVersionRequest' },
)

export const CreateDeploymentRequestSchema = t.Object(
  {
    DeploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentType: t.Intersect([DeploymentTypeSchema, t.Unknown()]),
    GroupVersionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateDeploymentRequest' },
)

export const CreateDeviceDefinitionRequestSchema = t.Object(
  {
    InitialVersion: t.Optional(t.Intersect([DeviceDefinitionVersionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateDeviceDefinitionRequest' },
)

export const CreateDeviceDefinitionVersionRequestSchema = t.Object(
  { Devices: t.Optional(t.Intersect([ListOfDeviceSchema, t.Unknown()])) },
  { title: 'CreateDeviceDefinitionVersionRequest' },
)

export const CreateFunctionDefinitionRequestSchema = t.Object(
  {
    InitialVersion: t.Optional(t.Intersect([FunctionDefinitionVersionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateFunctionDefinitionRequest' },
)

export const CreateFunctionDefinitionVersionRequestSchema = t.Object(
  {
    DefaultConfig: t.Optional(t.Intersect([FunctionDefaultConfigSchema, t.Unknown()])),
    Functions: t.Optional(t.Intersect([ListOfFunctionSchema, t.Unknown()])),
  },
  {
    title: 'CreateFunctionDefinitionVersionRequest',
    description: 'Information needed to create a function definition version.',
  },
)

export const CreateGroupCertificateAuthorityRequestSchema = t.Object(
  {},
  { title: 'CreateGroupCertificateAuthorityRequest' },
)

export const CreateGroupRequestSchema = t.Object(
  {
    InitialVersion: t.Optional(t.Intersect([GroupVersionSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateGroupRequest' },
)

export const CreateGroupVersionRequestSchema = t.Object(
  {
    ConnectorDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CoreDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FunctionDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LoggerDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubscriptionDefinitionVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateGroupVersionRequest' },
)

export const CreateLoggerDefinitionRequestSchema = t.Object(
  {
    InitialVersion: t.Optional(t.Intersect([LoggerDefinitionVersionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateLoggerDefinitionRequest' },
)

export const CreateLoggerDefinitionVersionRequestSchema = t.Object(
  { Loggers: t.Optional(t.Intersect([ListOfLoggerSchema, t.Unknown()])) },
  { title: 'CreateLoggerDefinitionVersionRequest' },
)

export const CreateResourceDefinitionRequestSchema = t.Object(
  {
    InitialVersion: t.Optional(t.Intersect([ResourceDefinitionVersionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateResourceDefinitionRequest' },
)

export const CreateResourceDefinitionVersionRequestSchema = t.Object(
  { Resources: t.Optional(t.Intersect([ListOfResourceSchema, t.Unknown()])) },
  { title: 'CreateResourceDefinitionVersionRequest' },
)

export const S3UrlSignerRoleSchema = t.String({
  description:
    'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
})

export const SoftwareToUpdateSchema = t.UnionEnum(['core', 'ota_agent'], {
  description: 'The piece of software on the Greengrass core that will be updated.',
  default: undefined,
})

export const UpdateAgentLogLevelSchema = t.UnionEnum(
  ['NONE', 'TRACE', 'DEBUG', 'VERBOSE', 'INFO', 'WARN', 'ERROR', 'FATAL'],
  {
    description:
      'The minimum level of log statements that should be logged by the OTA Agent during an update.',
    default: undefined,
  },
)

export const UpdateTargetsSchema = t.Array(StringSchema, {
  description:
    'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
})

export const UpdateTargetsArchitectureSchema = t.UnionEnum(
  ['armv6l', 'armv7l', 'x86_64', 'aarch64'],
  {
    description: 'The architecture of the cores which are the targets of an update.',
    default: undefined,
  },
)

export const UpdateTargetsOperatingSystemSchema = t.UnionEnum(
  ['ubuntu', 'raspbian', 'amazon_linux', 'openwrt'],
  {
    description: 'The operating system of the cores which are the targets of an update.',
    default: undefined,
  },
)

export const CreateSoftwareUpdateJobRequestSchema = t.Object(
  {
    S3UrlSignerRole: S3UrlSignerRoleSchema,
    SoftwareToUpdate: SoftwareToUpdateSchema,
    UpdateAgentLogLevel: t.Optional(UpdateAgentLogLevelSchema),
    UpdateTargets: UpdateTargetsSchema,
    UpdateTargetsArchitecture: UpdateTargetsArchitectureSchema,
    UpdateTargetsOperatingSystem: UpdateTargetsOperatingSystemSchema,
  },
  { title: 'CreateSoftwareUpdateJobRequest' },
)

export const CreateSubscriptionDefinitionRequestSchema = t.Object(
  {
    InitialVersion: t.Optional(t.Intersect([SubscriptionDefinitionVersionSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateSubscriptionDefinitionRequest' },
)

export const CreateSubscriptionDefinitionVersionRequestSchema = t.Object(
  { Subscriptions: t.Optional(t.Intersect([ListOfSubscriptionSchema, t.Unknown()])) },
  { title: 'CreateSubscriptionDefinitionVersionRequest' },
)

export const DeleteConnectorDefinitionRequestSchema = t.Object(
  {},
  { title: 'DeleteConnectorDefinitionRequest' },
)

export const DeleteCoreDefinitionRequestSchema = t.Object(
  {},
  { title: 'DeleteCoreDefinitionRequest' },
)

export const DeleteDeviceDefinitionRequestSchema = t.Object(
  {},
  { title: 'DeleteDeviceDefinitionRequest' },
)

export const DeleteFunctionDefinitionRequestSchema = t.Object(
  {},
  { title: 'DeleteFunctionDefinitionRequest' },
)

export const DeleteGroupRequestSchema = t.Object({}, { title: 'DeleteGroupRequest' })

export const DeleteLoggerDefinitionRequestSchema = t.Object(
  {},
  { title: 'DeleteLoggerDefinitionRequest' },
)

export const DeleteResourceDefinitionRequestSchema = t.Object(
  {},
  { title: 'DeleteResourceDefinitionRequest' },
)

export const DeleteSubscriptionDefinitionRequestSchema = t.Object(
  {},
  { title: 'DeleteSubscriptionDefinitionRequest' },
)

export const DisassociateRoleFromGroupRequestSchema = t.Object(
  {},
  { title: 'DisassociateRoleFromGroupRequest' },
)

export const DisassociateServiceRoleFromAccountRequestSchema = t.Object(
  {},
  { title: 'DisassociateServiceRoleFromAccountRequest' },
)

export const GetAssociatedRoleRequestSchema = t.Object({}, { title: 'GetAssociatedRoleRequest' })

export const GetBulkDeploymentStatusRequestSchema = t.Object(
  {},
  { title: 'GetBulkDeploymentStatusRequest' },
)

export const GetConnectivityInfoRequestSchema = t.Object(
  {},
  { title: 'GetConnectivityInfoRequest' },
)

export const GetConnectorDefinitionRequestSchema = t.Object(
  {},
  { title: 'GetConnectorDefinitionRequest' },
)

export const GetConnectorDefinitionVersionRequestSchema = t.Object(
  {},
  { title: 'GetConnectorDefinitionVersionRequest' },
)

export const GetCoreDefinitionRequestSchema = t.Object({}, { title: 'GetCoreDefinitionRequest' })

export const GetCoreDefinitionVersionRequestSchema = t.Object(
  {},
  { title: 'GetCoreDefinitionVersionRequest' },
)

export const GetDeploymentStatusRequestSchema = t.Object(
  {},
  { title: 'GetDeploymentStatusRequest' },
)

export const GetDeviceDefinitionRequestSchema = t.Object(
  {},
  { title: 'GetDeviceDefinitionRequest' },
)

export const GetDeviceDefinitionVersionRequestSchema = t.Object(
  {},
  { title: 'GetDeviceDefinitionVersionRequest' },
)

export const GetFunctionDefinitionRequestSchema = t.Object(
  {},
  { title: 'GetFunctionDefinitionRequest' },
)

export const GetFunctionDefinitionVersionRequestSchema = t.Object(
  {},
  { title: 'GetFunctionDefinitionVersionRequest' },
)

export const GetGroupCertificateAuthorityRequestSchema = t.Object(
  {},
  { title: 'GetGroupCertificateAuthorityRequest' },
)

export const GetGroupCertificateConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetGroupCertificateConfigurationRequest' },
)

export const GetGroupRequestSchema = t.Object({}, { title: 'GetGroupRequest' })

export const GetGroupVersionRequestSchema = t.Object({}, { title: 'GetGroupVersionRequest' })

export const GetLoggerDefinitionRequestSchema = t.Object(
  {},
  { title: 'GetLoggerDefinitionRequest' },
)

export const GetLoggerDefinitionVersionRequestSchema = t.Object(
  {},
  { title: 'GetLoggerDefinitionVersionRequest' },
)

export const GetResourceDefinitionRequestSchema = t.Object(
  {},
  { title: 'GetResourceDefinitionRequest' },
)

export const GetResourceDefinitionVersionRequestSchema = t.Object(
  {},
  { title: 'GetResourceDefinitionVersionRequest' },
)

export const GetServiceRoleForAccountRequestSchema = t.Object(
  {},
  { title: 'GetServiceRoleForAccountRequest' },
)

export const GetSubscriptionDefinitionRequestSchema = t.Object(
  {},
  { title: 'GetSubscriptionDefinitionRequest' },
)

export const GetSubscriptionDefinitionVersionRequestSchema = t.Object(
  {},
  { title: 'GetSubscriptionDefinitionVersionRequest' },
)

export const GetThingRuntimeConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetThingRuntimeConfigurationRequest' },
)

export const ListBulkDeploymentDetailedReportsRequestSchema = t.Object(
  {},
  { title: 'ListBulkDeploymentDetailedReportsRequest' },
)

export const ListBulkDeploymentsRequestSchema = t.Object(
  {},
  { title: 'ListBulkDeploymentsRequest' },
)

export const ListConnectorDefinitionVersionsRequestSchema = t.Object(
  {},
  { title: 'ListConnectorDefinitionVersionsRequest' },
)

export const ListConnectorDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListConnectorDefinitionsRequest' },
)

export const ListCoreDefinitionVersionsRequestSchema = t.Object(
  {},
  { title: 'ListCoreDefinitionVersionsRequest' },
)

export const ListCoreDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListCoreDefinitionsRequest' },
)

export const ListDeploymentsRequestSchema = t.Object({}, { title: 'ListDeploymentsRequest' })

export const ListDeviceDefinitionVersionsRequestSchema = t.Object(
  {},
  { title: 'ListDeviceDefinitionVersionsRequest' },
)

export const ListDeviceDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListDeviceDefinitionsRequest' },
)

export const ListFunctionDefinitionVersionsRequestSchema = t.Object(
  {},
  { title: 'ListFunctionDefinitionVersionsRequest' },
)

export const ListFunctionDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListFunctionDefinitionsRequest' },
)

export const ListGroupCertificateAuthoritiesRequestSchema = t.Object(
  {},
  { title: 'ListGroupCertificateAuthoritiesRequest' },
)

export const ListGroupVersionsRequestSchema = t.Object({}, { title: 'ListGroupVersionsRequest' })

export const ListGroupsRequestSchema = t.Object({}, { title: 'ListGroupsRequest' })

export const ListLoggerDefinitionVersionsRequestSchema = t.Object(
  {},
  { title: 'ListLoggerDefinitionVersionsRequest' },
)

export const ListLoggerDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListLoggerDefinitionsRequest' },
)

export const ListResourceDefinitionVersionsRequestSchema = t.Object(
  {},
  { title: 'ListResourceDefinitionVersionsRequest' },
)

export const ListResourceDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListResourceDefinitionsRequest' },
)

export const ListSubscriptionDefinitionVersionsRequestSchema = t.Object(
  {},
  { title: 'ListSubscriptionDefinitionVersionsRequest' },
)

export const ListSubscriptionDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListSubscriptionDefinitionsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ResetDeploymentsRequestSchema = t.Object(
  { Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'ResetDeploymentsRequest', description: 'Information needed to reset deployments.' },
)

export const StartBulkDeploymentRequestSchema = t.Object(
  {
    ExecutionRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    InputFileUri: t.Intersect([StringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'StartBulkDeploymentRequest' },
)

export const StopBulkDeploymentRequestSchema = t.Object({}, { title: 'StopBulkDeploymentRequest' })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Optional(TagsSchema) },
  {
    title: 'TagResourceRequest',
    description: 'A map of the key-value pairs for the resource tag.',
  },
)

export const TelemetryConfigurationUpdateSchema = t.Object(
  { Telemetry: t.Intersect([TelemetrySchema, t.Unknown()]) },
  { description: 'Configuration settings for running telemetry.' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateConnectivityInfoRequestSchema = t.Object(
  { ConnectivityInfo: t.Optional(t.Intersect([ListOfConnectivityInfoSchema, t.Unknown()])) },
  { title: 'UpdateConnectivityInfoRequest', description: 'Connectivity information.' },
)

export const UpdateConnectorDefinitionRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'UpdateConnectorDefinitionRequest' },
)

export const UpdateCoreDefinitionRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'UpdateCoreDefinitionRequest' },
)

export const UpdateDeviceDefinitionRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'UpdateDeviceDefinitionRequest' },
)

export const UpdateFunctionDefinitionRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'UpdateFunctionDefinitionRequest' },
)

export const UpdateGroupCertificateConfigurationRequestSchema = t.Object(
  { CertificateExpiryInMilliseconds: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'UpdateGroupCertificateConfigurationRequest' },
)

export const UpdateGroupRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'UpdateGroupRequest' },
)

export const UpdateLoggerDefinitionRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'UpdateLoggerDefinitionRequest' },
)

export const UpdateResourceDefinitionRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'UpdateResourceDefinitionRequest' },
)

export const UpdateSubscriptionDefinitionRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'UpdateSubscriptionDefinitionRequest' },
)

export const UpdateThingRuntimeConfigurationRequestSchema = t.Object(
  {
    TelemetryConfiguration: t.Optional(
      t.Intersect([TelemetryConfigurationUpdateSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateThingRuntimeConfigurationRequest' },
)
