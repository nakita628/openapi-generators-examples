import { Type, type Static } from 'typebox'

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const AssociateRoleToGroupResponseSchema = Type.Object({
  AssociatedAt: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the role ARN was associated with the group.',
      }),
    ]),
  ),
})

export type AssociateRoleToGroupResponse = Static<typeof AssociateRoleToGroupResponseSchema>

export const BadRequestExceptionSchema = Type.Any()

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any()

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const AssociateServiceRoleToAccountResponseSchema = Type.Object({
  AssociatedAt: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The time when the service role was associated with the account.' }),
    ]),
  ),
})

export type AssociateServiceRoleToAccountResponse = Static<
  typeof AssociateServiceRoleToAccountResponseSchema
>

export const CreateConnectorDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type CreateConnectorDefinitionResponse = Static<
  typeof CreateConnectorDefinitionResponseSchema
>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema)

export type MapOfString = Static<typeof MapOfStringSchema>

export const ConnectorSchema = Type.Object(
  {
    ConnectorArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the connector.' }),
    ]),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A descriptive or arbitrary ID for the connector. This value must be unique within the connector definition version. Max length is 128 characters with pattern [a-zA-Z0-9:_-]+.',
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'The parameters or configuration that the connector uses.' }),
      ]),
    ),
  },
  {
    description:
      'Information about a connector. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services.',
  },
)

export type Connector = Static<typeof ConnectorSchema>

export const ListOfConnectorSchema = Type.Array(ConnectorSchema)

export type ListOfConnector = Static<typeof ListOfConnectorSchema>

export const CreateConnectorDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the version.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the version was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the parent definition that the version is associated with.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the version.' })]),
  ),
})

export type CreateConnectorDefinitionVersionResponse = Static<
  typeof CreateConnectorDefinitionVersionResponseSchema
>

export const CreateCoreDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type CreateCoreDefinitionResponse = Static<typeof CreateCoreDefinitionResponseSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const CoreSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the certificate associated with the core.' }),
    ]),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "A descriptive or arbitrary ID for the core. This value must be unique within the core definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
      }),
    ]),
    SyncShadow: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: "If true, the core's local shadow is automatically synced with the cloud.",
        }),
      ]),
    ),
    ThingArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the thing which is the core.' }),
    ]),
  },
  { description: 'Information about a core.' },
)

export type Core = Static<typeof CoreSchema>

export const ListOfCoreSchema = Type.Array(CoreSchema)

export type ListOfCore = Static<typeof ListOfCoreSchema>

export const CreateCoreDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the version.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the version was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the parent definition that the version is associated with.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the version.' })]),
  ),
})

export type CreateCoreDefinitionVersionResponse = Static<
  typeof CreateCoreDefinitionVersionResponseSchema
>

export const CreateDeploymentResponseSchema = Type.Object({
  DeploymentArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the deployment.' })]),
  ),
  DeploymentId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the deployment.' })]),
  ),
})

export type CreateDeploymentResponse = Static<typeof CreateDeploymentResponseSchema>

export const CreateDeviceDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type CreateDeviceDefinitionResponse = Static<typeof CreateDeviceDefinitionResponseSchema>

export const DeviceSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the certificate associated with the device.' }),
    ]),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "A descriptive or arbitrary ID for the device. This value must be unique within the device definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
      }),
    ]),
    SyncShadow: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "If true, the device's local shadow will be automatically synced with the cloud.",
        }),
      ]),
    ),
    ThingArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The thing ARN of the device.' }),
    ]),
  },
  { description: 'Information about a device.' },
)

export type Device = Static<typeof DeviceSchema>

export const ListOfDeviceSchema = Type.Array(DeviceSchema)

export type ListOfDevice = Static<typeof ListOfDeviceSchema>

export const CreateDeviceDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the version.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the version was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the parent definition that the version is associated with.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the version.' })]),
  ),
})

export type CreateDeviceDefinitionVersionResponse = Static<
  typeof CreateDeviceDefinitionVersionResponseSchema
>

export const CreateFunctionDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type CreateFunctionDefinitionResponse = Static<typeof CreateFunctionDefinitionResponseSchema>

export const FunctionIsolationModeSchema = Type.Union(
  [Type.Literal('GreengrassContainer'), Type.Literal('NoContainer')],
  {
    description:
      'Specifies whether the Lambda function runs in a Greengrass container (default) or without containerization. Unless your scenario requires that you run without containerization, we recommend that you run in a Greengrass container. Omit this value to run the Lambda function with the default containerization for the group.',
  },
)

export type FunctionIsolationMode = Static<typeof FunctionIsolationModeSchema>

export const IntegerSchema = Type.Integer()

export type Integer = Static<typeof IntegerSchema>

export const FunctionRunAsConfigSchema = Type.Object(
  {
    Gid: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The group ID whose permissions are used to run a Lambda function.',
        }),
      ]),
    ),
    Uid: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The user ID whose permissions are used to run a Lambda function.',
        }),
      ]),
    ),
  },
  {
    description:
      "Specifies the user and group whose permissions are used when running the Lambda function. You can specify one or both values to override the default values. We recommend that you avoid running as root unless absolutely necessary to minimize the risk of unintended changes or malicious attacks. To run as root, you must set ''IsolationMode'' to ''NoContainer'' and update config.json in ''greengrass-root/config'' to set ''allowFunctionsToRunAsRoot'' to ''yes''.",
  },
)

export type FunctionRunAsConfig = Static<typeof FunctionRunAsConfigSchema>

export const FunctionDefaultExecutionConfigSchema = Type.Object(
  {
    IsolationMode: Type.Optional(FunctionIsolationModeSchema),
    RunAs: Type.Optional(FunctionRunAsConfigSchema),
  },
  { description: 'Configuration information that specifies how a Lambda function runs. ' },
)

export type FunctionDefaultExecutionConfig = Static<typeof FunctionDefaultExecutionConfigSchema>

export const FunctionDefaultConfigSchema = Type.Object(
  { Execution: Type.Optional(FunctionDefaultExecutionConfigSchema) },
  {
    description:
      'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
  },
)

export type FunctionDefaultConfig = Static<typeof FunctionDefaultConfigSchema>

export const EncodingTypeSchema = Type.Union([Type.Literal('binary'), Type.Literal('json')])

export type EncodingType = Static<typeof EncodingTypeSchema>

export const FunctionExecutionConfigSchema = Type.Object(
  {
    IsolationMode: Type.Optional(FunctionIsolationModeSchema),
    RunAs: Type.Optional(FunctionRunAsConfigSchema),
  },
  { description: 'Configuration information that specifies how a Lambda function runs. ' },
)

export type FunctionExecutionConfig = Static<typeof FunctionExecutionConfigSchema>

export const PermissionSchema = Type.Union([Type.Literal('ro'), Type.Literal('rw')], {
  description: 'The type of permission a function has to access a resource.',
})

export type Permission = Static<typeof PermissionSchema>

export const ResourceAccessPolicySchema = Type.Object(
  {
    Permission: Type.Optional(
      Type.Intersect([
        PermissionSchema,
        Type.Any({
          description:
            "The permissions that the Lambda function has to the resource. Can be one of ''rw'' (read/write) or ''ro'' (read-only).",
        }),
      ]),
    ),
    ResourceId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the resource. (This ID is assigned to the resource when you create the resource definiton.)',
      }),
    ]),
  },
  { description: 'A policy used by the function to access a resource.' },
)

export type ResourceAccessPolicy = Static<typeof ResourceAccessPolicySchema>

export const ListOfResourceAccessPolicySchema = Type.Array(ResourceAccessPolicySchema)

export type ListOfResourceAccessPolicy = Static<typeof ListOfResourceAccessPolicySchema>

export const FunctionConfigurationEnvironmentSchema = Type.Object(
  {
    AccessSysfs: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "If true, the Lambda function is allowed to access the host's /sys folder. Use this when the Lambda function needs to read device information from /sys. This setting applies only when you run the Lambda function in a Greengrass container.",
        }),
      ]),
    ),
    Execution: Type.Optional(
      Type.Intersect([
        FunctionExecutionConfigSchema,
        Type.Any({ description: 'Configuration related to executing the Lambda function' }),
      ]),
    ),
    ResourceAccessPolicies: Type.Optional(
      Type.Intersect([
        ListOfResourceAccessPolicySchema,
        Type.Any({
          description:
            'A list of the resources, with their permissions, to which the Lambda function will be granted access. A Lambda function can have at most 10 resources. ResourceAccessPolicies apply only when you run the Lambda function in a Greengrass container.',
        }),
      ]),
    ),
    Variables: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: "Environment variables for the Lambda function's configuration." }),
      ]),
    ),
  },
  { description: 'The environment configuration of the function.' },
)

export type FunctionConfigurationEnvironment = Static<typeof FunctionConfigurationEnvironmentSchema>

export const FunctionConfigurationSchema = Type.Object(
  {
    EncodingType: Type.Optional(
      Type.Intersect([
        EncodingTypeSchema,
        Type.Any({
          description:
            "The expected encoding type of the input payload for the function. The default is ''json''.",
        }),
      ]),
    ),
    Environment: Type.Optional(
      Type.Intersect([
        FunctionConfigurationEnvironmentSchema,
        Type.Any({ description: 'The environment configuration of the function.' }),
      ]),
    ),
    ExecArgs: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The execution arguments.' })]),
    ),
    Executable: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the function executable.' }),
      ]),
    ),
    MemorySize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The memory size, in KB, which the function requires. This setting is not applicable and should be cleared when you run the Lambda function without containerization.',
        }),
      ]),
    ),
    Pinned: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if the function is pinned. Pinned means the function is long-lived and starts when the core starts.',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The allowed function execution time, after which Lambda should terminate the function. This timeout still applies to pinned Lambda functions for each request.',
        }),
      ]),
    ),
    FunctionRuntimeOverride: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Lambda runtime supported by Greengrass which is to be used instead of the one specified in the Lambda function.',
        }),
      ]),
    ),
  },
  { description: 'The configuration of the Lambda function.' },
)

export type FunctionConfiguration = Static<typeof FunctionConfigurationSchema>

export const FunctionSchema = Type.Object(
  {
    FunctionArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the Lambda function.' })]),
    ),
    FunctionConfiguration: Type.Optional(
      Type.Intersect([
        FunctionConfigurationSchema,
        Type.Any({ description: 'The configuration of the Lambda function.' }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "A descriptive or arbitrary ID for the function. This value must be unique within the function definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
      }),
    ]),
  },
  { description: 'Information about a Lambda function.' },
)

export type Function = Static<typeof FunctionSchema>

export const ListOfFunctionSchema = Type.Array(FunctionSchema)

export type ListOfFunction = Static<typeof ListOfFunctionSchema>

export const CreateFunctionDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the version.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the version was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the parent definition that the version is associated with.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the version.' })]),
  ),
})

export type CreateFunctionDefinitionVersionResponse = Static<
  typeof CreateFunctionDefinitionVersionResponseSchema
>

export const CreateGroupResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type CreateGroupResponse = Static<typeof CreateGroupResponseSchema>

export const CreateGroupCertificateAuthorityResponseSchema = Type.Object({
  GroupCertificateAuthorityArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the group certificate authority.' }),
    ]),
  ),
})

export type CreateGroupCertificateAuthorityResponse = Static<
  typeof CreateGroupCertificateAuthorityResponseSchema
>

export const CreateGroupVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the version.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the version was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the parent definition that the version is associated with.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the version.' })]),
  ),
})

export type CreateGroupVersionResponse = Static<typeof CreateGroupVersionResponseSchema>

export const CreateLoggerDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type CreateLoggerDefinitionResponse = Static<typeof CreateLoggerDefinitionResponseSchema>

export const LoggerComponentSchema = Type.Union([
  Type.Literal('GreengrassSystem'),
  Type.Literal('Lambda'),
])

export type LoggerComponent = Static<typeof LoggerComponentSchema>

export const LoggerLevelSchema = Type.Union([
  Type.Literal('DEBUG'),
  Type.Literal('INFO'),
  Type.Literal('WARN'),
  Type.Literal('ERROR'),
  Type.Literal('FATAL'),
])

export type LoggerLevel = Static<typeof LoggerLevelSchema>

export const LoggerTypeSchema = Type.Union([
  Type.Literal('FileSystem'),
  Type.Literal('AWSCloudWatch'),
])

export type LoggerType = Static<typeof LoggerTypeSchema>

export const LoggerSchema = Type.Object(
  {
    Component: Type.Intersect([
      LoggerComponentSchema,
      Type.Any({ description: 'The component that will be subject to logging.' }),
    ]),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "A descriptive or arbitrary ID for the logger. This value must be unique within the logger definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
      }),
    ]),
    Level: Type.Intersect([LoggerLevelSchema, Type.Any({ description: 'The level of the logs.' })]),
    Space: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The amount of file space, in KB, to use if the local file system is used for logging purposes.',
        }),
      ]),
    ),
    Type: Type.Intersect([
      LoggerTypeSchema,
      Type.Any({ description: 'The type of log output which will be used.' }),
    ]),
  },
  { description: 'Information about a logger' },
)

export type Logger = Static<typeof LoggerSchema>

export const ListOfLoggerSchema = Type.Array(LoggerSchema)

export type ListOfLogger = Static<typeof ListOfLoggerSchema>

export const CreateLoggerDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the version.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the version was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the parent definition that the version is associated with.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the version.' })]),
  ),
})

export type CreateLoggerDefinitionVersionResponse = Static<
  typeof CreateLoggerDefinitionVersionResponseSchema
>

export const CreateResourceDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type CreateResourceDefinitionResponse = Static<typeof CreateResourceDefinitionResponseSchema>

export const GroupOwnerSettingSchema = Type.Object(
  {
    AutoAddGroupOwner: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If true, AWS IoT Greengrass automatically adds the specified Linux OS group owner of the resource to the Lambda process privileges. Thus the Lambda process will have the file access permissions of the added Linux group.',
        }),
      ]),
    ),
    GroupOwner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the Linux OS group whose privileges will be added to the Lambda process. This field is optional.',
        }),
      ]),
    ),
  },
  { description: 'Group owner related settings for local resources.' },
)

export type GroupOwnerSetting = Static<typeof GroupOwnerSettingSchema>

export const LocalDeviceResourceDataSchema = Type.Object(
  {
    GroupOwnerSetting: Type.Optional(
      Type.Intersect([
        GroupOwnerSettingSchema,
        Type.Any({ description: 'Group/owner related settings for local resources.' }),
      ]),
    ),
    SourcePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The local absolute path of the device resource. The source path for a device resource can refer only to a character device or block device under ''/dev''.",
        }),
      ]),
    ),
  },
  { description: 'Attributes that define a local device resource.' },
)

export type LocalDeviceResourceData = Static<typeof LocalDeviceResourceDataSchema>

export const LocalVolumeResourceDataSchema = Type.Object(
  {
    DestinationPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The absolute local path of the resource inside the Lambda environment.',
        }),
      ]),
    ),
    GroupOwnerSetting: Type.Optional(
      Type.Intersect([
        GroupOwnerSettingSchema,
        Type.Any({
          description:
            'Allows you to configure additional group privileges for the Lambda process. This field is optional.',
        }),
      ]),
    ),
    SourcePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The local absolute path of the volume resource on the host. The source path for a volume resource type cannot start with ''/sys''.",
        }),
      ]),
    ),
  },
  { description: 'Attributes that define a local volume resource.' },
)

export type LocalVolumeResourceData = Static<typeof LocalVolumeResourceDataSchema>

export const ResourceDownloadOwnerSettingSchema = Type.Object(
  {
    GroupOwner: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The group owner of the resource. This is the name of an existing Linux OS group on the system or a GID. The group's permissions are added to the Lambda process.",
      }),
    ]),
    GroupPermission: Type.Intersect([
      PermissionSchema,
      Type.Any({
        description:
          "The permissions that the group owner has to the resource. Valid values are ''rw'' (read/write) or ''ro'' (read-only).",
      }),
    ]),
  },
  { description: 'The owner setting for downloaded machine learning resources.' },
)

export type ResourceDownloadOwnerSetting = Static<typeof ResourceDownloadOwnerSettingSchema>

export const S3MachineLearningModelResourceDataSchema = Type.Object(
  {
    DestinationPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The absolute local path of the resource inside the Lambda environment.',
        }),
      ]),
    ),
    OwnerSetting: Type.Optional(ResourceDownloadOwnerSettingSchema),
    S3Uri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URI of the source model in an S3 bucket. The model package must be in tar.gz or .zip format.',
        }),
      ]),
    ),
  },
  { description: 'Attributes that define an Amazon S3 machine learning resource.' },
)

export type S3MachineLearningModelResourceData = Static<
  typeof S3MachineLearningModelResourceDataSchema
>

export const SageMakerMachineLearningModelResourceDataSchema = Type.Object(
  {
    DestinationPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The absolute local path of the resource inside the Lambda environment.',
        }),
      ]),
    ),
    OwnerSetting: Type.Optional(ResourceDownloadOwnerSettingSchema),
    SageMakerJobArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the Amazon SageMaker training job that represents the source model.',
        }),
      ]),
    ),
  },
  { description: 'Attributes that define an Amazon SageMaker machine learning resource.' },
)

export type SageMakerMachineLearningModelResourceData = Static<
  typeof SageMakerMachineLearningModelResourceDataSchema
>

export const ListOfStringSchema = Type.Array(StringSchema)

export type ListOfString = Static<typeof ListOfStringSchema>

export const SecretsManagerSecretResourceDataSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The ARN of the Secrets Manager secret to make available on the core. The value of the secret's latest version (represented by the ''AWSCURRENT'' staging label) is included by default.",
        }),
      ]),
    ),
    AdditionalStagingLabelsToDownload: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "Optional. The staging labels whose values you want to make available on the core, in addition to ''AWSCURRENT''.",
        }),
      ]),
    ),
  },
  {
    description:
      'Attributes that define a secret resource, which references a secret from AWS Secrets Manager. AWS IoT Greengrass stores a local, encrypted copy of the secret on the Greengrass core, where it can be securely accessed by connectors and Lambda functions.',
  },
)

export type SecretsManagerSecretResourceData = Static<typeof SecretsManagerSecretResourceDataSchema>

export const ResourceDataContainerSchema = Type.Object(
  {
    LocalDeviceResourceData: Type.Optional(
      Type.Intersect([
        LocalDeviceResourceDataSchema,
        Type.Any({ description: 'Attributes that define the local device resource.' }),
      ]),
    ),
    LocalVolumeResourceData: Type.Optional(
      Type.Intersect([
        LocalVolumeResourceDataSchema,
        Type.Any({ description: 'Attributes that define the local volume resource.' }),
      ]),
    ),
    S3MachineLearningModelResourceData: Type.Optional(
      Type.Intersect([
        S3MachineLearningModelResourceDataSchema,
        Type.Any({ description: 'Attributes that define an Amazon S3 machine learning resource.' }),
      ]),
    ),
    SageMakerMachineLearningModelResourceData: Type.Optional(
      Type.Intersect([
        SageMakerMachineLearningModelResourceDataSchema,
        Type.Any({
          description: 'Attributes that define an Amazon SageMaker machine learning resource.',
        }),
      ]),
    ),
    SecretsManagerSecretResourceData: Type.Optional(
      Type.Intersect([
        SecretsManagerSecretResourceDataSchema,
        Type.Any({
          description:
            'Attributes that define a secret resource, which references a secret from AWS Secrets Manager.',
        }),
      ]),
    ),
  },
  {
    description:
      "A container for resource data. The container takes only one of the following supported resource data types: ''LocalDeviceResourceData'', ''LocalVolumeResourceData'', ''SageMakerMachineLearningModelResourceData'', ''S3MachineLearningModelResourceData'', ''SecretsManagerSecretResourceData''.",
  },
)

export type ResourceDataContainer = Static<typeof ResourceDataContainerSchema>

export const ResourceSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The resource ID, used to refer to a resource in the Lambda function configuration. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''. This must be unique within a Greengrass group.",
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The descriptive resource name, which is displayed on the AWS IoT Greengrass console. Max length 128 characters with pattern ''[a-zA-Z0-9:_-]+''. This must be unique within a Greengrass group.",
      }),
    ]),
    ResourceDataContainer: Type.Intersect([
      ResourceDataContainerSchema,
      Type.Any({ description: 'A container of data for all resource types.' }),
    ]),
  },
  { description: 'Information about a resource.' },
)

export type Resource = Static<typeof ResourceSchema>

export const ListOfResourceSchema = Type.Array(ResourceSchema)

export type ListOfResource = Static<typeof ListOfResourceSchema>

export const CreateResourceDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the version.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the version was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the parent definition that the version is associated with.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the version.' })]),
  ),
})

export type CreateResourceDefinitionVersionResponse = Static<
  typeof CreateResourceDefinitionVersionResponseSchema
>

export const CreateSoftwareUpdateJobResponseSchema = Type.Object({
  IotJobArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The IoT Job ARN corresponding to this update.' }),
    ]),
  ),
  IotJobId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The IoT Job Id corresponding to this update.' }),
    ]),
  ),
  PlatformSoftwareVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The software version installed on the device or devices after the update.',
      }),
    ]),
  ),
})

export type CreateSoftwareUpdateJobResponse = Static<typeof CreateSoftwareUpdateJobResponseSchema>

export const CreateSubscriptionDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type CreateSubscriptionDefinitionResponse = Static<
  typeof CreateSubscriptionDefinitionResponseSchema
>

export const SubscriptionSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "A descriptive or arbitrary ID for the subscription. This value must be unique within the subscription definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
      }),
    ]),
    Source: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The source of the subscription. Can be a thing ARN, a Lambda function ARN, a connector ARN, 'cloud' (which represents the AWS IoT cloud), or 'GGShadowService'.",
      }),
    ]),
    Subject: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The MQTT topic used to route the message.' }),
    ]),
    Target: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "Where the message is sent to. Can be a thing ARN, a Lambda function ARN, a connector ARN, 'cloud' (which represents the AWS IoT cloud), or 'GGShadowService'.",
      }),
    ]),
  },
  { description: 'Information about a subscription.' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const ListOfSubscriptionSchema = Type.Array(SubscriptionSchema)

export type ListOfSubscription = Static<typeof ListOfSubscriptionSchema>

export const CreateSubscriptionDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the version.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the version was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the parent definition that the version is associated with.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the version.' })]),
  ),
})

export type CreateSubscriptionDefinitionVersionResponse = Static<
  typeof CreateSubscriptionDefinitionVersionResponseSchema
>

export const DeleteConnectorDefinitionResponseSchema = Type.Object({})

export type DeleteConnectorDefinitionResponse = Static<
  typeof DeleteConnectorDefinitionResponseSchema
>

export const DeleteCoreDefinitionResponseSchema = Type.Object({})

export type DeleteCoreDefinitionResponse = Static<typeof DeleteCoreDefinitionResponseSchema>

export const DeleteDeviceDefinitionResponseSchema = Type.Object({})

export type DeleteDeviceDefinitionResponse = Static<typeof DeleteDeviceDefinitionResponseSchema>

export const DeleteFunctionDefinitionResponseSchema = Type.Object({})

export type DeleteFunctionDefinitionResponse = Static<typeof DeleteFunctionDefinitionResponseSchema>

export const DeleteGroupResponseSchema = Type.Object({})

export type DeleteGroupResponse = Static<typeof DeleteGroupResponseSchema>

export const DeleteLoggerDefinitionResponseSchema = Type.Object({})

export type DeleteLoggerDefinitionResponse = Static<typeof DeleteLoggerDefinitionResponseSchema>

export const DeleteResourceDefinitionResponseSchema = Type.Object({})

export type DeleteResourceDefinitionResponse = Static<typeof DeleteResourceDefinitionResponseSchema>

export const DeleteSubscriptionDefinitionResponseSchema = Type.Object({})

export type DeleteSubscriptionDefinitionResponse = Static<
  typeof DeleteSubscriptionDefinitionResponseSchema
>

export const DisassociateRoleFromGroupResponseSchema = Type.Object({
  DisassociatedAt: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the role was disassociated from the group.',
      }),
    ]),
  ),
})

export type DisassociateRoleFromGroupResponse = Static<
  typeof DisassociateRoleFromGroupResponseSchema
>

export const DisassociateServiceRoleFromAccountResponseSchema = Type.Object({
  DisassociatedAt: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time when the service role was disassociated from the account.',
      }),
    ]),
  ),
})

export type DisassociateServiceRoleFromAccountResponse = Static<
  typeof DisassociateServiceRoleFromAccountResponseSchema
>

export const GetAssociatedRoleResponseSchema = Type.Object({
  AssociatedAt: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The time when the role was associated with the group.' }),
    ]),
  ),
  RoleArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the role that is associated with the group.' }),
    ]),
  ),
})

export type GetAssociatedRoleResponse = Static<typeof GetAssociatedRoleResponseSchema>

export const BulkDeploymentMetricsSchema = Type.Object(
  {
    InvalidInputRecords: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The total number of records that returned a non-retryable error. For example, this can occur if a group record from the input file uses an invalid format or specifies a nonexistent group version, or if the execution role doesn't grant permission to deploy a group or group version.",
        }),
      ]),
    ),
    RecordsProcessed: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of group records from the input file that have been processed so far, or attempted.',
        }),
      ]),
    ),
    RetryAttempts: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The total number of deployment attempts that returned a retryable error. For example, a retry is triggered if the attempt to deploy a group returns a throttling error. ''StartBulkDeployment'' retries a group deployment up to five times.",
        }),
      ]),
    ),
  },
  { description: 'Relevant metrics on input records processed during bulk deployment.' },
)

export type BulkDeploymentMetrics = Static<typeof BulkDeploymentMetricsSchema>

export const BulkDeploymentStatusSchema = Type.Union(
  [
    Type.Literal('Initializing'),
    Type.Literal('Running'),
    Type.Literal('Completed'),
    Type.Literal('Stopping'),
    Type.Literal('Stopped'),
    Type.Literal('Failed'),
  ],
  { description: 'The current status of the bulk deployment.' },
)

export type BulkDeploymentStatus = Static<typeof BulkDeploymentStatusSchema>

export const ErrorDetailSchema = Type.Object(
  {
    DetailedErrorCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A detailed error code.' })]),
    ),
    DetailedErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A detailed error message.' })]),
    ),
  },
  { description: 'Details about the error.' },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorDetailsSchema = Type.Array(ErrorDetailSchema, {
  description: 'A list of error details.',
})

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const TagsSchema = Type.Record(Type.String(), StringSchema, {
  description: 'The key-value pair for the resource tag.',
})

export type Tags = Static<typeof TagsSchema>

export const GetBulkDeploymentStatusResponseSchema = Type.Object({
  BulkDeploymentMetrics: Type.Optional(
    Type.Intersect([
      BulkDeploymentMetricsSchema,
      Type.Any({
        description: 'Relevant metrics on input records processed during bulk deployment.',
      }),
    ]),
  ),
  BulkDeploymentStatus: Type.Optional(
    Type.Intersect([
      BulkDeploymentStatusSchema,
      Type.Any({ description: 'The status of the bulk deployment.' }),
    ]),
  ),
  CreatedAt: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The time, in ISO format, when the deployment was created.' }),
    ]),
  ),
  ErrorDetails: Type.Optional(
    Type.Intersect([ErrorDetailsSchema, Type.Any({ description: 'Error details' })]),
  ),
  ErrorMessage: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'Error message' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) attached to the resource arn.' })]),
  ),
})

export type GetBulkDeploymentStatusResponse = Static<typeof GetBulkDeploymentStatusResponseSchema>

export const ConnectivityInfoSchema = Type.Object(
  {
    HostAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The endpoint for the Greengrass core. Can be an IP address or DNS.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the connectivity information.' }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Metadata for this endpoint.' })]),
    ),
    PortNumber: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port of the Greengrass core. Usually 8883.' }),
      ]),
    ),
  },
  { description: "Information about a Greengrass core's connectivity." },
)

export type ConnectivityInfo = Static<typeof ConnectivityInfoSchema>

export const ListOfConnectivityInfoSchema = Type.Array(ConnectivityInfoSchema)

export type ListOfConnectivityInfo = Static<typeof ListOfConnectivityInfoSchema>

export const GetConnectivityInfoResponseSchema = Type.Object({
  ConnectivityInfo: Type.Optional(
    Type.Intersect([
      ListOfConnectivityInfoSchema,
      Type.Any({ description: 'Connectivity info list.' }),
    ]),
  ),
  Message: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A message about the connectivity info request.' }),
    ]),
  ),
})

export type GetConnectivityInfoResponse = Static<typeof GetConnectivityInfoResponseSchema>

export const GetConnectorDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) attached to the resource arn.' })]),
  ),
})

export type GetConnectorDefinitionResponse = Static<typeof GetConnectorDefinitionResponseSchema>

export const ConnectorDefinitionVersionSchema = Type.Object(
  {
    Connectors: Type.Optional(
      Type.Intersect([
        ListOfConnectorSchema,
        Type.Any({
          description:
            'A list of references to connectors in this version, with their corresponding configuration settings.',
        }),
      ]),
    ),
  },
  {
    description:
      'Information about the connector definition version, which is a container for connectors.',
  },
)

export type ConnectorDefinitionVersion = Static<typeof ConnectorDefinitionVersionSchema>

export const GetConnectorDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the connector definition version.' }),
    ]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the connector definition version was created.',
      }),
    ]),
  ),
  Definition: Type.Optional(
    Type.Intersect([
      ConnectorDefinitionVersionSchema,
      Type.Any({ description: 'Information about the connector definition version.' }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the connector definition version.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The version of the connector definition version.' }),
    ]),
  ),
})

export type GetConnectorDefinitionVersionResponse = Static<
  typeof GetConnectorDefinitionVersionResponseSchema
>

export const GetCoreDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) attached to the resource arn.' })]),
  ),
})

export type GetCoreDefinitionResponse = Static<typeof GetCoreDefinitionResponseSchema>

export const CoreDefinitionVersionSchema = Type.Object(
  {
    Cores: Type.Optional(
      Type.Intersect([
        ListOfCoreSchema,
        Type.Any({ description: 'A list of cores in the core definition version.' }),
      ]),
    ),
  },
  { description: 'Information about a core definition version.' },
)

export type CoreDefinitionVersion = Static<typeof CoreDefinitionVersionSchema>

export const GetCoreDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the core definition version.' }),
    ]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the core definition version was created.',
      }),
    ]),
  ),
  Definition: Type.Optional(
    Type.Intersect([
      CoreDefinitionVersionSchema,
      Type.Any({ description: 'Information about the core definition version.' }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the core definition version.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The version of the core definition version.' }),
    ]),
  ),
})

export type GetCoreDefinitionVersionResponse = Static<typeof GetCoreDefinitionVersionResponseSchema>

export const DeploymentTypeSchema = Type.Union(
  [
    Type.Literal('NewDeployment'),
    Type.Literal('Redeployment'),
    Type.Literal('ResetDeployment'),
    Type.Literal('ForceResetDeployment'),
  ],
  {
    description:
      "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
  },
)

export type DeploymentType = Static<typeof DeploymentTypeSchema>

export const GetDeploymentStatusResponseSchema = Type.Object({
  DeploymentStatus: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The status of the deployment: ''InProgress'', ''Building'', ''Success'', or ''Failure''.",
      }),
    ]),
  ),
  DeploymentType: Type.Optional(
    Type.Intersect([
      DeploymentTypeSchema,
      Type.Any({ description: 'The type of the deployment.' }),
    ]),
  ),
  ErrorDetails: Type.Optional(
    Type.Intersect([ErrorDetailsSchema, Type.Any({ description: 'Error details' })]),
  ),
  ErrorMessage: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'Error message' })]),
  ),
  UpdatedAt: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the deployment status was updated.',
      }),
    ]),
  ),
})

export type GetDeploymentStatusResponse = Static<typeof GetDeploymentStatusResponseSchema>

export const GetDeviceDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) attached to the resource arn.' })]),
  ),
})

export type GetDeviceDefinitionResponse = Static<typeof GetDeviceDefinitionResponseSchema>

export const DeviceDefinitionVersionSchema = Type.Object(
  {
    Devices: Type.Optional(
      Type.Intersect([
        ListOfDeviceSchema,
        Type.Any({ description: 'A list of devices in the definition version.' }),
      ]),
    ),
  },
  { description: 'Information about a device definition version.' },
)

export type DeviceDefinitionVersion = Static<typeof DeviceDefinitionVersionSchema>

export const GetDeviceDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the device definition version.' }),
    ]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the device definition version was created.',
      }),
    ]),
  ),
  Definition: Type.Optional(
    Type.Intersect([
      DeviceDefinitionVersionSchema,
      Type.Any({ description: 'Information about the device definition version.' }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the device definition version.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The version of the device definition version.' }),
    ]),
  ),
})

export type GetDeviceDefinitionVersionResponse = Static<
  typeof GetDeviceDefinitionVersionResponseSchema
>

export const GetFunctionDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) attached to the resource arn.' })]),
  ),
})

export type GetFunctionDefinitionResponse = Static<typeof GetFunctionDefinitionResponseSchema>

export const FunctionDefinitionVersionSchema = Type.Object(
  {
    DefaultConfig: Type.Optional(
      Type.Intersect([
        FunctionDefaultConfigSchema,
        Type.Any({
          description:
            'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
        }),
      ]),
    ),
    Functions: Type.Optional(
      Type.Intersect([
        ListOfFunctionSchema,
        Type.Any({
          description: 'A list of Lambda functions in this function definition version.',
        }),
      ]),
    ),
  },
  { description: 'Information about a function definition version.' },
)

export type FunctionDefinitionVersion = Static<typeof FunctionDefinitionVersionSchema>

export const GetFunctionDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the function definition version.' }),
    ]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the function definition version was created.',
      }),
    ]),
  ),
  Definition: Type.Optional(
    Type.Intersect([
      FunctionDefinitionVersionSchema,
      Type.Any({ description: 'Information on the definition.' }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the function definition version.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The version of the function definition version.' }),
    ]),
  ),
})

export type GetFunctionDefinitionVersionResponse = Static<
  typeof GetFunctionDefinitionVersionResponseSchema
>

export const GetGroupResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) attached to the resource arn.' })]),
  ),
})

export type GetGroupResponse = Static<typeof GetGroupResponseSchema>

export const GetGroupCertificateAuthorityResponseSchema = Type.Object({
  GroupCertificateAuthorityArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the certificate authority for the group.' }),
    ]),
  ),
  GroupCertificateAuthorityId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the certificate authority for the group.' }),
    ]),
  ),
  PemEncodedCertificate: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The PEM encoded certificate for the group.' }),
    ]),
  ),
})

export type GetGroupCertificateAuthorityResponse = Static<
  typeof GetGroupCertificateAuthorityResponseSchema
>

export const GetGroupCertificateConfigurationResponseSchema = Type.Object({
  CertificateAuthorityExpiryInMilliseconds: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The amount of time remaining before the certificate authority expires, in milliseconds.',
      }),
    ]),
  ),
  CertificateExpiryInMilliseconds: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The amount of time remaining before the certificate expires, in milliseconds.',
      }),
    ]),
  ),
  GroupId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the group certificate configuration.' }),
    ]),
  ),
})

export type GetGroupCertificateConfigurationResponse = Static<
  typeof GetGroupCertificateConfigurationResponseSchema
>

export const GroupVersionSchema = Type.Object(
  {
    ConnectorDefinitionVersionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the connector definition version for this group.' }),
      ]),
    ),
    CoreDefinitionVersionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the core definition version for this group.' }),
      ]),
    ),
    DeviceDefinitionVersionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the device definition version for this group.' }),
      ]),
    ),
    FunctionDefinitionVersionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the function definition version for this group.' }),
      ]),
    ),
    LoggerDefinitionVersionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the logger definition version for this group.' }),
      ]),
    ),
    ResourceDefinitionVersionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the resource definition version for this group.' }),
      ]),
    ),
    SubscriptionDefinitionVersionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the subscription definition version for this group.' }),
      ]),
    ),
  },
  { description: 'Information about a group version.' },
)

export type GroupVersion = Static<typeof GroupVersionSchema>

export const GetGroupVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the group version.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the group version was created.',
      }),
    ]),
  ),
  Definition: Type.Optional(
    Type.Intersect([
      GroupVersionSchema,
      Type.Any({ description: 'Information about the group version definition.' }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the group that the version is associated with.' }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the group version.' })]),
  ),
})

export type GetGroupVersionResponse = Static<typeof GetGroupVersionResponseSchema>

export const GetLoggerDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) attached to the resource arn.' })]),
  ),
})

export type GetLoggerDefinitionResponse = Static<typeof GetLoggerDefinitionResponseSchema>

export const LoggerDefinitionVersionSchema = Type.Object(
  {
    Loggers: Type.Optional(
      Type.Intersect([ListOfLoggerSchema, Type.Any({ description: 'A list of loggers.' })]),
    ),
  },
  { description: 'Information about a logger definition version.' },
)

export type LoggerDefinitionVersion = Static<typeof LoggerDefinitionVersionSchema>

export const GetLoggerDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the logger definition version.' }),
    ]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the logger definition version was created.',
      }),
    ]),
  ),
  Definition: Type.Optional(
    Type.Intersect([
      LoggerDefinitionVersionSchema,
      Type.Any({ description: 'Information about the logger definition version.' }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the logger definition version.' }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The version of the logger definition version.' }),
    ]),
  ),
})

export type GetLoggerDefinitionVersionResponse = Static<
  typeof GetLoggerDefinitionVersionResponseSchema
>

export const GetResourceDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) attached to the resource arn.' })]),
  ),
})

export type GetResourceDefinitionResponse = Static<typeof GetResourceDefinitionResponseSchema>

export const ResourceDefinitionVersionSchema = Type.Object(
  {
    Resources: Type.Optional(
      Type.Intersect([ListOfResourceSchema, Type.Any({ description: 'A list of resources.' })]),
    ),
  },
  { description: 'Information about a resource definition version.' },
)

export type ResourceDefinitionVersion = Static<typeof ResourceDefinitionVersionSchema>

export const GetResourceDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Arn of the resource definition version.' }),
    ]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the resource definition version was created.',
      }),
    ]),
  ),
  Definition: Type.Optional(
    Type.Intersect([
      ResourceDefinitionVersionSchema,
      Type.Any({ description: 'Information about the definition.' }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the resource definition version.' }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The version of the resource definition version.' }),
    ]),
  ),
})

export type GetResourceDefinitionVersionResponse = Static<
  typeof GetResourceDefinitionVersionResponseSchema
>

export const GetServiceRoleForAccountResponseSchema = Type.Object({
  AssociatedAt: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The time when the service role was associated with the account.' }),
    ]),
  ),
  RoleArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the role which is associated with the account.' }),
    ]),
  ),
})

export type GetServiceRoleForAccountResponse = Static<typeof GetServiceRoleForAccountResponseSchema>

export const GetSubscriptionDefinitionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The time, in milliseconds since the epoch, when the definition was created.',
      }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
  ),
  LastUpdatedTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the definition was last updated.',
      }),
    ]),
  ),
  LatestVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
    ]),
  ),
  LatestVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) attached to the resource arn.' })]),
  ),
})

export type GetSubscriptionDefinitionResponse = Static<
  typeof GetSubscriptionDefinitionResponseSchema
>

export const SubscriptionDefinitionVersionSchema = Type.Object(
  {
    Subscriptions: Type.Optional(
      Type.Intersect([
        ListOfSubscriptionSchema,
        Type.Any({ description: 'A list of subscriptions.' }),
      ]),
    ),
  },
  { description: 'Information about a subscription definition version.' },
)

export type SubscriptionDefinitionVersion = Static<typeof SubscriptionDefinitionVersionSchema>

export const GetSubscriptionDefinitionVersionResponseSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the subscription definition version.' }),
    ]),
  ),
  CreationTimestamp: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The time, in milliseconds since the epoch, when the subscription definition version was created.',
      }),
    ]),
  ),
  Definition: Type.Optional(
    Type.Intersect([
      SubscriptionDefinitionVersionSchema,
      Type.Any({ description: 'Information about the subscription definition version.' }),
    ]),
  ),
  Id: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the subscription definition version.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The version of the subscription definition version.' }),
    ]),
  ),
})

export type GetSubscriptionDefinitionVersionResponse = Static<
  typeof GetSubscriptionDefinitionVersionResponseSchema
>

export const ConfigurationSyncStatusSchema = Type.Union([
  Type.Literal('InSync'),
  Type.Literal('OutOfSync'),
])

export type ConfigurationSyncStatus = Static<typeof ConfigurationSyncStatusSchema>

export const TelemetrySchema = Type.Union([Type.Literal('On'), Type.Literal('Off')])

export type Telemetry = Static<typeof TelemetrySchema>

export const TelemetryConfigurationSchema = Type.Object(
  {
    ConfigurationSyncStatus: Type.Optional(
      Type.Intersect([
        ConfigurationSyncStatusSchema,
        Type.Any({
          description:
            'Synchronization status of the device reported configuration with the desired configuration.',
        }),
      ]),
    ),
    Telemetry: Type.Intersect([
      TelemetrySchema,
      Type.Any({ description: 'Configure telemetry to be on or off.' }),
    ]),
  },
  { description: 'Configuration settings for running telemetry.' },
)

export type TelemetryConfiguration = Static<typeof TelemetryConfigurationSchema>

export const RuntimeConfigurationSchema = Type.Object(
  {
    TelemetryConfiguration: Type.Optional(
      Type.Intersect([
        TelemetryConfigurationSchema,
        Type.Any({ description: 'Configuration for telemetry service.' }),
      ]),
    ),
  },
  { description: 'Runtime configuration for a thing.' },
)

export type RuntimeConfiguration = Static<typeof RuntimeConfigurationSchema>

export const GetThingRuntimeConfigurationResponseSchema = Type.Object({
  RuntimeConfiguration: Type.Optional(
    Type.Intersect([
      RuntimeConfigurationSchema,
      Type.Any({ description: 'Runtime configuration for a thing.' }),
    ]),
  ),
})

export type GetThingRuntimeConfigurationResponse = Static<
  typeof GetThingRuntimeConfigurationResponseSchema
>

export const BulkDeploymentResultSchema = Type.Object(
  {
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time, in ISO format, when the deployment was created.' }),
      ]),
    ),
    DeploymentArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the group deployment.' })]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the group deployment.' })]),
    ),
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The current status of the group deployment: ''InProgress'', ''Building'', ''Success'', or ''Failure''.",
        }),
      ]),
    ),
    DeploymentType: Type.Optional(
      Type.Intersect([
        DeploymentTypeSchema,
        Type.Any({ description: 'The type of the deployment.' }),
      ]),
    ),
    ErrorDetails: Type.Optional(
      Type.Intersect([ErrorDetailsSchema, Type.Any({ description: 'Details about the error.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error message for a failed deployment' }),
      ]),
    ),
    GroupArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the Greengrass group.' })]),
    ),
  },
  {
    description: 'Information about an individual group deployment in a bulk deployment operation.',
  },
)

export type BulkDeploymentResult = Static<typeof BulkDeploymentResultSchema>

export const BulkDeploymentResultsSchema = Type.Array(BulkDeploymentResultSchema)

export type BulkDeploymentResults = Static<typeof BulkDeploymentResultsSchema>

export const ListBulkDeploymentDetailedReportsResponseSchema = Type.Object({
  Deployments: Type.Optional(
    Type.Intersect([
      BulkDeploymentResultsSchema,
      Type.Any({
        description: 'A list of the individual group deployments in the bulk deployment operation.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListBulkDeploymentDetailedReportsResponse = Static<
  typeof ListBulkDeploymentDetailedReportsResponseSchema
>

export const BulkDeploymentSchema = Type.Object(
  {
    BulkDeploymentArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the bulk deployment.' })]),
    ),
    BulkDeploymentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the bulk deployment.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time, in ISO format, when the deployment was created.' }),
      ]),
    ),
  },
  {
    description:
      'Information about a bulk deployment. You cannot start a new bulk deployment while another one is still running or in a non-terminal state.',
  },
)

export type BulkDeployment = Static<typeof BulkDeploymentSchema>

export const BulkDeploymentsSchema = Type.Array(BulkDeploymentSchema)

export type BulkDeployments = Static<typeof BulkDeploymentsSchema>

export const ListBulkDeploymentsResponseSchema = Type.Object({
  BulkDeployments: Type.Optional(
    Type.Intersect([
      BulkDeploymentsSchema,
      Type.Any({ description: 'A list of bulk deployments.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListBulkDeploymentsResponse = Static<typeof ListBulkDeploymentsResponseSchema>

export const VersionInformationSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the version.' })]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the version was created.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID of the parent definition that the version is associated with.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the version.' })]),
    ),
  },
  { description: 'Information about a version.' },
)

export type VersionInformation = Static<typeof VersionInformationSchema>

export const ListOfVersionInformationSchema = Type.Array(VersionInformationSchema)

export type ListOfVersionInformation = Static<typeof ListOfVersionInformationSchema>

export const ListConnectorDefinitionVersionsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Versions: Type.Optional(
    Type.Intersect([
      ListOfVersionInformationSchema,
      Type.Any({ description: 'Information about a version.' }),
    ]),
  ),
})

export type ListConnectorDefinitionVersionsResponse = Static<
  typeof ListConnectorDefinitionVersionsResponseSchema
>

export const DefinitionInformationSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the definition.' })]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the definition was created.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the definition.' })]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the definition was last updated.',
        }),
      ]),
    ),
    LatestVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the latest version associated with the definition.' }),
      ]),
    ),
    LatestVersionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the latest version associated with the definition.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Tag(s) attached to the resource arn.' }),
      ]),
    ),
  },
  { description: 'Information about a definition.' },
)

export type DefinitionInformation = Static<typeof DefinitionInformationSchema>

export const ListOfDefinitionInformationSchema = Type.Array(DefinitionInformationSchema)

export type ListOfDefinitionInformation = Static<typeof ListOfDefinitionInformationSchema>

export const ListConnectorDefinitionsResponseSchema = Type.Object({
  Definitions: Type.Optional(
    Type.Intersect([
      ListOfDefinitionInformationSchema,
      Type.Any({ description: 'Information about a definition.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListConnectorDefinitionsResponse = Static<typeof ListConnectorDefinitionsResponseSchema>

export const ListCoreDefinitionVersionsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Versions: Type.Optional(
    Type.Intersect([
      ListOfVersionInformationSchema,
      Type.Any({ description: 'Information about a version.' }),
    ]),
  ),
})

export type ListCoreDefinitionVersionsResponse = Static<
  typeof ListCoreDefinitionVersionsResponseSchema
>

export const ListCoreDefinitionsResponseSchema = Type.Object({
  Definitions: Type.Optional(
    Type.Intersect([
      ListOfDefinitionInformationSchema,
      Type.Any({ description: 'Information about a definition.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListCoreDefinitionsResponse = Static<typeof ListCoreDefinitionsResponseSchema>

export const DeploymentSchema = Type.Object(
  {
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the deployment was created.',
        }),
      ]),
    ),
    DeploymentArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the deployment.' })]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the deployment.' })]),
    ),
    DeploymentType: Type.Optional(
      Type.Intersect([
        DeploymentTypeSchema,
        Type.Any({ description: 'The type of the deployment.' }),
      ]),
    ),
    GroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the group for this deployment.' }),
      ]),
    ),
  },
  { description: 'Information about a deployment.' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const DeploymentsSchema = Type.Array(DeploymentSchema)

export type Deployments = Static<typeof DeploymentsSchema>

export const ListDeploymentsResponseSchema = Type.Object({
  Deployments: Type.Optional(
    Type.Intersect([
      DeploymentsSchema,
      Type.Any({ description: 'A list of deployments for the requested groups.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListDeploymentsResponse = Static<typeof ListDeploymentsResponseSchema>

export const ListDeviceDefinitionVersionsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Versions: Type.Optional(
    Type.Intersect([
      ListOfVersionInformationSchema,
      Type.Any({ description: 'Information about a version.' }),
    ]),
  ),
})

export type ListDeviceDefinitionVersionsResponse = Static<
  typeof ListDeviceDefinitionVersionsResponseSchema
>

export const ListDeviceDefinitionsResponseSchema = Type.Object({
  Definitions: Type.Optional(
    Type.Intersect([
      ListOfDefinitionInformationSchema,
      Type.Any({ description: 'Information about a definition.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListDeviceDefinitionsResponse = Static<typeof ListDeviceDefinitionsResponseSchema>

export const ListFunctionDefinitionVersionsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Versions: Type.Optional(
    Type.Intersect([
      ListOfVersionInformationSchema,
      Type.Any({ description: 'Information about a version.' }),
    ]),
  ),
})

export type ListFunctionDefinitionVersionsResponse = Static<
  typeof ListFunctionDefinitionVersionsResponseSchema
>

export const ListFunctionDefinitionsResponseSchema = Type.Object({
  Definitions: Type.Optional(
    Type.Intersect([
      ListOfDefinitionInformationSchema,
      Type.Any({ description: 'Information about a definition.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListFunctionDefinitionsResponse = Static<typeof ListFunctionDefinitionsResponseSchema>

export const GroupCertificateAuthorityPropertiesSchema = Type.Object(
  {
    GroupCertificateAuthorityArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the certificate authority for the group.' }),
      ]),
    ),
    GroupCertificateAuthorityId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the certificate authority for the group.' }),
      ]),
    ),
  },
  { description: 'Information about a certificate authority for a group.' },
)

export type GroupCertificateAuthorityProperties = Static<
  typeof GroupCertificateAuthorityPropertiesSchema
>

export const ListOfGroupCertificateAuthorityPropertiesSchema = Type.Array(
  GroupCertificateAuthorityPropertiesSchema,
)

export type ListOfGroupCertificateAuthorityProperties = Static<
  typeof ListOfGroupCertificateAuthorityPropertiesSchema
>

export const ListGroupCertificateAuthoritiesResponseSchema = Type.Object({
  GroupCertificateAuthorities: Type.Optional(
    Type.Intersect([
      ListOfGroupCertificateAuthorityPropertiesSchema,
      Type.Any({ description: 'A list of certificate authorities associated with the group.' }),
    ]),
  ),
})

export type ListGroupCertificateAuthoritiesResponse = Static<
  typeof ListGroupCertificateAuthoritiesResponseSchema
>

export const ListGroupVersionsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Versions: Type.Optional(
    Type.Intersect([
      ListOfVersionInformationSchema,
      Type.Any({ description: 'Information about a version.' }),
    ]),
  ),
})

export type ListGroupVersionsResponse = Static<typeof ListGroupVersionsResponseSchema>

export const GroupInformationSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the group.' })]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The time, in milliseconds since the epoch, when the group was created.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the group.' })]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the group was last updated.',
        }),
      ]),
    ),
    LatestVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the latest version associated with the group.' }),
      ]),
    ),
    LatestVersionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the latest version associated with the group.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
  },
  { description: 'Information about a group.' },
)

export type GroupInformation = Static<typeof GroupInformationSchema>

export const ListOfGroupInformationSchema = Type.Array(GroupInformationSchema)

export type ListOfGroupInformation = Static<typeof ListOfGroupInformationSchema>

export const ListGroupsResponseSchema = Type.Object({
  Groups: Type.Optional(
    Type.Intersect([
      ListOfGroupInformationSchema,
      Type.Any({ description: 'Information about a group.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListGroupsResponse = Static<typeof ListGroupsResponseSchema>

export const ListLoggerDefinitionVersionsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Versions: Type.Optional(
    Type.Intersect([
      ListOfVersionInformationSchema,
      Type.Any({ description: 'Information about a version.' }),
    ]),
  ),
})

export type ListLoggerDefinitionVersionsResponse = Static<
  typeof ListLoggerDefinitionVersionsResponseSchema
>

export const ListLoggerDefinitionsResponseSchema = Type.Object({
  Definitions: Type.Optional(
    Type.Intersect([
      ListOfDefinitionInformationSchema,
      Type.Any({ description: 'Information about a definition.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListLoggerDefinitionsResponse = Static<typeof ListLoggerDefinitionsResponseSchema>

export const ListResourceDefinitionVersionsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Versions: Type.Optional(
    Type.Intersect([
      ListOfVersionInformationSchema,
      Type.Any({ description: 'Information about a version.' }),
    ]),
  ),
})

export type ListResourceDefinitionVersionsResponse = Static<
  typeof ListResourceDefinitionVersionsResponseSchema
>

export const ListResourceDefinitionsResponseSchema = Type.Object({
  Definitions: Type.Optional(
    Type.Intersect([
      ListOfDefinitionInformationSchema,
      Type.Any({ description: 'Information about a definition.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListResourceDefinitionsResponse = Static<typeof ListResourceDefinitionsResponseSchema>

export const ListSubscriptionDefinitionVersionsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
  Versions: Type.Optional(
    Type.Intersect([
      ListOfVersionInformationSchema,
      Type.Any({ description: 'Information about a version.' }),
    ]),
  ),
})

export type ListSubscriptionDefinitionVersionsResponse = Static<
  typeof ListSubscriptionDefinitionVersionsResponseSchema
>

export const ListSubscriptionDefinitionsResponseSchema = Type.Object({
  Definitions: Type.Optional(
    Type.Intersect([
      ListOfDefinitionInformationSchema,
      Type.Any({ description: 'Information about a definition.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The token for the next set of results, or ''null'' if there are no additional results.",
      }),
    ]),
  ),
})

export type ListSubscriptionDefinitionsResponse = Static<
  typeof ListSubscriptionDefinitionsResponseSchema
>

export const ListTagsForResourceResponseSchema = Type.Object({ tags: Type.Optional(TagsSchema) })

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ResetDeploymentsResponseSchema = Type.Object({
  DeploymentArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the deployment.' })]),
  ),
  DeploymentId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the deployment.' })]),
  ),
})

export type ResetDeploymentsResponse = Static<typeof ResetDeploymentsResponseSchema>

export const StartBulkDeploymentResponseSchema = Type.Object({
  BulkDeploymentArn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the bulk deployment.' })]),
  ),
  BulkDeploymentId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the bulk deployment.' })]),
  ),
})

export type StartBulkDeploymentResponse = Static<typeof StartBulkDeploymentResponseSchema>

export const StopBulkDeploymentResponseSchema = Type.Object({})

export type StopBulkDeploymentResponse = Static<typeof StopBulkDeploymentResponseSchema>

export const UpdateConnectivityInfoResponseSchema = Type.Object({
  Message: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A message about the connectivity info update request.' }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The new version of the connectivity info.' }),
    ]),
  ),
})

export type UpdateConnectivityInfoResponse = Static<typeof UpdateConnectivityInfoResponseSchema>

export const UpdateConnectorDefinitionResponseSchema = Type.Object({})

export type UpdateConnectorDefinitionResponse = Static<
  typeof UpdateConnectorDefinitionResponseSchema
>

export const UpdateCoreDefinitionResponseSchema = Type.Object({})

export type UpdateCoreDefinitionResponse = Static<typeof UpdateCoreDefinitionResponseSchema>

export const UpdateDeviceDefinitionResponseSchema = Type.Object({})

export type UpdateDeviceDefinitionResponse = Static<typeof UpdateDeviceDefinitionResponseSchema>

export const UpdateFunctionDefinitionResponseSchema = Type.Object({})

export type UpdateFunctionDefinitionResponse = Static<typeof UpdateFunctionDefinitionResponseSchema>

export const UpdateGroupResponseSchema = Type.Object({})

export type UpdateGroupResponse = Static<typeof UpdateGroupResponseSchema>

export const UpdateGroupCertificateConfigurationResponseSchema = Type.Object({
  CertificateAuthorityExpiryInMilliseconds: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The amount of time remaining before the certificate authority expires, in milliseconds.',
      }),
    ]),
  ),
  CertificateExpiryInMilliseconds: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The amount of time remaining before the certificate expires, in milliseconds.',
      }),
    ]),
  ),
  GroupId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the group certificate configuration.' }),
    ]),
  ),
})

export type UpdateGroupCertificateConfigurationResponse = Static<
  typeof UpdateGroupCertificateConfigurationResponseSchema
>

export const UpdateLoggerDefinitionResponseSchema = Type.Object({})

export type UpdateLoggerDefinitionResponse = Static<typeof UpdateLoggerDefinitionResponseSchema>

export const UpdateResourceDefinitionResponseSchema = Type.Object({})

export type UpdateResourceDefinitionResponse = Static<typeof UpdateResourceDefinitionResponseSchema>

export const UpdateSubscriptionDefinitionResponseSchema = Type.Object({})

export type UpdateSubscriptionDefinitionResponse = Static<
  typeof UpdateSubscriptionDefinitionResponseSchema
>

export const UpdateThingRuntimeConfigurationResponseSchema = Type.Object({})

export type UpdateThingRuntimeConfigurationResponse = Static<
  typeof UpdateThingRuntimeConfigurationResponseSchema
>

export const AssociateRoleToGroupRequestSchema = Type.Object({
  RoleArn: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
    }),
  ]),
})

export type AssociateRoleToGroupRequest = Static<typeof AssociateRoleToGroupRequestSchema>

export const AssociateServiceRoleToAccountRequestSchema = Type.Object({
  RoleArn: Type.Intersect([
    StringSchema,
    Type.Any({
      description: 'The ARN of the service role you wish to associate with your account.',
    }),
  ]),
})

export type AssociateServiceRoleToAccountRequest = Static<
  typeof AssociateServiceRoleToAccountRequestSchema
>

export const CreateConnectorDefinitionRequestSchema = Type.Object({
  InitialVersion: Type.Optional(
    Type.Intersect([
      ConnectorDefinitionVersionSchema,
      Type.Any({
        description: 'Information about the initial version of the connector definition.',
      }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the connector definition.' }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) to add to the new resource.' })]),
  ),
})

export type CreateConnectorDefinitionRequest = Static<typeof CreateConnectorDefinitionRequestSchema>

export const CreateConnectorDefinitionVersionRequestSchema = Type.Object({
  Connectors: Type.Optional(
    Type.Intersect([
      ListOfConnectorSchema,
      Type.Any({
        description:
          'A list of references to connectors in this version, with their corresponding configuration settings.',
      }),
    ]),
  ),
})

export type CreateConnectorDefinitionVersionRequest = Static<
  typeof CreateConnectorDefinitionVersionRequestSchema
>

export const CreateCoreDefinitionRequestSchema = Type.Object(
  {
    InitialVersion: Type.Optional(
      Type.Intersect([
        CoreDefinitionVersionSchema,
        Type.Any({ description: 'Information about the initial version of the core definition.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the core definition.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) to add to the new resource.' })]),
    ),
  },
  { description: 'Information needed to create a core definition.' },
)

export type CreateCoreDefinitionRequest = Static<typeof CreateCoreDefinitionRequestSchema>

export const CreateCoreDefinitionVersionRequestSchema = Type.Object({
  Cores: Type.Optional(
    Type.Intersect([
      ListOfCoreSchema,
      Type.Any({ description: 'A list of cores in the core definition version.' }),
    ]),
  ),
})

export type CreateCoreDefinitionVersionRequest = Static<
  typeof CreateCoreDefinitionVersionRequestSchema
>

export const CreateDeploymentRequestSchema = Type.Object({
  DeploymentId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ID of the deployment if you wish to redeploy a previous deployment.',
      }),
    ]),
  ),
  DeploymentType: Type.Intersect([
    DeploymentTypeSchema,
    Type.Any({
      description:
        "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
    }),
  ]),
  GroupVersionId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the group version to be deployed.' }),
    ]),
  ),
})

export type CreateDeploymentRequest = Static<typeof CreateDeploymentRequestSchema>

export const CreateDeviceDefinitionRequestSchema = Type.Object({
  InitialVersion: Type.Optional(
    Type.Intersect([
      DeviceDefinitionVersionSchema,
      Type.Any({ description: 'Information about the initial version of the device definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the device definition.' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) to add to the new resource.' })]),
  ),
})

export type CreateDeviceDefinitionRequest = Static<typeof CreateDeviceDefinitionRequestSchema>

export const CreateDeviceDefinitionVersionRequestSchema = Type.Object({
  Devices: Type.Optional(
    Type.Intersect([
      ListOfDeviceSchema,
      Type.Any({ description: 'A list of devices in the definition version.' }),
    ]),
  ),
})

export type CreateDeviceDefinitionVersionRequest = Static<
  typeof CreateDeviceDefinitionVersionRequestSchema
>

export const CreateFunctionDefinitionRequestSchema = Type.Object({
  InitialVersion: Type.Optional(
    Type.Intersect([
      FunctionDefinitionVersionSchema,
      Type.Any({
        description: 'Information about the initial version of the function definition.',
      }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the function definition.' }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) to add to the new resource.' })]),
  ),
})

export type CreateFunctionDefinitionRequest = Static<typeof CreateFunctionDefinitionRequestSchema>

export const CreateFunctionDefinitionVersionRequestSchema = Type.Object(
  {
    DefaultConfig: Type.Optional(
      Type.Intersect([
        FunctionDefaultConfigSchema,
        Type.Any({
          description:
            'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
        }),
      ]),
    ),
    Functions: Type.Optional(
      Type.Intersect([
        ListOfFunctionSchema,
        Type.Any({
          description: 'A list of Lambda functions in this function definition version.',
        }),
      ]),
    ),
  },
  { description: 'Information needed to create a function definition version.' },
)

export type CreateFunctionDefinitionVersionRequest = Static<
  typeof CreateFunctionDefinitionVersionRequestSchema
>

export const CreateGroupCertificateAuthorityRequestSchema = Type.Object({})

export type CreateGroupCertificateAuthorityRequest = Static<
  typeof CreateGroupCertificateAuthorityRequestSchema
>

export const CreateGroupRequestSchema = Type.Object({
  InitialVersion: Type.Optional(
    Type.Intersect([
      GroupVersionSchema,
      Type.Any({ description: 'Information about the initial version of the group.' }),
    ]),
  ),
  Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the group.' })]),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) to add to the new resource.' })]),
  ),
})

export type CreateGroupRequest = Static<typeof CreateGroupRequestSchema>

export const CreateGroupVersionRequestSchema = Type.Object({
  ConnectorDefinitionVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the connector definition version for this group.' }),
    ]),
  ),
  CoreDefinitionVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the core definition version for this group.' }),
    ]),
  ),
  DeviceDefinitionVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the device definition version for this group.' }),
    ]),
  ),
  FunctionDefinitionVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the function definition version for this group.' }),
    ]),
  ),
  LoggerDefinitionVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the logger definition version for this group.' }),
    ]),
  ),
  ResourceDefinitionVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the resource definition version for this group.' }),
    ]),
  ),
  SubscriptionDefinitionVersionArn: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the subscription definition version for this group.' }),
    ]),
  ),
})

export type CreateGroupVersionRequest = Static<typeof CreateGroupVersionRequestSchema>

export const CreateLoggerDefinitionRequestSchema = Type.Object({
  InitialVersion: Type.Optional(
    Type.Intersect([
      LoggerDefinitionVersionSchema,
      Type.Any({ description: 'Information about the initial version of the logger definition.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the logger definition.' })]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) to add to the new resource.' })]),
  ),
})

export type CreateLoggerDefinitionRequest = Static<typeof CreateLoggerDefinitionRequestSchema>

export const CreateLoggerDefinitionVersionRequestSchema = Type.Object({
  Loggers: Type.Optional(
    Type.Intersect([ListOfLoggerSchema, Type.Any({ description: 'A list of loggers.' })]),
  ),
})

export type CreateLoggerDefinitionVersionRequest = Static<
  typeof CreateLoggerDefinitionVersionRequestSchema
>

export const CreateResourceDefinitionRequestSchema = Type.Object({
  InitialVersion: Type.Optional(
    Type.Intersect([
      ResourceDefinitionVersionSchema,
      Type.Any({
        description: 'Information about the initial version of the resource definition.',
      }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the resource definition.' }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) to add to the new resource.' })]),
  ),
})

export type CreateResourceDefinitionRequest = Static<typeof CreateResourceDefinitionRequestSchema>

export const CreateResourceDefinitionVersionRequestSchema = Type.Object({
  Resources: Type.Optional(
    Type.Intersect([ListOfResourceSchema, Type.Any({ description: 'A list of resources.' })]),
  ),
})

export type CreateResourceDefinitionVersionRequest = Static<
  typeof CreateResourceDefinitionVersionRequestSchema
>

export const S3UrlSignerRoleSchema = Type.String({
  description:
    'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
})

export type S3UrlSignerRole = Static<typeof S3UrlSignerRoleSchema>

export const SoftwareToUpdateSchema = Type.Union(
  [Type.Literal('core'), Type.Literal('ota_agent')],
  { description: 'The piece of software on the Greengrass core that will be updated.' },
)

export type SoftwareToUpdate = Static<typeof SoftwareToUpdateSchema>

export const UpdateAgentLogLevelSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('TRACE'),
    Type.Literal('DEBUG'),
    Type.Literal('VERBOSE'),
    Type.Literal('INFO'),
    Type.Literal('WARN'),
    Type.Literal('ERROR'),
    Type.Literal('FATAL'),
  ],
  {
    description:
      'The minimum level of log statements that should be logged by the OTA Agent during an update.',
  },
)

export type UpdateAgentLogLevel = Static<typeof UpdateAgentLogLevelSchema>

export const UpdateTargetsSchema = Type.Array(StringSchema, {
  description:
    'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
})

export type UpdateTargets = Static<typeof UpdateTargetsSchema>

export const UpdateTargetsArchitectureSchema = Type.Union(
  [Type.Literal('armv6l'), Type.Literal('armv7l'), Type.Literal('x86_64'), Type.Literal('aarch64')],
  { description: 'The architecture of the cores which are the targets of an update.' },
)

export type UpdateTargetsArchitecture = Static<typeof UpdateTargetsArchitectureSchema>

export const UpdateTargetsOperatingSystemSchema = Type.Union(
  [
    Type.Literal('ubuntu'),
    Type.Literal('raspbian'),
    Type.Literal('amazon_linux'),
    Type.Literal('openwrt'),
  ],
  { description: 'The operating system of the cores which are the targets of an update.' },
)

export type UpdateTargetsOperatingSystem = Static<typeof UpdateTargetsOperatingSystemSchema>

export const CreateSoftwareUpdateJobRequestSchema = Type.Object({
  S3UrlSignerRole: S3UrlSignerRoleSchema,
  SoftwareToUpdate: SoftwareToUpdateSchema,
  UpdateAgentLogLevel: Type.Optional(UpdateAgentLogLevelSchema),
  UpdateTargets: UpdateTargetsSchema,
  UpdateTargetsArchitecture: UpdateTargetsArchitectureSchema,
  UpdateTargetsOperatingSystem: UpdateTargetsOperatingSystemSchema,
})

export type CreateSoftwareUpdateJobRequest = Static<typeof CreateSoftwareUpdateJobRequestSchema>

export const CreateSubscriptionDefinitionRequestSchema = Type.Object({
  InitialVersion: Type.Optional(
    Type.Intersect([
      SubscriptionDefinitionVersionSchema,
      Type.Any({
        description: 'Information about the initial version of the subscription definition.',
      }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the subscription definition.' }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) to add to the new resource.' })]),
  ),
})

export type CreateSubscriptionDefinitionRequest = Static<
  typeof CreateSubscriptionDefinitionRequestSchema
>

export const CreateSubscriptionDefinitionVersionRequestSchema = Type.Object({
  Subscriptions: Type.Optional(
    Type.Intersect([
      ListOfSubscriptionSchema,
      Type.Any({ description: 'A list of subscriptions.' }),
    ]),
  ),
})

export type CreateSubscriptionDefinitionVersionRequest = Static<
  typeof CreateSubscriptionDefinitionVersionRequestSchema
>

export const DeleteConnectorDefinitionRequestSchema = Type.Object({})

export type DeleteConnectorDefinitionRequest = Static<typeof DeleteConnectorDefinitionRequestSchema>

export const DeleteCoreDefinitionRequestSchema = Type.Object({})

export type DeleteCoreDefinitionRequest = Static<typeof DeleteCoreDefinitionRequestSchema>

export const DeleteDeviceDefinitionRequestSchema = Type.Object({})

export type DeleteDeviceDefinitionRequest = Static<typeof DeleteDeviceDefinitionRequestSchema>

export const DeleteFunctionDefinitionRequestSchema = Type.Object({})

export type DeleteFunctionDefinitionRequest = Static<typeof DeleteFunctionDefinitionRequestSchema>

export const DeleteGroupRequestSchema = Type.Object({})

export type DeleteGroupRequest = Static<typeof DeleteGroupRequestSchema>

export const DeleteLoggerDefinitionRequestSchema = Type.Object({})

export type DeleteLoggerDefinitionRequest = Static<typeof DeleteLoggerDefinitionRequestSchema>

export const DeleteResourceDefinitionRequestSchema = Type.Object({})

export type DeleteResourceDefinitionRequest = Static<typeof DeleteResourceDefinitionRequestSchema>

export const DeleteSubscriptionDefinitionRequestSchema = Type.Object({})

export type DeleteSubscriptionDefinitionRequest = Static<
  typeof DeleteSubscriptionDefinitionRequestSchema
>

export const DisassociateRoleFromGroupRequestSchema = Type.Object({})

export type DisassociateRoleFromGroupRequest = Static<typeof DisassociateRoleFromGroupRequestSchema>

export const DisassociateServiceRoleFromAccountRequestSchema = Type.Object({})

export type DisassociateServiceRoleFromAccountRequest = Static<
  typeof DisassociateServiceRoleFromAccountRequestSchema
>

export const GetAssociatedRoleRequestSchema = Type.Object({})

export type GetAssociatedRoleRequest = Static<typeof GetAssociatedRoleRequestSchema>

export const GetBulkDeploymentStatusRequestSchema = Type.Object({})

export type GetBulkDeploymentStatusRequest = Static<typeof GetBulkDeploymentStatusRequestSchema>

export const GetConnectivityInfoRequestSchema = Type.Object({})

export type GetConnectivityInfoRequest = Static<typeof GetConnectivityInfoRequestSchema>

export const GetConnectorDefinitionRequestSchema = Type.Object({})

export type GetConnectorDefinitionRequest = Static<typeof GetConnectorDefinitionRequestSchema>

export const GetConnectorDefinitionVersionRequestSchema = Type.Object({})

export type GetConnectorDefinitionVersionRequest = Static<
  typeof GetConnectorDefinitionVersionRequestSchema
>

export const GetCoreDefinitionRequestSchema = Type.Object({})

export type GetCoreDefinitionRequest = Static<typeof GetCoreDefinitionRequestSchema>

export const GetCoreDefinitionVersionRequestSchema = Type.Object({})

export type GetCoreDefinitionVersionRequest = Static<typeof GetCoreDefinitionVersionRequestSchema>

export const GetDeploymentStatusRequestSchema = Type.Object({})

export type GetDeploymentStatusRequest = Static<typeof GetDeploymentStatusRequestSchema>

export const GetDeviceDefinitionRequestSchema = Type.Object({})

export type GetDeviceDefinitionRequest = Static<typeof GetDeviceDefinitionRequestSchema>

export const GetDeviceDefinitionVersionRequestSchema = Type.Object({})

export type GetDeviceDefinitionVersionRequest = Static<
  typeof GetDeviceDefinitionVersionRequestSchema
>

export const GetFunctionDefinitionRequestSchema = Type.Object({})

export type GetFunctionDefinitionRequest = Static<typeof GetFunctionDefinitionRequestSchema>

export const GetFunctionDefinitionVersionRequestSchema = Type.Object({})

export type GetFunctionDefinitionVersionRequest = Static<
  typeof GetFunctionDefinitionVersionRequestSchema
>

export const GetGroupCertificateAuthorityRequestSchema = Type.Object({})

export type GetGroupCertificateAuthorityRequest = Static<
  typeof GetGroupCertificateAuthorityRequestSchema
>

export const GetGroupCertificateConfigurationRequestSchema = Type.Object({})

export type GetGroupCertificateConfigurationRequest = Static<
  typeof GetGroupCertificateConfigurationRequestSchema
>

export const GetGroupRequestSchema = Type.Object({})

export type GetGroupRequest = Static<typeof GetGroupRequestSchema>

export const GetGroupVersionRequestSchema = Type.Object({})

export type GetGroupVersionRequest = Static<typeof GetGroupVersionRequestSchema>

export const GetLoggerDefinitionRequestSchema = Type.Object({})

export type GetLoggerDefinitionRequest = Static<typeof GetLoggerDefinitionRequestSchema>

export const GetLoggerDefinitionVersionRequestSchema = Type.Object({})

export type GetLoggerDefinitionVersionRequest = Static<
  typeof GetLoggerDefinitionVersionRequestSchema
>

export const GetResourceDefinitionRequestSchema = Type.Object({})

export type GetResourceDefinitionRequest = Static<typeof GetResourceDefinitionRequestSchema>

export const GetResourceDefinitionVersionRequestSchema = Type.Object({})

export type GetResourceDefinitionVersionRequest = Static<
  typeof GetResourceDefinitionVersionRequestSchema
>

export const GetServiceRoleForAccountRequestSchema = Type.Object({})

export type GetServiceRoleForAccountRequest = Static<typeof GetServiceRoleForAccountRequestSchema>

export const GetSubscriptionDefinitionRequestSchema = Type.Object({})

export type GetSubscriptionDefinitionRequest = Static<typeof GetSubscriptionDefinitionRequestSchema>

export const GetSubscriptionDefinitionVersionRequestSchema = Type.Object({})

export type GetSubscriptionDefinitionVersionRequest = Static<
  typeof GetSubscriptionDefinitionVersionRequestSchema
>

export const GetThingRuntimeConfigurationRequestSchema = Type.Object({})

export type GetThingRuntimeConfigurationRequest = Static<
  typeof GetThingRuntimeConfigurationRequestSchema
>

export const ListBulkDeploymentDetailedReportsRequestSchema = Type.Object({})

export type ListBulkDeploymentDetailedReportsRequest = Static<
  typeof ListBulkDeploymentDetailedReportsRequestSchema
>

export const ListBulkDeploymentsRequestSchema = Type.Object({})

export type ListBulkDeploymentsRequest = Static<typeof ListBulkDeploymentsRequestSchema>

export const ListConnectorDefinitionVersionsRequestSchema = Type.Object({})

export type ListConnectorDefinitionVersionsRequest = Static<
  typeof ListConnectorDefinitionVersionsRequestSchema
>

export const ListConnectorDefinitionsRequestSchema = Type.Object({})

export type ListConnectorDefinitionsRequest = Static<typeof ListConnectorDefinitionsRequestSchema>

export const ListCoreDefinitionVersionsRequestSchema = Type.Object({})

export type ListCoreDefinitionVersionsRequest = Static<
  typeof ListCoreDefinitionVersionsRequestSchema
>

export const ListCoreDefinitionsRequestSchema = Type.Object({})

export type ListCoreDefinitionsRequest = Static<typeof ListCoreDefinitionsRequestSchema>

export const ListDeploymentsRequestSchema = Type.Object({})

export type ListDeploymentsRequest = Static<typeof ListDeploymentsRequestSchema>

export const ListDeviceDefinitionVersionsRequestSchema = Type.Object({})

export type ListDeviceDefinitionVersionsRequest = Static<
  typeof ListDeviceDefinitionVersionsRequestSchema
>

export const ListDeviceDefinitionsRequestSchema = Type.Object({})

export type ListDeviceDefinitionsRequest = Static<typeof ListDeviceDefinitionsRequestSchema>

export const ListFunctionDefinitionVersionsRequestSchema = Type.Object({})

export type ListFunctionDefinitionVersionsRequest = Static<
  typeof ListFunctionDefinitionVersionsRequestSchema
>

export const ListFunctionDefinitionsRequestSchema = Type.Object({})

export type ListFunctionDefinitionsRequest = Static<typeof ListFunctionDefinitionsRequestSchema>

export const ListGroupCertificateAuthoritiesRequestSchema = Type.Object({})

export type ListGroupCertificateAuthoritiesRequest = Static<
  typeof ListGroupCertificateAuthoritiesRequestSchema
>

export const ListGroupVersionsRequestSchema = Type.Object({})

export type ListGroupVersionsRequest = Static<typeof ListGroupVersionsRequestSchema>

export const ListGroupsRequestSchema = Type.Object({})

export type ListGroupsRequest = Static<typeof ListGroupsRequestSchema>

export const ListLoggerDefinitionVersionsRequestSchema = Type.Object({})

export type ListLoggerDefinitionVersionsRequest = Static<
  typeof ListLoggerDefinitionVersionsRequestSchema
>

export const ListLoggerDefinitionsRequestSchema = Type.Object({})

export type ListLoggerDefinitionsRequest = Static<typeof ListLoggerDefinitionsRequestSchema>

export const ListResourceDefinitionVersionsRequestSchema = Type.Object({})

export type ListResourceDefinitionVersionsRequest = Static<
  typeof ListResourceDefinitionVersionsRequestSchema
>

export const ListResourceDefinitionsRequestSchema = Type.Object({})

export type ListResourceDefinitionsRequest = Static<typeof ListResourceDefinitionsRequestSchema>

export const ListSubscriptionDefinitionVersionsRequestSchema = Type.Object({})

export type ListSubscriptionDefinitionVersionsRequest = Static<
  typeof ListSubscriptionDefinitionVersionsRequestSchema
>

export const ListSubscriptionDefinitionsRequestSchema = Type.Object({})

export type ListSubscriptionDefinitionsRequest = Static<
  typeof ListSubscriptionDefinitionsRequestSchema
>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ResetDeploymentsRequestSchema = Type.Object(
  {
    Force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'If true, performs a best-effort only core reset.' }),
      ]),
    ),
  },
  { description: 'Information needed to reset deployments.' },
)

export type ResetDeploymentsRequest = Static<typeof ResetDeploymentsRequestSchema>

export const StartBulkDeploymentRequestSchema = Type.Object({
  ExecutionRoleArn: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
    }),
  ]),
  InputFileUri: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
    }),
  ]),
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'Tag(s) to add to the new resource.' })]),
  ),
})

export type StartBulkDeploymentRequest = Static<typeof StartBulkDeploymentRequestSchema>

export const StopBulkDeploymentRequestSchema = Type.Object({})

export type StopBulkDeploymentRequest = Static<typeof StopBulkDeploymentRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  { tags: Type.Optional(TagsSchema) },
  { description: 'A map of the key-value pairs for the resource tag.' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TelemetryConfigurationUpdateSchema = Type.Object(
  {
    Telemetry: Type.Intersect([
      TelemetrySchema,
      Type.Any({ description: 'Configure telemetry to be on or off.' }),
    ]),
  },
  { description: 'Configuration settings for running telemetry.' },
)

export type TelemetryConfigurationUpdate = Static<typeof TelemetryConfigurationUpdateSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateConnectivityInfoRequestSchema = Type.Object(
  {
    ConnectivityInfo: Type.Optional(
      Type.Intersect([
        ListOfConnectivityInfoSchema,
        Type.Any({ description: 'A list of connectivity info.' }),
      ]),
    ),
  },
  { description: 'Connectivity information.' },
)

export type UpdateConnectivityInfoRequest = Static<typeof UpdateConnectivityInfoRequestSchema>

export const UpdateConnectorDefinitionRequestSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type UpdateConnectorDefinitionRequest = Static<typeof UpdateConnectorDefinitionRequestSchema>

export const UpdateCoreDefinitionRequestSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type UpdateCoreDefinitionRequest = Static<typeof UpdateCoreDefinitionRequestSchema>

export const UpdateDeviceDefinitionRequestSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type UpdateDeviceDefinitionRequest = Static<typeof UpdateDeviceDefinitionRequestSchema>

export const UpdateFunctionDefinitionRequestSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type UpdateFunctionDefinitionRequest = Static<typeof UpdateFunctionDefinitionRequestSchema>

export const UpdateGroupCertificateConfigurationRequestSchema = Type.Object({
  CertificateExpiryInMilliseconds: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The amount of time remaining before the certificate expires, in milliseconds.',
      }),
    ]),
  ),
})

export type UpdateGroupCertificateConfigurationRequest = Static<
  typeof UpdateGroupCertificateConfigurationRequestSchema
>

export const UpdateGroupRequestSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type UpdateGroupRequest = Static<typeof UpdateGroupRequestSchema>

export const UpdateLoggerDefinitionRequestSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type UpdateLoggerDefinitionRequest = Static<typeof UpdateLoggerDefinitionRequestSchema>

export const UpdateResourceDefinitionRequestSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type UpdateResourceDefinitionRequest = Static<typeof UpdateResourceDefinitionRequestSchema>

export const UpdateSubscriptionDefinitionRequestSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The name of the definition.' })]),
  ),
})

export type UpdateSubscriptionDefinitionRequest = Static<
  typeof UpdateSubscriptionDefinitionRequestSchema
>

export const UpdateThingRuntimeConfigurationRequestSchema = Type.Object({
  TelemetryConfiguration: Type.Optional(
    Type.Intersect([
      TelemetryConfigurationUpdateSchema,
      Type.Any({ description: 'Configuration for telemetry service.' }),
    ]),
  ),
})

export type UpdateThingRuntimeConfigurationRequest = Static<
  typeof UpdateThingRuntimeConfigurationRequestSchema
>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
