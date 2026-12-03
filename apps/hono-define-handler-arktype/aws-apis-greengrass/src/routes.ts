import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AssociateRoleToGroupResponseSchema = type({
  'AssociatedAt?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the role ARN was associated with the group.',
    ),
  ),
})

export type AssociateRoleToGroupResponse = typeof AssociateRoleToGroupResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const AssociateServiceRoleToAccountResponseSchema = type({
  'AssociatedAt?': type(StringSchema).and(
    type('unknown').describe('The time when the service role was associated with the account.'),
  ),
})

export type AssociateServiceRoleToAccountResponse =
  typeof AssociateServiceRoleToAccountResponseSchema.infer

export const CreateConnectorDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type CreateConnectorDefinitionResponse = typeof CreateConnectorDefinitionResponseSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema })

export type MapOfString = typeof MapOfStringSchema.infer

export const ConnectorSchema = type({
  ConnectorArn: type(StringSchema).and(type('unknown').describe('The ARN of the connector.')),
  Id: type(StringSchema).and(
    type('unknown').describe(
      'A descriptive or arbitrary ID for the connector. This value must be unique within the connector definition version. Max length is 128 characters with pattern [a-zA-Z0-9:_-]+.',
    ),
  ),
  'Parameters?': type(MapOfStringSchema).and(
    type('unknown').describe('The parameters or configuration that the connector uses.'),
  ),
}).describe(
  'Information about a connector. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services.',
)

export type Connector = typeof ConnectorSchema.infer

export const ListOfConnectorSchema = type(ConnectorSchema).array()

export type ListOfConnector = typeof ListOfConnectorSchema.infer

export const CreateConnectorDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the version.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the version was created.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the parent definition that the version is associated with.',
    ),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The ID of the version.')),
})

export type CreateConnectorDefinitionVersionResponse =
  typeof CreateConnectorDefinitionVersionResponseSchema.infer

export const CreateCoreDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type CreateCoreDefinitionResponse = typeof CreateCoreDefinitionResponseSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const CoreSchema = type({
  CertificateArn: type(StringSchema).and(
    type('unknown').describe('The ARN of the certificate associated with the core.'),
  ),
  Id: type(StringSchema).and(
    type('unknown').describe(
      "A descriptive or arbitrary ID for the core. This value must be unique within the core definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
    ),
  ),
  'SyncShadow?': type(BooleanSchema).and(
    type('unknown').describe(
      "If true, the core's local shadow is automatically synced with the cloud.",
    ),
  ),
  ThingArn: type(StringSchema).and(
    type('unknown').describe('The ARN of the thing which is the core.'),
  ),
}).describe('Information about a core.')

export type Core = typeof CoreSchema.infer

export const ListOfCoreSchema = type(CoreSchema).array()

export type ListOfCore = typeof ListOfCoreSchema.infer

export const CreateCoreDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the version.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the version was created.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the parent definition that the version is associated with.',
    ),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The ID of the version.')),
})

export type CreateCoreDefinitionVersionResponse =
  typeof CreateCoreDefinitionVersionResponseSchema.infer

export const CreateDeploymentResponseSchema = type({
  'DeploymentArn?': type(StringSchema).and(type('unknown').describe('The ARN of the deployment.')),
  'DeploymentId?': type(StringSchema).and(type('unknown').describe('The ID of the deployment.')),
})

export type CreateDeploymentResponse = typeof CreateDeploymentResponseSchema.infer

export const CreateDeviceDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type CreateDeviceDefinitionResponse = typeof CreateDeviceDefinitionResponseSchema.infer

export const DeviceSchema = type({
  CertificateArn: type(StringSchema).and(
    type('unknown').describe('The ARN of the certificate associated with the device.'),
  ),
  Id: type(StringSchema).and(
    type('unknown').describe(
      "A descriptive or arbitrary ID for the device. This value must be unique within the device definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
    ),
  ),
  'SyncShadow?': type(BooleanSchema).and(
    type('unknown').describe(
      "If true, the device's local shadow will be automatically synced with the cloud.",
    ),
  ),
  ThingArn: type(StringSchema).and(type('unknown').describe('The thing ARN of the device.')),
}).describe('Information about a device.')

export type Device = typeof DeviceSchema.infer

export const ListOfDeviceSchema = type(DeviceSchema).array()

export type ListOfDevice = typeof ListOfDeviceSchema.infer

export const CreateDeviceDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the version.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the version was created.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the parent definition that the version is associated with.',
    ),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The ID of the version.')),
})

export type CreateDeviceDefinitionVersionResponse =
  typeof CreateDeviceDefinitionVersionResponseSchema.infer

export const CreateFunctionDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type CreateFunctionDefinitionResponse = typeof CreateFunctionDefinitionResponseSchema.infer

export const FunctionIsolationModeSchema = type("'GreengrassContainer' | 'NoContainer'").describe(
  'Specifies whether the Lambda function runs in a Greengrass container (default) or without containerization. Unless your scenario requires that you run without containerization, we recommend that you run in a Greengrass container. Omit this value to run the Lambda function with the default containerization for the group.',
)

export type FunctionIsolationMode = typeof FunctionIsolationModeSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const FunctionRunAsConfigSchema = type({
  'Gid?': type(IntegerSchema).and(
    type('unknown').describe('The group ID whose permissions are used to run a Lambda function.'),
  ),
  'Uid?': type(IntegerSchema).and(
    type('unknown').describe('The user ID whose permissions are used to run a Lambda function.'),
  ),
}).describe(
  "Specifies the user and group whose permissions are used when running the Lambda function. You can specify one or both values to override the default values. We recommend that you avoid running as root unless absolutely necessary to minimize the risk of unintended changes or malicious attacks. To run as root, you must set ''IsolationMode'' to ''NoContainer'' and update config.json in ''greengrass-root/config'' to set ''allowFunctionsToRunAsRoot'' to ''yes''.",
)

export type FunctionRunAsConfig = typeof FunctionRunAsConfigSchema.infer

export const FunctionDefaultExecutionConfigSchema = type({
  'IsolationMode?': FunctionIsolationModeSchema,
  'RunAs?': FunctionRunAsConfigSchema,
}).describe('Configuration information that specifies how a Lambda function runs. ')

export type FunctionDefaultExecutionConfig = typeof FunctionDefaultExecutionConfigSchema.infer

export const FunctionDefaultConfigSchema = type({
  'Execution?': FunctionDefaultExecutionConfigSchema,
}).describe(
  'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
)

export type FunctionDefaultConfig = typeof FunctionDefaultConfigSchema.infer

export const EncodingTypeSchema = type("'binary' | 'json'")

export type EncodingType = typeof EncodingTypeSchema.infer

export const FunctionExecutionConfigSchema = type({
  'IsolationMode?': FunctionIsolationModeSchema,
  'RunAs?': FunctionRunAsConfigSchema,
}).describe('Configuration information that specifies how a Lambda function runs. ')

export type FunctionExecutionConfig = typeof FunctionExecutionConfigSchema.infer

export const PermissionSchema = type("'ro' | 'rw'").describe(
  'The type of permission a function has to access a resource.',
)

export type Permission = typeof PermissionSchema.infer

export const ResourceAccessPolicySchema = type({
  'Permission?': type(PermissionSchema).and(
    type('unknown').describe(
      "The permissions that the Lambda function has to the resource. Can be one of ''rw'' (read/write) or ''ro'' (read-only).",
    ),
  ),
  ResourceId: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the resource. (This ID is assigned to the resource when you create the resource definiton.)',
    ),
  ),
}).describe('A policy used by the function to access a resource.')

export type ResourceAccessPolicy = typeof ResourceAccessPolicySchema.infer

export const ListOfResourceAccessPolicySchema = type(ResourceAccessPolicySchema).array()

export type ListOfResourceAccessPolicy = typeof ListOfResourceAccessPolicySchema.infer

export const FunctionConfigurationEnvironmentSchema = type({
  'AccessSysfs?': type(BooleanSchema).and(
    type('unknown').describe(
      "If true, the Lambda function is allowed to access the host's /sys folder. Use this when the Lambda function needs to read device information from /sys. This setting applies only when you run the Lambda function in a Greengrass container.",
    ),
  ),
  'Execution?': type(FunctionExecutionConfigSchema).and(
    type('unknown').describe('Configuration related to executing the Lambda function'),
  ),
  'ResourceAccessPolicies?': type(ListOfResourceAccessPolicySchema).and(
    type('unknown').describe(
      'A list of the resources, with their permissions, to which the Lambda function will be granted access. A Lambda function can have at most 10 resources. ResourceAccessPolicies apply only when you run the Lambda function in a Greengrass container.',
    ),
  ),
  'Variables?': type(MapOfStringSchema).and(
    type('unknown').describe("Environment variables for the Lambda function's configuration."),
  ),
}).describe('The environment configuration of the function.')

export type FunctionConfigurationEnvironment = typeof FunctionConfigurationEnvironmentSchema.infer

export const FunctionConfigurationSchema = type({
  'EncodingType?': type(EncodingTypeSchema).and(
    type('unknown').describe(
      "The expected encoding type of the input payload for the function. The default is ''json''.",
    ),
  ),
  'Environment?': type(FunctionConfigurationEnvironmentSchema).and(
    type('unknown').describe('The environment configuration of the function.'),
  ),
  'ExecArgs?': type(StringSchema).and(type('unknown').describe('The execution arguments.')),
  'Executable?': type(StringSchema).and(
    type('unknown').describe('The name of the function executable.'),
  ),
  'MemorySize?': type(IntegerSchema).and(
    type('unknown').describe(
      'The memory size, in KB, which the function requires. This setting is not applicable and should be cleared when you run the Lambda function without containerization.',
    ),
  ),
  'Pinned?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if the function is pinned. Pinned means the function is long-lived and starts when the core starts.',
    ),
  ),
  'Timeout?': type(IntegerSchema).and(
    type('unknown').describe(
      'The allowed function execution time, after which Lambda should terminate the function. This timeout still applies to pinned Lambda functions for each request.',
    ),
  ),
  'FunctionRuntimeOverride?': type(StringSchema).and(
    type('unknown').describe(
      'The Lambda runtime supported by Greengrass which is to be used instead of the one specified in the Lambda function.',
    ),
  ),
}).describe('The configuration of the Lambda function.')

export type FunctionConfiguration = typeof FunctionConfigurationSchema.infer

export const FunctionSchema = type({
  'FunctionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the Lambda function.'),
  ),
  'FunctionConfiguration?': type(FunctionConfigurationSchema).and(
    type('unknown').describe('The configuration of the Lambda function.'),
  ),
  Id: type(StringSchema).and(
    type('unknown').describe(
      "A descriptive or arbitrary ID for the function. This value must be unique within the function definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
    ),
  ),
}).describe('Information about a Lambda function.')

export type Function = typeof FunctionSchema.infer

export const ListOfFunctionSchema = type(FunctionSchema).array()

export type ListOfFunction = typeof ListOfFunctionSchema.infer

export const CreateFunctionDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the version.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the version was created.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the parent definition that the version is associated with.',
    ),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The ID of the version.')),
})

export type CreateFunctionDefinitionVersionResponse =
  typeof CreateFunctionDefinitionVersionResponseSchema.infer

export const CreateGroupResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type CreateGroupResponse = typeof CreateGroupResponseSchema.infer

export const CreateGroupCertificateAuthorityResponseSchema = type({
  'GroupCertificateAuthorityArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the group certificate authority.'),
  ),
})

export type CreateGroupCertificateAuthorityResponse =
  typeof CreateGroupCertificateAuthorityResponseSchema.infer

export const CreateGroupVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the version.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the version was created.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the parent definition that the version is associated with.',
    ),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The ID of the version.')),
})

export type CreateGroupVersionResponse = typeof CreateGroupVersionResponseSchema.infer

export const CreateLoggerDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type CreateLoggerDefinitionResponse = typeof CreateLoggerDefinitionResponseSchema.infer

export const LoggerComponentSchema = type("'GreengrassSystem' | 'Lambda'")

export type LoggerComponent = typeof LoggerComponentSchema.infer

export const LoggerLevelSchema = type("'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL'")

export type LoggerLevel = typeof LoggerLevelSchema.infer

export const LoggerTypeSchema = type("'FileSystem' | 'AWSCloudWatch'")

export type LoggerType = typeof LoggerTypeSchema.infer

export const LoggerSchema = type({
  Component: type(LoggerComponentSchema).and(
    type('unknown').describe('The component that will be subject to logging.'),
  ),
  Id: type(StringSchema).and(
    type('unknown').describe(
      "A descriptive or arbitrary ID for the logger. This value must be unique within the logger definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
    ),
  ),
  Level: type(LoggerLevelSchema).and(type('unknown').describe('The level of the logs.')),
  'Space?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of file space, in KB, to use if the local file system is used for logging purposes.',
    ),
  ),
  Type: type(LoggerTypeSchema).and(
    type('unknown').describe('The type of log output which will be used.'),
  ),
}).describe('Information about a logger')

export type Logger = typeof LoggerSchema.infer

export const ListOfLoggerSchema = type(LoggerSchema).array()

export type ListOfLogger = typeof ListOfLoggerSchema.infer

export const CreateLoggerDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the version.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the version was created.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the parent definition that the version is associated with.',
    ),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The ID of the version.')),
})

export type CreateLoggerDefinitionVersionResponse =
  typeof CreateLoggerDefinitionVersionResponseSchema.infer

export const CreateResourceDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type CreateResourceDefinitionResponse = typeof CreateResourceDefinitionResponseSchema.infer

export const GroupOwnerSettingSchema = type({
  'AutoAddGroupOwner?': type(BooleanSchema).and(
    type('unknown').describe(
      'If true, AWS IoT Greengrass automatically adds the specified Linux OS group owner of the resource to the Lambda process privileges. Thus the Lambda process will have the file access permissions of the added Linux group.',
    ),
  ),
  'GroupOwner?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Linux OS group whose privileges will be added to the Lambda process. This field is optional.',
    ),
  ),
}).describe('Group owner related settings for local resources.')

export type GroupOwnerSetting = typeof GroupOwnerSettingSchema.infer

export const LocalDeviceResourceDataSchema = type({
  'GroupOwnerSetting?': type(GroupOwnerSettingSchema).and(
    type('unknown').describe('Group/owner related settings for local resources.'),
  ),
  'SourcePath?': type(StringSchema).and(
    type('unknown').describe(
      "The local absolute path of the device resource. The source path for a device resource can refer only to a character device or block device under ''/dev''.",
    ),
  ),
}).describe('Attributes that define a local device resource.')

export type LocalDeviceResourceData = typeof LocalDeviceResourceDataSchema.infer

export const LocalVolumeResourceDataSchema = type({
  'DestinationPath?': type(StringSchema).and(
    type('unknown').describe(
      'The absolute local path of the resource inside the Lambda environment.',
    ),
  ),
  'GroupOwnerSetting?': type(GroupOwnerSettingSchema).and(
    type('unknown').describe(
      'Allows you to configure additional group privileges for the Lambda process. This field is optional.',
    ),
  ),
  'SourcePath?': type(StringSchema).and(
    type('unknown').describe(
      "The local absolute path of the volume resource on the host. The source path for a volume resource type cannot start with ''/sys''.",
    ),
  ),
}).describe('Attributes that define a local volume resource.')

export type LocalVolumeResourceData = typeof LocalVolumeResourceDataSchema.infer

export const ResourceDownloadOwnerSettingSchema = type({
  GroupOwner: type(StringSchema).and(
    type('unknown').describe(
      "The group owner of the resource. This is the name of an existing Linux OS group on the system or a GID. The group's permissions are added to the Lambda process.",
    ),
  ),
  GroupPermission: type(PermissionSchema).and(
    type('unknown').describe(
      "The permissions that the group owner has to the resource. Valid values are ''rw'' (read/write) or ''ro'' (read-only).",
    ),
  ),
}).describe('The owner setting for downloaded machine learning resources.')

export type ResourceDownloadOwnerSetting = typeof ResourceDownloadOwnerSettingSchema.infer

export const S3MachineLearningModelResourceDataSchema = type({
  'DestinationPath?': type(StringSchema).and(
    type('unknown').describe(
      'The absolute local path of the resource inside the Lambda environment.',
    ),
  ),
  'OwnerSetting?': ResourceDownloadOwnerSettingSchema,
  'S3Uri?': type(StringSchema).and(
    type('unknown').describe(
      'The URI of the source model in an S3 bucket. The model package must be in tar.gz or .zip format.',
    ),
  ),
}).describe('Attributes that define an Amazon S3 machine learning resource.')

export type S3MachineLearningModelResourceData =
  typeof S3MachineLearningModelResourceDataSchema.infer

export const SageMakerMachineLearningModelResourceDataSchema = type({
  'DestinationPath?': type(StringSchema).and(
    type('unknown').describe(
      'The absolute local path of the resource inside the Lambda environment.',
    ),
  ),
  'OwnerSetting?': ResourceDownloadOwnerSettingSchema,
  'SageMakerJobArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon SageMaker training job that represents the source model.',
    ),
  ),
}).describe('Attributes that define an Amazon SageMaker machine learning resource.')

export type SageMakerMachineLearningModelResourceData =
  typeof SageMakerMachineLearningModelResourceDataSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const SecretsManagerSecretResourceDataSchema = type({
  'ARN?': type(StringSchema).and(
    type('unknown').describe(
      "The ARN of the Secrets Manager secret to make available on the core. The value of the secret's latest version (represented by the ''AWSCURRENT'' staging label) is included by default.",
    ),
  ),
  'AdditionalStagingLabelsToDownload?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "Optional. The staging labels whose values you want to make available on the core, in addition to ''AWSCURRENT''.",
    ),
  ),
}).describe(
  'Attributes that define a secret resource, which references a secret from AWS Secrets Manager. AWS IoT Greengrass stores a local, encrypted copy of the secret on the Greengrass core, where it can be securely accessed by connectors and Lambda functions.',
)

export type SecretsManagerSecretResourceData = typeof SecretsManagerSecretResourceDataSchema.infer

export const ResourceDataContainerSchema = type({
  'LocalDeviceResourceData?': type(LocalDeviceResourceDataSchema).and(
    type('unknown').describe('Attributes that define the local device resource.'),
  ),
  'LocalVolumeResourceData?': type(LocalVolumeResourceDataSchema).and(
    type('unknown').describe('Attributes that define the local volume resource.'),
  ),
  'S3MachineLearningModelResourceData?': type(S3MachineLearningModelResourceDataSchema).and(
    type('unknown').describe('Attributes that define an Amazon S3 machine learning resource.'),
  ),
  'SageMakerMachineLearningModelResourceData?': type(
    SageMakerMachineLearningModelResourceDataSchema,
  ).and(
    type('unknown').describe(
      'Attributes that define an Amazon SageMaker machine learning resource.',
    ),
  ),
  'SecretsManagerSecretResourceData?': type(SecretsManagerSecretResourceDataSchema).and(
    type('unknown').describe(
      'Attributes that define a secret resource, which references a secret from AWS Secrets Manager.',
    ),
  ),
}).describe(
  "A container for resource data. The container takes only one of the following supported resource data types: ''LocalDeviceResourceData'', ''LocalVolumeResourceData'', ''SageMakerMachineLearningModelResourceData'', ''S3MachineLearningModelResourceData'', ''SecretsManagerSecretResourceData''.",
)

export type ResourceDataContainer = typeof ResourceDataContainerSchema.infer

export const ResourceSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      "The resource ID, used to refer to a resource in the Lambda function configuration. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''. This must be unique within a Greengrass group.",
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      "The descriptive resource name, which is displayed on the AWS IoT Greengrass console. Max length 128 characters with pattern ''[a-zA-Z0-9:_-]+''. This must be unique within a Greengrass group.",
    ),
  ),
  ResourceDataContainer: type(ResourceDataContainerSchema).and(
    type('unknown').describe('A container of data for all resource types.'),
  ),
}).describe('Information about a resource.')

export type Resource = typeof ResourceSchema.infer

export const ListOfResourceSchema = type(ResourceSchema).array()

export type ListOfResource = typeof ListOfResourceSchema.infer

export const CreateResourceDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the version.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the version was created.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the parent definition that the version is associated with.',
    ),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The ID of the version.')),
})

export type CreateResourceDefinitionVersionResponse =
  typeof CreateResourceDefinitionVersionResponseSchema.infer

export const CreateSoftwareUpdateJobResponseSchema = type({
  'IotJobArn?': type(StringSchema).and(
    type('unknown').describe('The IoT Job ARN corresponding to this update.'),
  ),
  'IotJobId?': type(StringSchema).and(
    type('unknown').describe('The IoT Job Id corresponding to this update.'),
  ),
  'PlatformSoftwareVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The software version installed on the device or devices after the update.',
    ),
  ),
})

export type CreateSoftwareUpdateJobResponse = typeof CreateSoftwareUpdateJobResponseSchema.infer

export const CreateSubscriptionDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type CreateSubscriptionDefinitionResponse =
  typeof CreateSubscriptionDefinitionResponseSchema.infer

export const SubscriptionSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      "A descriptive or arbitrary ID for the subscription. This value must be unique within the subscription definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
    ),
  ),
  Source: type(StringSchema).and(
    type('unknown').describe(
      "The source of the subscription. Can be a thing ARN, a Lambda function ARN, a connector ARN, 'cloud' (which represents the AWS IoT cloud), or 'GGShadowService'.",
    ),
  ),
  Subject: type(StringSchema).and(
    type('unknown').describe('The MQTT topic used to route the message.'),
  ),
  Target: type(StringSchema).and(
    type('unknown').describe(
      "Where the message is sent to. Can be a thing ARN, a Lambda function ARN, a connector ARN, 'cloud' (which represents the AWS IoT cloud), or 'GGShadowService'.",
    ),
  ),
}).describe('Information about a subscription.')

export type Subscription = typeof SubscriptionSchema.infer

export const ListOfSubscriptionSchema = type(SubscriptionSchema).array()

export type ListOfSubscription = typeof ListOfSubscriptionSchema.infer

export const CreateSubscriptionDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the version.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the version was created.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the parent definition that the version is associated with.',
    ),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The ID of the version.')),
})

export type CreateSubscriptionDefinitionVersionResponse =
  typeof CreateSubscriptionDefinitionVersionResponseSchema.infer

export const DeleteConnectorDefinitionResponseSchema = type({})

export type DeleteConnectorDefinitionResponse = typeof DeleteConnectorDefinitionResponseSchema.infer

export const DeleteCoreDefinitionResponseSchema = type({})

export type DeleteCoreDefinitionResponse = typeof DeleteCoreDefinitionResponseSchema.infer

export const DeleteDeviceDefinitionResponseSchema = type({})

export type DeleteDeviceDefinitionResponse = typeof DeleteDeviceDefinitionResponseSchema.infer

export const DeleteFunctionDefinitionResponseSchema = type({})

export type DeleteFunctionDefinitionResponse = typeof DeleteFunctionDefinitionResponseSchema.infer

export const DeleteGroupResponseSchema = type({})

export type DeleteGroupResponse = typeof DeleteGroupResponseSchema.infer

export const DeleteLoggerDefinitionResponseSchema = type({})

export type DeleteLoggerDefinitionResponse = typeof DeleteLoggerDefinitionResponseSchema.infer

export const DeleteResourceDefinitionResponseSchema = type({})

export type DeleteResourceDefinitionResponse = typeof DeleteResourceDefinitionResponseSchema.infer

export const DeleteSubscriptionDefinitionResponseSchema = type({})

export type DeleteSubscriptionDefinitionResponse =
  typeof DeleteSubscriptionDefinitionResponseSchema.infer

export const DisassociateRoleFromGroupResponseSchema = type({
  'DisassociatedAt?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the role was disassociated from the group.',
    ),
  ),
})

export type DisassociateRoleFromGroupResponse = typeof DisassociateRoleFromGroupResponseSchema.infer

export const DisassociateServiceRoleFromAccountResponseSchema = type({
  'DisassociatedAt?': type(StringSchema).and(
    type('unknown').describe('The time when the service role was disassociated from the account.'),
  ),
})

export type DisassociateServiceRoleFromAccountResponse =
  typeof DisassociateServiceRoleFromAccountResponseSchema.infer

export const GetAssociatedRoleResponseSchema = type({
  'AssociatedAt?': type(StringSchema).and(
    type('unknown').describe('The time when the role was associated with the group.'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the role that is associated with the group.'),
  ),
})

export type GetAssociatedRoleResponse = typeof GetAssociatedRoleResponseSchema.infer

export const BulkDeploymentMetricsSchema = type({
  'InvalidInputRecords?': type(IntegerSchema).and(
    type('unknown').describe(
      "The total number of records that returned a non-retryable error. For example, this can occur if a group record from the input file uses an invalid format or specifies a nonexistent group version, or if the execution role doesn't grant permission to deploy a group or group version.",
    ),
  ),
  'RecordsProcessed?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of group records from the input file that have been processed so far, or attempted.',
    ),
  ),
  'RetryAttempts?': type(IntegerSchema).and(
    type('unknown').describe(
      "The total number of deployment attempts that returned a retryable error. For example, a retry is triggered if the attempt to deploy a group returns a throttling error. ''StartBulkDeployment'' retries a group deployment up to five times.",
    ),
  ),
}).describe('Relevant metrics on input records processed during bulk deployment.')

export type BulkDeploymentMetrics = typeof BulkDeploymentMetricsSchema.infer

export const BulkDeploymentStatusSchema = type(
  "'Initializing' | 'Running' | 'Completed' | 'Stopping' | 'Stopped' | 'Failed'",
).describe('The current status of the bulk deployment.')

export type BulkDeploymentStatus = typeof BulkDeploymentStatusSchema.infer

export const ErrorDetailSchema = type({
  'DetailedErrorCode?': type(StringSchema).and(type('unknown').describe('A detailed error code.')),
  'DetailedErrorMessage?': type(StringSchema).and(
    type('unknown').describe('A detailed error message.'),
  ),
}).describe('Details about the error.')

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorDetailsSchema = type(ErrorDetailSchema)
  .array()
  .describe('A list of error details.')

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const TagsSchema = type({ '[string]': StringSchema }).describe(
  'The key-value pair for the resource tag.',
)

export type Tags = typeof TagsSchema.infer

export const GetBulkDeploymentStatusResponseSchema = type({
  'BulkDeploymentMetrics?': type(BulkDeploymentMetricsSchema).and(
    type('unknown').describe('Relevant metrics on input records processed during bulk deployment.'),
  ),
  'BulkDeploymentStatus?': type(BulkDeploymentStatusSchema).and(
    type('unknown').describe('The status of the bulk deployment.'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time, in ISO format, when the deployment was created.'),
  ),
  'ErrorDetails?': type(ErrorDetailsSchema).and(type('unknown').describe('Error details')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('Error message')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) attached to the resource arn.')),
})

export type GetBulkDeploymentStatusResponse = typeof GetBulkDeploymentStatusResponseSchema.infer

export const ConnectivityInfoSchema = type({
  'HostAddress?': type(StringSchema).and(
    type('unknown').describe('The endpoint for the Greengrass core. Can be an IP address or DNS.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The ID of the connectivity information.'),
  ),
  'Metadata?': type(StringSchema).and(type('unknown').describe('Metadata for this endpoint.')),
  'PortNumber?': type(IntegerSchema).and(
    type('unknown').describe('The port of the Greengrass core. Usually 8883.'),
  ),
}).describe("Information about a Greengrass core's connectivity.")

export type ConnectivityInfo = typeof ConnectivityInfoSchema.infer

export const ListOfConnectivityInfoSchema = type(ConnectivityInfoSchema).array()

export type ListOfConnectivityInfo = typeof ListOfConnectivityInfoSchema.infer

export const GetConnectivityInfoResponseSchema = type({
  'ConnectivityInfo?': type(ListOfConnectivityInfoSchema).and(
    type('unknown').describe('Connectivity info list.'),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('A message about the connectivity info request.'),
  ),
})

export type GetConnectivityInfoResponse = typeof GetConnectivityInfoResponseSchema.infer

export const GetConnectorDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) attached to the resource arn.')),
})

export type GetConnectorDefinitionResponse = typeof GetConnectorDefinitionResponseSchema.infer

export const ConnectorDefinitionVersionSchema = type({
  'Connectors?': type(ListOfConnectorSchema).and(
    type('unknown').describe(
      'A list of references to connectors in this version, with their corresponding configuration settings.',
    ),
  ),
}).describe(
  'Information about the connector definition version, which is a container for connectors.',
)

export type ConnectorDefinitionVersion = typeof ConnectorDefinitionVersionSchema.infer

export const GetConnectorDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the connector definition version.'),
  ),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the connector definition version was created.',
    ),
  ),
  'Definition?': type(ConnectorDefinitionVersionSchema).and(
    type('unknown').describe('Information about the connector definition version.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The ID of the connector definition version.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe('The version of the connector definition version.'),
  ),
})

export type GetConnectorDefinitionVersionResponse =
  typeof GetConnectorDefinitionVersionResponseSchema.infer

export const GetCoreDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) attached to the resource arn.')),
})

export type GetCoreDefinitionResponse = typeof GetCoreDefinitionResponseSchema.infer

export const CoreDefinitionVersionSchema = type({
  'Cores?': type(ListOfCoreSchema).and(
    type('unknown').describe('A list of cores in the core definition version.'),
  ),
}).describe('Information about a core definition version.')

export type CoreDefinitionVersion = typeof CoreDefinitionVersionSchema.infer

export const GetCoreDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the core definition version.'),
  ),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the core definition version was created.',
    ),
  ),
  'Definition?': type(CoreDefinitionVersionSchema).and(
    type('unknown').describe('Information about the core definition version.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the core definition version.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe('The version of the core definition version.'),
  ),
})

export type GetCoreDefinitionVersionResponse = typeof GetCoreDefinitionVersionResponseSchema.infer

export const DeploymentTypeSchema = type(
  "'NewDeployment' | 'Redeployment' | 'ResetDeployment' | 'ForceResetDeployment'",
).describe(
  "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
)

export type DeploymentType = typeof DeploymentTypeSchema.infer

export const GetDeploymentStatusResponseSchema = type({
  'DeploymentStatus?': type(StringSchema).and(
    type('unknown').describe(
      "The status of the deployment: ''InProgress'', ''Building'', ''Success'', or ''Failure''.",
    ),
  ),
  'DeploymentType?': type(DeploymentTypeSchema).and(
    type('unknown').describe('The type of the deployment.'),
  ),
  'ErrorDetails?': type(ErrorDetailsSchema).and(type('unknown').describe('Error details')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('Error message')),
  'UpdatedAt?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the deployment status was updated.',
    ),
  ),
})

export type GetDeploymentStatusResponse = typeof GetDeploymentStatusResponseSchema.infer

export const GetDeviceDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) attached to the resource arn.')),
})

export type GetDeviceDefinitionResponse = typeof GetDeviceDefinitionResponseSchema.infer

export const DeviceDefinitionVersionSchema = type({
  'Devices?': type(ListOfDeviceSchema).and(
    type('unknown').describe('A list of devices in the definition version.'),
  ),
}).describe('Information about a device definition version.')

export type DeviceDefinitionVersion = typeof DeviceDefinitionVersionSchema.infer

export const GetDeviceDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the device definition version.'),
  ),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the device definition version was created.',
    ),
  ),
  'Definition?': type(DeviceDefinitionVersionSchema).and(
    type('unknown').describe('Information about the device definition version.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The ID of the device definition version.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe('The version of the device definition version.'),
  ),
})

export type GetDeviceDefinitionVersionResponse =
  typeof GetDeviceDefinitionVersionResponseSchema.infer

export const GetFunctionDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) attached to the resource arn.')),
})

export type GetFunctionDefinitionResponse = typeof GetFunctionDefinitionResponseSchema.infer

export const FunctionDefinitionVersionSchema = type({
  'DefaultConfig?': type(FunctionDefaultConfigSchema).and(
    type('unknown').describe(
      'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
    ),
  ),
  'Functions?': type(ListOfFunctionSchema).and(
    type('unknown').describe('A list of Lambda functions in this function definition version.'),
  ),
}).describe('Information about a function definition version.')

export type FunctionDefinitionVersion = typeof FunctionDefinitionVersionSchema.infer

export const GetFunctionDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the function definition version.'),
  ),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the function definition version was created.',
    ),
  ),
  'Definition?': type(FunctionDefinitionVersionSchema).and(
    type('unknown').describe('Information on the definition.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The ID of the function definition version.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe('The version of the function definition version.'),
  ),
})

export type GetFunctionDefinitionVersionResponse =
  typeof GetFunctionDefinitionVersionResponseSchema.infer

export const GetGroupResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) attached to the resource arn.')),
})

export type GetGroupResponse = typeof GetGroupResponseSchema.infer

export const GetGroupCertificateAuthorityResponseSchema = type({
  'GroupCertificateAuthorityArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the certificate authority for the group.'),
  ),
  'GroupCertificateAuthorityId?': type(StringSchema).and(
    type('unknown').describe('The ID of the certificate authority for the group.'),
  ),
  'PemEncodedCertificate?': type(StringSchema).and(
    type('unknown').describe('The PEM encoded certificate for the group.'),
  ),
})

export type GetGroupCertificateAuthorityResponse =
  typeof GetGroupCertificateAuthorityResponseSchema.infer

export const GetGroupCertificateConfigurationResponseSchema = type({
  'CertificateAuthorityExpiryInMilliseconds?': type(StringSchema).and(
    type('unknown').describe(
      'The amount of time remaining before the certificate authority expires, in milliseconds.',
    ),
  ),
  'CertificateExpiryInMilliseconds?': type(StringSchema).and(
    type('unknown').describe(
      'The amount of time remaining before the certificate expires, in milliseconds.',
    ),
  ),
  'GroupId?': type(StringSchema).and(
    type('unknown').describe('The ID of the group certificate configuration.'),
  ),
})

export type GetGroupCertificateConfigurationResponse =
  typeof GetGroupCertificateConfigurationResponseSchema.infer

export const GroupVersionSchema = type({
  'ConnectorDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the connector definition version for this group.'),
  ),
  'CoreDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the core definition version for this group.'),
  ),
  'DeviceDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the device definition version for this group.'),
  ),
  'FunctionDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the function definition version for this group.'),
  ),
  'LoggerDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the logger definition version for this group.'),
  ),
  'ResourceDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the resource definition version for this group.'),
  ),
  'SubscriptionDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the subscription definition version for this group.'),
  ),
}).describe('Information about a group version.')

export type GroupVersion = typeof GroupVersionSchema.infer

export const GetGroupVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the group version.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the group version was created.',
    ),
  ),
  'Definition?': type(GroupVersionSchema).and(
    type('unknown').describe('Information about the group version definition.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The ID of the group that the version is associated with.'),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The ID of the group version.')),
})

export type GetGroupVersionResponse = typeof GetGroupVersionResponseSchema.infer

export const GetLoggerDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) attached to the resource arn.')),
})

export type GetLoggerDefinitionResponse = typeof GetLoggerDefinitionResponseSchema.infer

export const LoggerDefinitionVersionSchema = type({
  'Loggers?': type(ListOfLoggerSchema).and(type('unknown').describe('A list of loggers.')),
}).describe('Information about a logger definition version.')

export type LoggerDefinitionVersion = typeof LoggerDefinitionVersionSchema.infer

export const GetLoggerDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the logger definition version.'),
  ),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the logger definition version was created.',
    ),
  ),
  'Definition?': type(LoggerDefinitionVersionSchema).and(
    type('unknown').describe('Information about the logger definition version.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The ID of the logger definition version.'),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe('The version of the logger definition version.'),
  ),
})

export type GetLoggerDefinitionVersionResponse =
  typeof GetLoggerDefinitionVersionResponseSchema.infer

export const GetResourceDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) attached to the resource arn.')),
})

export type GetResourceDefinitionResponse = typeof GetResourceDefinitionResponseSchema.infer

export const ResourceDefinitionVersionSchema = type({
  'Resources?': type(ListOfResourceSchema).and(type('unknown').describe('A list of resources.')),
}).describe('Information about a resource definition version.')

export type ResourceDefinitionVersion = typeof ResourceDefinitionVersionSchema.infer

export const GetResourceDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('Arn of the resource definition version.'),
  ),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the resource definition version was created.',
    ),
  ),
  'Definition?': type(ResourceDefinitionVersionSchema).and(
    type('unknown').describe('Information about the definition.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The ID of the resource definition version.'),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe('The version of the resource definition version.'),
  ),
})

export type GetResourceDefinitionVersionResponse =
  typeof GetResourceDefinitionVersionResponseSchema.infer

export const GetServiceRoleForAccountResponseSchema = type({
  'AssociatedAt?': type(StringSchema).and(
    type('unknown').describe('The time when the service role was associated with the account.'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the role which is associated with the account.'),
  ),
})

export type GetServiceRoleForAccountResponse = typeof GetServiceRoleForAccountResponseSchema.infer

export const GetSubscriptionDefinitionResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) attached to the resource arn.')),
})

export type GetSubscriptionDefinitionResponse = typeof GetSubscriptionDefinitionResponseSchema.infer

export const SubscriptionDefinitionVersionSchema = type({
  'Subscriptions?': type(ListOfSubscriptionSchema).and(
    type('unknown').describe('A list of subscriptions.'),
  ),
}).describe('Information about a subscription definition version.')

export type SubscriptionDefinitionVersion = typeof SubscriptionDefinitionVersionSchema.infer

export const GetSubscriptionDefinitionVersionResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the subscription definition version.'),
  ),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the subscription definition version was created.',
    ),
  ),
  'Definition?': type(SubscriptionDefinitionVersionSchema).and(
    type('unknown').describe('Information about the subscription definition version.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The ID of the subscription definition version.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe('The version of the subscription definition version.'),
  ),
})

export type GetSubscriptionDefinitionVersionResponse =
  typeof GetSubscriptionDefinitionVersionResponseSchema.infer

export const ConfigurationSyncStatusSchema = type("'InSync' | 'OutOfSync'")

export type ConfigurationSyncStatus = typeof ConfigurationSyncStatusSchema.infer

export const TelemetrySchema = type("'On' | 'Off'")

export type Telemetry = typeof TelemetrySchema.infer

export const TelemetryConfigurationSchema = type({
  'ConfigurationSyncStatus?': type(ConfigurationSyncStatusSchema).and(
    type('unknown').describe(
      'Synchronization status of the device reported configuration with the desired configuration.',
    ),
  ),
  Telemetry: type(TelemetrySchema).and(
    type('unknown').describe('Configure telemetry to be on or off.'),
  ),
}).describe('Configuration settings for running telemetry.')

export type TelemetryConfiguration = typeof TelemetryConfigurationSchema.infer

export const RuntimeConfigurationSchema = type({
  'TelemetryConfiguration?': type(TelemetryConfigurationSchema).and(
    type('unknown').describe('Configuration for telemetry service.'),
  ),
}).describe('Runtime configuration for a thing.')

export type RuntimeConfiguration = typeof RuntimeConfigurationSchema.infer

export const GetThingRuntimeConfigurationResponseSchema = type({
  'RuntimeConfiguration?': type(RuntimeConfigurationSchema).and(
    type('unknown').describe('Runtime configuration for a thing.'),
  ),
})

export type GetThingRuntimeConfigurationResponse =
  typeof GetThingRuntimeConfigurationResponseSchema.infer

export const BulkDeploymentResultSchema = type({
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time, in ISO format, when the deployment was created.'),
  ),
  'DeploymentArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the group deployment.'),
  ),
  'DeploymentId?': type(StringSchema).and(
    type('unknown').describe('The ID of the group deployment.'),
  ),
  'DeploymentStatus?': type(StringSchema).and(
    type('unknown').describe(
      "The current status of the group deployment: ''InProgress'', ''Building'', ''Success'', or ''Failure''.",
    ),
  ),
  'DeploymentType?': type(DeploymentTypeSchema).and(
    type('unknown').describe('The type of the deployment.'),
  ),
  'ErrorDetails?': type(ErrorDetailsSchema).and(
    type('unknown').describe('Details about the error.'),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe('The error message for a failed deployment'),
  ),
  'GroupArn?': type(StringSchema).and(type('unknown').describe('The ARN of the Greengrass group.')),
}).describe('Information about an individual group deployment in a bulk deployment operation.')

export type BulkDeploymentResult = typeof BulkDeploymentResultSchema.infer

export const BulkDeploymentResultsSchema = type(BulkDeploymentResultSchema).array()

export type BulkDeploymentResults = typeof BulkDeploymentResultsSchema.infer

export const ListBulkDeploymentDetailedReportsResponseSchema = type({
  'Deployments?': type(BulkDeploymentResultsSchema).and(
    type('unknown').describe(
      'A list of the individual group deployments in the bulk deployment operation.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListBulkDeploymentDetailedReportsResponse =
  typeof ListBulkDeploymentDetailedReportsResponseSchema.infer

export const BulkDeploymentSchema = type({
  'BulkDeploymentArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the bulk deployment.'),
  ),
  'BulkDeploymentId?': type(StringSchema).and(
    type('unknown').describe('The ID of the bulk deployment.'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time, in ISO format, when the deployment was created.'),
  ),
}).describe(
  'Information about a bulk deployment. You cannot start a new bulk deployment while another one is still running or in a non-terminal state.',
)

export type BulkDeployment = typeof BulkDeploymentSchema.infer

export const BulkDeploymentsSchema = type(BulkDeploymentSchema).array()

export type BulkDeployments = typeof BulkDeploymentsSchema.infer

export const ListBulkDeploymentsResponseSchema = type({
  'BulkDeployments?': type(BulkDeploymentsSchema).and(
    type('unknown').describe('A list of bulk deployments.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListBulkDeploymentsResponse = typeof ListBulkDeploymentsResponseSchema.infer

export const VersionInformationSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the version.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the version was created.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the parent definition that the version is associated with.',
    ),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The ID of the version.')),
}).describe('Information about a version.')

export type VersionInformation = typeof VersionInformationSchema.infer

export const ListOfVersionInformationSchema = type(VersionInformationSchema).array()

export type ListOfVersionInformation = typeof ListOfVersionInformationSchema.infer

export const ListConnectorDefinitionVersionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Versions?': type(ListOfVersionInformationSchema).and(
    type('unknown').describe('Information about a version.'),
  ),
})

export type ListConnectorDefinitionVersionsResponse =
  typeof ListConnectorDefinitionVersionsResponseSchema.infer

export const DefinitionInformationSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the definition.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the definition.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the definition was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the definition.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) attached to the resource arn.')),
}).describe('Information about a definition.')

export type DefinitionInformation = typeof DefinitionInformationSchema.infer

export const ListOfDefinitionInformationSchema = type(DefinitionInformationSchema).array()

export type ListOfDefinitionInformation = typeof ListOfDefinitionInformationSchema.infer

export const ListConnectorDefinitionsResponseSchema = type({
  'Definitions?': type(ListOfDefinitionInformationSchema).and(
    type('unknown').describe('Information about a definition.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListConnectorDefinitionsResponse = typeof ListConnectorDefinitionsResponseSchema.infer

export const ListCoreDefinitionVersionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Versions?': type(ListOfVersionInformationSchema).and(
    type('unknown').describe('Information about a version.'),
  ),
})

export type ListCoreDefinitionVersionsResponse =
  typeof ListCoreDefinitionVersionsResponseSchema.infer

export const ListCoreDefinitionsResponseSchema = type({
  'Definitions?': type(ListOfDefinitionInformationSchema).and(
    type('unknown').describe('Information about a definition.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListCoreDefinitionsResponse = typeof ListCoreDefinitionsResponseSchema.infer

export const DeploymentSchema = type({
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the deployment was created.',
    ),
  ),
  'DeploymentArn?': type(StringSchema).and(type('unknown').describe('The ARN of the deployment.')),
  'DeploymentId?': type(StringSchema).and(type('unknown').describe('The ID of the deployment.')),
  'DeploymentType?': type(DeploymentTypeSchema).and(
    type('unknown').describe('The type of the deployment.'),
  ),
  'GroupArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the group for this deployment.'),
  ),
}).describe('Information about a deployment.')

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentsSchema = type(DeploymentSchema).array()

export type Deployments = typeof DeploymentsSchema.infer

export const ListDeploymentsResponseSchema = type({
  'Deployments?': type(DeploymentsSchema).and(
    type('unknown').describe('A list of deployments for the requested groups.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListDeploymentsResponse = typeof ListDeploymentsResponseSchema.infer

export const ListDeviceDefinitionVersionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Versions?': type(ListOfVersionInformationSchema).and(
    type('unknown').describe('Information about a version.'),
  ),
})

export type ListDeviceDefinitionVersionsResponse =
  typeof ListDeviceDefinitionVersionsResponseSchema.infer

export const ListDeviceDefinitionsResponseSchema = type({
  'Definitions?': type(ListOfDefinitionInformationSchema).and(
    type('unknown').describe('Information about a definition.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListDeviceDefinitionsResponse = typeof ListDeviceDefinitionsResponseSchema.infer

export const ListFunctionDefinitionVersionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Versions?': type(ListOfVersionInformationSchema).and(
    type('unknown').describe('Information about a version.'),
  ),
})

export type ListFunctionDefinitionVersionsResponse =
  typeof ListFunctionDefinitionVersionsResponseSchema.infer

export const ListFunctionDefinitionsResponseSchema = type({
  'Definitions?': type(ListOfDefinitionInformationSchema).and(
    type('unknown').describe('Information about a definition.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListFunctionDefinitionsResponse = typeof ListFunctionDefinitionsResponseSchema.infer

export const GroupCertificateAuthorityPropertiesSchema = type({
  'GroupCertificateAuthorityArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the certificate authority for the group.'),
  ),
  'GroupCertificateAuthorityId?': type(StringSchema).and(
    type('unknown').describe('The ID of the certificate authority for the group.'),
  ),
}).describe('Information about a certificate authority for a group.')

export type GroupCertificateAuthorityProperties =
  typeof GroupCertificateAuthorityPropertiesSchema.infer

export const ListOfGroupCertificateAuthorityPropertiesSchema = type(
  GroupCertificateAuthorityPropertiesSchema,
).array()

export type ListOfGroupCertificateAuthorityProperties =
  typeof ListOfGroupCertificateAuthorityPropertiesSchema.infer

export const ListGroupCertificateAuthoritiesResponseSchema = type({
  'GroupCertificateAuthorities?': type(ListOfGroupCertificateAuthorityPropertiesSchema).and(
    type('unknown').describe('A list of certificate authorities associated with the group.'),
  ),
})

export type ListGroupCertificateAuthoritiesResponse =
  typeof ListGroupCertificateAuthoritiesResponseSchema.infer

export const ListGroupVersionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Versions?': type(ListOfVersionInformationSchema).and(
    type('unknown').describe('Information about a version.'),
  ),
})

export type ListGroupVersionsResponse = typeof ListGroupVersionsResponseSchema.infer

export const GroupInformationSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the group.')),
  'CreationTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the group was created.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the group.')),
  'LastUpdatedTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the group was last updated.',
    ),
  ),
  'LatestVersion?': type(StringSchema).and(
    type('unknown').describe('The ID of the latest version associated with the group.'),
  ),
  'LatestVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the latest version associated with the group.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the group.')),
}).describe('Information about a group.')

export type GroupInformation = typeof GroupInformationSchema.infer

export const ListOfGroupInformationSchema = type(GroupInformationSchema).array()

export type ListOfGroupInformation = typeof ListOfGroupInformationSchema.infer

export const ListGroupsResponseSchema = type({
  'Groups?': type(ListOfGroupInformationSchema).and(
    type('unknown').describe('Information about a group.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListGroupsResponse = typeof ListGroupsResponseSchema.infer

export const ListLoggerDefinitionVersionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Versions?': type(ListOfVersionInformationSchema).and(
    type('unknown').describe('Information about a version.'),
  ),
})

export type ListLoggerDefinitionVersionsResponse =
  typeof ListLoggerDefinitionVersionsResponseSchema.infer

export const ListLoggerDefinitionsResponseSchema = type({
  'Definitions?': type(ListOfDefinitionInformationSchema).and(
    type('unknown').describe('Information about a definition.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListLoggerDefinitionsResponse = typeof ListLoggerDefinitionsResponseSchema.infer

export const ListResourceDefinitionVersionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Versions?': type(ListOfVersionInformationSchema).and(
    type('unknown').describe('Information about a version.'),
  ),
})

export type ListResourceDefinitionVersionsResponse =
  typeof ListResourceDefinitionVersionsResponseSchema.infer

export const ListResourceDefinitionsResponseSchema = type({
  'Definitions?': type(ListOfDefinitionInformationSchema).and(
    type('unknown').describe('Information about a definition.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListResourceDefinitionsResponse = typeof ListResourceDefinitionsResponseSchema.infer

export const ListSubscriptionDefinitionVersionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
  'Versions?': type(ListOfVersionInformationSchema).and(
    type('unknown').describe('Information about a version.'),
  ),
})

export type ListSubscriptionDefinitionVersionsResponse =
  typeof ListSubscriptionDefinitionVersionsResponseSchema.infer

export const ListSubscriptionDefinitionsResponseSchema = type({
  'Definitions?': type(ListOfDefinitionInformationSchema).and(
    type('unknown').describe('Information about a definition.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token for the next set of results, or ''null'' if there are no additional results.",
    ),
  ),
})

export type ListSubscriptionDefinitionsResponse =
  typeof ListSubscriptionDefinitionsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({ 'tags?': TagsSchema })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ResetDeploymentsResponseSchema = type({
  'DeploymentArn?': type(StringSchema).and(type('unknown').describe('The ARN of the deployment.')),
  'DeploymentId?': type(StringSchema).and(type('unknown').describe('The ID of the deployment.')),
})

export type ResetDeploymentsResponse = typeof ResetDeploymentsResponseSchema.infer

export const StartBulkDeploymentResponseSchema = type({
  'BulkDeploymentArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the bulk deployment.'),
  ),
  'BulkDeploymentId?': type(StringSchema).and(
    type('unknown').describe('The ID of the bulk deployment.'),
  ),
})

export type StartBulkDeploymentResponse = typeof StartBulkDeploymentResponseSchema.infer

export const StopBulkDeploymentResponseSchema = type({})

export type StopBulkDeploymentResponse = typeof StopBulkDeploymentResponseSchema.infer

export const UpdateConnectivityInfoResponseSchema = type({
  'Message?': type(StringSchema).and(
    type('unknown').describe('A message about the connectivity info update request.'),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe('The new version of the connectivity info.'),
  ),
})

export type UpdateConnectivityInfoResponse = typeof UpdateConnectivityInfoResponseSchema.infer

export const UpdateConnectorDefinitionResponseSchema = type({})

export type UpdateConnectorDefinitionResponse = typeof UpdateConnectorDefinitionResponseSchema.infer

export const UpdateCoreDefinitionResponseSchema = type({})

export type UpdateCoreDefinitionResponse = typeof UpdateCoreDefinitionResponseSchema.infer

export const UpdateDeviceDefinitionResponseSchema = type({})

export type UpdateDeviceDefinitionResponse = typeof UpdateDeviceDefinitionResponseSchema.infer

export const UpdateFunctionDefinitionResponseSchema = type({})

export type UpdateFunctionDefinitionResponse = typeof UpdateFunctionDefinitionResponseSchema.infer

export const UpdateGroupResponseSchema = type({})

export type UpdateGroupResponse = typeof UpdateGroupResponseSchema.infer

export const UpdateGroupCertificateConfigurationResponseSchema = type({
  'CertificateAuthorityExpiryInMilliseconds?': type(StringSchema).and(
    type('unknown').describe(
      'The amount of time remaining before the certificate authority expires, in milliseconds.',
    ),
  ),
  'CertificateExpiryInMilliseconds?': type(StringSchema).and(
    type('unknown').describe(
      'The amount of time remaining before the certificate expires, in milliseconds.',
    ),
  ),
  'GroupId?': type(StringSchema).and(
    type('unknown').describe('The ID of the group certificate configuration.'),
  ),
})

export type UpdateGroupCertificateConfigurationResponse =
  typeof UpdateGroupCertificateConfigurationResponseSchema.infer

export const UpdateLoggerDefinitionResponseSchema = type({})

export type UpdateLoggerDefinitionResponse = typeof UpdateLoggerDefinitionResponseSchema.infer

export const UpdateResourceDefinitionResponseSchema = type({})

export type UpdateResourceDefinitionResponse = typeof UpdateResourceDefinitionResponseSchema.infer

export const UpdateSubscriptionDefinitionResponseSchema = type({})

export type UpdateSubscriptionDefinitionResponse =
  typeof UpdateSubscriptionDefinitionResponseSchema.infer

export const UpdateThingRuntimeConfigurationResponseSchema = type({})

export type UpdateThingRuntimeConfigurationResponse =
  typeof UpdateThingRuntimeConfigurationResponseSchema.infer

export const AssociateRoleToGroupRequestSchema = type({
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
    ),
  ),
})

export type AssociateRoleToGroupRequest = typeof AssociateRoleToGroupRequestSchema.infer

export const AssociateServiceRoleToAccountRequestSchema = type({
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the service role you wish to associate with your account.',
    ),
  ),
})

export type AssociateServiceRoleToAccountRequest =
  typeof AssociateServiceRoleToAccountRequestSchema.infer

export const CreateConnectorDefinitionRequestSchema = type({
  'InitialVersion?': type(ConnectorDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the connector definition.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the connector definition.'),
  ),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
})

export type CreateConnectorDefinitionRequest = typeof CreateConnectorDefinitionRequestSchema.infer

export const CreateConnectorDefinitionVersionRequestSchema = type({
  'Connectors?': type(ListOfConnectorSchema).and(
    type('unknown').describe(
      'A list of references to connectors in this version, with their corresponding configuration settings.',
    ),
  ),
})

export type CreateConnectorDefinitionVersionRequest =
  typeof CreateConnectorDefinitionVersionRequestSchema.infer

export const CreateCoreDefinitionRequestSchema = type({
  'InitialVersion?': type(CoreDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the core definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the core definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
}).describe('Information needed to create a core definition.')

export type CreateCoreDefinitionRequest = typeof CreateCoreDefinitionRequestSchema.infer

export const CreateCoreDefinitionVersionRequestSchema = type({
  'Cores?': type(ListOfCoreSchema).and(
    type('unknown').describe('A list of cores in the core definition version.'),
  ),
})

export type CreateCoreDefinitionVersionRequest =
  typeof CreateCoreDefinitionVersionRequestSchema.infer

export const CreateDeploymentRequestSchema = type({
  'DeploymentId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the deployment if you wish to redeploy a previous deployment.',
    ),
  ),
  DeploymentType: type(DeploymentTypeSchema).and(
    type('unknown').describe(
      "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
    ),
  ),
  'GroupVersionId?': type(StringSchema).and(
    type('unknown').describe('The ID of the group version to be deployed.'),
  ),
})

export type CreateDeploymentRequest = typeof CreateDeploymentRequestSchema.infer

export const CreateDeviceDefinitionRequestSchema = type({
  'InitialVersion?': type(DeviceDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the device definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the device definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
})

export type CreateDeviceDefinitionRequest = typeof CreateDeviceDefinitionRequestSchema.infer

export const CreateDeviceDefinitionVersionRequestSchema = type({
  'Devices?': type(ListOfDeviceSchema).and(
    type('unknown').describe('A list of devices in the definition version.'),
  ),
})

export type CreateDeviceDefinitionVersionRequest =
  typeof CreateDeviceDefinitionVersionRequestSchema.infer

export const CreateFunctionDefinitionRequestSchema = type({
  'InitialVersion?': type(FunctionDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the function definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the function definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
})

export type CreateFunctionDefinitionRequest = typeof CreateFunctionDefinitionRequestSchema.infer

export const CreateFunctionDefinitionVersionRequestSchema = type({
  'DefaultConfig?': type(FunctionDefaultConfigSchema).and(
    type('unknown').describe(
      'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
    ),
  ),
  'Functions?': type(ListOfFunctionSchema).and(
    type('unknown').describe('A list of Lambda functions in this function definition version.'),
  ),
}).describe('Information needed to create a function definition version.')

export type CreateFunctionDefinitionVersionRequest =
  typeof CreateFunctionDefinitionVersionRequestSchema.infer

export const CreateGroupCertificateAuthorityRequestSchema = type({})

export type CreateGroupCertificateAuthorityRequest =
  typeof CreateGroupCertificateAuthorityRequestSchema.infer

export const CreateGroupRequestSchema = type({
  'InitialVersion?': type(GroupVersionSchema).and(
    type('unknown').describe('Information about the initial version of the group.'),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the group.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
})

export type CreateGroupRequest = typeof CreateGroupRequestSchema.infer

export const CreateGroupVersionRequestSchema = type({
  'ConnectorDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the connector definition version for this group.'),
  ),
  'CoreDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the core definition version for this group.'),
  ),
  'DeviceDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the device definition version for this group.'),
  ),
  'FunctionDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the function definition version for this group.'),
  ),
  'LoggerDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the logger definition version for this group.'),
  ),
  'ResourceDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the resource definition version for this group.'),
  ),
  'SubscriptionDefinitionVersionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the subscription definition version for this group.'),
  ),
})

export type CreateGroupVersionRequest = typeof CreateGroupVersionRequestSchema.infer

export const CreateLoggerDefinitionRequestSchema = type({
  'InitialVersion?': type(LoggerDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the logger definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the logger definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
})

export type CreateLoggerDefinitionRequest = typeof CreateLoggerDefinitionRequestSchema.infer

export const CreateLoggerDefinitionVersionRequestSchema = type({
  'Loggers?': type(ListOfLoggerSchema).and(type('unknown').describe('A list of loggers.')),
})

export type CreateLoggerDefinitionVersionRequest =
  typeof CreateLoggerDefinitionVersionRequestSchema.infer

export const CreateResourceDefinitionRequestSchema = type({
  'InitialVersion?': type(ResourceDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the resource definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the resource definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
})

export type CreateResourceDefinitionRequest = typeof CreateResourceDefinitionRequestSchema.infer

export const CreateResourceDefinitionVersionRequestSchema = type({
  'Resources?': type(ListOfResourceSchema).and(type('unknown').describe('A list of resources.')),
})

export type CreateResourceDefinitionVersionRequest =
  typeof CreateResourceDefinitionVersionRequestSchema.infer

export const S3UrlSignerRoleSchema = type('string').describe(
  'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
)

export type S3UrlSignerRole = typeof S3UrlSignerRoleSchema.infer

export const SoftwareToUpdateSchema = type("'core' | 'ota_agent'").describe(
  'The piece of software on the Greengrass core that will be updated.',
)

export type SoftwareToUpdate = typeof SoftwareToUpdateSchema.infer

export const UpdateAgentLogLevelSchema = type(
  "'NONE' | 'TRACE' | 'DEBUG' | 'VERBOSE' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL'",
).describe(
  'The minimum level of log statements that should be logged by the OTA Agent during an update.',
)

export type UpdateAgentLogLevel = typeof UpdateAgentLogLevelSchema.infer

export const UpdateTargetsSchema = type(StringSchema)
  .array()
  .describe(
    'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
  )

export type UpdateTargets = typeof UpdateTargetsSchema.infer

export const UpdateTargetsArchitectureSchema = type(
  "'armv6l' | 'armv7l' | 'x86_64' | 'aarch64'",
).describe('The architecture of the cores which are the targets of an update.')

export type UpdateTargetsArchitecture = typeof UpdateTargetsArchitectureSchema.infer

export const UpdateTargetsOperatingSystemSchema = type(
  "'ubuntu' | 'raspbian' | 'amazon_linux' | 'openwrt'",
).describe('The operating system of the cores which are the targets of an update.')

export type UpdateTargetsOperatingSystem = typeof UpdateTargetsOperatingSystemSchema.infer

export const CreateSoftwareUpdateJobRequestSchema = type({
  S3UrlSignerRole: S3UrlSignerRoleSchema,
  SoftwareToUpdate: SoftwareToUpdateSchema,
  'UpdateAgentLogLevel?': UpdateAgentLogLevelSchema,
  UpdateTargets: UpdateTargetsSchema,
  UpdateTargetsArchitecture: UpdateTargetsArchitectureSchema,
  UpdateTargetsOperatingSystem: UpdateTargetsOperatingSystemSchema,
})

export type CreateSoftwareUpdateJobRequest = typeof CreateSoftwareUpdateJobRequestSchema.infer

export const CreateSubscriptionDefinitionRequestSchema = type({
  'InitialVersion?': type(SubscriptionDefinitionVersionSchema).and(
    type('unknown').describe(
      'Information about the initial version of the subscription definition.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the subscription definition.'),
  ),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
})

export type CreateSubscriptionDefinitionRequest =
  typeof CreateSubscriptionDefinitionRequestSchema.infer

export const CreateSubscriptionDefinitionVersionRequestSchema = type({
  'Subscriptions?': type(ListOfSubscriptionSchema).and(
    type('unknown').describe('A list of subscriptions.'),
  ),
})

export type CreateSubscriptionDefinitionVersionRequest =
  typeof CreateSubscriptionDefinitionVersionRequestSchema.infer

export const DeleteConnectorDefinitionRequestSchema = type({})

export type DeleteConnectorDefinitionRequest = typeof DeleteConnectorDefinitionRequestSchema.infer

export const DeleteCoreDefinitionRequestSchema = type({})

export type DeleteCoreDefinitionRequest = typeof DeleteCoreDefinitionRequestSchema.infer

export const DeleteDeviceDefinitionRequestSchema = type({})

export type DeleteDeviceDefinitionRequest = typeof DeleteDeviceDefinitionRequestSchema.infer

export const DeleteFunctionDefinitionRequestSchema = type({})

export type DeleteFunctionDefinitionRequest = typeof DeleteFunctionDefinitionRequestSchema.infer

export const DeleteGroupRequestSchema = type({})

export type DeleteGroupRequest = typeof DeleteGroupRequestSchema.infer

export const DeleteLoggerDefinitionRequestSchema = type({})

export type DeleteLoggerDefinitionRequest = typeof DeleteLoggerDefinitionRequestSchema.infer

export const DeleteResourceDefinitionRequestSchema = type({})

export type DeleteResourceDefinitionRequest = typeof DeleteResourceDefinitionRequestSchema.infer

export const DeleteSubscriptionDefinitionRequestSchema = type({})

export type DeleteSubscriptionDefinitionRequest =
  typeof DeleteSubscriptionDefinitionRequestSchema.infer

export const DisassociateRoleFromGroupRequestSchema = type({})

export type DisassociateRoleFromGroupRequest = typeof DisassociateRoleFromGroupRequestSchema.infer

export const DisassociateServiceRoleFromAccountRequestSchema = type({})

export type DisassociateServiceRoleFromAccountRequest =
  typeof DisassociateServiceRoleFromAccountRequestSchema.infer

export const GetAssociatedRoleRequestSchema = type({})

export type GetAssociatedRoleRequest = typeof GetAssociatedRoleRequestSchema.infer

export const GetBulkDeploymentStatusRequestSchema = type({})

export type GetBulkDeploymentStatusRequest = typeof GetBulkDeploymentStatusRequestSchema.infer

export const GetConnectivityInfoRequestSchema = type({})

export type GetConnectivityInfoRequest = typeof GetConnectivityInfoRequestSchema.infer

export const GetConnectorDefinitionRequestSchema = type({})

export type GetConnectorDefinitionRequest = typeof GetConnectorDefinitionRequestSchema.infer

export const GetConnectorDefinitionVersionRequestSchema = type({})

export type GetConnectorDefinitionVersionRequest =
  typeof GetConnectorDefinitionVersionRequestSchema.infer

export const GetCoreDefinitionRequestSchema = type({})

export type GetCoreDefinitionRequest = typeof GetCoreDefinitionRequestSchema.infer

export const GetCoreDefinitionVersionRequestSchema = type({})

export type GetCoreDefinitionVersionRequest = typeof GetCoreDefinitionVersionRequestSchema.infer

export const GetDeploymentStatusRequestSchema = type({})

export type GetDeploymentStatusRequest = typeof GetDeploymentStatusRequestSchema.infer

export const GetDeviceDefinitionRequestSchema = type({})

export type GetDeviceDefinitionRequest = typeof GetDeviceDefinitionRequestSchema.infer

export const GetDeviceDefinitionVersionRequestSchema = type({})

export type GetDeviceDefinitionVersionRequest = typeof GetDeviceDefinitionVersionRequestSchema.infer

export const GetFunctionDefinitionRequestSchema = type({})

export type GetFunctionDefinitionRequest = typeof GetFunctionDefinitionRequestSchema.infer

export const GetFunctionDefinitionVersionRequestSchema = type({})

export type GetFunctionDefinitionVersionRequest =
  typeof GetFunctionDefinitionVersionRequestSchema.infer

export const GetGroupCertificateAuthorityRequestSchema = type({})

export type GetGroupCertificateAuthorityRequest =
  typeof GetGroupCertificateAuthorityRequestSchema.infer

export const GetGroupCertificateConfigurationRequestSchema = type({})

export type GetGroupCertificateConfigurationRequest =
  typeof GetGroupCertificateConfigurationRequestSchema.infer

export const GetGroupRequestSchema = type({})

export type GetGroupRequest = typeof GetGroupRequestSchema.infer

export const GetGroupVersionRequestSchema = type({})

export type GetGroupVersionRequest = typeof GetGroupVersionRequestSchema.infer

export const GetLoggerDefinitionRequestSchema = type({})

export type GetLoggerDefinitionRequest = typeof GetLoggerDefinitionRequestSchema.infer

export const GetLoggerDefinitionVersionRequestSchema = type({})

export type GetLoggerDefinitionVersionRequest = typeof GetLoggerDefinitionVersionRequestSchema.infer

export const GetResourceDefinitionRequestSchema = type({})

export type GetResourceDefinitionRequest = typeof GetResourceDefinitionRequestSchema.infer

export const GetResourceDefinitionVersionRequestSchema = type({})

export type GetResourceDefinitionVersionRequest =
  typeof GetResourceDefinitionVersionRequestSchema.infer

export const GetServiceRoleForAccountRequestSchema = type({})

export type GetServiceRoleForAccountRequest = typeof GetServiceRoleForAccountRequestSchema.infer

export const GetSubscriptionDefinitionRequestSchema = type({})

export type GetSubscriptionDefinitionRequest = typeof GetSubscriptionDefinitionRequestSchema.infer

export const GetSubscriptionDefinitionVersionRequestSchema = type({})

export type GetSubscriptionDefinitionVersionRequest =
  typeof GetSubscriptionDefinitionVersionRequestSchema.infer

export const GetThingRuntimeConfigurationRequestSchema = type({})

export type GetThingRuntimeConfigurationRequest =
  typeof GetThingRuntimeConfigurationRequestSchema.infer

export const ListBulkDeploymentDetailedReportsRequestSchema = type({})

export type ListBulkDeploymentDetailedReportsRequest =
  typeof ListBulkDeploymentDetailedReportsRequestSchema.infer

export const ListBulkDeploymentsRequestSchema = type({})

export type ListBulkDeploymentsRequest = typeof ListBulkDeploymentsRequestSchema.infer

export const ListConnectorDefinitionVersionsRequestSchema = type({})

export type ListConnectorDefinitionVersionsRequest =
  typeof ListConnectorDefinitionVersionsRequestSchema.infer

export const ListConnectorDefinitionsRequestSchema = type({})

export type ListConnectorDefinitionsRequest = typeof ListConnectorDefinitionsRequestSchema.infer

export const ListCoreDefinitionVersionsRequestSchema = type({})

export type ListCoreDefinitionVersionsRequest = typeof ListCoreDefinitionVersionsRequestSchema.infer

export const ListCoreDefinitionsRequestSchema = type({})

export type ListCoreDefinitionsRequest = typeof ListCoreDefinitionsRequestSchema.infer

export const ListDeploymentsRequestSchema = type({})

export type ListDeploymentsRequest = typeof ListDeploymentsRequestSchema.infer

export const ListDeviceDefinitionVersionsRequestSchema = type({})

export type ListDeviceDefinitionVersionsRequest =
  typeof ListDeviceDefinitionVersionsRequestSchema.infer

export const ListDeviceDefinitionsRequestSchema = type({})

export type ListDeviceDefinitionsRequest = typeof ListDeviceDefinitionsRequestSchema.infer

export const ListFunctionDefinitionVersionsRequestSchema = type({})

export type ListFunctionDefinitionVersionsRequest =
  typeof ListFunctionDefinitionVersionsRequestSchema.infer

export const ListFunctionDefinitionsRequestSchema = type({})

export type ListFunctionDefinitionsRequest = typeof ListFunctionDefinitionsRequestSchema.infer

export const ListGroupCertificateAuthoritiesRequestSchema = type({})

export type ListGroupCertificateAuthoritiesRequest =
  typeof ListGroupCertificateAuthoritiesRequestSchema.infer

export const ListGroupVersionsRequestSchema = type({})

export type ListGroupVersionsRequest = typeof ListGroupVersionsRequestSchema.infer

export const ListGroupsRequestSchema = type({})

export type ListGroupsRequest = typeof ListGroupsRequestSchema.infer

export const ListLoggerDefinitionVersionsRequestSchema = type({})

export type ListLoggerDefinitionVersionsRequest =
  typeof ListLoggerDefinitionVersionsRequestSchema.infer

export const ListLoggerDefinitionsRequestSchema = type({})

export type ListLoggerDefinitionsRequest = typeof ListLoggerDefinitionsRequestSchema.infer

export const ListResourceDefinitionVersionsRequestSchema = type({})

export type ListResourceDefinitionVersionsRequest =
  typeof ListResourceDefinitionVersionsRequestSchema.infer

export const ListResourceDefinitionsRequestSchema = type({})

export type ListResourceDefinitionsRequest = typeof ListResourceDefinitionsRequestSchema.infer

export const ListSubscriptionDefinitionVersionsRequestSchema = type({})

export type ListSubscriptionDefinitionVersionsRequest =
  typeof ListSubscriptionDefinitionVersionsRequestSchema.infer

export const ListSubscriptionDefinitionsRequestSchema = type({})

export type ListSubscriptionDefinitionsRequest =
  typeof ListSubscriptionDefinitionsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ResetDeploymentsRequestSchema = type({
  'Force?': type(BooleanSchema).and(
    type('unknown').describe('If true, performs a best-effort only core reset.'),
  ),
}).describe('Information needed to reset deployments.')

export type ResetDeploymentsRequest = typeof ResetDeploymentsRequestSchema.infer

export const StartBulkDeploymentRequestSchema = type({
  ExecutionRoleArn: type(StringSchema).and(
    type('unknown').describe(
      "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
    ),
  ),
  InputFileUri: type(StringSchema).and(
    type('unknown').describe(
      "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
    ),
  ),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
})

export type StartBulkDeploymentRequest = typeof StartBulkDeploymentRequestSchema.infer

export const StopBulkDeploymentRequestSchema = type({})

export type StopBulkDeploymentRequest = typeof StopBulkDeploymentRequestSchema.infer

export const TagResourceRequestSchema = type({ 'tags?': TagsSchema }).describe(
  'A map of the key-value pairs for the resource tag.',
)

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TelemetryConfigurationUpdateSchema = type({
  Telemetry: type(TelemetrySchema).and(
    type('unknown').describe('Configure telemetry to be on or off.'),
  ),
}).describe('Configuration settings for running telemetry.')

export type TelemetryConfigurationUpdate = typeof TelemetryConfigurationUpdateSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateConnectivityInfoRequestSchema = type({
  'ConnectivityInfo?': type(ListOfConnectivityInfoSchema).and(
    type('unknown').describe('A list of connectivity info.'),
  ),
}).describe('Connectivity information.')

export type UpdateConnectivityInfoRequest = typeof UpdateConnectivityInfoRequestSchema.infer

export const UpdateConnectorDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type UpdateConnectorDefinitionRequest = typeof UpdateConnectorDefinitionRequestSchema.infer

export const UpdateCoreDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type UpdateCoreDefinitionRequest = typeof UpdateCoreDefinitionRequestSchema.infer

export const UpdateDeviceDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type UpdateDeviceDefinitionRequest = typeof UpdateDeviceDefinitionRequestSchema.infer

export const UpdateFunctionDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type UpdateFunctionDefinitionRequest = typeof UpdateFunctionDefinitionRequestSchema.infer

export const UpdateGroupCertificateConfigurationRequestSchema = type({
  'CertificateExpiryInMilliseconds?': type(StringSchema).and(
    type('unknown').describe(
      'The amount of time remaining before the certificate expires, in milliseconds.',
    ),
  ),
})

export type UpdateGroupCertificateConfigurationRequest =
  typeof UpdateGroupCertificateConfigurationRequestSchema.infer

export const UpdateGroupRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type UpdateGroupRequest = typeof UpdateGroupRequestSchema.infer

export const UpdateLoggerDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type UpdateLoggerDefinitionRequest = typeof UpdateLoggerDefinitionRequestSchema.infer

export const UpdateResourceDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type UpdateResourceDefinitionRequest = typeof UpdateResourceDefinitionRequestSchema.infer

export const UpdateSubscriptionDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
})

export type UpdateSubscriptionDefinitionRequest =
  typeof UpdateSubscriptionDefinitionRequestSchema.infer

export const UpdateThingRuntimeConfigurationRequestSchema = type({
  'TelemetryConfiguration?': type(TelemetryConfigurationUpdateSchema).and(
    type('unknown').describe('Configuration for telemetry service.'),
  ),
})

export type UpdateThingRuntimeConfigurationRequest =
  typeof UpdateThingRuntimeConfigurationRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getGreengrassGroupsGroupIdRoleHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAssociatedRoleResponseSchema['~standard'] },
})

export const putGreengrassGroupsGroupIdRoleHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      RoleArn: type('string').describe(
        'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
      ),
    })['~standard'],
  },
  response: { '~standard': AssociateRoleToGroupResponseSchema['~standard'] },
})

export const deleteGreengrassGroupsGroupIdRoleHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DisassociateRoleFromGroupResponseSchema['~standard'] },
})

export const getGreengrassServiceroleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetServiceRoleForAccountResponseSchema['~standard'] },
})

export const putGreengrassServiceroleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      RoleArn: type('string').describe(
        'The ARN of the service role you wish to associate with your account.',
      ),
    })['~standard'],
  },
  response: { '~standard': AssociateServiceRoleToAccountResponseSchema['~standard'] },
})

export const deleteGreengrassServiceroleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DisassociateServiceRoleFromAccountResponseSchema['~standard'] },
})

export const getGreengrassDefinitionConnectorsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConnectorDefinitionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionConnectorsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'InitialVersion?': type({
        'Connectors?': type(ListOfConnectorSchema).and(
          type('unknown').describe(
            'A list of references to connectors in this version, with their corresponding configuration settings.',
          ),
        ),
      }).describe(
        'Information about the connector definition version, which is a container for connectors.',
      ),
      'Name?': type('string').describe('The name of the connector definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateConnectorDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ ConnectorDefinitionId: 'string' })['~standard'] },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConnectorDefinitionVersionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsHandler = defineHandler(
  {
    param: { '~standard': type({ ConnectorDefinitionId: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amzn-client-token?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'Connectors?': type(ConnectorSchema)
          .array()
          .describe(
            'A list of references to connectors in this version, with their corresponding configuration settings.',
          ),
      })['~standard'],
    },
    response: { '~standard': CreateConnectorDefinitionVersionResponseSchema['~standard'] },
  },
)

export const getGreengrassDefinitionCoresHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCoreDefinitionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionCoresHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'InitialVersion?': type({
        'Cores?': type(ListOfCoreSchema).and(
          type('unknown').describe('A list of cores in the core definition version.'),
        ),
      }).describe('Information about a core definition version.'),
      'Name?': type('string').describe('The name of the core definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateCoreDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionCoresCoreDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ CoreDefinitionId: 'string' })['~standard'] },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCoreDefinitionVersionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionCoresCoreDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ CoreDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Cores?': type(CoreSchema)
        .array()
        .describe('A list of cores in the core definition version.'),
    })['~standard'],
  },
  response: { '~standard': CreateCoreDefinitionVersionResponseSchema['~standard'] },
})

export const getGreengrassGroupsGroupIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDeploymentsResponseSchema['~standard'] },
})

export const postGreengrassGroupsGroupIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'DeploymentId?': type('string').describe(
        'The ID of the deployment if you wish to redeploy a previous deployment.',
      ),
      DeploymentType: type(
        "'NewDeployment' | 'Redeployment' | 'ResetDeployment' | 'ForceResetDeployment'",
      ).describe(
        "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
      ),
      'GroupVersionId?': type('string').describe('The ID of the group version to be deployed.'),
    })['~standard'],
  },
  response: { '~standard': CreateDeploymentResponseSchema['~standard'] },
})

export const getGreengrassDefinitionDevicesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDeviceDefinitionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionDevicesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'InitialVersion?': type({
        'Devices?': type(ListOfDeviceSchema).and(
          type('unknown').describe('A list of devices in the definition version.'),
        ),
      }).describe('Information about a device definition version.'),
      'Name?': type('string').describe('The name of the device definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateDeviceDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ DeviceDefinitionId: 'string' })['~standard'] },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDeviceDefinitionVersionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionDevicesDeviceDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ DeviceDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Devices?': type(DeviceSchema)
        .array()
        .describe('A list of devices in the definition version.'),
    })['~standard'],
  },
  response: { '~standard': CreateDeviceDefinitionVersionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionFunctionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFunctionDefinitionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionFunctionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'InitialVersion?': type({
        'DefaultConfig?': type(FunctionDefaultConfigSchema).and(
          type('unknown').describe(
            'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
          ),
        ),
        'Functions?': type(ListOfFunctionSchema).and(
          type('unknown').describe(
            'A list of Lambda functions in this function definition version.',
          ),
        ),
      }).describe('Information about a function definition version.'),
      'Name?': type('string').describe('The name of the function definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateFunctionDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ FunctionDefinitionId: 'string' })['~standard'] },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFunctionDefinitionVersionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ FunctionDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'DefaultConfig?': type({ 'Execution?': FunctionDefaultExecutionConfigSchema }).describe(
        'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
      ),
      'Functions?': type(FunctionSchema)
        .array()
        .describe('A list of Lambda functions in this function definition version.'),
    })['~standard'],
  },
  response: { '~standard': CreateFunctionDefinitionVersionResponseSchema['~standard'] },
})

export const getGreengrassGroupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGroupsResponseSchema['~standard'] },
})

export const postGreengrassGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'InitialVersion?': type({
        'ConnectorDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the connector definition version for this group.'),
        ),
        'CoreDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the core definition version for this group.'),
        ),
        'DeviceDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the device definition version for this group.'),
        ),
        'FunctionDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the function definition version for this group.'),
        ),
        'LoggerDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the logger definition version for this group.'),
        ),
        'ResourceDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the resource definition version for this group.'),
        ),
        'SubscriptionDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe(
            'The ARN of the subscription definition version for this group.',
          ),
        ),
      }).describe('Information about a group version.'),
      Name: type('string').describe('The name of the group.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateGroupResponseSchema['~standard'] },
})

export const getGreengrassGroupsGroupIdCertificateauthoritiesHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGroupCertificateAuthoritiesResponseSchema['~standard'] },
})

export const postGreengrassGroupsGroupIdCertificateauthoritiesHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreateGroupCertificateAuthorityResponseSchema['~standard'] },
})

export const getGreengrassGroupsGroupIdVersionsHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGroupVersionsResponseSchema['~standard'] },
})

export const postGreengrassGroupsGroupIdVersionsHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ConnectorDefinitionVersionArn?': type('string').describe(
        'The ARN of the connector definition version for this group.',
      ),
      'CoreDefinitionVersionArn?': type('string').describe(
        'The ARN of the core definition version for this group.',
      ),
      'DeviceDefinitionVersionArn?': type('string').describe(
        'The ARN of the device definition version for this group.',
      ),
      'FunctionDefinitionVersionArn?': type('string').describe(
        'The ARN of the function definition version for this group.',
      ),
      'LoggerDefinitionVersionArn?': type('string').describe(
        'The ARN of the logger definition version for this group.',
      ),
      'ResourceDefinitionVersionArn?': type('string').describe(
        'The ARN of the resource definition version for this group.',
      ),
      'SubscriptionDefinitionVersionArn?': type('string').describe(
        'The ARN of the subscription definition version for this group.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateGroupVersionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionLoggersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLoggerDefinitionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionLoggersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'InitialVersion?': type({
        'Loggers?': type(ListOfLoggerSchema).and(type('unknown').describe('A list of loggers.')),
      }).describe('Information about a logger definition version.'),
      'Name?': type('string').describe('The name of the logger definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateLoggerDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ LoggerDefinitionId: 'string' })['~standard'] },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLoggerDefinitionVersionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionLoggersLoggerDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ LoggerDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'Loggers?': type(LoggerSchema).array().describe('A list of loggers.') })[
      '~standard'
    ],
  },
  response: { '~standard': CreateLoggerDefinitionVersionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionResourcesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListResourceDefinitionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'InitialVersion?': type({
        'Resources?': type(ListOfResourceSchema).and(
          type('unknown').describe('A list of resources.'),
        ),
      }).describe('Information about a resource definition version.'),
      'Name?': type('string').describe('The name of the resource definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateResourceDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionResourcesResourceDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ ResourceDefinitionId: 'string' })['~standard'] },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListResourceDefinitionVersionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionResourcesResourceDefinitionIdVersionsHandler = defineHandler({
  param: { '~standard': type({ ResourceDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Resources?': type(ResourceSchema).array().describe('A list of resources.'),
    })['~standard'],
  },
  response: { '~standard': CreateResourceDefinitionVersionResponseSchema['~standard'] },
})

export const postGreengrassUpdatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      S3UrlSignerRole: type('string').describe(
        'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
      ),
      SoftwareToUpdate: type("'core' | 'ota_agent'").describe(
        'The piece of software on the Greengrass core that will be updated.',
      ),
      'UpdateAgentLogLevel?': type(
        "'NONE' | 'TRACE' | 'DEBUG' | 'VERBOSE' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL'",
      ).describe(
        'The minimum level of log statements that should be logged by the OTA Agent during an update.',
      ),
      UpdateTargets: type(StringSchema)
        .array()
        .describe(
          'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
        ),
      UpdateTargetsArchitecture: type("'armv6l' | 'armv7l' | 'x86_64' | 'aarch64'").describe(
        'The architecture of the cores which are the targets of an update.',
      ),
      UpdateTargetsOperatingSystem: type(
        "'ubuntu' | 'raspbian' | 'amazon_linux' | 'openwrt'",
      ).describe('The operating system of the cores which are the targets of an update.'),
    })['~standard'],
  },
  response: { '~standard': CreateSoftwareUpdateJobResponseSchema['~standard'] },
})

export const getGreengrassDefinitionSubscriptionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSubscriptionDefinitionsResponseSchema['~standard'] },
})

export const postGreengrassDefinitionSubscriptionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'InitialVersion?': type({
        'Subscriptions?': type(ListOfSubscriptionSchema).and(
          type('unknown').describe('A list of subscriptions.'),
        ),
      }).describe('Information about a subscription definition version.'),
      'Name?': type('string').describe('The name of the subscription definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateSubscriptionDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsHandler =
  defineHandler({
    param: { '~standard': type({ SubscriptionDefinitionId: 'string' })['~standard'] },
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListSubscriptionDefinitionVersionsResponseSchema['~standard'] },
  })

export const postGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsHandler =
  defineHandler({
    param: { '~standard': type({ SubscriptionDefinitionId: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amzn-client-token?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'Subscriptions?': type(SubscriptionSchema).array().describe('A list of subscriptions.'),
      })['~standard'],
    },
    response: { '~standard': CreateSubscriptionDefinitionVersionResponseSchema['~standard'] },
  })

export const getGreengrassDefinitionConnectorsConnectorDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ ConnectorDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetConnectorDefinitionResponseSchema['~standard'] },
})

export const putGreengrassDefinitionConnectorsConnectorDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ ConnectorDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'Name?': type('string').describe('The name of the definition.') })[
      '~standard'
    ],
  },
  response: { '~standard': UpdateConnectorDefinitionResponseSchema['~standard'] },
})

export const deleteGreengrassDefinitionConnectorsConnectorDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ ConnectorDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteConnectorDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionCoresCoreDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ CoreDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCoreDefinitionResponseSchema['~standard'] },
})

export const putGreengrassDefinitionCoresCoreDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ CoreDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'Name?': type('string').describe('The name of the definition.') })[
      '~standard'
    ],
  },
  response: { '~standard': UpdateCoreDefinitionResponseSchema['~standard'] },
})

export const deleteGreengrassDefinitionCoresCoreDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ CoreDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteCoreDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionDevicesDeviceDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ DeviceDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDeviceDefinitionResponseSchema['~standard'] },
})

export const putGreengrassDefinitionDevicesDeviceDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ DeviceDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'Name?': type('string').describe('The name of the definition.') })[
      '~standard'
    ],
  },
  response: { '~standard': UpdateDeviceDefinitionResponseSchema['~standard'] },
})

export const deleteGreengrassDefinitionDevicesDeviceDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ DeviceDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDeviceDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionFunctionsFunctionDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ FunctionDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFunctionDefinitionResponseSchema['~standard'] },
})

export const putGreengrassDefinitionFunctionsFunctionDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ FunctionDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'Name?': type('string').describe('The name of the definition.') })[
      '~standard'
    ],
  },
  response: { '~standard': UpdateFunctionDefinitionResponseSchema['~standard'] },
})

export const deleteGreengrassDefinitionFunctionsFunctionDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ FunctionDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteFunctionDefinitionResponseSchema['~standard'] },
})

export const getGreengrassGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetGroupResponseSchema['~standard'] },
})

export const putGreengrassGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'Name?': type('string').describe('The name of the definition.') })[
      '~standard'
    ],
  },
  response: { '~standard': UpdateGroupResponseSchema['~standard'] },
})

export const deleteGreengrassGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteGroupResponseSchema['~standard'] },
})

export const getGreengrassDefinitionLoggersLoggerDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ LoggerDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLoggerDefinitionResponseSchema['~standard'] },
})

export const putGreengrassDefinitionLoggersLoggerDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ LoggerDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'Name?': type('string').describe('The name of the definition.') })[
      '~standard'
    ],
  },
  response: { '~standard': UpdateLoggerDefinitionResponseSchema['~standard'] },
})

export const deleteGreengrassDefinitionLoggersLoggerDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ LoggerDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteLoggerDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionResourcesResourceDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ ResourceDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetResourceDefinitionResponseSchema['~standard'] },
})

export const putGreengrassDefinitionResourcesResourceDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ ResourceDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'Name?': type('string').describe('The name of the definition.') })[
      '~standard'
    ],
  },
  response: { '~standard': UpdateResourceDefinitionResponseSchema['~standard'] },
})

export const deleteGreengrassDefinitionResourcesResourceDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ ResourceDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteResourceDefinitionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ SubscriptionDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSubscriptionDefinitionResponseSchema['~standard'] },
})

export const putGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdHandler = defineHandler({
  param: { '~standard': type({ SubscriptionDefinitionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'Name?': type('string').describe('The name of the definition.') })[
      '~standard'
    ],
  },
  response: { '~standard': UpdateSubscriptionDefinitionResponseSchema['~standard'] },
})

export const deleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdHandler = defineHandler(
  {
    param: { '~standard': type({ SubscriptionDefinitionId: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': DeleteSubscriptionDefinitionResponseSchema['~standard'] },
  },
)

export const getGreengrassBulkDeploymentsBulkDeploymentIdStatusHandler = defineHandler({
  param: { '~standard': type({ BulkDeploymentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetBulkDeploymentStatusResponseSchema['~standard'] },
})

export const getGreengrassThingsThingNameConnectivityInfoHandler = defineHandler({
  param: { '~standard': type({ ThingName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetConnectivityInfoResponseSchema['~standard'] },
})

export const putGreengrassThingsThingNameConnectivityInfoHandler = defineHandler({
  param: { '~standard': type({ ThingName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ConnectivityInfo?': type(ConnectivityInfoSchema)
        .array()
        .describe('A list of connectivity info.'),
    })['~standard'],
  },
  response: { '~standard': UpdateConnectivityInfoResponseSchema['~standard'] },
})

export const getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        ConnectorDefinitionId: 'string',
        ConnectorDefinitionVersionId: 'string',
      })['~standard'],
    },
    query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetConnectorDefinitionVersionResponseSchema['~standard'] },
  })

export const getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ CoreDefinitionId: 'string', CoreDefinitionVersionId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetCoreDefinitionVersionResponseSchema['~standard'] },
  })

export const getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusHandler = defineHandler({
  param: { '~standard': type({ DeploymentId: 'string', GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDeploymentStatusResponseSchema['~standard'] },
})

export const getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ DeviceDefinitionId: 'string', DeviceDefinitionVersionId: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetDeviceDefinitionVersionResponseSchema['~standard'] },
  })

export const getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ FunctionDefinitionId: 'string', FunctionDefinitionVersionId: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetFunctionDefinitionVersionResponseSchema['~standard'] },
  })

export const getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdHandler =
  defineHandler({
    param: {
      '~standard': type({ CertificateAuthorityId: 'string', GroupId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetGroupCertificateAuthorityResponseSchema['~standard'] },
  })

export const getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryHandler =
  defineHandler({
    param: { '~standard': type({ GroupId: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetGroupCertificateConfigurationResponseSchema['~standard'] },
  })

export const putGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryHandler =
  defineHandler({
    param: { '~standard': type({ GroupId: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'CertificateExpiryInMilliseconds?': type('string').describe(
          'The amount of time remaining before the certificate expires, in milliseconds.',
        ),
      })['~standard'],
    },
    response: { '~standard': UpdateGroupCertificateConfigurationResponseSchema['~standard'] },
  })

export const getGreengrassGroupsGroupIdVersionsGroupVersionIdHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string', GroupVersionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetGroupVersionResponseSchema['~standard'] },
})

export const getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ LoggerDefinitionId: 'string', LoggerDefinitionVersionId: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetLoggerDefinitionVersionResponseSchema['~standard'] },
  })

export const getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ ResourceDefinitionId: 'string', ResourceDefinitionVersionId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetResourceDefinitionVersionResponseSchema['~standard'] },
  })

export const getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        SubscriptionDefinitionId: 'string',
        SubscriptionDefinitionVersionId: 'string',
      })['~standard'],
    },
    query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetSubscriptionDefinitionVersionResponseSchema['~standard'] },
  })

export const getGreengrassThingsThingNameRuntimeconfigHandler = defineHandler({
  param: { '~standard': type({ ThingName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetThingRuntimeConfigurationResponseSchema['~standard'] },
})

export const putGreengrassThingsThingNameRuntimeconfigHandler = defineHandler({
  param: { '~standard': type({ ThingName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'TelemetryConfiguration?': type({
        'Telemetry?': type(TelemetrySchema).and(
          type('unknown').describe('Configure telemetry to be on or off.'),
        ),
      }).describe('Configuration settings for running telemetry.'),
    })['~standard'],
  },
  response: { '~standard': UpdateThingRuntimeConfigurationResponseSchema['~standard'] },
})

export const getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsHandler = defineHandler({
  param: { '~standard': type({ BulkDeploymentId: 'string' })['~standard'] },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBulkDeploymentDetailedReportsResponseSchema['~standard'] },
})

export const getGreengrassBulkDeploymentsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBulkDeploymentsResponseSchema['~standard'] },
})

export const postGreengrassBulkDeploymentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ExecutionRoleArn: type('string').describe(
        "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
      ),
      InputFileUri: type('string').describe(
        "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
  response: { '~standard': StartBulkDeploymentResponseSchema['~standard'] },
})

export const postGreengrassGroupsGroupIdDeploymentsResetHandler = defineHandler({
  param: { '~standard': type({ GroupId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-client-token?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Force?': type('boolean').describe('If true, performs a best-effort only core reset.'),
    })['~standard'],
  },
  response: { '~standard': ResetDeploymentsResponseSchema['~standard'] },
})

export const putGreengrassBulkDeploymentsBulkDeploymentIdStopHandler = defineHandler({
  param: { '~standard': type({ BulkDeploymentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StopBulkDeploymentResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
