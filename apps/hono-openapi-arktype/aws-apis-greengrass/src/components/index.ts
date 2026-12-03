import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StringSchema = type('string').configure({ ref: '__string' })

export type String = typeof StringSchema.infer

export const AssociateRoleToGroupResponseSchema = type({
  'AssociatedAt?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the role ARN was associated with the group.',
    ),
  ),
}).configure({ ref: 'AssociateRoleToGroupResponse' })

export type AssociateRoleToGroupResponse = typeof AssociateRoleToGroupResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown').configure({ ref: 'BadRequestException' })

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown').configure({
  ref: 'InternalServerErrorException',
})

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const AssociateServiceRoleToAccountResponseSchema = type({
  'AssociatedAt?': type(StringSchema).and(
    type('unknown').describe('The time when the service role was associated with the account.'),
  ),
}).configure({ ref: 'AssociateServiceRoleToAccountResponse' })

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
}).configure({ ref: 'CreateConnectorDefinitionResponse' })

export type CreateConnectorDefinitionResponse = typeof CreateConnectorDefinitionResponseSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema }).configure({
  ref: '__mapOf__string',
})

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
})
  .describe(
    'Information about a connector. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services.',
  )
  .configure({ ref: 'Connector' })

export type Connector = typeof ConnectorSchema.infer

export const ListOfConnectorSchema = type(ConnectorSchema)
  .array()
  .configure({ ref: '__listOfConnector' })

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
}).configure({ ref: 'CreateConnectorDefinitionVersionResponse' })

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
}).configure({ ref: 'CreateCoreDefinitionResponse' })

export type CreateCoreDefinitionResponse = typeof CreateCoreDefinitionResponseSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: '__boolean' })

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
})
  .describe('Information about a core.')
  .configure({ ref: 'Core' })

export type Core = typeof CoreSchema.infer

export const ListOfCoreSchema = type(CoreSchema).array().configure({ ref: '__listOfCore' })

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
}).configure({ ref: 'CreateCoreDefinitionVersionResponse' })

export type CreateCoreDefinitionVersionResponse =
  typeof CreateCoreDefinitionVersionResponseSchema.infer

export const CreateDeploymentResponseSchema = type({
  'DeploymentArn?': type(StringSchema).and(type('unknown').describe('The ARN of the deployment.')),
  'DeploymentId?': type(StringSchema).and(type('unknown').describe('The ID of the deployment.')),
}).configure({ ref: 'CreateDeploymentResponse' })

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
}).configure({ ref: 'CreateDeviceDefinitionResponse' })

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
})
  .describe('Information about a device.')
  .configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const ListOfDeviceSchema = type(DeviceSchema).array().configure({ ref: '__listOfDevice' })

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
}).configure({ ref: 'CreateDeviceDefinitionVersionResponse' })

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
}).configure({ ref: 'CreateFunctionDefinitionResponse' })

export type CreateFunctionDefinitionResponse = typeof CreateFunctionDefinitionResponseSchema.infer

export const FunctionIsolationModeSchema = type("'GreengrassContainer' | 'NoContainer'")
  .describe(
    'Specifies whether the Lambda function runs in a Greengrass container (default) or without containerization. Unless your scenario requires that you run without containerization, we recommend that you run in a Greengrass container. Omit this value to run the Lambda function with the default containerization for the group.',
  )
  .configure({ ref: 'FunctionIsolationMode' })

export type FunctionIsolationMode = typeof FunctionIsolationModeSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: '__integer' })

export type Integer = typeof IntegerSchema.infer

export const FunctionRunAsConfigSchema = type({
  'Gid?': type(IntegerSchema).and(
    type('unknown').describe('The group ID whose permissions are used to run a Lambda function.'),
  ),
  'Uid?': type(IntegerSchema).and(
    type('unknown').describe('The user ID whose permissions are used to run a Lambda function.'),
  ),
})
  .describe(
    "Specifies the user and group whose permissions are used when running the Lambda function. You can specify one or both values to override the default values. We recommend that you avoid running as root unless absolutely necessary to minimize the risk of unintended changes or malicious attacks. To run as root, you must set ''IsolationMode'' to ''NoContainer'' and update config.json in ''greengrass-root/config'' to set ''allowFunctionsToRunAsRoot'' to ''yes''.",
  )
  .configure({ ref: 'FunctionRunAsConfig' })

export type FunctionRunAsConfig = typeof FunctionRunAsConfigSchema.infer

export const FunctionDefaultExecutionConfigSchema = type({
  'IsolationMode?': FunctionIsolationModeSchema,
  'RunAs?': FunctionRunAsConfigSchema,
})
  .describe('Configuration information that specifies how a Lambda function runs. ')
  .configure({ ref: 'FunctionDefaultExecutionConfig' })

export type FunctionDefaultExecutionConfig = typeof FunctionDefaultExecutionConfigSchema.infer

export const FunctionDefaultConfigSchema = type({
  'Execution?': FunctionDefaultExecutionConfigSchema,
})
  .describe(
    'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
  )
  .configure({ ref: 'FunctionDefaultConfig' })

export type FunctionDefaultConfig = typeof FunctionDefaultConfigSchema.infer

export const EncodingTypeSchema = type("'binary' | 'json'").configure({ ref: 'EncodingType' })

export type EncodingType = typeof EncodingTypeSchema.infer

export const FunctionExecutionConfigSchema = type({
  'IsolationMode?': FunctionIsolationModeSchema,
  'RunAs?': FunctionRunAsConfigSchema,
})
  .describe('Configuration information that specifies how a Lambda function runs. ')
  .configure({ ref: 'FunctionExecutionConfig' })

export type FunctionExecutionConfig = typeof FunctionExecutionConfigSchema.infer

export const PermissionSchema = type("'ro' | 'rw'")
  .describe('The type of permission a function has to access a resource.')
  .configure({ ref: 'Permission' })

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
})
  .describe('A policy used by the function to access a resource.')
  .configure({ ref: 'ResourceAccessPolicy' })

export type ResourceAccessPolicy = typeof ResourceAccessPolicySchema.infer

export const ListOfResourceAccessPolicySchema = type(ResourceAccessPolicySchema)
  .array()
  .configure({ ref: '__listOfResourceAccessPolicy' })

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
})
  .describe('The environment configuration of the function.')
  .configure({ ref: 'FunctionConfigurationEnvironment' })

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
})
  .describe('The configuration of the Lambda function.')
  .configure({ ref: 'FunctionConfiguration' })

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
})
  .describe('Information about a Lambda function.')
  .configure({ ref: 'Function' })

export type Function = typeof FunctionSchema.infer

export const ListOfFunctionSchema = type(FunctionSchema)
  .array()
  .configure({ ref: '__listOfFunction' })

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
}).configure({ ref: 'CreateFunctionDefinitionVersionResponse' })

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
}).configure({ ref: 'CreateGroupResponse' })

export type CreateGroupResponse = typeof CreateGroupResponseSchema.infer

export const CreateGroupCertificateAuthorityResponseSchema = type({
  'GroupCertificateAuthorityArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the group certificate authority.'),
  ),
}).configure({ ref: 'CreateGroupCertificateAuthorityResponse' })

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
}).configure({ ref: 'CreateGroupVersionResponse' })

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
}).configure({ ref: 'CreateLoggerDefinitionResponse' })

export type CreateLoggerDefinitionResponse = typeof CreateLoggerDefinitionResponseSchema.infer

export const LoggerComponentSchema = type("'GreengrassSystem' | 'Lambda'").configure({
  ref: 'LoggerComponent',
})

export type LoggerComponent = typeof LoggerComponentSchema.infer

export const LoggerLevelSchema = type("'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL'").configure({
  ref: 'LoggerLevel',
})

export type LoggerLevel = typeof LoggerLevelSchema.infer

export const LoggerTypeSchema = type("'FileSystem' | 'AWSCloudWatch'").configure({
  ref: 'LoggerType',
})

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
})
  .describe('Information about a logger')
  .configure({ ref: 'Logger' })

export type Logger = typeof LoggerSchema.infer

export const ListOfLoggerSchema = type(LoggerSchema).array().configure({ ref: '__listOfLogger' })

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
}).configure({ ref: 'CreateLoggerDefinitionVersionResponse' })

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
}).configure({ ref: 'CreateResourceDefinitionResponse' })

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
})
  .describe('Group owner related settings for local resources.')
  .configure({ ref: 'GroupOwnerSetting' })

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
})
  .describe('Attributes that define a local device resource.')
  .configure({ ref: 'LocalDeviceResourceData' })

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
})
  .describe('Attributes that define a local volume resource.')
  .configure({ ref: 'LocalVolumeResourceData' })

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
})
  .describe('The owner setting for downloaded machine learning resources.')
  .configure({ ref: 'ResourceDownloadOwnerSetting' })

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
})
  .describe('Attributes that define an Amazon S3 machine learning resource.')
  .configure({ ref: 'S3MachineLearningModelResourceData' })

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
})
  .describe('Attributes that define an Amazon SageMaker machine learning resource.')
  .configure({ ref: 'SageMakerMachineLearningModelResourceData' })

export type SageMakerMachineLearningModelResourceData =
  typeof SageMakerMachineLearningModelResourceDataSchema.infer

export const ListOfStringSchema = type(StringSchema).array().configure({ ref: '__listOf__string' })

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
})
  .describe(
    'Attributes that define a secret resource, which references a secret from AWS Secrets Manager. AWS IoT Greengrass stores a local, encrypted copy of the secret on the Greengrass core, where it can be securely accessed by connectors and Lambda functions.',
  )
  .configure({ ref: 'SecretsManagerSecretResourceData' })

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
})
  .describe(
    "A container for resource data. The container takes only one of the following supported resource data types: ''LocalDeviceResourceData'', ''LocalVolumeResourceData'', ''SageMakerMachineLearningModelResourceData'', ''S3MachineLearningModelResourceData'', ''SecretsManagerSecretResourceData''.",
  )
  .configure({ ref: 'ResourceDataContainer' })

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
})
  .describe('Information about a resource.')
  .configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const ListOfResourceSchema = type(ResourceSchema)
  .array()
  .configure({ ref: '__listOfResource' })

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
}).configure({ ref: 'CreateResourceDefinitionVersionResponse' })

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
}).configure({ ref: 'CreateSoftwareUpdateJobResponse' })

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
}).configure({ ref: 'CreateSubscriptionDefinitionResponse' })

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
})
  .describe('Information about a subscription.')
  .configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const ListOfSubscriptionSchema = type(SubscriptionSchema)
  .array()
  .configure({ ref: '__listOfSubscription' })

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
}).configure({ ref: 'CreateSubscriptionDefinitionVersionResponse' })

export type CreateSubscriptionDefinitionVersionResponse =
  typeof CreateSubscriptionDefinitionVersionResponseSchema.infer

export const DeleteConnectorDefinitionResponseSchema = type({}).configure({
  ref: 'DeleteConnectorDefinitionResponse',
})

export type DeleteConnectorDefinitionResponse = typeof DeleteConnectorDefinitionResponseSchema.infer

export const DeleteCoreDefinitionResponseSchema = type({}).configure({
  ref: 'DeleteCoreDefinitionResponse',
})

export type DeleteCoreDefinitionResponse = typeof DeleteCoreDefinitionResponseSchema.infer

export const DeleteDeviceDefinitionResponseSchema = type({}).configure({
  ref: 'DeleteDeviceDefinitionResponse',
})

export type DeleteDeviceDefinitionResponse = typeof DeleteDeviceDefinitionResponseSchema.infer

export const DeleteFunctionDefinitionResponseSchema = type({}).configure({
  ref: 'DeleteFunctionDefinitionResponse',
})

export type DeleteFunctionDefinitionResponse = typeof DeleteFunctionDefinitionResponseSchema.infer

export const DeleteGroupResponseSchema = type({}).configure({ ref: 'DeleteGroupResponse' })

export type DeleteGroupResponse = typeof DeleteGroupResponseSchema.infer

export const DeleteLoggerDefinitionResponseSchema = type({}).configure({
  ref: 'DeleteLoggerDefinitionResponse',
})

export type DeleteLoggerDefinitionResponse = typeof DeleteLoggerDefinitionResponseSchema.infer

export const DeleteResourceDefinitionResponseSchema = type({}).configure({
  ref: 'DeleteResourceDefinitionResponse',
})

export type DeleteResourceDefinitionResponse = typeof DeleteResourceDefinitionResponseSchema.infer

export const DeleteSubscriptionDefinitionResponseSchema = type({}).configure({
  ref: 'DeleteSubscriptionDefinitionResponse',
})

export type DeleteSubscriptionDefinitionResponse =
  typeof DeleteSubscriptionDefinitionResponseSchema.infer

export const DisassociateRoleFromGroupResponseSchema = type({
  'DisassociatedAt?': type(StringSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the role was disassociated from the group.',
    ),
  ),
}).configure({ ref: 'DisassociateRoleFromGroupResponse' })

export type DisassociateRoleFromGroupResponse = typeof DisassociateRoleFromGroupResponseSchema.infer

export const DisassociateServiceRoleFromAccountResponseSchema = type({
  'DisassociatedAt?': type(StringSchema).and(
    type('unknown').describe('The time when the service role was disassociated from the account.'),
  ),
}).configure({ ref: 'DisassociateServiceRoleFromAccountResponse' })

export type DisassociateServiceRoleFromAccountResponse =
  typeof DisassociateServiceRoleFromAccountResponseSchema.infer

export const GetAssociatedRoleResponseSchema = type({
  'AssociatedAt?': type(StringSchema).and(
    type('unknown').describe('The time when the role was associated with the group.'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the role that is associated with the group.'),
  ),
}).configure({ ref: 'GetAssociatedRoleResponse' })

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
})
  .describe('Relevant metrics on input records processed during bulk deployment.')
  .configure({ ref: 'BulkDeploymentMetrics' })

export type BulkDeploymentMetrics = typeof BulkDeploymentMetricsSchema.infer

export const BulkDeploymentStatusSchema = type(
  "'Initializing' | 'Running' | 'Completed' | 'Stopping' | 'Stopped' | 'Failed'",
)
  .describe('The current status of the bulk deployment.')
  .configure({ ref: 'BulkDeploymentStatus' })

export type BulkDeploymentStatus = typeof BulkDeploymentStatusSchema.infer

export const ErrorDetailSchema = type({
  'DetailedErrorCode?': type(StringSchema).and(type('unknown').describe('A detailed error code.')),
  'DetailedErrorMessage?': type(StringSchema).and(
    type('unknown').describe('A detailed error message.'),
  ),
})
  .describe('Details about the error.')
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorDetailsSchema = type(ErrorDetailSchema)
  .array()
  .describe('A list of error details.')
  .configure({ ref: 'ErrorDetails' })

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const TagsSchema = type({ '[string]': StringSchema })
  .describe('The key-value pair for the resource tag.')
  .configure({ ref: 'Tags' })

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
}).configure({ ref: 'GetBulkDeploymentStatusResponse' })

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
})
  .describe("Information about a Greengrass core's connectivity.")
  .configure({ ref: 'ConnectivityInfo' })

export type ConnectivityInfo = typeof ConnectivityInfoSchema.infer

export const ListOfConnectivityInfoSchema = type(ConnectivityInfoSchema)
  .array()
  .configure({ ref: '__listOfConnectivityInfo' })

export type ListOfConnectivityInfo = typeof ListOfConnectivityInfoSchema.infer

export const GetConnectivityInfoResponseSchema = type({
  'ConnectivityInfo?': type(ListOfConnectivityInfoSchema).and(
    type('unknown').describe('Connectivity info list.'),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('A message about the connectivity info request.'),
  ),
}).configure({ ref: 'GetConnectivityInfoResponse' })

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
}).configure({ ref: 'GetConnectorDefinitionResponse' })

export type GetConnectorDefinitionResponse = typeof GetConnectorDefinitionResponseSchema.infer

export const ConnectorDefinitionVersionSchema = type({
  'Connectors?': type(ListOfConnectorSchema).and(
    type('unknown').describe(
      'A list of references to connectors in this version, with their corresponding configuration settings.',
    ),
  ),
})
  .describe(
    'Information about the connector definition version, which is a container for connectors.',
  )
  .configure({ ref: 'ConnectorDefinitionVersion' })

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
}).configure({ ref: 'GetConnectorDefinitionVersionResponse' })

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
}).configure({ ref: 'GetCoreDefinitionResponse' })

export type GetCoreDefinitionResponse = typeof GetCoreDefinitionResponseSchema.infer

export const CoreDefinitionVersionSchema = type({
  'Cores?': type(ListOfCoreSchema).and(
    type('unknown').describe('A list of cores in the core definition version.'),
  ),
})
  .describe('Information about a core definition version.')
  .configure({ ref: 'CoreDefinitionVersion' })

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
}).configure({ ref: 'GetCoreDefinitionVersionResponse' })

export type GetCoreDefinitionVersionResponse = typeof GetCoreDefinitionVersionResponseSchema.infer

export const DeploymentTypeSchema = type(
  "'NewDeployment' | 'Redeployment' | 'ResetDeployment' | 'ForceResetDeployment'",
)
  .describe(
    "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
  )
  .configure({ ref: 'DeploymentType' })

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
}).configure({ ref: 'GetDeploymentStatusResponse' })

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
}).configure({ ref: 'GetDeviceDefinitionResponse' })

export type GetDeviceDefinitionResponse = typeof GetDeviceDefinitionResponseSchema.infer

export const DeviceDefinitionVersionSchema = type({
  'Devices?': type(ListOfDeviceSchema).and(
    type('unknown').describe('A list of devices in the definition version.'),
  ),
})
  .describe('Information about a device definition version.')
  .configure({ ref: 'DeviceDefinitionVersion' })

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
}).configure({ ref: 'GetDeviceDefinitionVersionResponse' })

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
}).configure({ ref: 'GetFunctionDefinitionResponse' })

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
})
  .describe('Information about a function definition version.')
  .configure({ ref: 'FunctionDefinitionVersion' })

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
}).configure({ ref: 'GetFunctionDefinitionVersionResponse' })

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
}).configure({ ref: 'GetGroupResponse' })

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
}).configure({ ref: 'GetGroupCertificateAuthorityResponse' })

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
}).configure({ ref: 'GetGroupCertificateConfigurationResponse' })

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
})
  .describe('Information about a group version.')
  .configure({ ref: 'GroupVersion' })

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
}).configure({ ref: 'GetGroupVersionResponse' })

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
}).configure({ ref: 'GetLoggerDefinitionResponse' })

export type GetLoggerDefinitionResponse = typeof GetLoggerDefinitionResponseSchema.infer

export const LoggerDefinitionVersionSchema = type({
  'Loggers?': type(ListOfLoggerSchema).and(type('unknown').describe('A list of loggers.')),
})
  .describe('Information about a logger definition version.')
  .configure({ ref: 'LoggerDefinitionVersion' })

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
}).configure({ ref: 'GetLoggerDefinitionVersionResponse' })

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
}).configure({ ref: 'GetResourceDefinitionResponse' })

export type GetResourceDefinitionResponse = typeof GetResourceDefinitionResponseSchema.infer

export const ResourceDefinitionVersionSchema = type({
  'Resources?': type(ListOfResourceSchema).and(type('unknown').describe('A list of resources.')),
})
  .describe('Information about a resource definition version.')
  .configure({ ref: 'ResourceDefinitionVersion' })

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
}).configure({ ref: 'GetResourceDefinitionVersionResponse' })

export type GetResourceDefinitionVersionResponse =
  typeof GetResourceDefinitionVersionResponseSchema.infer

export const GetServiceRoleForAccountResponseSchema = type({
  'AssociatedAt?': type(StringSchema).and(
    type('unknown').describe('The time when the service role was associated with the account.'),
  ),
  'RoleArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the role which is associated with the account.'),
  ),
}).configure({ ref: 'GetServiceRoleForAccountResponse' })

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
}).configure({ ref: 'GetSubscriptionDefinitionResponse' })

export type GetSubscriptionDefinitionResponse = typeof GetSubscriptionDefinitionResponseSchema.infer

export const SubscriptionDefinitionVersionSchema = type({
  'Subscriptions?': type(ListOfSubscriptionSchema).and(
    type('unknown').describe('A list of subscriptions.'),
  ),
})
  .describe('Information about a subscription definition version.')
  .configure({ ref: 'SubscriptionDefinitionVersion' })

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
}).configure({ ref: 'GetSubscriptionDefinitionVersionResponse' })

export type GetSubscriptionDefinitionVersionResponse =
  typeof GetSubscriptionDefinitionVersionResponseSchema.infer

export const ConfigurationSyncStatusSchema = type("'InSync' | 'OutOfSync'").configure({
  ref: 'ConfigurationSyncStatus',
})

export type ConfigurationSyncStatus = typeof ConfigurationSyncStatusSchema.infer

export const TelemetrySchema = type("'On' | 'Off'").configure({ ref: 'Telemetry' })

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
})
  .describe('Configuration settings for running telemetry.')
  .configure({ ref: 'TelemetryConfiguration' })

export type TelemetryConfiguration = typeof TelemetryConfigurationSchema.infer

export const RuntimeConfigurationSchema = type({
  'TelemetryConfiguration?': type(TelemetryConfigurationSchema).and(
    type('unknown').describe('Configuration for telemetry service.'),
  ),
})
  .describe('Runtime configuration for a thing.')
  .configure({ ref: 'RuntimeConfiguration' })

export type RuntimeConfiguration = typeof RuntimeConfigurationSchema.infer

export const GetThingRuntimeConfigurationResponseSchema = type({
  'RuntimeConfiguration?': type(RuntimeConfigurationSchema).and(
    type('unknown').describe('Runtime configuration for a thing.'),
  ),
}).configure({ ref: 'GetThingRuntimeConfigurationResponse' })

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
})
  .describe('Information about an individual group deployment in a bulk deployment operation.')
  .configure({ ref: 'BulkDeploymentResult' })

export type BulkDeploymentResult = typeof BulkDeploymentResultSchema.infer

export const BulkDeploymentResultsSchema = type(BulkDeploymentResultSchema)
  .array()
  .configure({ ref: 'BulkDeploymentResults' })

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
}).configure({ ref: 'ListBulkDeploymentDetailedReportsResponse' })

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
})
  .describe(
    'Information about a bulk deployment. You cannot start a new bulk deployment while another one is still running or in a non-terminal state.',
  )
  .configure({ ref: 'BulkDeployment' })

export type BulkDeployment = typeof BulkDeploymentSchema.infer

export const BulkDeploymentsSchema = type(BulkDeploymentSchema)
  .array()
  .configure({ ref: 'BulkDeployments' })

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
}).configure({ ref: 'ListBulkDeploymentsResponse' })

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
})
  .describe('Information about a version.')
  .configure({ ref: 'VersionInformation' })

export type VersionInformation = typeof VersionInformationSchema.infer

export const ListOfVersionInformationSchema = type(VersionInformationSchema)
  .array()
  .configure({ ref: '__listOfVersionInformation' })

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
}).configure({ ref: 'ListConnectorDefinitionVersionsResponse' })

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
})
  .describe('Information about a definition.')
  .configure({ ref: 'DefinitionInformation' })

export type DefinitionInformation = typeof DefinitionInformationSchema.infer

export const ListOfDefinitionInformationSchema = type(DefinitionInformationSchema)
  .array()
  .configure({ ref: '__listOfDefinitionInformation' })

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
}).configure({ ref: 'ListConnectorDefinitionsResponse' })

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
}).configure({ ref: 'ListCoreDefinitionVersionsResponse' })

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
}).configure({ ref: 'ListCoreDefinitionsResponse' })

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
})
  .describe('Information about a deployment.')
  .configure({ ref: 'Deployment' })

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentsSchema = type(DeploymentSchema).array().configure({ ref: 'Deployments' })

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
}).configure({ ref: 'ListDeploymentsResponse' })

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
}).configure({ ref: 'ListDeviceDefinitionVersionsResponse' })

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
}).configure({ ref: 'ListDeviceDefinitionsResponse' })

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
}).configure({ ref: 'ListFunctionDefinitionVersionsResponse' })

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
}).configure({ ref: 'ListFunctionDefinitionsResponse' })

export type ListFunctionDefinitionsResponse = typeof ListFunctionDefinitionsResponseSchema.infer

export const GroupCertificateAuthorityPropertiesSchema = type({
  'GroupCertificateAuthorityArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the certificate authority for the group.'),
  ),
  'GroupCertificateAuthorityId?': type(StringSchema).and(
    type('unknown').describe('The ID of the certificate authority for the group.'),
  ),
})
  .describe('Information about a certificate authority for a group.')
  .configure({ ref: 'GroupCertificateAuthorityProperties' })

export type GroupCertificateAuthorityProperties =
  typeof GroupCertificateAuthorityPropertiesSchema.infer

export const ListOfGroupCertificateAuthorityPropertiesSchema = type(
  GroupCertificateAuthorityPropertiesSchema,
)
  .array()
  .configure({ ref: '__listOfGroupCertificateAuthorityProperties' })

export type ListOfGroupCertificateAuthorityProperties =
  typeof ListOfGroupCertificateAuthorityPropertiesSchema.infer

export const ListGroupCertificateAuthoritiesResponseSchema = type({
  'GroupCertificateAuthorities?': type(ListOfGroupCertificateAuthorityPropertiesSchema).and(
    type('unknown').describe('A list of certificate authorities associated with the group.'),
  ),
}).configure({ ref: 'ListGroupCertificateAuthoritiesResponse' })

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
}).configure({ ref: 'ListGroupVersionsResponse' })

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
})
  .describe('Information about a group.')
  .configure({ ref: 'GroupInformation' })

export type GroupInformation = typeof GroupInformationSchema.infer

export const ListOfGroupInformationSchema = type(GroupInformationSchema)
  .array()
  .configure({ ref: '__listOfGroupInformation' })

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
}).configure({ ref: 'ListGroupsResponse' })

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
}).configure({ ref: 'ListLoggerDefinitionVersionsResponse' })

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
}).configure({ ref: 'ListLoggerDefinitionsResponse' })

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
}).configure({ ref: 'ListResourceDefinitionVersionsResponse' })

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
}).configure({ ref: 'ListResourceDefinitionsResponse' })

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
}).configure({ ref: 'ListSubscriptionDefinitionVersionsResponse' })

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
}).configure({ ref: 'ListSubscriptionDefinitionsResponse' })

export type ListSubscriptionDefinitionsResponse =
  typeof ListSubscriptionDefinitionsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({ 'tags?': TagsSchema }).configure({
  ref: 'ListTagsForResourceResponse',
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ResetDeploymentsResponseSchema = type({
  'DeploymentArn?': type(StringSchema).and(type('unknown').describe('The ARN of the deployment.')),
  'DeploymentId?': type(StringSchema).and(type('unknown').describe('The ID of the deployment.')),
}).configure({ ref: 'ResetDeploymentsResponse' })

export type ResetDeploymentsResponse = typeof ResetDeploymentsResponseSchema.infer

export const StartBulkDeploymentResponseSchema = type({
  'BulkDeploymentArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the bulk deployment.'),
  ),
  'BulkDeploymentId?': type(StringSchema).and(
    type('unknown').describe('The ID of the bulk deployment.'),
  ),
}).configure({ ref: 'StartBulkDeploymentResponse' })

export type StartBulkDeploymentResponse = typeof StartBulkDeploymentResponseSchema.infer

export const StopBulkDeploymentResponseSchema = type({}).configure({
  ref: 'StopBulkDeploymentResponse',
})

export type StopBulkDeploymentResponse = typeof StopBulkDeploymentResponseSchema.infer

export const UpdateConnectivityInfoResponseSchema = type({
  'Message?': type(StringSchema).and(
    type('unknown').describe('A message about the connectivity info update request.'),
  ),
  'Version?': type(StringSchema).and(
    type('unknown').describe('The new version of the connectivity info.'),
  ),
}).configure({ ref: 'UpdateConnectivityInfoResponse' })

export type UpdateConnectivityInfoResponse = typeof UpdateConnectivityInfoResponseSchema.infer

export const UpdateConnectorDefinitionResponseSchema = type({}).configure({
  ref: 'UpdateConnectorDefinitionResponse',
})

export type UpdateConnectorDefinitionResponse = typeof UpdateConnectorDefinitionResponseSchema.infer

export const UpdateCoreDefinitionResponseSchema = type({}).configure({
  ref: 'UpdateCoreDefinitionResponse',
})

export type UpdateCoreDefinitionResponse = typeof UpdateCoreDefinitionResponseSchema.infer

export const UpdateDeviceDefinitionResponseSchema = type({}).configure({
  ref: 'UpdateDeviceDefinitionResponse',
})

export type UpdateDeviceDefinitionResponse = typeof UpdateDeviceDefinitionResponseSchema.infer

export const UpdateFunctionDefinitionResponseSchema = type({}).configure({
  ref: 'UpdateFunctionDefinitionResponse',
})

export type UpdateFunctionDefinitionResponse = typeof UpdateFunctionDefinitionResponseSchema.infer

export const UpdateGroupResponseSchema = type({}).configure({ ref: 'UpdateGroupResponse' })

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
}).configure({ ref: 'UpdateGroupCertificateConfigurationResponse' })

export type UpdateGroupCertificateConfigurationResponse =
  typeof UpdateGroupCertificateConfigurationResponseSchema.infer

export const UpdateLoggerDefinitionResponseSchema = type({}).configure({
  ref: 'UpdateLoggerDefinitionResponse',
})

export type UpdateLoggerDefinitionResponse = typeof UpdateLoggerDefinitionResponseSchema.infer

export const UpdateResourceDefinitionResponseSchema = type({}).configure({
  ref: 'UpdateResourceDefinitionResponse',
})

export type UpdateResourceDefinitionResponse = typeof UpdateResourceDefinitionResponseSchema.infer

export const UpdateSubscriptionDefinitionResponseSchema = type({}).configure({
  ref: 'UpdateSubscriptionDefinitionResponse',
})

export type UpdateSubscriptionDefinitionResponse =
  typeof UpdateSubscriptionDefinitionResponseSchema.infer

export const UpdateThingRuntimeConfigurationResponseSchema = type({}).configure({
  ref: 'UpdateThingRuntimeConfigurationResponse',
})

export type UpdateThingRuntimeConfigurationResponse =
  typeof UpdateThingRuntimeConfigurationResponseSchema.infer

export const AssociateRoleToGroupRequestSchema = type({
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
    ),
  ),
}).configure({ ref: 'AssociateRoleToGroupRequest' })

export type AssociateRoleToGroupRequest = typeof AssociateRoleToGroupRequestSchema.infer

export const AssociateServiceRoleToAccountRequestSchema = type({
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the service role you wish to associate with your account.',
    ),
  ),
}).configure({ ref: 'AssociateServiceRoleToAccountRequest' })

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
}).configure({ ref: 'CreateConnectorDefinitionRequest' })

export type CreateConnectorDefinitionRequest = typeof CreateConnectorDefinitionRequestSchema.infer

export const CreateConnectorDefinitionVersionRequestSchema = type({
  'Connectors?': type(ListOfConnectorSchema).and(
    type('unknown').describe(
      'A list of references to connectors in this version, with their corresponding configuration settings.',
    ),
  ),
}).configure({ ref: 'CreateConnectorDefinitionVersionRequest' })

export type CreateConnectorDefinitionVersionRequest =
  typeof CreateConnectorDefinitionVersionRequestSchema.infer

export const CreateCoreDefinitionRequestSchema = type({
  'InitialVersion?': type(CoreDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the core definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the core definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
})
  .describe('Information needed to create a core definition.')
  .configure({ ref: 'CreateCoreDefinitionRequest' })

export type CreateCoreDefinitionRequest = typeof CreateCoreDefinitionRequestSchema.infer

export const CreateCoreDefinitionVersionRequestSchema = type({
  'Cores?': type(ListOfCoreSchema).and(
    type('unknown').describe('A list of cores in the core definition version.'),
  ),
}).configure({ ref: 'CreateCoreDefinitionVersionRequest' })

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
}).configure({ ref: 'CreateDeploymentRequest' })

export type CreateDeploymentRequest = typeof CreateDeploymentRequestSchema.infer

export const CreateDeviceDefinitionRequestSchema = type({
  'InitialVersion?': type(DeviceDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the device definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the device definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
}).configure({ ref: 'CreateDeviceDefinitionRequest' })

export type CreateDeviceDefinitionRequest = typeof CreateDeviceDefinitionRequestSchema.infer

export const CreateDeviceDefinitionVersionRequestSchema = type({
  'Devices?': type(ListOfDeviceSchema).and(
    type('unknown').describe('A list of devices in the definition version.'),
  ),
}).configure({ ref: 'CreateDeviceDefinitionVersionRequest' })

export type CreateDeviceDefinitionVersionRequest =
  typeof CreateDeviceDefinitionVersionRequestSchema.infer

export const CreateFunctionDefinitionRequestSchema = type({
  'InitialVersion?': type(FunctionDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the function definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the function definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
}).configure({ ref: 'CreateFunctionDefinitionRequest' })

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
})
  .describe('Information needed to create a function definition version.')
  .configure({ ref: 'CreateFunctionDefinitionVersionRequest' })

export type CreateFunctionDefinitionVersionRequest =
  typeof CreateFunctionDefinitionVersionRequestSchema.infer

export const CreateGroupCertificateAuthorityRequestSchema = type({}).configure({
  ref: 'CreateGroupCertificateAuthorityRequest',
})

export type CreateGroupCertificateAuthorityRequest =
  typeof CreateGroupCertificateAuthorityRequestSchema.infer

export const CreateGroupRequestSchema = type({
  'InitialVersion?': type(GroupVersionSchema).and(
    type('unknown').describe('Information about the initial version of the group.'),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the group.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
}).configure({ ref: 'CreateGroupRequest' })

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
}).configure({ ref: 'CreateGroupVersionRequest' })

export type CreateGroupVersionRequest = typeof CreateGroupVersionRequestSchema.infer

export const CreateLoggerDefinitionRequestSchema = type({
  'InitialVersion?': type(LoggerDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the logger definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the logger definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
}).configure({ ref: 'CreateLoggerDefinitionRequest' })

export type CreateLoggerDefinitionRequest = typeof CreateLoggerDefinitionRequestSchema.infer

export const CreateLoggerDefinitionVersionRequestSchema = type({
  'Loggers?': type(ListOfLoggerSchema).and(type('unknown').describe('A list of loggers.')),
}).configure({ ref: 'CreateLoggerDefinitionVersionRequest' })

export type CreateLoggerDefinitionVersionRequest =
  typeof CreateLoggerDefinitionVersionRequestSchema.infer

export const CreateResourceDefinitionRequestSchema = type({
  'InitialVersion?': type(ResourceDefinitionVersionSchema).and(
    type('unknown').describe('Information about the initial version of the resource definition.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the resource definition.')),
  'tags?': type(TagsSchema).and(type('unknown').describe('Tag(s) to add to the new resource.')),
}).configure({ ref: 'CreateResourceDefinitionRequest' })

export type CreateResourceDefinitionRequest = typeof CreateResourceDefinitionRequestSchema.infer

export const CreateResourceDefinitionVersionRequestSchema = type({
  'Resources?': type(ListOfResourceSchema).and(type('unknown').describe('A list of resources.')),
}).configure({ ref: 'CreateResourceDefinitionVersionRequest' })

export type CreateResourceDefinitionVersionRequest =
  typeof CreateResourceDefinitionVersionRequestSchema.infer

export const S3UrlSignerRoleSchema = type('string')
  .describe(
    'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
  )
  .configure({ ref: 'S3UrlSignerRole' })

export type S3UrlSignerRole = typeof S3UrlSignerRoleSchema.infer

export const SoftwareToUpdateSchema = type("'core' | 'ota_agent'")
  .describe('The piece of software on the Greengrass core that will be updated.')
  .configure({ ref: 'SoftwareToUpdate' })

export type SoftwareToUpdate = typeof SoftwareToUpdateSchema.infer

export const UpdateAgentLogLevelSchema = type(
  "'NONE' | 'TRACE' | 'DEBUG' | 'VERBOSE' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL'",
)
  .describe(
    'The minimum level of log statements that should be logged by the OTA Agent during an update.',
  )
  .configure({ ref: 'UpdateAgentLogLevel' })

export type UpdateAgentLogLevel = typeof UpdateAgentLogLevelSchema.infer

export const UpdateTargetsSchema = type(StringSchema)
  .array()
  .describe(
    'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
  )
  .configure({ ref: 'UpdateTargets' })

export type UpdateTargets = typeof UpdateTargetsSchema.infer

export const UpdateTargetsArchitectureSchema = type("'armv6l' | 'armv7l' | 'x86_64' | 'aarch64'")
  .describe('The architecture of the cores which are the targets of an update.')
  .configure({ ref: 'UpdateTargetsArchitecture' })

export type UpdateTargetsArchitecture = typeof UpdateTargetsArchitectureSchema.infer

export const UpdateTargetsOperatingSystemSchema = type(
  "'ubuntu' | 'raspbian' | 'amazon_linux' | 'openwrt'",
)
  .describe('The operating system of the cores which are the targets of an update.')
  .configure({ ref: 'UpdateTargetsOperatingSystem' })

export type UpdateTargetsOperatingSystem = typeof UpdateTargetsOperatingSystemSchema.infer

export const CreateSoftwareUpdateJobRequestSchema = type({
  S3UrlSignerRole: S3UrlSignerRoleSchema,
  SoftwareToUpdate: SoftwareToUpdateSchema,
  'UpdateAgentLogLevel?': UpdateAgentLogLevelSchema,
  UpdateTargets: UpdateTargetsSchema,
  UpdateTargetsArchitecture: UpdateTargetsArchitectureSchema,
  UpdateTargetsOperatingSystem: UpdateTargetsOperatingSystemSchema,
}).configure({ ref: 'CreateSoftwareUpdateJobRequest' })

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
}).configure({ ref: 'CreateSubscriptionDefinitionRequest' })

export type CreateSubscriptionDefinitionRequest =
  typeof CreateSubscriptionDefinitionRequestSchema.infer

export const CreateSubscriptionDefinitionVersionRequestSchema = type({
  'Subscriptions?': type(ListOfSubscriptionSchema).and(
    type('unknown').describe('A list of subscriptions.'),
  ),
}).configure({ ref: 'CreateSubscriptionDefinitionVersionRequest' })

export type CreateSubscriptionDefinitionVersionRequest =
  typeof CreateSubscriptionDefinitionVersionRequestSchema.infer

export const DeleteConnectorDefinitionRequestSchema = type({}).configure({
  ref: 'DeleteConnectorDefinitionRequest',
})

export type DeleteConnectorDefinitionRequest = typeof DeleteConnectorDefinitionRequestSchema.infer

export const DeleteCoreDefinitionRequestSchema = type({}).configure({
  ref: 'DeleteCoreDefinitionRequest',
})

export type DeleteCoreDefinitionRequest = typeof DeleteCoreDefinitionRequestSchema.infer

export const DeleteDeviceDefinitionRequestSchema = type({}).configure({
  ref: 'DeleteDeviceDefinitionRequest',
})

export type DeleteDeviceDefinitionRequest = typeof DeleteDeviceDefinitionRequestSchema.infer

export const DeleteFunctionDefinitionRequestSchema = type({}).configure({
  ref: 'DeleteFunctionDefinitionRequest',
})

export type DeleteFunctionDefinitionRequest = typeof DeleteFunctionDefinitionRequestSchema.infer

export const DeleteGroupRequestSchema = type({}).configure({ ref: 'DeleteGroupRequest' })

export type DeleteGroupRequest = typeof DeleteGroupRequestSchema.infer

export const DeleteLoggerDefinitionRequestSchema = type({}).configure({
  ref: 'DeleteLoggerDefinitionRequest',
})

export type DeleteLoggerDefinitionRequest = typeof DeleteLoggerDefinitionRequestSchema.infer

export const DeleteResourceDefinitionRequestSchema = type({}).configure({
  ref: 'DeleteResourceDefinitionRequest',
})

export type DeleteResourceDefinitionRequest = typeof DeleteResourceDefinitionRequestSchema.infer

export const DeleteSubscriptionDefinitionRequestSchema = type({}).configure({
  ref: 'DeleteSubscriptionDefinitionRequest',
})

export type DeleteSubscriptionDefinitionRequest =
  typeof DeleteSubscriptionDefinitionRequestSchema.infer

export const DisassociateRoleFromGroupRequestSchema = type({}).configure({
  ref: 'DisassociateRoleFromGroupRequest',
})

export type DisassociateRoleFromGroupRequest = typeof DisassociateRoleFromGroupRequestSchema.infer

export const DisassociateServiceRoleFromAccountRequestSchema = type({}).configure({
  ref: 'DisassociateServiceRoleFromAccountRequest',
})

export type DisassociateServiceRoleFromAccountRequest =
  typeof DisassociateServiceRoleFromAccountRequestSchema.infer

export const GetAssociatedRoleRequestSchema = type({}).configure({
  ref: 'GetAssociatedRoleRequest',
})

export type GetAssociatedRoleRequest = typeof GetAssociatedRoleRequestSchema.infer

export const GetBulkDeploymentStatusRequestSchema = type({}).configure({
  ref: 'GetBulkDeploymentStatusRequest',
})

export type GetBulkDeploymentStatusRequest = typeof GetBulkDeploymentStatusRequestSchema.infer

export const GetConnectivityInfoRequestSchema = type({}).configure({
  ref: 'GetConnectivityInfoRequest',
})

export type GetConnectivityInfoRequest = typeof GetConnectivityInfoRequestSchema.infer

export const GetConnectorDefinitionRequestSchema = type({}).configure({
  ref: 'GetConnectorDefinitionRequest',
})

export type GetConnectorDefinitionRequest = typeof GetConnectorDefinitionRequestSchema.infer

export const GetConnectorDefinitionVersionRequestSchema = type({}).configure({
  ref: 'GetConnectorDefinitionVersionRequest',
})

export type GetConnectorDefinitionVersionRequest =
  typeof GetConnectorDefinitionVersionRequestSchema.infer

export const GetCoreDefinitionRequestSchema = type({}).configure({
  ref: 'GetCoreDefinitionRequest',
})

export type GetCoreDefinitionRequest = typeof GetCoreDefinitionRequestSchema.infer

export const GetCoreDefinitionVersionRequestSchema = type({}).configure({
  ref: 'GetCoreDefinitionVersionRequest',
})

export type GetCoreDefinitionVersionRequest = typeof GetCoreDefinitionVersionRequestSchema.infer

export const GetDeploymentStatusRequestSchema = type({}).configure({
  ref: 'GetDeploymentStatusRequest',
})

export type GetDeploymentStatusRequest = typeof GetDeploymentStatusRequestSchema.infer

export const GetDeviceDefinitionRequestSchema = type({}).configure({
  ref: 'GetDeviceDefinitionRequest',
})

export type GetDeviceDefinitionRequest = typeof GetDeviceDefinitionRequestSchema.infer

export const GetDeviceDefinitionVersionRequestSchema = type({}).configure({
  ref: 'GetDeviceDefinitionVersionRequest',
})

export type GetDeviceDefinitionVersionRequest = typeof GetDeviceDefinitionVersionRequestSchema.infer

export const GetFunctionDefinitionRequestSchema = type({}).configure({
  ref: 'GetFunctionDefinitionRequest',
})

export type GetFunctionDefinitionRequest = typeof GetFunctionDefinitionRequestSchema.infer

export const GetFunctionDefinitionVersionRequestSchema = type({}).configure({
  ref: 'GetFunctionDefinitionVersionRequest',
})

export type GetFunctionDefinitionVersionRequest =
  typeof GetFunctionDefinitionVersionRequestSchema.infer

export const GetGroupCertificateAuthorityRequestSchema = type({}).configure({
  ref: 'GetGroupCertificateAuthorityRequest',
})

export type GetGroupCertificateAuthorityRequest =
  typeof GetGroupCertificateAuthorityRequestSchema.infer

export const GetGroupCertificateConfigurationRequestSchema = type({}).configure({
  ref: 'GetGroupCertificateConfigurationRequest',
})

export type GetGroupCertificateConfigurationRequest =
  typeof GetGroupCertificateConfigurationRequestSchema.infer

export const GetGroupRequestSchema = type({}).configure({ ref: 'GetGroupRequest' })

export type GetGroupRequest = typeof GetGroupRequestSchema.infer

export const GetGroupVersionRequestSchema = type({}).configure({ ref: 'GetGroupVersionRequest' })

export type GetGroupVersionRequest = typeof GetGroupVersionRequestSchema.infer

export const GetLoggerDefinitionRequestSchema = type({}).configure({
  ref: 'GetLoggerDefinitionRequest',
})

export type GetLoggerDefinitionRequest = typeof GetLoggerDefinitionRequestSchema.infer

export const GetLoggerDefinitionVersionRequestSchema = type({}).configure({
  ref: 'GetLoggerDefinitionVersionRequest',
})

export type GetLoggerDefinitionVersionRequest = typeof GetLoggerDefinitionVersionRequestSchema.infer

export const GetResourceDefinitionRequestSchema = type({}).configure({
  ref: 'GetResourceDefinitionRequest',
})

export type GetResourceDefinitionRequest = typeof GetResourceDefinitionRequestSchema.infer

export const GetResourceDefinitionVersionRequestSchema = type({}).configure({
  ref: 'GetResourceDefinitionVersionRequest',
})

export type GetResourceDefinitionVersionRequest =
  typeof GetResourceDefinitionVersionRequestSchema.infer

export const GetServiceRoleForAccountRequestSchema = type({}).configure({
  ref: 'GetServiceRoleForAccountRequest',
})

export type GetServiceRoleForAccountRequest = typeof GetServiceRoleForAccountRequestSchema.infer

export const GetSubscriptionDefinitionRequestSchema = type({}).configure({
  ref: 'GetSubscriptionDefinitionRequest',
})

export type GetSubscriptionDefinitionRequest = typeof GetSubscriptionDefinitionRequestSchema.infer

export const GetSubscriptionDefinitionVersionRequestSchema = type({}).configure({
  ref: 'GetSubscriptionDefinitionVersionRequest',
})

export type GetSubscriptionDefinitionVersionRequest =
  typeof GetSubscriptionDefinitionVersionRequestSchema.infer

export const GetThingRuntimeConfigurationRequestSchema = type({}).configure({
  ref: 'GetThingRuntimeConfigurationRequest',
})

export type GetThingRuntimeConfigurationRequest =
  typeof GetThingRuntimeConfigurationRequestSchema.infer

export const ListBulkDeploymentDetailedReportsRequestSchema = type({}).configure({
  ref: 'ListBulkDeploymentDetailedReportsRequest',
})

export type ListBulkDeploymentDetailedReportsRequest =
  typeof ListBulkDeploymentDetailedReportsRequestSchema.infer

export const ListBulkDeploymentsRequestSchema = type({}).configure({
  ref: 'ListBulkDeploymentsRequest',
})

export type ListBulkDeploymentsRequest = typeof ListBulkDeploymentsRequestSchema.infer

export const ListConnectorDefinitionVersionsRequestSchema = type({}).configure({
  ref: 'ListConnectorDefinitionVersionsRequest',
})

export type ListConnectorDefinitionVersionsRequest =
  typeof ListConnectorDefinitionVersionsRequestSchema.infer

export const ListConnectorDefinitionsRequestSchema = type({}).configure({
  ref: 'ListConnectorDefinitionsRequest',
})

export type ListConnectorDefinitionsRequest = typeof ListConnectorDefinitionsRequestSchema.infer

export const ListCoreDefinitionVersionsRequestSchema = type({}).configure({
  ref: 'ListCoreDefinitionVersionsRequest',
})

export type ListCoreDefinitionVersionsRequest = typeof ListCoreDefinitionVersionsRequestSchema.infer

export const ListCoreDefinitionsRequestSchema = type({}).configure({
  ref: 'ListCoreDefinitionsRequest',
})

export type ListCoreDefinitionsRequest = typeof ListCoreDefinitionsRequestSchema.infer

export const ListDeploymentsRequestSchema = type({}).configure({ ref: 'ListDeploymentsRequest' })

export type ListDeploymentsRequest = typeof ListDeploymentsRequestSchema.infer

export const ListDeviceDefinitionVersionsRequestSchema = type({}).configure({
  ref: 'ListDeviceDefinitionVersionsRequest',
})

export type ListDeviceDefinitionVersionsRequest =
  typeof ListDeviceDefinitionVersionsRequestSchema.infer

export const ListDeviceDefinitionsRequestSchema = type({}).configure({
  ref: 'ListDeviceDefinitionsRequest',
})

export type ListDeviceDefinitionsRequest = typeof ListDeviceDefinitionsRequestSchema.infer

export const ListFunctionDefinitionVersionsRequestSchema = type({}).configure({
  ref: 'ListFunctionDefinitionVersionsRequest',
})

export type ListFunctionDefinitionVersionsRequest =
  typeof ListFunctionDefinitionVersionsRequestSchema.infer

export const ListFunctionDefinitionsRequestSchema = type({}).configure({
  ref: 'ListFunctionDefinitionsRequest',
})

export type ListFunctionDefinitionsRequest = typeof ListFunctionDefinitionsRequestSchema.infer

export const ListGroupCertificateAuthoritiesRequestSchema = type({}).configure({
  ref: 'ListGroupCertificateAuthoritiesRequest',
})

export type ListGroupCertificateAuthoritiesRequest =
  typeof ListGroupCertificateAuthoritiesRequestSchema.infer

export const ListGroupVersionsRequestSchema = type({}).configure({
  ref: 'ListGroupVersionsRequest',
})

export type ListGroupVersionsRequest = typeof ListGroupVersionsRequestSchema.infer

export const ListGroupsRequestSchema = type({}).configure({ ref: 'ListGroupsRequest' })

export type ListGroupsRequest = typeof ListGroupsRequestSchema.infer

export const ListLoggerDefinitionVersionsRequestSchema = type({}).configure({
  ref: 'ListLoggerDefinitionVersionsRequest',
})

export type ListLoggerDefinitionVersionsRequest =
  typeof ListLoggerDefinitionVersionsRequestSchema.infer

export const ListLoggerDefinitionsRequestSchema = type({}).configure({
  ref: 'ListLoggerDefinitionsRequest',
})

export type ListLoggerDefinitionsRequest = typeof ListLoggerDefinitionsRequestSchema.infer

export const ListResourceDefinitionVersionsRequestSchema = type({}).configure({
  ref: 'ListResourceDefinitionVersionsRequest',
})

export type ListResourceDefinitionVersionsRequest =
  typeof ListResourceDefinitionVersionsRequestSchema.infer

export const ListResourceDefinitionsRequestSchema = type({}).configure({
  ref: 'ListResourceDefinitionsRequest',
})

export type ListResourceDefinitionsRequest = typeof ListResourceDefinitionsRequestSchema.infer

export const ListSubscriptionDefinitionVersionsRequestSchema = type({}).configure({
  ref: 'ListSubscriptionDefinitionVersionsRequest',
})

export type ListSubscriptionDefinitionVersionsRequest =
  typeof ListSubscriptionDefinitionVersionsRequestSchema.infer

export const ListSubscriptionDefinitionsRequestSchema = type({}).configure({
  ref: 'ListSubscriptionDefinitionsRequest',
})

export type ListSubscriptionDefinitionsRequest =
  typeof ListSubscriptionDefinitionsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ResetDeploymentsRequestSchema = type({
  'Force?': type(BooleanSchema).and(
    type('unknown').describe('If true, performs a best-effort only core reset.'),
  ),
})
  .describe('Information needed to reset deployments.')
  .configure({ ref: 'ResetDeploymentsRequest' })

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
}).configure({ ref: 'StartBulkDeploymentRequest' })

export type StartBulkDeploymentRequest = typeof StartBulkDeploymentRequestSchema.infer

export const StopBulkDeploymentRequestSchema = type({}).configure({
  ref: 'StopBulkDeploymentRequest',
})

export type StopBulkDeploymentRequest = typeof StopBulkDeploymentRequestSchema.infer

export const TagResourceRequestSchema = type({ 'tags?': TagsSchema })
  .describe('A map of the key-value pairs for the resource tag.')
  .configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TelemetryConfigurationUpdateSchema = type({
  Telemetry: type(TelemetrySchema).and(
    type('unknown').describe('Configure telemetry to be on or off.'),
  ),
})
  .describe('Configuration settings for running telemetry.')
  .configure({ ref: 'TelemetryConfigurationUpdate' })

export type TelemetryConfigurationUpdate = typeof TelemetryConfigurationUpdateSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateConnectivityInfoRequestSchema = type({
  'ConnectivityInfo?': type(ListOfConnectivityInfoSchema).and(
    type('unknown').describe('A list of connectivity info.'),
  ),
})
  .describe('Connectivity information.')
  .configure({ ref: 'UpdateConnectivityInfoRequest' })

export type UpdateConnectivityInfoRequest = typeof UpdateConnectivityInfoRequestSchema.infer

export const UpdateConnectorDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
}).configure({ ref: 'UpdateConnectorDefinitionRequest' })

export type UpdateConnectorDefinitionRequest = typeof UpdateConnectorDefinitionRequestSchema.infer

export const UpdateCoreDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
}).configure({ ref: 'UpdateCoreDefinitionRequest' })

export type UpdateCoreDefinitionRequest = typeof UpdateCoreDefinitionRequestSchema.infer

export const UpdateDeviceDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
}).configure({ ref: 'UpdateDeviceDefinitionRequest' })

export type UpdateDeviceDefinitionRequest = typeof UpdateDeviceDefinitionRequestSchema.infer

export const UpdateFunctionDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
}).configure({ ref: 'UpdateFunctionDefinitionRequest' })

export type UpdateFunctionDefinitionRequest = typeof UpdateFunctionDefinitionRequestSchema.infer

export const UpdateGroupCertificateConfigurationRequestSchema = type({
  'CertificateExpiryInMilliseconds?': type(StringSchema).and(
    type('unknown').describe(
      'The amount of time remaining before the certificate expires, in milliseconds.',
    ),
  ),
}).configure({ ref: 'UpdateGroupCertificateConfigurationRequest' })

export type UpdateGroupCertificateConfigurationRequest =
  typeof UpdateGroupCertificateConfigurationRequestSchema.infer

export const UpdateGroupRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
}).configure({ ref: 'UpdateGroupRequest' })

export type UpdateGroupRequest = typeof UpdateGroupRequestSchema.infer

export const UpdateLoggerDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
}).configure({ ref: 'UpdateLoggerDefinitionRequest' })

export type UpdateLoggerDefinitionRequest = typeof UpdateLoggerDefinitionRequestSchema.infer

export const UpdateResourceDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
}).configure({ ref: 'UpdateResourceDefinitionRequest' })

export type UpdateResourceDefinitionRequest = typeof UpdateResourceDefinitionRequestSchema.infer

export const UpdateSubscriptionDefinitionRequestSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the definition.')),
}).configure({ ref: 'UpdateSubscriptionDefinitionRequest' })

export type UpdateSubscriptionDefinitionRequest =
  typeof UpdateSubscriptionDefinitionRequestSchema.infer

export const UpdateThingRuntimeConfigurationRequestSchema = type({
  'TelemetryConfiguration?': type(TelemetryConfigurationUpdateSchema).and(
    type('unknown').describe('Configuration for telemetry service.'),
  ),
}).configure({ ref: 'UpdateThingRuntimeConfigurationRequest' })

export type UpdateThingRuntimeConfigurationRequest =
  typeof UpdateThingRuntimeConfigurationRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
