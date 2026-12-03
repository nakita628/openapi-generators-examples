import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().meta({ ref: '__string' })

export type String = z.infer<typeof StringSchema>

export const AssociateRoleToGroupResponseSchema = z
  .object({
    AssociatedAt: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the role ARN was associated with the group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateRoleToGroupResponse' })

export type AssociateRoleToGroupResponse = z.infer<typeof AssociateRoleToGroupResponseSchema>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = z
  .any()
  .meta({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const AssociateServiceRoleToAccountResponseSchema = z
  .object({
    AssociatedAt: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The time when the service role was associated with the account.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateServiceRoleToAccountResponse' })

export type AssociateServiceRoleToAccountResponse = z.infer<
  typeof AssociateServiceRoleToAccountResponseSchema
>

export const CreateConnectorDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateConnectorDefinitionResponse' })

export type CreateConnectorDefinitionResponse = z.infer<
  typeof CreateConnectorDefinitionResponseSchema
>

export const MapOfStringSchema = z.record(z.string(), StringSchema).meta({ ref: '__mapOf__string' })

export type MapOfString = z.infer<typeof MapOfStringSchema>

export const ConnectorSchema = z
  .object({
    ConnectorArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the connector.' }),
    ),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A descriptive or arbitrary ID for the connector. This value must be unique within the connector definition version. Max length is 128 characters with pattern [a-zA-Z0-9:_-]+.',
        }),
    ),
    Parameters: z
      .intersection(
        MapOfStringSchema,
        z.any().meta({ description: 'The parameters or configuration that the connector uses.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a connector. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services.',
  })
  .meta({ ref: 'Connector' })

export type Connector = z.infer<typeof ConnectorSchema>

export const ListOfConnectorSchema = z.array(ConnectorSchema).meta({ ref: '__listOfConnector' })

export type ListOfConnector = z.infer<typeof ListOfConnectorSchema>

export const CreateConnectorDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the version.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the version was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the parent definition that the version is associated with.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateConnectorDefinitionVersionResponse' })

export type CreateConnectorDefinitionVersionResponse = z.infer<
  typeof CreateConnectorDefinitionVersionResponseSchema
>

export const CreateCoreDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateCoreDefinitionResponse' })

export type CreateCoreDefinitionResponse = z.infer<typeof CreateCoreDefinitionResponseSchema>

export const BooleanSchema = z.boolean().meta({ ref: '__boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const CoreSchema = z
  .object({
    CertificateArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the certificate associated with the core.' }),
    ),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A descriptive or arbitrary ID for the core. This value must be unique within the core definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
        }),
    ),
    SyncShadow: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: "If true, the core's local shadow is automatically synced with the cloud.",
          }),
      )
      .exactOptional(),
    ThingArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the thing which is the core.' }),
    ),
  })
  .meta({ description: 'Information about a core.' })
  .meta({ ref: 'Core' })

export type Core = z.infer<typeof CoreSchema>

export const ListOfCoreSchema = z.array(CoreSchema).meta({ ref: '__listOfCore' })

export type ListOfCore = z.infer<typeof ListOfCoreSchema>

export const CreateCoreDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the version.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the version was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the parent definition that the version is associated with.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateCoreDefinitionVersionResponse' })

export type CreateCoreDefinitionVersionResponse = z.infer<
  typeof CreateCoreDefinitionVersionResponseSchema
>

export const CreateDeploymentResponseSchema = z
  .object({
    DeploymentArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the deployment.' }))
      .exactOptional(),
    DeploymentId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the deployment.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateDeploymentResponse' })

export type CreateDeploymentResponse = z.infer<typeof CreateDeploymentResponseSchema>

export const CreateDeviceDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateDeviceDefinitionResponse' })

export type CreateDeviceDefinitionResponse = z.infer<typeof CreateDeviceDefinitionResponseSchema>

export const DeviceSchema = z
  .object({
    CertificateArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the certificate associated with the device.' }),
    ),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A descriptive or arbitrary ID for the device. This value must be unique within the device definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
        }),
    ),
    SyncShadow: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "If true, the device's local shadow will be automatically synced with the cloud.",
          }),
      )
      .exactOptional(),
    ThingArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The thing ARN of the device.' }),
    ),
  })
  .meta({ description: 'Information about a device.' })
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const ListOfDeviceSchema = z.array(DeviceSchema).meta({ ref: '__listOfDevice' })

export type ListOfDevice = z.infer<typeof ListOfDeviceSchema>

export const CreateDeviceDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the version.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the version was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the parent definition that the version is associated with.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateDeviceDefinitionVersionResponse' })

export type CreateDeviceDefinitionVersionResponse = z.infer<
  typeof CreateDeviceDefinitionVersionResponseSchema
>

export const CreateFunctionDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateFunctionDefinitionResponse' })

export type CreateFunctionDefinitionResponse = z.infer<
  typeof CreateFunctionDefinitionResponseSchema
>

export const FunctionIsolationModeSchema = z
  .enum(['GreengrassContainer', 'NoContainer'])
  .meta({
    description:
      'Specifies whether the Lambda function runs in a Greengrass container (default) or without containerization. Unless your scenario requires that you run without containerization, we recommend that you run in a Greengrass container. Omit this value to run the Lambda function with the default containerization for the group.',
  })
  .meta({ ref: 'FunctionIsolationMode' })

export type FunctionIsolationMode = z.infer<typeof FunctionIsolationModeSchema>

export const IntegerSchema = z.int().meta({ ref: '__integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const FunctionRunAsConfigSchema = z
  .object({
    Gid: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The group ID whose permissions are used to run a Lambda function.',
          }),
      )
      .exactOptional(),
    Uid: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The user ID whose permissions are used to run a Lambda function.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the user and group whose permissions are used when running the Lambda function. You can specify one or both values to override the default values. We recommend that you avoid running as root unless absolutely necessary to minimize the risk of unintended changes or malicious attacks. To run as root, you must set ''IsolationMode'' to ''NoContainer'' and update config.json in ''greengrass-root/config'' to set ''allowFunctionsToRunAsRoot'' to ''yes''.",
  })
  .meta({ ref: 'FunctionRunAsConfig' })

export type FunctionRunAsConfig = z.infer<typeof FunctionRunAsConfigSchema>

export const FunctionDefaultExecutionConfigSchema = z
  .object({
    IsolationMode: FunctionIsolationModeSchema.exactOptional(),
    RunAs: FunctionRunAsConfigSchema.exactOptional(),
  })
  .meta({ description: 'Configuration information that specifies how a Lambda function runs. ' })
  .meta({ ref: 'FunctionDefaultExecutionConfig' })

export type FunctionDefaultExecutionConfig = z.infer<typeof FunctionDefaultExecutionConfigSchema>

export const FunctionDefaultConfigSchema = z
  .object({ Execution: FunctionDefaultExecutionConfigSchema.exactOptional() })
  .meta({
    description:
      'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
  })
  .meta({ ref: 'FunctionDefaultConfig' })

export type FunctionDefaultConfig = z.infer<typeof FunctionDefaultConfigSchema>

export const EncodingTypeSchema = z.enum(['binary', 'json']).meta({ ref: 'EncodingType' })

export type EncodingType = z.infer<typeof EncodingTypeSchema>

export const FunctionExecutionConfigSchema = z
  .object({
    IsolationMode: FunctionIsolationModeSchema.exactOptional(),
    RunAs: FunctionRunAsConfigSchema.exactOptional(),
  })
  .meta({ description: 'Configuration information that specifies how a Lambda function runs. ' })
  .meta({ ref: 'FunctionExecutionConfig' })

export type FunctionExecutionConfig = z.infer<typeof FunctionExecutionConfigSchema>

export const PermissionSchema = z
  .enum(['ro', 'rw'])
  .meta({ description: 'The type of permission a function has to access a resource.' })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const ResourceAccessPolicySchema = z
  .object({
    Permission: z
      .intersection(
        PermissionSchema,
        z
          .any()
          .meta({
            description:
              "The permissions that the Lambda function has to the resource. Can be one of ''rw'' (read/write) or ''ro'' (read-only).",
          }),
      )
      .exactOptional(),
    ResourceId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the resource. (This ID is assigned to the resource when you create the resource definiton.)',
        }),
    ),
  })
  .meta({ description: 'A policy used by the function to access a resource.' })
  .meta({ ref: 'ResourceAccessPolicy' })

export type ResourceAccessPolicy = z.infer<typeof ResourceAccessPolicySchema>

export const ListOfResourceAccessPolicySchema = z
  .array(ResourceAccessPolicySchema)
  .meta({ ref: '__listOfResourceAccessPolicy' })

export type ListOfResourceAccessPolicy = z.infer<typeof ListOfResourceAccessPolicySchema>

export const FunctionConfigurationEnvironmentSchema = z
  .object({
    AccessSysfs: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "If true, the Lambda function is allowed to access the host's /sys folder. Use this when the Lambda function needs to read device information from /sys. This setting applies only when you run the Lambda function in a Greengrass container.",
          }),
      )
      .exactOptional(),
    Execution: z
      .intersection(
        FunctionExecutionConfigSchema,
        z.any().meta({ description: 'Configuration related to executing the Lambda function' }),
      )
      .exactOptional(),
    ResourceAccessPolicies: z
      .intersection(
        ListOfResourceAccessPolicySchema,
        z
          .any()
          .meta({
            description:
              'A list of the resources, with their permissions, to which the Lambda function will be granted access. A Lambda function can have at most 10 resources. ResourceAccessPolicies apply only when you run the Lambda function in a Greengrass container.',
          }),
      )
      .exactOptional(),
    Variables: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({ description: "Environment variables for the Lambda function's configuration." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The environment configuration of the function.' })
  .meta({ ref: 'FunctionConfigurationEnvironment' })

export type FunctionConfigurationEnvironment = z.infer<
  typeof FunctionConfigurationEnvironmentSchema
>

export const FunctionConfigurationSchema = z
  .object({
    EncodingType: z
      .intersection(
        EncodingTypeSchema,
        z
          .any()
          .meta({
            description:
              "The expected encoding type of the input payload for the function. The default is ''json''.",
          }),
      )
      .exactOptional(),
    Environment: z
      .intersection(
        FunctionConfigurationEnvironmentSchema,
        z.any().meta({ description: 'The environment configuration of the function.' }),
      )
      .exactOptional(),
    ExecArgs: z
      .intersection(StringSchema, z.any().meta({ description: 'The execution arguments.' }))
      .exactOptional(),
    Executable: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the function executable.' }),
      )
      .exactOptional(),
    MemorySize: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The memory size, in KB, which the function requires. This setting is not applicable and should be cleared when you run the Lambda function without containerization.',
          }),
      )
      .exactOptional(),
    Pinned: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if the function is pinned. Pinned means the function is long-lived and starts when the core starts.',
          }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The allowed function execution time, after which Lambda should terminate the function. This timeout still applies to pinned Lambda functions for each request.',
          }),
      )
      .exactOptional(),
    FunctionRuntimeOverride: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Lambda runtime supported by Greengrass which is to be used instead of the one specified in the Lambda function.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of the Lambda function.' })
  .meta({ ref: 'FunctionConfiguration' })

export type FunctionConfiguration = z.infer<typeof FunctionConfigurationSchema>

export const FunctionSchema = z
  .object({
    FunctionArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the Lambda function.' }))
      .exactOptional(),
    FunctionConfiguration: z
      .intersection(
        FunctionConfigurationSchema,
        z.any().meta({ description: 'The configuration of the Lambda function.' }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A descriptive or arbitrary ID for the function. This value must be unique within the function definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
        }),
    ),
  })
  .meta({ description: 'Information about a Lambda function.' })
  .meta({ ref: 'Function' })

export type Function = z.infer<typeof FunctionSchema>

export const ListOfFunctionSchema = z.array(FunctionSchema).meta({ ref: '__listOfFunction' })

export type ListOfFunction = z.infer<typeof ListOfFunctionSchema>

export const CreateFunctionDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the version.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the version was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the parent definition that the version is associated with.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateFunctionDefinitionVersionResponse' })

export type CreateFunctionDefinitionVersionResponse = z.infer<
  typeof CreateFunctionDefinitionVersionResponseSchema
>

export const CreateGroupResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateGroupResponse' })

export type CreateGroupResponse = z.infer<typeof CreateGroupResponseSchema>

export const CreateGroupCertificateAuthorityResponseSchema = z
  .object({
    GroupCertificateAuthorityArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the group certificate authority.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateGroupCertificateAuthorityResponse' })

export type CreateGroupCertificateAuthorityResponse = z.infer<
  typeof CreateGroupCertificateAuthorityResponseSchema
>

export const CreateGroupVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the version.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the version was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the parent definition that the version is associated with.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateGroupVersionResponse' })

export type CreateGroupVersionResponse = z.infer<typeof CreateGroupVersionResponseSchema>

export const CreateLoggerDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateLoggerDefinitionResponse' })

export type CreateLoggerDefinitionResponse = z.infer<typeof CreateLoggerDefinitionResponseSchema>

export const LoggerComponentSchema = z
  .enum(['GreengrassSystem', 'Lambda'])
  .meta({ ref: 'LoggerComponent' })

export type LoggerComponent = z.infer<typeof LoggerComponentSchema>

export const LoggerLevelSchema = z
  .enum(['DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'])
  .meta({ ref: 'LoggerLevel' })

export type LoggerLevel = z.infer<typeof LoggerLevelSchema>

export const LoggerTypeSchema = z.enum(['FileSystem', 'AWSCloudWatch']).meta({ ref: 'LoggerType' })

export type LoggerType = z.infer<typeof LoggerTypeSchema>

export const LoggerSchema = z
  .object({
    Component: z.intersection(
      LoggerComponentSchema,
      z.any().meta({ description: 'The component that will be subject to logging.' }),
    ),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A descriptive or arbitrary ID for the logger. This value must be unique within the logger definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
        }),
    ),
    Level: z.intersection(
      LoggerLevelSchema,
      z.any().meta({ description: 'The level of the logs.' }),
    ),
    Space: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The amount of file space, in KB, to use if the local file system is used for logging purposes.',
          }),
      )
      .exactOptional(),
    Type: z.intersection(
      LoggerTypeSchema,
      z.any().meta({ description: 'The type of log output which will be used.' }),
    ),
  })
  .meta({ description: 'Information about a logger' })
  .meta({ ref: 'Logger' })

export type Logger = z.infer<typeof LoggerSchema>

export const ListOfLoggerSchema = z.array(LoggerSchema).meta({ ref: '__listOfLogger' })

export type ListOfLogger = z.infer<typeof ListOfLoggerSchema>

export const CreateLoggerDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the version.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the version was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the parent definition that the version is associated with.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateLoggerDefinitionVersionResponse' })

export type CreateLoggerDefinitionVersionResponse = z.infer<
  typeof CreateLoggerDefinitionVersionResponseSchema
>

export const CreateResourceDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateResourceDefinitionResponse' })

export type CreateResourceDefinitionResponse = z.infer<
  typeof CreateResourceDefinitionResponseSchema
>

export const GroupOwnerSettingSchema = z
  .object({
    AutoAddGroupOwner: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If true, AWS IoT Greengrass automatically adds the specified Linux OS group owner of the resource to the Lambda process privileges. Thus the Lambda process will have the file access permissions of the added Linux group.',
          }),
      )
      .exactOptional(),
    GroupOwner: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Linux OS group whose privileges will be added to the Lambda process. This field is optional.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Group owner related settings for local resources.' })
  .meta({ ref: 'GroupOwnerSetting' })

export type GroupOwnerSetting = z.infer<typeof GroupOwnerSettingSchema>

export const LocalDeviceResourceDataSchema = z
  .object({
    GroupOwnerSetting: z
      .intersection(
        GroupOwnerSettingSchema,
        z.any().meta({ description: 'Group/owner related settings for local resources.' }),
      )
      .exactOptional(),
    SourcePath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The local absolute path of the device resource. The source path for a device resource can refer only to a character device or block device under ''/dev''.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes that define a local device resource.' })
  .meta({ ref: 'LocalDeviceResourceData' })

export type LocalDeviceResourceData = z.infer<typeof LocalDeviceResourceDataSchema>

export const LocalVolumeResourceDataSchema = z
  .object({
    DestinationPath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The absolute local path of the resource inside the Lambda environment.',
          }),
      )
      .exactOptional(),
    GroupOwnerSetting: z
      .intersection(
        GroupOwnerSettingSchema,
        z
          .any()
          .meta({
            description:
              'Allows you to configure additional group privileges for the Lambda process. This field is optional.',
          }),
      )
      .exactOptional(),
    SourcePath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The local absolute path of the volume resource on the host. The source path for a volume resource type cannot start with ''/sys''.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes that define a local volume resource.' })
  .meta({ ref: 'LocalVolumeResourceData' })

export type LocalVolumeResourceData = z.infer<typeof LocalVolumeResourceDataSchema>

export const ResourceDownloadOwnerSettingSchema = z
  .object({
    GroupOwner: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The group owner of the resource. This is the name of an existing Linux OS group on the system or a GID. The group's permissions are added to the Lambda process.",
        }),
    ),
    GroupPermission: z.intersection(
      PermissionSchema,
      z
        .any()
        .meta({
          description:
            "The permissions that the group owner has to the resource. Valid values are ''rw'' (read/write) or ''ro'' (read-only).",
        }),
    ),
  })
  .meta({ description: 'The owner setting for downloaded machine learning resources.' })
  .meta({ ref: 'ResourceDownloadOwnerSetting' })

export type ResourceDownloadOwnerSetting = z.infer<typeof ResourceDownloadOwnerSettingSchema>

export const S3MachineLearningModelResourceDataSchema = z
  .object({
    DestinationPath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The absolute local path of the resource inside the Lambda environment.',
          }),
      )
      .exactOptional(),
    OwnerSetting: ResourceDownloadOwnerSettingSchema.exactOptional(),
    S3Uri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URI of the source model in an S3 bucket. The model package must be in tar.gz or .zip format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes that define an Amazon S3 machine learning resource.' })
  .meta({ ref: 'S3MachineLearningModelResourceData' })

export type S3MachineLearningModelResourceData = z.infer<
  typeof S3MachineLearningModelResourceDataSchema
>

export const SageMakerMachineLearningModelResourceDataSchema = z
  .object({
    DestinationPath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The absolute local path of the resource inside the Lambda environment.',
          }),
      )
      .exactOptional(),
    OwnerSetting: ResourceDownloadOwnerSettingSchema.exactOptional(),
    SageMakerJobArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon SageMaker training job that represents the source model.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes that define an Amazon SageMaker machine learning resource.' })
  .meta({ ref: 'SageMakerMachineLearningModelResourceData' })

export type SageMakerMachineLearningModelResourceData = z.infer<
  typeof SageMakerMachineLearningModelResourceDataSchema
>

export const ListOfStringSchema = z.array(StringSchema).meta({ ref: '__listOf__string' })

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const SecretsManagerSecretResourceDataSchema = z
  .object({
    ARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The ARN of the Secrets Manager secret to make available on the core. The value of the secret's latest version (represented by the ''AWSCURRENT'' staging label) is included by default.",
          }),
      )
      .exactOptional(),
    AdditionalStagingLabelsToDownload: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              "Optional. The staging labels whose values you want to make available on the core, in addition to ''AWSCURRENT''.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Attributes that define a secret resource, which references a secret from AWS Secrets Manager. AWS IoT Greengrass stores a local, encrypted copy of the secret on the Greengrass core, where it can be securely accessed by connectors and Lambda functions.',
  })
  .meta({ ref: 'SecretsManagerSecretResourceData' })

export type SecretsManagerSecretResourceData = z.infer<
  typeof SecretsManagerSecretResourceDataSchema
>

export const ResourceDataContainerSchema = z
  .object({
    LocalDeviceResourceData: z
      .intersection(
        LocalDeviceResourceDataSchema,
        z.any().meta({ description: 'Attributes that define the local device resource.' }),
      )
      .exactOptional(),
    LocalVolumeResourceData: z
      .intersection(
        LocalVolumeResourceDataSchema,
        z.any().meta({ description: 'Attributes that define the local volume resource.' }),
      )
      .exactOptional(),
    S3MachineLearningModelResourceData: z
      .intersection(
        S3MachineLearningModelResourceDataSchema,
        z
          .any()
          .meta({ description: 'Attributes that define an Amazon S3 machine learning resource.' }),
      )
      .exactOptional(),
    SageMakerMachineLearningModelResourceData: z
      .intersection(
        SageMakerMachineLearningModelResourceDataSchema,
        z
          .any()
          .meta({
            description: 'Attributes that define an Amazon SageMaker machine learning resource.',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretResourceData: z
      .intersection(
        SecretsManagerSecretResourceDataSchema,
        z
          .any()
          .meta({
            description:
              'Attributes that define a secret resource, which references a secret from AWS Secrets Manager.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A container for resource data. The container takes only one of the following supported resource data types: ''LocalDeviceResourceData'', ''LocalVolumeResourceData'', ''SageMakerMachineLearningModelResourceData'', ''S3MachineLearningModelResourceData'', ''SecretsManagerSecretResourceData''.",
  })
  .meta({ ref: 'ResourceDataContainer' })

export type ResourceDataContainer = z.infer<typeof ResourceDataContainerSchema>

export const ResourceSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The resource ID, used to refer to a resource in the Lambda function configuration. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''. This must be unique within a Greengrass group.",
        }),
    ),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive resource name, which is displayed on the AWS IoT Greengrass console. Max length 128 characters with pattern ''[a-zA-Z0-9:_-]+''. This must be unique within a Greengrass group.",
        }),
    ),
    ResourceDataContainer: z.intersection(
      ResourceDataContainerSchema,
      z.any().meta({ description: 'A container of data for all resource types.' }),
    ),
  })
  .meta({ description: 'Information about a resource.' })
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const ListOfResourceSchema = z.array(ResourceSchema).meta({ ref: '__listOfResource' })

export type ListOfResource = z.infer<typeof ListOfResourceSchema>

export const CreateResourceDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the version.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the version was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the parent definition that the version is associated with.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateResourceDefinitionVersionResponse' })

export type CreateResourceDefinitionVersionResponse = z.infer<
  typeof CreateResourceDefinitionVersionResponseSchema
>

export const CreateSoftwareUpdateJobResponseSchema = z
  .object({
    IotJobArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The IoT Job ARN corresponding to this update.' }),
      )
      .exactOptional(),
    IotJobId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The IoT Job Id corresponding to this update.' }),
      )
      .exactOptional(),
    PlatformSoftwareVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The software version installed on the device or devices after the update.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateSoftwareUpdateJobResponse' })

export type CreateSoftwareUpdateJobResponse = z.infer<typeof CreateSoftwareUpdateJobResponseSchema>

export const CreateSubscriptionDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateSubscriptionDefinitionResponse' })

export type CreateSubscriptionDefinitionResponse = z.infer<
  typeof CreateSubscriptionDefinitionResponseSchema
>

export const SubscriptionSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A descriptive or arbitrary ID for the subscription. This value must be unique within the subscription definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
        }),
    ),
    Source: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The source of the subscription. Can be a thing ARN, a Lambda function ARN, a connector ARN, 'cloud' (which represents the AWS IoT cloud), or 'GGShadowService'.",
        }),
    ),
    Subject: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The MQTT topic used to route the message.' }),
    ),
    Target: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Where the message is sent to. Can be a thing ARN, a Lambda function ARN, a connector ARN, 'cloud' (which represents the AWS IoT cloud), or 'GGShadowService'.",
        }),
    ),
  })
  .meta({ description: 'Information about a subscription.' })
  .meta({ ref: 'Subscription' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const ListOfSubscriptionSchema = z
  .array(SubscriptionSchema)
  .meta({ ref: '__listOfSubscription' })

export type ListOfSubscription = z.infer<typeof ListOfSubscriptionSchema>

export const CreateSubscriptionDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the version.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the version was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the parent definition that the version is associated with.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateSubscriptionDefinitionVersionResponse' })

export type CreateSubscriptionDefinitionVersionResponse = z.infer<
  typeof CreateSubscriptionDefinitionVersionResponseSchema
>

export const DeleteConnectorDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteConnectorDefinitionResponse' })

export type DeleteConnectorDefinitionResponse = z.infer<
  typeof DeleteConnectorDefinitionResponseSchema
>

export const DeleteCoreDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteCoreDefinitionResponse' })

export type DeleteCoreDefinitionResponse = z.infer<typeof DeleteCoreDefinitionResponseSchema>

export const DeleteDeviceDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteDeviceDefinitionResponse' })

export type DeleteDeviceDefinitionResponse = z.infer<typeof DeleteDeviceDefinitionResponseSchema>

export const DeleteFunctionDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteFunctionDefinitionResponse' })

export type DeleteFunctionDefinitionResponse = z.infer<
  typeof DeleteFunctionDefinitionResponseSchema
>

export const DeleteGroupResponseSchema = z.object({}).meta({ ref: 'DeleteGroupResponse' })

export type DeleteGroupResponse = z.infer<typeof DeleteGroupResponseSchema>

export const DeleteLoggerDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteLoggerDefinitionResponse' })

export type DeleteLoggerDefinitionResponse = z.infer<typeof DeleteLoggerDefinitionResponseSchema>

export const DeleteResourceDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteResourceDefinitionResponse' })

export type DeleteResourceDefinitionResponse = z.infer<
  typeof DeleteResourceDefinitionResponseSchema
>

export const DeleteSubscriptionDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteSubscriptionDefinitionResponse' })

export type DeleteSubscriptionDefinitionResponse = z.infer<
  typeof DeleteSubscriptionDefinitionResponseSchema
>

export const DisassociateRoleFromGroupResponseSchema = z
  .object({
    DisassociatedAt: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the role was disassociated from the group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DisassociateRoleFromGroupResponse' })

export type DisassociateRoleFromGroupResponse = z.infer<
  typeof DisassociateRoleFromGroupResponseSchema
>

export const DisassociateServiceRoleFromAccountResponseSchema = z
  .object({
    DisassociatedAt: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time when the service role was disassociated from the account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DisassociateServiceRoleFromAccountResponse' })

export type DisassociateServiceRoleFromAccountResponse = z.infer<
  typeof DisassociateServiceRoleFromAccountResponseSchema
>

export const GetAssociatedRoleResponseSchema = z
  .object({
    AssociatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time when the role was associated with the group.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the role that is associated with the group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAssociatedRoleResponse' })

export type GetAssociatedRoleResponse = z.infer<typeof GetAssociatedRoleResponseSchema>

export const BulkDeploymentMetricsSchema = z
  .object({
    InvalidInputRecords: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The total number of records that returned a non-retryable error. For example, this can occur if a group record from the input file uses an invalid format or specifies a nonexistent group version, or if the execution role doesn't grant permission to deploy a group or group version.",
          }),
      )
      .exactOptional(),
    RecordsProcessed: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of group records from the input file that have been processed so far, or attempted.',
          }),
      )
      .exactOptional(),
    RetryAttempts: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The total number of deployment attempts that returned a retryable error. For example, a retry is triggered if the attempt to deploy a group returns a throttling error. ''StartBulkDeployment'' retries a group deployment up to five times.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Relevant metrics on input records processed during bulk deployment.' })
  .meta({ ref: 'BulkDeploymentMetrics' })

export type BulkDeploymentMetrics = z.infer<typeof BulkDeploymentMetricsSchema>

export const BulkDeploymentStatusSchema = z
  .enum(['Initializing', 'Running', 'Completed', 'Stopping', 'Stopped', 'Failed'])
  .meta({ description: 'The current status of the bulk deployment.' })
  .meta({ ref: 'BulkDeploymentStatus' })

export type BulkDeploymentStatus = z.infer<typeof BulkDeploymentStatusSchema>

export const ErrorDetailSchema = z
  .object({
    DetailedErrorCode: z
      .intersection(StringSchema, z.any().meta({ description: 'A detailed error code.' }))
      .exactOptional(),
    DetailedErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'A detailed error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Details about the error.' })
  .meta({ ref: 'ErrorDetail' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorDetailsSchema = z
  .array(ErrorDetailSchema)
  .meta({ description: 'A list of error details.' })
  .meta({ ref: 'ErrorDetails' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const TagsSchema = z
  .record(z.string(), StringSchema)
  .meta({ description: 'The key-value pair for the resource tag.' })
  .meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const GetBulkDeploymentStatusResponseSchema = z
  .object({
    BulkDeploymentMetrics: z
      .intersection(
        BulkDeploymentMetricsSchema,
        z
          .any()
          .meta({
            description: 'Relevant metrics on input records processed during bulk deployment.',
          }),
      )
      .exactOptional(),
    BulkDeploymentStatus: z
      .intersection(
        BulkDeploymentStatusSchema,
        z.any().meta({ description: 'The status of the bulk deployment.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time, in ISO format, when the deployment was created.' }),
      )
      .exactOptional(),
    ErrorDetails: z
      .intersection(ErrorDetailsSchema, z.any().meta({ description: 'Error details' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'Error message' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tag(s) attached to the resource arn.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetBulkDeploymentStatusResponse' })

export type GetBulkDeploymentStatusResponse = z.infer<typeof GetBulkDeploymentStatusResponseSchema>

export const ConnectivityInfoSchema = z
  .object({
    HostAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The endpoint for the Greengrass core. Can be an IP address or DNS.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the connectivity information.' }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(StringSchema, z.any().meta({ description: 'Metadata for this endpoint.' }))
      .exactOptional(),
    PortNumber: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The port of the Greengrass core. Usually 8883.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Information about a Greengrass core's connectivity." })
  .meta({ ref: 'ConnectivityInfo' })

export type ConnectivityInfo = z.infer<typeof ConnectivityInfoSchema>

export const ListOfConnectivityInfoSchema = z
  .array(ConnectivityInfoSchema)
  .meta({ ref: '__listOfConnectivityInfo' })

export type ListOfConnectivityInfo = z.infer<typeof ListOfConnectivityInfoSchema>

export const GetConnectivityInfoResponseSchema = z
  .object({
    ConnectivityInfo: z
      .intersection(
        ListOfConnectivityInfoSchema,
        z.any().meta({ description: 'Connectivity info list.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message about the connectivity info request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetConnectivityInfoResponse' })

export type GetConnectivityInfoResponse = z.infer<typeof GetConnectivityInfoResponseSchema>

export const GetConnectorDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tag(s) attached to the resource arn.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetConnectorDefinitionResponse' })

export type GetConnectorDefinitionResponse = z.infer<typeof GetConnectorDefinitionResponseSchema>

export const ConnectorDefinitionVersionSchema = z
  .object({
    Connectors: z
      .intersection(
        ListOfConnectorSchema,
        z
          .any()
          .meta({
            description:
              'A list of references to connectors in this version, with their corresponding configuration settings.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the connector definition version, which is a container for connectors.',
  })
  .meta({ ref: 'ConnectorDefinitionVersion' })

export type ConnectorDefinitionVersion = z.infer<typeof ConnectorDefinitionVersionSchema>

export const GetConnectorDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the connector definition version.' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the connector definition version was created.',
          }),
      )
      .exactOptional(),
    Definition: z
      .intersection(
        ConnectorDefinitionVersionSchema,
        z.any().meta({ description: 'Information about the connector definition version.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the connector definition version.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the connector definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetConnectorDefinitionVersionResponse' })

export type GetConnectorDefinitionVersionResponse = z.infer<
  typeof GetConnectorDefinitionVersionResponseSchema
>

export const GetCoreDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tag(s) attached to the resource arn.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCoreDefinitionResponse' })

export type GetCoreDefinitionResponse = z.infer<typeof GetCoreDefinitionResponseSchema>

export const CoreDefinitionVersionSchema = z
  .object({
    Cores: z
      .intersection(
        ListOfCoreSchema,
        z.any().meta({ description: 'A list of cores in the core definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a core definition version.' })
  .meta({ ref: 'CoreDefinitionVersion' })

export type CoreDefinitionVersion = z.infer<typeof CoreDefinitionVersionSchema>

export const GetCoreDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the core definition version.' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the core definition version was created.',
          }),
      )
      .exactOptional(),
    Definition: z
      .intersection(
        CoreDefinitionVersionSchema,
        z.any().meta({ description: 'Information about the core definition version.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the core definition version.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the core definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCoreDefinitionVersionResponse' })

export type GetCoreDefinitionVersionResponse = z.infer<
  typeof GetCoreDefinitionVersionResponseSchema
>

export const DeploymentTypeSchema = z
  .enum(['NewDeployment', 'Redeployment', 'ResetDeployment', 'ForceResetDeployment'])
  .meta({
    description:
      "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
  })
  .meta({ ref: 'DeploymentType' })

export type DeploymentType = z.infer<typeof DeploymentTypeSchema>

export const GetDeploymentStatusResponseSchema = z
  .object({
    DeploymentStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The status of the deployment: ''InProgress'', ''Building'', ''Success'', or ''Failure''.",
          }),
      )
      .exactOptional(),
    DeploymentType: z
      .intersection(
        DeploymentTypeSchema,
        z.any().meta({ description: 'The type of the deployment.' }),
      )
      .exactOptional(),
    ErrorDetails: z
      .intersection(ErrorDetailsSchema, z.any().meta({ description: 'Error details' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'Error message' }))
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the deployment status was updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDeploymentStatusResponse' })

export type GetDeploymentStatusResponse = z.infer<typeof GetDeploymentStatusResponseSchema>

export const GetDeviceDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tag(s) attached to the resource arn.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDeviceDefinitionResponse' })

export type GetDeviceDefinitionResponse = z.infer<typeof GetDeviceDefinitionResponseSchema>

export const DeviceDefinitionVersionSchema = z
  .object({
    Devices: z
      .intersection(
        ListOfDeviceSchema,
        z.any().meta({ description: 'A list of devices in the definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a device definition version.' })
  .meta({ ref: 'DeviceDefinitionVersion' })

export type DeviceDefinitionVersion = z.infer<typeof DeviceDefinitionVersionSchema>

export const GetDeviceDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the device definition version.' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the device definition version was created.',
          }),
      )
      .exactOptional(),
    Definition: z
      .intersection(
        DeviceDefinitionVersionSchema,
        z.any().meta({ description: 'Information about the device definition version.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the device definition version.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the device definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDeviceDefinitionVersionResponse' })

export type GetDeviceDefinitionVersionResponse = z.infer<
  typeof GetDeviceDefinitionVersionResponseSchema
>

export const GetFunctionDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tag(s) attached to the resource arn.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetFunctionDefinitionResponse' })

export type GetFunctionDefinitionResponse = z.infer<typeof GetFunctionDefinitionResponseSchema>

export const FunctionDefinitionVersionSchema = z
  .object({
    DefaultConfig: z
      .intersection(
        FunctionDefaultConfigSchema,
        z
          .any()
          .meta({
            description:
              'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
          }),
      )
      .exactOptional(),
    Functions: z
      .intersection(
        ListOfFunctionSchema,
        z
          .any()
          .meta({ description: 'A list of Lambda functions in this function definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a function definition version.' })
  .meta({ ref: 'FunctionDefinitionVersion' })

export type FunctionDefinitionVersion = z.infer<typeof FunctionDefinitionVersionSchema>

export const GetFunctionDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the function definition version.' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the function definition version was created.',
          }),
      )
      .exactOptional(),
    Definition: z
      .intersection(
        FunctionDefinitionVersionSchema,
        z.any().meta({ description: 'Information on the definition.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the function definition version.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the function definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetFunctionDefinitionVersionResponse' })

export type GetFunctionDefinitionVersionResponse = z.infer<
  typeof GetFunctionDefinitionVersionResponseSchema
>

export const GetGroupResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tag(s) attached to the resource arn.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetGroupResponse' })

export type GetGroupResponse = z.infer<typeof GetGroupResponseSchema>

export const GetGroupCertificateAuthorityResponseSchema = z
  .object({
    GroupCertificateAuthorityArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the certificate authority for the group.' }),
      )
      .exactOptional(),
    GroupCertificateAuthorityId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the certificate authority for the group.' }),
      )
      .exactOptional(),
    PemEncodedCertificate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The PEM encoded certificate for the group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetGroupCertificateAuthorityResponse' })

export type GetGroupCertificateAuthorityResponse = z.infer<
  typeof GetGroupCertificateAuthorityResponseSchema
>

export const GetGroupCertificateConfigurationResponseSchema = z
  .object({
    CertificateAuthorityExpiryInMilliseconds: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time remaining before the certificate authority expires, in milliseconds.',
          }),
      )
      .exactOptional(),
    CertificateExpiryInMilliseconds: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time remaining before the certificate expires, in milliseconds.',
          }),
      )
      .exactOptional(),
    GroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the group certificate configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetGroupCertificateConfigurationResponse' })

export type GetGroupCertificateConfigurationResponse = z.infer<
  typeof GetGroupCertificateConfigurationResponseSchema
>

export const GroupVersionSchema = z
  .object({
    ConnectorDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the connector definition version for this group.' }),
      )
      .exactOptional(),
    CoreDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the core definition version for this group.' }),
      )
      .exactOptional(),
    DeviceDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the device definition version for this group.' }),
      )
      .exactOptional(),
    FunctionDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the function definition version for this group.' }),
      )
      .exactOptional(),
    LoggerDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the logger definition version for this group.' }),
      )
      .exactOptional(),
    ResourceDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the resource definition version for this group.' }),
      )
      .exactOptional(),
    SubscriptionDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the subscription definition version for this group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a group version.' })
  .meta({ ref: 'GroupVersion' })

export type GroupVersion = z.infer<typeof GroupVersionSchema>

export const GetGroupVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the group version.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the group version was created.',
          }),
      )
      .exactOptional(),
    Definition: z
      .intersection(
        GroupVersionSchema,
        z.any().meta({ description: 'Information about the group version definition.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the group that the version is associated with.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the group version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetGroupVersionResponse' })

export type GetGroupVersionResponse = z.infer<typeof GetGroupVersionResponseSchema>

export const GetLoggerDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tag(s) attached to the resource arn.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetLoggerDefinitionResponse' })

export type GetLoggerDefinitionResponse = z.infer<typeof GetLoggerDefinitionResponseSchema>

export const LoggerDefinitionVersionSchema = z
  .object({
    Loggers: z
      .intersection(ListOfLoggerSchema, z.any().meta({ description: 'A list of loggers.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a logger definition version.' })
  .meta({ ref: 'LoggerDefinitionVersion' })

export type LoggerDefinitionVersion = z.infer<typeof LoggerDefinitionVersionSchema>

export const GetLoggerDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the logger definition version.' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the logger definition version was created.',
          }),
      )
      .exactOptional(),
    Definition: z
      .intersection(
        LoggerDefinitionVersionSchema,
        z.any().meta({ description: 'Information about the logger definition version.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the logger definition version.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the logger definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetLoggerDefinitionVersionResponse' })

export type GetLoggerDefinitionVersionResponse = z.infer<
  typeof GetLoggerDefinitionVersionResponseSchema
>

export const GetResourceDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tag(s) attached to the resource arn.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetResourceDefinitionResponse' })

export type GetResourceDefinitionResponse = z.infer<typeof GetResourceDefinitionResponseSchema>

export const ResourceDefinitionVersionSchema = z
  .object({
    Resources: z
      .intersection(ListOfResourceSchema, z.any().meta({ description: 'A list of resources.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a resource definition version.' })
  .meta({ ref: 'ResourceDefinitionVersion' })

export type ResourceDefinitionVersion = z.infer<typeof ResourceDefinitionVersionSchema>

export const GetResourceDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Arn of the resource definition version.' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the resource definition version was created.',
          }),
      )
      .exactOptional(),
    Definition: z
      .intersection(
        ResourceDefinitionVersionSchema,
        z.any().meta({ description: 'Information about the definition.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the resource definition version.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the resource definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetResourceDefinitionVersionResponse' })

export type GetResourceDefinitionVersionResponse = z.infer<
  typeof GetResourceDefinitionVersionResponseSchema
>

export const GetServiceRoleForAccountResponseSchema = z
  .object({
    AssociatedAt: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The time when the service role was associated with the account.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the role which is associated with the account.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetServiceRoleForAccountResponse' })

export type GetServiceRoleForAccountResponse = z.infer<
  typeof GetServiceRoleForAccountResponseSchema
>

export const GetSubscriptionDefinitionResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tag(s) attached to the resource arn.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetSubscriptionDefinitionResponse' })

export type GetSubscriptionDefinitionResponse = z.infer<
  typeof GetSubscriptionDefinitionResponseSchema
>

export const SubscriptionDefinitionVersionSchema = z
  .object({
    Subscriptions: z
      .intersection(
        ListOfSubscriptionSchema,
        z.any().meta({ description: 'A list of subscriptions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a subscription definition version.' })
  .meta({ ref: 'SubscriptionDefinitionVersion' })

export type SubscriptionDefinitionVersion = z.infer<typeof SubscriptionDefinitionVersionSchema>

export const GetSubscriptionDefinitionVersionResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the subscription definition version.' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the subscription definition version was created.',
          }),
      )
      .exactOptional(),
    Definition: z
      .intersection(
        SubscriptionDefinitionVersionSchema,
        z.any().meta({ description: 'Information about the subscription definition version.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the subscription definition version.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the subscription definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetSubscriptionDefinitionVersionResponse' })

export type GetSubscriptionDefinitionVersionResponse = z.infer<
  typeof GetSubscriptionDefinitionVersionResponseSchema
>

export const ConfigurationSyncStatusSchema = z
  .enum(['InSync', 'OutOfSync'])
  .meta({ ref: 'ConfigurationSyncStatus' })

export type ConfigurationSyncStatus = z.infer<typeof ConfigurationSyncStatusSchema>

export const TelemetrySchema = z.enum(['On', 'Off']).meta({ ref: 'Telemetry' })

export type Telemetry = z.infer<typeof TelemetrySchema>

export const TelemetryConfigurationSchema = z
  .object({
    ConfigurationSyncStatus: z
      .intersection(
        ConfigurationSyncStatusSchema,
        z
          .any()
          .meta({
            description:
              'Synchronization status of the device reported configuration with the desired configuration.',
          }),
      )
      .exactOptional(),
    Telemetry: z.intersection(
      TelemetrySchema,
      z.any().meta({ description: 'Configure telemetry to be on or off.' }),
    ),
  })
  .meta({ description: 'Configuration settings for running telemetry.' })
  .meta({ ref: 'TelemetryConfiguration' })

export type TelemetryConfiguration = z.infer<typeof TelemetryConfigurationSchema>

export const RuntimeConfigurationSchema = z
  .object({
    TelemetryConfiguration: z
      .intersection(
        TelemetryConfigurationSchema,
        z.any().meta({ description: 'Configuration for telemetry service.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Runtime configuration for a thing.' })
  .meta({ ref: 'RuntimeConfiguration' })

export type RuntimeConfiguration = z.infer<typeof RuntimeConfigurationSchema>

export const GetThingRuntimeConfigurationResponseSchema = z
  .object({
    RuntimeConfiguration: z
      .intersection(
        RuntimeConfigurationSchema,
        z.any().meta({ description: 'Runtime configuration for a thing.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetThingRuntimeConfigurationResponse' })

export type GetThingRuntimeConfigurationResponse = z.infer<
  typeof GetThingRuntimeConfigurationResponseSchema
>

export const BulkDeploymentResultSchema = z
  .object({
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time, in ISO format, when the deployment was created.' }),
      )
      .exactOptional(),
    DeploymentArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the group deployment.' }))
      .exactOptional(),
    DeploymentId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the group deployment.' }))
      .exactOptional(),
    DeploymentStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The current status of the group deployment: ''InProgress'', ''Building'', ''Success'', or ''Failure''.",
          }),
      )
      .exactOptional(),
    DeploymentType: z
      .intersection(
        DeploymentTypeSchema,
        z.any().meta({ description: 'The type of the deployment.' }),
      )
      .exactOptional(),
    ErrorDetails: z
      .intersection(ErrorDetailsSchema, z.any().meta({ description: 'Details about the error.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error message for a failed deployment' }),
      )
      .exactOptional(),
    GroupArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the Greengrass group.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Information about an individual group deployment in a bulk deployment operation.',
  })
  .meta({ ref: 'BulkDeploymentResult' })

export type BulkDeploymentResult = z.infer<typeof BulkDeploymentResultSchema>

export const BulkDeploymentResultsSchema = z
  .array(BulkDeploymentResultSchema)
  .meta({ ref: 'BulkDeploymentResults' })

export type BulkDeploymentResults = z.infer<typeof BulkDeploymentResultsSchema>

export const ListBulkDeploymentDetailedReportsResponseSchema = z
  .object({
    Deployments: z
      .intersection(
        BulkDeploymentResultsSchema,
        z
          .any()
          .meta({
            description:
              'A list of the individual group deployments in the bulk deployment operation.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListBulkDeploymentDetailedReportsResponse' })

export type ListBulkDeploymentDetailedReportsResponse = z.infer<
  typeof ListBulkDeploymentDetailedReportsResponseSchema
>

export const BulkDeploymentSchema = z
  .object({
    BulkDeploymentArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the bulk deployment.' }))
      .exactOptional(),
    BulkDeploymentId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the bulk deployment.' }))
      .exactOptional(),
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time, in ISO format, when the deployment was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a bulk deployment. You cannot start a new bulk deployment while another one is still running or in a non-terminal state.',
  })
  .meta({ ref: 'BulkDeployment' })

export type BulkDeployment = z.infer<typeof BulkDeploymentSchema>

export const BulkDeploymentsSchema = z.array(BulkDeploymentSchema).meta({ ref: 'BulkDeployments' })

export type BulkDeployments = z.infer<typeof BulkDeploymentsSchema>

export const ListBulkDeploymentsResponseSchema = z
  .object({
    BulkDeployments: z
      .intersection(
        BulkDeploymentsSchema,
        z.any().meta({ description: 'A list of bulk deployments.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListBulkDeploymentsResponse' })

export type ListBulkDeploymentsResponse = z.infer<typeof ListBulkDeploymentsResponseSchema>

export const VersionInformationSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the version.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the version was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the parent definition that the version is associated with.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the version.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a version.' })
  .meta({ ref: 'VersionInformation' })

export type VersionInformation = z.infer<typeof VersionInformationSchema>

export const ListOfVersionInformationSchema = z
  .array(VersionInformationSchema)
  .meta({ ref: '__listOfVersionInformation' })

export type ListOfVersionInformation = z.infer<typeof ListOfVersionInformationSchema>

export const ListConnectorDefinitionVersionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Versions: z
      .intersection(
        ListOfVersionInformationSchema,
        z.any().meta({ description: 'Information about a version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListConnectorDefinitionVersionsResponse' })

export type ListConnectorDefinitionVersionsResponse = z.infer<
  typeof ListConnectorDefinitionVersionsResponseSchema
>

export const DefinitionInformationSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the definition.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the definition.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the definition was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the latest version associated with the definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Tag(s) attached to the resource arn.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a definition.' })
  .meta({ ref: 'DefinitionInformation' })

export type DefinitionInformation = z.infer<typeof DefinitionInformationSchema>

export const ListOfDefinitionInformationSchema = z
  .array(DefinitionInformationSchema)
  .meta({ ref: '__listOfDefinitionInformation' })

export type ListOfDefinitionInformation = z.infer<typeof ListOfDefinitionInformationSchema>

export const ListConnectorDefinitionsResponseSchema = z
  .object({
    Definitions: z
      .intersection(
        ListOfDefinitionInformationSchema,
        z.any().meta({ description: 'Information about a definition.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListConnectorDefinitionsResponse' })

export type ListConnectorDefinitionsResponse = z.infer<
  typeof ListConnectorDefinitionsResponseSchema
>

export const ListCoreDefinitionVersionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Versions: z
      .intersection(
        ListOfVersionInformationSchema,
        z.any().meta({ description: 'Information about a version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListCoreDefinitionVersionsResponse' })

export type ListCoreDefinitionVersionsResponse = z.infer<
  typeof ListCoreDefinitionVersionsResponseSchema
>

export const ListCoreDefinitionsResponseSchema = z
  .object({
    Definitions: z
      .intersection(
        ListOfDefinitionInformationSchema,
        z.any().meta({ description: 'Information about a definition.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListCoreDefinitionsResponse' })

export type ListCoreDefinitionsResponse = z.infer<typeof ListCoreDefinitionsResponseSchema>

export const DeploymentSchema = z
  .object({
    CreatedAt: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the deployment was created.',
          }),
      )
      .exactOptional(),
    DeploymentArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the deployment.' }))
      .exactOptional(),
    DeploymentId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the deployment.' }))
      .exactOptional(),
    DeploymentType: z
      .intersection(
        DeploymentTypeSchema,
        z.any().meta({ description: 'The type of the deployment.' }),
      )
      .exactOptional(),
    GroupArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the group for this deployment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a deployment.' })
  .meta({ ref: 'Deployment' })

export type Deployment = z.infer<typeof DeploymentSchema>

export const DeploymentsSchema = z.array(DeploymentSchema).meta({ ref: 'Deployments' })

export type Deployments = z.infer<typeof DeploymentsSchema>

export const ListDeploymentsResponseSchema = z
  .object({
    Deployments: z
      .intersection(
        DeploymentsSchema,
        z.any().meta({ description: 'A list of deployments for the requested groups.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDeploymentsResponse' })

export type ListDeploymentsResponse = z.infer<typeof ListDeploymentsResponseSchema>

export const ListDeviceDefinitionVersionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Versions: z
      .intersection(
        ListOfVersionInformationSchema,
        z.any().meta({ description: 'Information about a version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDeviceDefinitionVersionsResponse' })

export type ListDeviceDefinitionVersionsResponse = z.infer<
  typeof ListDeviceDefinitionVersionsResponseSchema
>

export const ListDeviceDefinitionsResponseSchema = z
  .object({
    Definitions: z
      .intersection(
        ListOfDefinitionInformationSchema,
        z.any().meta({ description: 'Information about a definition.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDeviceDefinitionsResponse' })

export type ListDeviceDefinitionsResponse = z.infer<typeof ListDeviceDefinitionsResponseSchema>

export const ListFunctionDefinitionVersionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Versions: z
      .intersection(
        ListOfVersionInformationSchema,
        z.any().meta({ description: 'Information about a version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListFunctionDefinitionVersionsResponse' })

export type ListFunctionDefinitionVersionsResponse = z.infer<
  typeof ListFunctionDefinitionVersionsResponseSchema
>

export const ListFunctionDefinitionsResponseSchema = z
  .object({
    Definitions: z
      .intersection(
        ListOfDefinitionInformationSchema,
        z.any().meta({ description: 'Information about a definition.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListFunctionDefinitionsResponse' })

export type ListFunctionDefinitionsResponse = z.infer<typeof ListFunctionDefinitionsResponseSchema>

export const GroupCertificateAuthorityPropertiesSchema = z
  .object({
    GroupCertificateAuthorityArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the certificate authority for the group.' }),
      )
      .exactOptional(),
    GroupCertificateAuthorityId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the certificate authority for the group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a certificate authority for a group.' })
  .meta({ ref: 'GroupCertificateAuthorityProperties' })

export type GroupCertificateAuthorityProperties = z.infer<
  typeof GroupCertificateAuthorityPropertiesSchema
>

export const ListOfGroupCertificateAuthorityPropertiesSchema = z
  .array(GroupCertificateAuthorityPropertiesSchema)
  .meta({ ref: '__listOfGroupCertificateAuthorityProperties' })

export type ListOfGroupCertificateAuthorityProperties = z.infer<
  typeof ListOfGroupCertificateAuthorityPropertiesSchema
>

export const ListGroupCertificateAuthoritiesResponseSchema = z
  .object({
    GroupCertificateAuthorities: z
      .intersection(
        ListOfGroupCertificateAuthorityPropertiesSchema,
        z
          .any()
          .meta({ description: 'A list of certificate authorities associated with the group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupCertificateAuthoritiesResponse' })

export type ListGroupCertificateAuthoritiesResponse = z.infer<
  typeof ListGroupCertificateAuthoritiesResponseSchema
>

export const ListGroupVersionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Versions: z
      .intersection(
        ListOfVersionInformationSchema,
        z.any().meta({ description: 'Information about a version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupVersionsResponse' })

export type ListGroupVersionsResponse = z.infer<typeof ListGroupVersionsResponseSchema>

export const GroupInformationSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the group.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The time, in milliseconds since the epoch, when the group was created.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the group.' }))
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the group was last updated.',
          }),
      )
      .exactOptional(),
    LatestVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the latest version associated with the group.' }),
      )
      .exactOptional(),
    LatestVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the latest version associated with the group.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a group.' })
  .meta({ ref: 'GroupInformation' })

export type GroupInformation = z.infer<typeof GroupInformationSchema>

export const ListOfGroupInformationSchema = z
  .array(GroupInformationSchema)
  .meta({ ref: '__listOfGroupInformation' })

export type ListOfGroupInformation = z.infer<typeof ListOfGroupInformationSchema>

export const ListGroupsResponseSchema = z
  .object({
    Groups: z
      .intersection(
        ListOfGroupInformationSchema,
        z.any().meta({ description: 'Information about a group.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupsResponse' })

export type ListGroupsResponse = z.infer<typeof ListGroupsResponseSchema>

export const ListLoggerDefinitionVersionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Versions: z
      .intersection(
        ListOfVersionInformationSchema,
        z.any().meta({ description: 'Information about a version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLoggerDefinitionVersionsResponse' })

export type ListLoggerDefinitionVersionsResponse = z.infer<
  typeof ListLoggerDefinitionVersionsResponseSchema
>

export const ListLoggerDefinitionsResponseSchema = z
  .object({
    Definitions: z
      .intersection(
        ListOfDefinitionInformationSchema,
        z.any().meta({ description: 'Information about a definition.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLoggerDefinitionsResponse' })

export type ListLoggerDefinitionsResponse = z.infer<typeof ListLoggerDefinitionsResponseSchema>

export const ListResourceDefinitionVersionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Versions: z
      .intersection(
        ListOfVersionInformationSchema,
        z.any().meta({ description: 'Information about a version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourceDefinitionVersionsResponse' })

export type ListResourceDefinitionVersionsResponse = z.infer<
  typeof ListResourceDefinitionVersionsResponseSchema
>

export const ListResourceDefinitionsResponseSchema = z
  .object({
    Definitions: z
      .intersection(
        ListOfDefinitionInformationSchema,
        z.any().meta({ description: 'Information about a definition.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourceDefinitionsResponse' })

export type ListResourceDefinitionsResponse = z.infer<typeof ListResourceDefinitionsResponseSchema>

export const ListSubscriptionDefinitionVersionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
    Versions: z
      .intersection(
        ListOfVersionInformationSchema,
        z.any().meta({ description: 'Information about a version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSubscriptionDefinitionVersionsResponse' })

export type ListSubscriptionDefinitionVersionsResponse = z.infer<
  typeof ListSubscriptionDefinitionVersionsResponseSchema
>

export const ListSubscriptionDefinitionsResponseSchema = z
  .object({
    Definitions: z
      .intersection(
        ListOfDefinitionInformationSchema,
        z.any().meta({ description: 'Information about a definition.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The token for the next set of results, or ''null'' if there are no additional results.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSubscriptionDefinitionsResponse' })

export type ListSubscriptionDefinitionsResponse = z.infer<
  typeof ListSubscriptionDefinitionsResponseSchema
>

export const ListTagsForResourceResponseSchema = z
  .object({ tags: TagsSchema.exactOptional() })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ResetDeploymentsResponseSchema = z
  .object({
    DeploymentArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the deployment.' }))
      .exactOptional(),
    DeploymentId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the deployment.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ResetDeploymentsResponse' })

export type ResetDeploymentsResponse = z.infer<typeof ResetDeploymentsResponseSchema>

export const StartBulkDeploymentResponseSchema = z
  .object({
    BulkDeploymentArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the bulk deployment.' }))
      .exactOptional(),
    BulkDeploymentId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the bulk deployment.' }))
      .exactOptional(),
  })
  .meta({ ref: 'StartBulkDeploymentResponse' })

export type StartBulkDeploymentResponse = z.infer<typeof StartBulkDeploymentResponseSchema>

export const StopBulkDeploymentResponseSchema = z
  .object({})
  .meta({ ref: 'StopBulkDeploymentResponse' })

export type StopBulkDeploymentResponse = z.infer<typeof StopBulkDeploymentResponseSchema>

export const UpdateConnectivityInfoResponseSchema = z
  .object({
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message about the connectivity info update request.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The new version of the connectivity info.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateConnectivityInfoResponse' })

export type UpdateConnectivityInfoResponse = z.infer<typeof UpdateConnectivityInfoResponseSchema>

export const UpdateConnectorDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateConnectorDefinitionResponse' })

export type UpdateConnectorDefinitionResponse = z.infer<
  typeof UpdateConnectorDefinitionResponseSchema
>

export const UpdateCoreDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateCoreDefinitionResponse' })

export type UpdateCoreDefinitionResponse = z.infer<typeof UpdateCoreDefinitionResponseSchema>

export const UpdateDeviceDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateDeviceDefinitionResponse' })

export type UpdateDeviceDefinitionResponse = z.infer<typeof UpdateDeviceDefinitionResponseSchema>

export const UpdateFunctionDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateFunctionDefinitionResponse' })

export type UpdateFunctionDefinitionResponse = z.infer<
  typeof UpdateFunctionDefinitionResponseSchema
>

export const UpdateGroupResponseSchema = z.object({}).meta({ ref: 'UpdateGroupResponse' })

export type UpdateGroupResponse = z.infer<typeof UpdateGroupResponseSchema>

export const UpdateGroupCertificateConfigurationResponseSchema = z
  .object({
    CertificateAuthorityExpiryInMilliseconds: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time remaining before the certificate authority expires, in milliseconds.',
          }),
      )
      .exactOptional(),
    CertificateExpiryInMilliseconds: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time remaining before the certificate expires, in milliseconds.',
          }),
      )
      .exactOptional(),
    GroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the group certificate configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateGroupCertificateConfigurationResponse' })

export type UpdateGroupCertificateConfigurationResponse = z.infer<
  typeof UpdateGroupCertificateConfigurationResponseSchema
>

export const UpdateLoggerDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateLoggerDefinitionResponse' })

export type UpdateLoggerDefinitionResponse = z.infer<typeof UpdateLoggerDefinitionResponseSchema>

export const UpdateResourceDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateResourceDefinitionResponse' })

export type UpdateResourceDefinitionResponse = z.infer<
  typeof UpdateResourceDefinitionResponseSchema
>

export const UpdateSubscriptionDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateSubscriptionDefinitionResponse' })

export type UpdateSubscriptionDefinitionResponse = z.infer<
  typeof UpdateSubscriptionDefinitionResponseSchema
>

export const UpdateThingRuntimeConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateThingRuntimeConfigurationResponse' })

export type UpdateThingRuntimeConfigurationResponse = z.infer<
  typeof UpdateThingRuntimeConfigurationResponseSchema
>

export const AssociateRoleToGroupRequestSchema = z
  .object({
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
        }),
    ),
  })
  .meta({ ref: 'AssociateRoleToGroupRequest' })

export type AssociateRoleToGroupRequest = z.infer<typeof AssociateRoleToGroupRequestSchema>

export const AssociateServiceRoleToAccountRequestSchema = z
  .object({
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the service role you wish to associate with your account.',
        }),
    ),
  })
  .meta({ ref: 'AssociateServiceRoleToAccountRequest' })

export type AssociateServiceRoleToAccountRequest = z.infer<
  typeof AssociateServiceRoleToAccountRequestSchema
>

export const CreateConnectorDefinitionRequestSchema = z
  .object({
    InitialVersion: z
      .intersection(
        ConnectorDefinitionVersionSchema,
        z
          .any()
          .meta({
            description: 'Information about the initial version of the connector definition.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the connector definition.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tag(s) to add to the new resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateConnectorDefinitionRequest' })

export type CreateConnectorDefinitionRequest = z.infer<
  typeof CreateConnectorDefinitionRequestSchema
>

export const CreateConnectorDefinitionVersionRequestSchema = z
  .object({
    Connectors: z
      .intersection(
        ListOfConnectorSchema,
        z
          .any()
          .meta({
            description:
              'A list of references to connectors in this version, with their corresponding configuration settings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateConnectorDefinitionVersionRequest' })

export type CreateConnectorDefinitionVersionRequest = z.infer<
  typeof CreateConnectorDefinitionVersionRequestSchema
>

export const CreateCoreDefinitionRequestSchema = z
  .object({
    InitialVersion: z
      .intersection(
        CoreDefinitionVersionSchema,
        z
          .any()
          .meta({ description: 'Information about the initial version of the core definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the core definition.' }))
      .exactOptional(),
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tag(s) to add to the new resource.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information needed to create a core definition.' })
  .meta({ ref: 'CreateCoreDefinitionRequest' })

export type CreateCoreDefinitionRequest = z.infer<typeof CreateCoreDefinitionRequestSchema>

export const CreateCoreDefinitionVersionRequestSchema = z
  .object({
    Cores: z
      .intersection(
        ListOfCoreSchema,
        z.any().meta({ description: 'A list of cores in the core definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateCoreDefinitionVersionRequest' })

export type CreateCoreDefinitionVersionRequest = z.infer<
  typeof CreateCoreDefinitionVersionRequestSchema
>

export const CreateDeploymentRequestSchema = z
  .object({
    DeploymentId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the deployment if you wish to redeploy a previous deployment.',
          }),
      )
      .exactOptional(),
    DeploymentType: z.intersection(
      DeploymentTypeSchema,
      z
        .any()
        .meta({
          description:
            "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
        }),
    ),
    GroupVersionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the group version to be deployed.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDeploymentRequest' })

export type CreateDeploymentRequest = z.infer<typeof CreateDeploymentRequestSchema>

export const CreateDeviceDefinitionRequestSchema = z
  .object({
    InitialVersion: z
      .intersection(
        DeviceDefinitionVersionSchema,
        z
          .any()
          .meta({ description: 'Information about the initial version of the device definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the device definition.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tag(s) to add to the new resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateDeviceDefinitionRequest' })

export type CreateDeviceDefinitionRequest = z.infer<typeof CreateDeviceDefinitionRequestSchema>

export const CreateDeviceDefinitionVersionRequestSchema = z
  .object({
    Devices: z
      .intersection(
        ListOfDeviceSchema,
        z.any().meta({ description: 'A list of devices in the definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDeviceDefinitionVersionRequest' })

export type CreateDeviceDefinitionVersionRequest = z.infer<
  typeof CreateDeviceDefinitionVersionRequestSchema
>

export const CreateFunctionDefinitionRequestSchema = z
  .object({
    InitialVersion: z
      .intersection(
        FunctionDefinitionVersionSchema,
        z
          .any()
          .meta({
            description: 'Information about the initial version of the function definition.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the function definition.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tag(s) to add to the new resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateFunctionDefinitionRequest' })

export type CreateFunctionDefinitionRequest = z.infer<typeof CreateFunctionDefinitionRequestSchema>

export const CreateFunctionDefinitionVersionRequestSchema = z
  .object({
    DefaultConfig: z
      .intersection(
        FunctionDefaultConfigSchema,
        z
          .any()
          .meta({
            description:
              'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
          }),
      )
      .exactOptional(),
    Functions: z
      .intersection(
        ListOfFunctionSchema,
        z
          .any()
          .meta({ description: 'A list of Lambda functions in this function definition version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to create a function definition version.' })
  .meta({ ref: 'CreateFunctionDefinitionVersionRequest' })

export type CreateFunctionDefinitionVersionRequest = z.infer<
  typeof CreateFunctionDefinitionVersionRequestSchema
>

export const CreateGroupCertificateAuthorityRequestSchema = z
  .object({})
  .meta({ ref: 'CreateGroupCertificateAuthorityRequest' })

export type CreateGroupCertificateAuthorityRequest = z.infer<
  typeof CreateGroupCertificateAuthorityRequestSchema
>

export const CreateGroupRequestSchema = z
  .object({
    InitialVersion: z
      .intersection(
        GroupVersionSchema,
        z.any().meta({ description: 'Information about the initial version of the group.' }),
      )
      .exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the group.' })),
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tag(s) to add to the new resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateGroupRequest' })

export type CreateGroupRequest = z.infer<typeof CreateGroupRequestSchema>

export const CreateGroupVersionRequestSchema = z
  .object({
    ConnectorDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the connector definition version for this group.' }),
      )
      .exactOptional(),
    CoreDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the core definition version for this group.' }),
      )
      .exactOptional(),
    DeviceDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the device definition version for this group.' }),
      )
      .exactOptional(),
    FunctionDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the function definition version for this group.' }),
      )
      .exactOptional(),
    LoggerDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the logger definition version for this group.' }),
      )
      .exactOptional(),
    ResourceDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the resource definition version for this group.' }),
      )
      .exactOptional(),
    SubscriptionDefinitionVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of the subscription definition version for this group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateGroupVersionRequest' })

export type CreateGroupVersionRequest = z.infer<typeof CreateGroupVersionRequestSchema>

export const CreateLoggerDefinitionRequestSchema = z
  .object({
    InitialVersion: z
      .intersection(
        LoggerDefinitionVersionSchema,
        z
          .any()
          .meta({ description: 'Information about the initial version of the logger definition.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the logger definition.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tag(s) to add to the new resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateLoggerDefinitionRequest' })

export type CreateLoggerDefinitionRequest = z.infer<typeof CreateLoggerDefinitionRequestSchema>

export const CreateLoggerDefinitionVersionRequestSchema = z
  .object({
    Loggers: z
      .intersection(ListOfLoggerSchema, z.any().meta({ description: 'A list of loggers.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateLoggerDefinitionVersionRequest' })

export type CreateLoggerDefinitionVersionRequest = z.infer<
  typeof CreateLoggerDefinitionVersionRequestSchema
>

export const CreateResourceDefinitionRequestSchema = z
  .object({
    InitialVersion: z
      .intersection(
        ResourceDefinitionVersionSchema,
        z
          .any()
          .meta({
            description: 'Information about the initial version of the resource definition.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the resource definition.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tag(s) to add to the new resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateResourceDefinitionRequest' })

export type CreateResourceDefinitionRequest = z.infer<typeof CreateResourceDefinitionRequestSchema>

export const CreateResourceDefinitionVersionRequestSchema = z
  .object({
    Resources: z
      .intersection(ListOfResourceSchema, z.any().meta({ description: 'A list of resources.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateResourceDefinitionVersionRequest' })

export type CreateResourceDefinitionVersionRequest = z.infer<
  typeof CreateResourceDefinitionVersionRequestSchema
>

export const S3UrlSignerRoleSchema = z
  .string()
  .meta({
    description:
      'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
  })
  .meta({ ref: 'S3UrlSignerRole' })

export type S3UrlSignerRole = z.infer<typeof S3UrlSignerRoleSchema>

export const SoftwareToUpdateSchema = z
  .enum(['core', 'ota_agent'])
  .meta({ description: 'The piece of software on the Greengrass core that will be updated.' })
  .meta({ ref: 'SoftwareToUpdate' })

export type SoftwareToUpdate = z.infer<typeof SoftwareToUpdateSchema>

export const UpdateAgentLogLevelSchema = z
  .enum(['NONE', 'TRACE', 'DEBUG', 'VERBOSE', 'INFO', 'WARN', 'ERROR', 'FATAL'])
  .meta({
    description:
      'The minimum level of log statements that should be logged by the OTA Agent during an update.',
  })
  .meta({ ref: 'UpdateAgentLogLevel' })

export type UpdateAgentLogLevel = z.infer<typeof UpdateAgentLogLevelSchema>

export const UpdateTargetsSchema = z
  .array(StringSchema)
  .meta({
    description:
      'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
  })
  .meta({ ref: 'UpdateTargets' })

export type UpdateTargets = z.infer<typeof UpdateTargetsSchema>

export const UpdateTargetsArchitectureSchema = z
  .enum(['armv6l', 'armv7l', 'x86_64', 'aarch64'])
  .meta({ description: 'The architecture of the cores which are the targets of an update.' })
  .meta({ ref: 'UpdateTargetsArchitecture' })

export type UpdateTargetsArchitecture = z.infer<typeof UpdateTargetsArchitectureSchema>

export const UpdateTargetsOperatingSystemSchema = z
  .enum(['ubuntu', 'raspbian', 'amazon_linux', 'openwrt'])
  .meta({ description: 'The operating system of the cores which are the targets of an update.' })
  .meta({ ref: 'UpdateTargetsOperatingSystem' })

export type UpdateTargetsOperatingSystem = z.infer<typeof UpdateTargetsOperatingSystemSchema>

export const CreateSoftwareUpdateJobRequestSchema = z
  .object({
    S3UrlSignerRole: S3UrlSignerRoleSchema,
    SoftwareToUpdate: SoftwareToUpdateSchema,
    UpdateAgentLogLevel: UpdateAgentLogLevelSchema.exactOptional(),
    UpdateTargets: UpdateTargetsSchema,
    UpdateTargetsArchitecture: UpdateTargetsArchitectureSchema,
    UpdateTargetsOperatingSystem: UpdateTargetsOperatingSystemSchema,
  })
  .meta({ ref: 'CreateSoftwareUpdateJobRequest' })

export type CreateSoftwareUpdateJobRequest = z.infer<typeof CreateSoftwareUpdateJobRequestSchema>

export const CreateSubscriptionDefinitionRequestSchema = z
  .object({
    InitialVersion: z
      .intersection(
        SubscriptionDefinitionVersionSchema,
        z
          .any()
          .meta({
            description: 'Information about the initial version of the subscription definition.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the subscription definition.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tag(s) to add to the new resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateSubscriptionDefinitionRequest' })

export type CreateSubscriptionDefinitionRequest = z.infer<
  typeof CreateSubscriptionDefinitionRequestSchema
>

export const CreateSubscriptionDefinitionVersionRequestSchema = z
  .object({
    Subscriptions: z
      .intersection(
        ListOfSubscriptionSchema,
        z.any().meta({ description: 'A list of subscriptions.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateSubscriptionDefinitionVersionRequest' })

export type CreateSubscriptionDefinitionVersionRequest = z.infer<
  typeof CreateSubscriptionDefinitionVersionRequestSchema
>

export const DeleteConnectorDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteConnectorDefinitionRequest' })

export type DeleteConnectorDefinitionRequest = z.infer<
  typeof DeleteConnectorDefinitionRequestSchema
>

export const DeleteCoreDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteCoreDefinitionRequest' })

export type DeleteCoreDefinitionRequest = z.infer<typeof DeleteCoreDefinitionRequestSchema>

export const DeleteDeviceDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteDeviceDefinitionRequest' })

export type DeleteDeviceDefinitionRequest = z.infer<typeof DeleteDeviceDefinitionRequestSchema>

export const DeleteFunctionDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteFunctionDefinitionRequest' })

export type DeleteFunctionDefinitionRequest = z.infer<typeof DeleteFunctionDefinitionRequestSchema>

export const DeleteGroupRequestSchema = z.object({}).meta({ ref: 'DeleteGroupRequest' })

export type DeleteGroupRequest = z.infer<typeof DeleteGroupRequestSchema>

export const DeleteLoggerDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteLoggerDefinitionRequest' })

export type DeleteLoggerDefinitionRequest = z.infer<typeof DeleteLoggerDefinitionRequestSchema>

export const DeleteResourceDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteResourceDefinitionRequest' })

export type DeleteResourceDefinitionRequest = z.infer<typeof DeleteResourceDefinitionRequestSchema>

export const DeleteSubscriptionDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteSubscriptionDefinitionRequest' })

export type DeleteSubscriptionDefinitionRequest = z.infer<
  typeof DeleteSubscriptionDefinitionRequestSchema
>

export const DisassociateRoleFromGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateRoleFromGroupRequest' })

export type DisassociateRoleFromGroupRequest = z.infer<
  typeof DisassociateRoleFromGroupRequestSchema
>

export const DisassociateServiceRoleFromAccountRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateServiceRoleFromAccountRequest' })

export type DisassociateServiceRoleFromAccountRequest = z.infer<
  typeof DisassociateServiceRoleFromAccountRequestSchema
>

export const GetAssociatedRoleRequestSchema = z.object({}).meta({ ref: 'GetAssociatedRoleRequest' })

export type GetAssociatedRoleRequest = z.infer<typeof GetAssociatedRoleRequestSchema>

export const GetBulkDeploymentStatusRequestSchema = z
  .object({})
  .meta({ ref: 'GetBulkDeploymentStatusRequest' })

export type GetBulkDeploymentStatusRequest = z.infer<typeof GetBulkDeploymentStatusRequestSchema>

export const GetConnectivityInfoRequestSchema = z
  .object({})
  .meta({ ref: 'GetConnectivityInfoRequest' })

export type GetConnectivityInfoRequest = z.infer<typeof GetConnectivityInfoRequestSchema>

export const GetConnectorDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'GetConnectorDefinitionRequest' })

export type GetConnectorDefinitionRequest = z.infer<typeof GetConnectorDefinitionRequestSchema>

export const GetConnectorDefinitionVersionRequestSchema = z
  .object({})
  .meta({ ref: 'GetConnectorDefinitionVersionRequest' })

export type GetConnectorDefinitionVersionRequest = z.infer<
  typeof GetConnectorDefinitionVersionRequestSchema
>

export const GetCoreDefinitionRequestSchema = z.object({}).meta({ ref: 'GetCoreDefinitionRequest' })

export type GetCoreDefinitionRequest = z.infer<typeof GetCoreDefinitionRequestSchema>

export const GetCoreDefinitionVersionRequestSchema = z
  .object({})
  .meta({ ref: 'GetCoreDefinitionVersionRequest' })

export type GetCoreDefinitionVersionRequest = z.infer<typeof GetCoreDefinitionVersionRequestSchema>

export const GetDeploymentStatusRequestSchema = z
  .object({})
  .meta({ ref: 'GetDeploymentStatusRequest' })

export type GetDeploymentStatusRequest = z.infer<typeof GetDeploymentStatusRequestSchema>

export const GetDeviceDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'GetDeviceDefinitionRequest' })

export type GetDeviceDefinitionRequest = z.infer<typeof GetDeviceDefinitionRequestSchema>

export const GetDeviceDefinitionVersionRequestSchema = z
  .object({})
  .meta({ ref: 'GetDeviceDefinitionVersionRequest' })

export type GetDeviceDefinitionVersionRequest = z.infer<
  typeof GetDeviceDefinitionVersionRequestSchema
>

export const GetFunctionDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'GetFunctionDefinitionRequest' })

export type GetFunctionDefinitionRequest = z.infer<typeof GetFunctionDefinitionRequestSchema>

export const GetFunctionDefinitionVersionRequestSchema = z
  .object({})
  .meta({ ref: 'GetFunctionDefinitionVersionRequest' })

export type GetFunctionDefinitionVersionRequest = z.infer<
  typeof GetFunctionDefinitionVersionRequestSchema
>

export const GetGroupCertificateAuthorityRequestSchema = z
  .object({})
  .meta({ ref: 'GetGroupCertificateAuthorityRequest' })

export type GetGroupCertificateAuthorityRequest = z.infer<
  typeof GetGroupCertificateAuthorityRequestSchema
>

export const GetGroupCertificateConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'GetGroupCertificateConfigurationRequest' })

export type GetGroupCertificateConfigurationRequest = z.infer<
  typeof GetGroupCertificateConfigurationRequestSchema
>

export const GetGroupRequestSchema = z.object({}).meta({ ref: 'GetGroupRequest' })

export type GetGroupRequest = z.infer<typeof GetGroupRequestSchema>

export const GetGroupVersionRequestSchema = z.object({}).meta({ ref: 'GetGroupVersionRequest' })

export type GetGroupVersionRequest = z.infer<typeof GetGroupVersionRequestSchema>

export const GetLoggerDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'GetLoggerDefinitionRequest' })

export type GetLoggerDefinitionRequest = z.infer<typeof GetLoggerDefinitionRequestSchema>

export const GetLoggerDefinitionVersionRequestSchema = z
  .object({})
  .meta({ ref: 'GetLoggerDefinitionVersionRequest' })

export type GetLoggerDefinitionVersionRequest = z.infer<
  typeof GetLoggerDefinitionVersionRequestSchema
>

export const GetResourceDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'GetResourceDefinitionRequest' })

export type GetResourceDefinitionRequest = z.infer<typeof GetResourceDefinitionRequestSchema>

export const GetResourceDefinitionVersionRequestSchema = z
  .object({})
  .meta({ ref: 'GetResourceDefinitionVersionRequest' })

export type GetResourceDefinitionVersionRequest = z.infer<
  typeof GetResourceDefinitionVersionRequestSchema
>

export const GetServiceRoleForAccountRequestSchema = z
  .object({})
  .meta({ ref: 'GetServiceRoleForAccountRequest' })

export type GetServiceRoleForAccountRequest = z.infer<typeof GetServiceRoleForAccountRequestSchema>

export const GetSubscriptionDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'GetSubscriptionDefinitionRequest' })

export type GetSubscriptionDefinitionRequest = z.infer<
  typeof GetSubscriptionDefinitionRequestSchema
>

export const GetSubscriptionDefinitionVersionRequestSchema = z
  .object({})
  .meta({ ref: 'GetSubscriptionDefinitionVersionRequest' })

export type GetSubscriptionDefinitionVersionRequest = z.infer<
  typeof GetSubscriptionDefinitionVersionRequestSchema
>

export const GetThingRuntimeConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'GetThingRuntimeConfigurationRequest' })

export type GetThingRuntimeConfigurationRequest = z.infer<
  typeof GetThingRuntimeConfigurationRequestSchema
>

export const ListBulkDeploymentDetailedReportsRequestSchema = z
  .object({})
  .meta({ ref: 'ListBulkDeploymentDetailedReportsRequest' })

export type ListBulkDeploymentDetailedReportsRequest = z.infer<
  typeof ListBulkDeploymentDetailedReportsRequestSchema
>

export const ListBulkDeploymentsRequestSchema = z
  .object({})
  .meta({ ref: 'ListBulkDeploymentsRequest' })

export type ListBulkDeploymentsRequest = z.infer<typeof ListBulkDeploymentsRequestSchema>

export const ListConnectorDefinitionVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListConnectorDefinitionVersionsRequest' })

export type ListConnectorDefinitionVersionsRequest = z.infer<
  typeof ListConnectorDefinitionVersionsRequestSchema
>

export const ListConnectorDefinitionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListConnectorDefinitionsRequest' })

export type ListConnectorDefinitionsRequest = z.infer<typeof ListConnectorDefinitionsRequestSchema>

export const ListCoreDefinitionVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListCoreDefinitionVersionsRequest' })

export type ListCoreDefinitionVersionsRequest = z.infer<
  typeof ListCoreDefinitionVersionsRequestSchema
>

export const ListCoreDefinitionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListCoreDefinitionsRequest' })

export type ListCoreDefinitionsRequest = z.infer<typeof ListCoreDefinitionsRequestSchema>

export const ListDeploymentsRequestSchema = z.object({}).meta({ ref: 'ListDeploymentsRequest' })

export type ListDeploymentsRequest = z.infer<typeof ListDeploymentsRequestSchema>

export const ListDeviceDefinitionVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListDeviceDefinitionVersionsRequest' })

export type ListDeviceDefinitionVersionsRequest = z.infer<
  typeof ListDeviceDefinitionVersionsRequestSchema
>

export const ListDeviceDefinitionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListDeviceDefinitionsRequest' })

export type ListDeviceDefinitionsRequest = z.infer<typeof ListDeviceDefinitionsRequestSchema>

export const ListFunctionDefinitionVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListFunctionDefinitionVersionsRequest' })

export type ListFunctionDefinitionVersionsRequest = z.infer<
  typeof ListFunctionDefinitionVersionsRequestSchema
>

export const ListFunctionDefinitionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListFunctionDefinitionsRequest' })

export type ListFunctionDefinitionsRequest = z.infer<typeof ListFunctionDefinitionsRequestSchema>

export const ListGroupCertificateAuthoritiesRequestSchema = z
  .object({})
  .meta({ ref: 'ListGroupCertificateAuthoritiesRequest' })

export type ListGroupCertificateAuthoritiesRequest = z.infer<
  typeof ListGroupCertificateAuthoritiesRequestSchema
>

export const ListGroupVersionsRequestSchema = z.object({}).meta({ ref: 'ListGroupVersionsRequest' })

export type ListGroupVersionsRequest = z.infer<typeof ListGroupVersionsRequestSchema>

export const ListGroupsRequestSchema = z.object({}).meta({ ref: 'ListGroupsRequest' })

export type ListGroupsRequest = z.infer<typeof ListGroupsRequestSchema>

export const ListLoggerDefinitionVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListLoggerDefinitionVersionsRequest' })

export type ListLoggerDefinitionVersionsRequest = z.infer<
  typeof ListLoggerDefinitionVersionsRequestSchema
>

export const ListLoggerDefinitionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListLoggerDefinitionsRequest' })

export type ListLoggerDefinitionsRequest = z.infer<typeof ListLoggerDefinitionsRequestSchema>

export const ListResourceDefinitionVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListResourceDefinitionVersionsRequest' })

export type ListResourceDefinitionVersionsRequest = z.infer<
  typeof ListResourceDefinitionVersionsRequestSchema
>

export const ListResourceDefinitionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListResourceDefinitionsRequest' })

export type ListResourceDefinitionsRequest = z.infer<typeof ListResourceDefinitionsRequestSchema>

export const ListSubscriptionDefinitionVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListSubscriptionDefinitionVersionsRequest' })

export type ListSubscriptionDefinitionVersionsRequest = z.infer<
  typeof ListSubscriptionDefinitionVersionsRequestSchema
>

export const ListSubscriptionDefinitionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListSubscriptionDefinitionsRequest' })

export type ListSubscriptionDefinitionsRequest = z.infer<
  typeof ListSubscriptionDefinitionsRequestSchema
>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ResetDeploymentsRequestSchema = z
  .object({
    Force: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'If true, performs a best-effort only core reset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to reset deployments.' })
  .meta({ ref: 'ResetDeploymentsRequest' })

export type ResetDeploymentsRequest = z.infer<typeof ResetDeploymentsRequestSchema>

export const StartBulkDeploymentRequestSchema = z
  .object({
    ExecutionRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
        }),
    ),
    InputFileUri: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
        }),
    ),
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tag(s) to add to the new resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'StartBulkDeploymentRequest' })

export type StartBulkDeploymentRequest = z.infer<typeof StartBulkDeploymentRequestSchema>

export const StopBulkDeploymentRequestSchema = z
  .object({})
  .meta({ ref: 'StopBulkDeploymentRequest' })

export type StopBulkDeploymentRequest = z.infer<typeof StopBulkDeploymentRequestSchema>

export const TagResourceRequestSchema = z
  .object({ tags: TagsSchema.exactOptional() })
  .meta({ description: 'A map of the key-value pairs for the resource tag.' })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TelemetryConfigurationUpdateSchema = z
  .object({
    Telemetry: z.intersection(
      TelemetrySchema,
      z.any().meta({ description: 'Configure telemetry to be on or off.' }),
    ),
  })
  .meta({ description: 'Configuration settings for running telemetry.' })
  .meta({ ref: 'TelemetryConfigurationUpdate' })

export type TelemetryConfigurationUpdate = z.infer<typeof TelemetryConfigurationUpdateSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateConnectivityInfoRequestSchema = z
  .object({
    ConnectivityInfo: z
      .intersection(
        ListOfConnectivityInfoSchema,
        z.any().meta({ description: 'A list of connectivity info.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Connectivity information.' })
  .meta({ ref: 'UpdateConnectivityInfoRequest' })

export type UpdateConnectivityInfoRequest = z.infer<typeof UpdateConnectivityInfoRequestSchema>

export const UpdateConnectorDefinitionRequestSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateConnectorDefinitionRequest' })

export type UpdateConnectorDefinitionRequest = z.infer<
  typeof UpdateConnectorDefinitionRequestSchema
>

export const UpdateCoreDefinitionRequestSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateCoreDefinitionRequest' })

export type UpdateCoreDefinitionRequest = z.infer<typeof UpdateCoreDefinitionRequestSchema>

export const UpdateDeviceDefinitionRequestSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDeviceDefinitionRequest' })

export type UpdateDeviceDefinitionRequest = z.infer<typeof UpdateDeviceDefinitionRequestSchema>

export const UpdateFunctionDefinitionRequestSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateFunctionDefinitionRequest' })

export type UpdateFunctionDefinitionRequest = z.infer<typeof UpdateFunctionDefinitionRequestSchema>

export const UpdateGroupCertificateConfigurationRequestSchema = z
  .object({
    CertificateExpiryInMilliseconds: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time remaining before the certificate expires, in milliseconds.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateGroupCertificateConfigurationRequest' })

export type UpdateGroupCertificateConfigurationRequest = z.infer<
  typeof UpdateGroupCertificateConfigurationRequestSchema
>

export const UpdateGroupRequestSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateGroupRequest' })

export type UpdateGroupRequest = z.infer<typeof UpdateGroupRequestSchema>

export const UpdateLoggerDefinitionRequestSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLoggerDefinitionRequest' })

export type UpdateLoggerDefinitionRequest = z.infer<typeof UpdateLoggerDefinitionRequestSchema>

export const UpdateResourceDefinitionRequestSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateResourceDefinitionRequest' })

export type UpdateResourceDefinitionRequest = z.infer<typeof UpdateResourceDefinitionRequestSchema>

export const UpdateSubscriptionDefinitionRequestSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the definition.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSubscriptionDefinitionRequest' })

export type UpdateSubscriptionDefinitionRequest = z.infer<
  typeof UpdateSubscriptionDefinitionRequestSchema
>

export const UpdateThingRuntimeConfigurationRequestSchema = z
  .object({
    TelemetryConfiguration: z
      .intersection(
        TelemetryConfigurationUpdateSchema,
        z.any().meta({ description: 'Configuration for telemetry service.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateThingRuntimeConfigurationRequest' })

export type UpdateThingRuntimeConfigurationRequest = z.infer<
  typeof UpdateThingRuntimeConfigurationRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
