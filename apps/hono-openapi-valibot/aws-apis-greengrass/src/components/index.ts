import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: '__string' }))

export type String = v.InferOutput<typeof StringSchema>

export const AssociateRoleToGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      AssociatedAt: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the role ARN was associated with the group.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateRoleToGroupResponse' }),
)

export type AssociateRoleToGroupResponse = v.InferOutput<typeof AssociateRoleToGroupResponseSchema>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerErrorException' }),
)

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const AssociateServiceRoleToAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      AssociatedAt: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time when the service role was associated with the account.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateServiceRoleToAccountResponse' }),
)

export type AssociateServiceRoleToAccountResponse = v.InferOutput<
  typeof AssociateServiceRoleToAccountResponseSchema
>

export const CreateConnectorDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConnectorDefinitionResponse' }),
)

export type CreateConnectorDefinitionResponse = v.InferOutput<
  typeof CreateConnectorDefinitionResponseSchema
>

export const MapOfStringSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: '__mapOf__string' }),
)

export type MapOfString = v.InferOutput<typeof MapOfStringSchema>

export const ConnectorSchema = v.pipe(
  v.pipe(
    v.object({
      ConnectorArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the connector.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A descriptive or arbitrary ID for the connector. This value must be unique within the connector definition version. Max length is 128 characters with pattern [a-zA-Z0-9:_-]+.',
          ),
        ),
      ]),
      Parameters: v.optional(
        v.intersect([
          MapOfStringSchema,
          v.pipe(
            v.any(),
            v.description('The parameters or configuration that the connector uses.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Information about a connector. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services.',
    ),
  ),
  v.metadata({ ref: 'Connector' }),
)

export type Connector = v.InferOutput<typeof ConnectorSchema>

export const ListOfConnectorSchema = v.pipe(
  v.array(ConnectorSchema),
  v.metadata({ ref: '__listOfConnector' }),
)

export type ListOfConnector = v.InferOutput<typeof ListOfConnectorSchema>

export const CreateConnectorDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the version.'))]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the version was created.'),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the parent definition that the version is associated with.'),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConnectorDefinitionVersionResponse' }),
)

export type CreateConnectorDefinitionVersionResponse = v.InferOutput<
  typeof CreateConnectorDefinitionVersionResponseSchema
>

export const CreateCoreDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCoreDefinitionResponse' }),
)

export type CreateCoreDefinitionResponse = v.InferOutput<typeof CreateCoreDefinitionResponseSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: '__boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CoreSchema = v.pipe(
  v.pipe(
    v.object({
      CertificateArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the certificate associated with the core.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A descriptive or arbitrary ID for the core. This value must be unique within the core definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
          ),
        ),
      ]),
      SyncShadow: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "If true, the core's local shadow is automatically synced with the cloud.",
            ),
          ),
        ]),
      ),
      ThingArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the thing which is the core.')),
      ]),
    }),
    v.description('Information about a core.'),
  ),
  v.metadata({ ref: 'Core' }),
)

export type Core = v.InferOutput<typeof CoreSchema>

export const ListOfCoreSchema = v.pipe(v.array(CoreSchema), v.metadata({ ref: '__listOfCore' }))

export type ListOfCore = v.InferOutput<typeof ListOfCoreSchema>

export const CreateCoreDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the version.'))]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the version was created.'),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the parent definition that the version is associated with.'),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCoreDefinitionVersionResponse' }),
)

export type CreateCoreDefinitionVersionResponse = v.InferOutput<
  typeof CreateCoreDefinitionVersionResponseSchema
>

export const CreateDeploymentResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the deployment.')),
      ]),
      DeploymentId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the deployment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDeploymentResponse' }),
)

export type CreateDeploymentResponse = v.InferOutput<typeof CreateDeploymentResponseSchema>

export const CreateDeviceDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDeviceDefinitionResponse' }),
)

export type CreateDeviceDefinitionResponse = v.InferOutput<
  typeof CreateDeviceDefinitionResponseSchema
>

export const DeviceSchema = v.pipe(
  v.pipe(
    v.object({
      CertificateArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the certificate associated with the device.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A descriptive or arbitrary ID for the device. This value must be unique within the device definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
          ),
        ),
      ]),
      SyncShadow: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "If true, the device's local shadow will be automatically synced with the cloud.",
            ),
          ),
        ]),
      ),
      ThingArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The thing ARN of the device.')),
      ]),
    }),
    v.description('Information about a device.'),
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const ListOfDeviceSchema = v.pipe(
  v.array(DeviceSchema),
  v.metadata({ ref: '__listOfDevice' }),
)

export type ListOfDevice = v.InferOutput<typeof ListOfDeviceSchema>

export const CreateDeviceDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the version.'))]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the version was created.'),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the parent definition that the version is associated with.'),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDeviceDefinitionVersionResponse' }),
)

export type CreateDeviceDefinitionVersionResponse = v.InferOutput<
  typeof CreateDeviceDefinitionVersionResponseSchema
>

export const CreateFunctionDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFunctionDefinitionResponse' }),
)

export type CreateFunctionDefinitionResponse = v.InferOutput<
  typeof CreateFunctionDefinitionResponseSchema
>

export const FunctionIsolationModeSchema = v.pipe(
  v.pipe(
    v.picklist(['GreengrassContainer', 'NoContainer']),
    v.description(
      'Specifies whether the Lambda function runs in a Greengrass container (default) or without containerization. Unless your scenario requires that you run without containerization, we recommend that you run in a Greengrass container. Omit this value to run the Lambda function with the default containerization for the group.',
    ),
  ),
  v.metadata({ ref: 'FunctionIsolationMode' }),
)

export type FunctionIsolationMode = v.InferOutput<typeof FunctionIsolationModeSchema>

export const IntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: '__integer' }),
)

export type Integer = v.InferOutput<typeof IntegerSchema>

export const FunctionRunAsConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Gid: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The group ID whose permissions are used to run a Lambda function.'),
          ),
        ]),
        Uid: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The user ID whose permissions are used to run a Lambda function.'),
          ),
        ]),
      }),
    ),
    v.description(
      "Specifies the user and group whose permissions are used when running the Lambda function. You can specify one or both values to override the default values. We recommend that you avoid running as root unless absolutely necessary to minimize the risk of unintended changes or malicious attacks. To run as root, you must set ''IsolationMode'' to ''NoContainer'' and update config.json in ''greengrass-root/config'' to set ''allowFunctionsToRunAsRoot'' to ''yes''.",
    ),
  ),
  v.metadata({ ref: 'FunctionRunAsConfig' }),
)

export type FunctionRunAsConfig = v.InferOutput<typeof FunctionRunAsConfigSchema>

export const FunctionDefaultExecutionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ IsolationMode: FunctionIsolationModeSchema, RunAs: FunctionRunAsConfigSchema }),
    ),
    v.description('Configuration information that specifies how a Lambda function runs. '),
  ),
  v.metadata({ ref: 'FunctionDefaultExecutionConfig' }),
)

export type FunctionDefaultExecutionConfig = v.InferOutput<
  typeof FunctionDefaultExecutionConfigSchema
>

export const FunctionDefaultConfigSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Execution: FunctionDefaultExecutionConfigSchema })),
    v.description(
      'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
    ),
  ),
  v.metadata({ ref: 'FunctionDefaultConfig' }),
)

export type FunctionDefaultConfig = v.InferOutput<typeof FunctionDefaultConfigSchema>

export const EncodingTypeSchema = v.pipe(
  v.picklist(['binary', 'json']),
  v.metadata({ ref: 'EncodingType' }),
)

export type EncodingType = v.InferOutput<typeof EncodingTypeSchema>

export const FunctionExecutionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ IsolationMode: FunctionIsolationModeSchema, RunAs: FunctionRunAsConfigSchema }),
    ),
    v.description('Configuration information that specifies how a Lambda function runs. '),
  ),
  v.metadata({ ref: 'FunctionExecutionConfig' }),
)

export type FunctionExecutionConfig = v.InferOutput<typeof FunctionExecutionConfigSchema>

export const PermissionSchema = v.pipe(
  v.pipe(
    v.picklist(['ro', 'rw']),
    v.description('The type of permission a function has to access a resource.'),
  ),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const ResourceAccessPolicySchema = v.pipe(
  v.pipe(
    v.object({
      Permission: v.optional(
        v.intersect([
          PermissionSchema,
          v.pipe(
            v.any(),
            v.description(
              "The permissions that the Lambda function has to the resource. Can be one of ''rw'' (read/write) or ''ro'' (read-only).",
            ),
          ),
        ]),
      ),
      ResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the resource. (This ID is assigned to the resource when you create the resource definiton.)',
          ),
        ),
      ]),
    }),
    v.description('A policy used by the function to access a resource.'),
  ),
  v.metadata({ ref: 'ResourceAccessPolicy' }),
)

export type ResourceAccessPolicy = v.InferOutput<typeof ResourceAccessPolicySchema>

export const ListOfResourceAccessPolicySchema = v.pipe(
  v.array(ResourceAccessPolicySchema),
  v.metadata({ ref: '__listOfResourceAccessPolicy' }),
)

export type ListOfResourceAccessPolicy = v.InferOutput<typeof ListOfResourceAccessPolicySchema>

export const FunctionConfigurationEnvironmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccessSysfs: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "If true, the Lambda function is allowed to access the host's /sys folder. Use this when the Lambda function needs to read device information from /sys. This setting applies only when you run the Lambda function in a Greengrass container.",
            ),
          ),
        ]),
        Execution: v.intersect([
          FunctionExecutionConfigSchema,
          v.pipe(v.any(), v.description('Configuration related to executing the Lambda function')),
        ]),
        ResourceAccessPolicies: v.intersect([
          ListOfResourceAccessPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of the resources, with their permissions, to which the Lambda function will be granted access. A Lambda function can have at most 10 resources. ResourceAccessPolicies apply only when you run the Lambda function in a Greengrass container.',
            ),
          ),
        ]),
        Variables: v.intersect([
          MapOfStringSchema,
          v.pipe(
            v.any(),
            v.description("Environment variables for the Lambda function's configuration."),
          ),
        ]),
      }),
    ),
    v.description('The environment configuration of the function.'),
  ),
  v.metadata({ ref: 'FunctionConfigurationEnvironment' }),
)

export type FunctionConfigurationEnvironment = v.InferOutput<
  typeof FunctionConfigurationEnvironmentSchema
>

export const FunctionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EncodingType: v.intersect([
          EncodingTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The expected encoding type of the input payload for the function. The default is ''json''.",
            ),
          ),
        ]),
        Environment: v.intersect([
          FunctionConfigurationEnvironmentSchema,
          v.pipe(v.any(), v.description('The environment configuration of the function.')),
        ]),
        ExecArgs: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The execution arguments.')),
        ]),
        Executable: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the function executable.')),
        ]),
        MemorySize: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The memory size, in KB, which the function requires. This setting is not applicable and should be cleared when you run the Lambda function without containerization.',
            ),
          ),
        ]),
        Pinned: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'True if the function is pinned. Pinned means the function is long-lived and starts when the core starts.',
            ),
          ),
        ]),
        Timeout: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The allowed function execution time, after which Lambda should terminate the function. This timeout still applies to pinned Lambda functions for each request.',
            ),
          ),
        ]),
        FunctionRuntimeOverride: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Lambda runtime supported by Greengrass which is to be used instead of the one specified in the Lambda function.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration of the Lambda function.'),
  ),
  v.metadata({ ref: 'FunctionConfiguration' }),
)

export type FunctionConfiguration = v.InferOutput<typeof FunctionConfigurationSchema>

export const FunctionSchema = v.pipe(
  v.pipe(
    v.object({
      FunctionArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the Lambda function.')),
        ]),
      ),
      FunctionConfiguration: v.optional(
        v.intersect([
          FunctionConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration of the Lambda function.')),
        ]),
      ),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A descriptive or arbitrary ID for the function. This value must be unique within the function definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
          ),
        ),
      ]),
    }),
    v.description('Information about a Lambda function.'),
  ),
  v.metadata({ ref: 'Function' }),
)

export type Function = v.InferOutput<typeof FunctionSchema>

export const ListOfFunctionSchema = v.pipe(
  v.array(FunctionSchema),
  v.metadata({ ref: '__listOfFunction' }),
)

export type ListOfFunction = v.InferOutput<typeof ListOfFunctionSchema>

export const CreateFunctionDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the version.'))]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the version was created.'),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the parent definition that the version is associated with.'),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFunctionDefinitionVersionResponse' }),
)

export type CreateFunctionDefinitionVersionResponse = v.InferOutput<
  typeof CreateFunctionDefinitionVersionResponseSchema
>

export const CreateGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGroupResponse' }),
)

export type CreateGroupResponse = v.InferOutput<typeof CreateGroupResponseSchema>

export const CreateGroupCertificateAuthorityResponseSchema = v.pipe(
  v.partial(
    v.object({
      GroupCertificateAuthorityArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the group certificate authority.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGroupCertificateAuthorityResponse' }),
)

export type CreateGroupCertificateAuthorityResponse = v.InferOutput<
  typeof CreateGroupCertificateAuthorityResponseSchema
>

export const CreateGroupVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the version.'))]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the version was created.'),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the parent definition that the version is associated with.'),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGroupVersionResponse' }),
)

export type CreateGroupVersionResponse = v.InferOutput<typeof CreateGroupVersionResponseSchema>

export const CreateLoggerDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateLoggerDefinitionResponse' }),
)

export type CreateLoggerDefinitionResponse = v.InferOutput<
  typeof CreateLoggerDefinitionResponseSchema
>

export const LoggerComponentSchema = v.pipe(
  v.picklist(['GreengrassSystem', 'Lambda']),
  v.metadata({ ref: 'LoggerComponent' }),
)

export type LoggerComponent = v.InferOutput<typeof LoggerComponentSchema>

export const LoggerLevelSchema = v.pipe(
  v.picklist(['DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL']),
  v.metadata({ ref: 'LoggerLevel' }),
)

export type LoggerLevel = v.InferOutput<typeof LoggerLevelSchema>

export const LoggerTypeSchema = v.pipe(
  v.picklist(['FileSystem', 'AWSCloudWatch']),
  v.metadata({ ref: 'LoggerType' }),
)

export type LoggerType = v.InferOutput<typeof LoggerTypeSchema>

export const LoggerSchema = v.pipe(
  v.pipe(
    v.object({
      Component: v.intersect([
        LoggerComponentSchema,
        v.pipe(v.any(), v.description('The component that will be subject to logging.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A descriptive or arbitrary ID for the logger. This value must be unique within the logger definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
          ),
        ),
      ]),
      Level: v.intersect([
        LoggerLevelSchema,
        v.pipe(v.any(), v.description('The level of the logs.')),
      ]),
      Space: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of file space, in KB, to use if the local file system is used for logging purposes.',
            ),
          ),
        ]),
      ),
      Type: v.intersect([
        LoggerTypeSchema,
        v.pipe(v.any(), v.description('The type of log output which will be used.')),
      ]),
    }),
    v.description('Information about a logger'),
  ),
  v.metadata({ ref: 'Logger' }),
)

export type Logger = v.InferOutput<typeof LoggerSchema>

export const ListOfLoggerSchema = v.pipe(
  v.array(LoggerSchema),
  v.metadata({ ref: '__listOfLogger' }),
)

export type ListOfLogger = v.InferOutput<typeof ListOfLoggerSchema>

export const CreateLoggerDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the version.'))]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the version was created.'),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the parent definition that the version is associated with.'),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateLoggerDefinitionVersionResponse' }),
)

export type CreateLoggerDefinitionVersionResponse = v.InferOutput<
  typeof CreateLoggerDefinitionVersionResponseSchema
>

export const CreateResourceDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateResourceDefinitionResponse' }),
)

export type CreateResourceDefinitionResponse = v.InferOutput<
  typeof CreateResourceDefinitionResponseSchema
>

export const GroupOwnerSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AutoAddGroupOwner: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'If true, AWS IoT Greengrass automatically adds the specified Linux OS group owner of the resource to the Lambda process privileges. Thus the Lambda process will have the file access permissions of the added Linux group.',
            ),
          ),
        ]),
        GroupOwner: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Linux OS group whose privileges will be added to the Lambda process. This field is optional.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Group owner related settings for local resources.'),
  ),
  v.metadata({ ref: 'GroupOwnerSetting' }),
)

export type GroupOwnerSetting = v.InferOutput<typeof GroupOwnerSettingSchema>

export const LocalDeviceResourceDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GroupOwnerSetting: v.intersect([
          GroupOwnerSettingSchema,
          v.pipe(v.any(), v.description('Group/owner related settings for local resources.')),
        ]),
        SourcePath: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The local absolute path of the device resource. The source path for a device resource can refer only to a character device or block device under ''/dev''.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Attributes that define a local device resource.'),
  ),
  v.metadata({ ref: 'LocalDeviceResourceData' }),
)

export type LocalDeviceResourceData = v.InferOutput<typeof LocalDeviceResourceDataSchema>

export const LocalVolumeResourceDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DestinationPath: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The absolute local path of the resource inside the Lambda environment.'),
          ),
        ]),
        GroupOwnerSetting: v.intersect([
          GroupOwnerSettingSchema,
          v.pipe(
            v.any(),
            v.description(
              'Allows you to configure additional group privileges for the Lambda process. This field is optional.',
            ),
          ),
        ]),
        SourcePath: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The local absolute path of the volume resource on the host. The source path for a volume resource type cannot start with ''/sys''.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Attributes that define a local volume resource.'),
  ),
  v.metadata({ ref: 'LocalVolumeResourceData' }),
)

export type LocalVolumeResourceData = v.InferOutput<typeof LocalVolumeResourceDataSchema>

export const ResourceDownloadOwnerSettingSchema = v.pipe(
  v.pipe(
    v.object({
      GroupOwner: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The group owner of the resource. This is the name of an existing Linux OS group on the system or a GID. The group's permissions are added to the Lambda process.",
          ),
        ),
      ]),
      GroupPermission: v.intersect([
        PermissionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The permissions that the group owner has to the resource. Valid values are ''rw'' (read/write) or ''ro'' (read-only).",
          ),
        ),
      ]),
    }),
    v.description('The owner setting for downloaded machine learning resources.'),
  ),
  v.metadata({ ref: 'ResourceDownloadOwnerSetting' }),
)

export type ResourceDownloadOwnerSetting = v.InferOutput<typeof ResourceDownloadOwnerSettingSchema>

export const S3MachineLearningModelResourceDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DestinationPath: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The absolute local path of the resource inside the Lambda environment.'),
          ),
        ]),
        OwnerSetting: ResourceDownloadOwnerSettingSchema,
        S3Uri: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URI of the source model in an S3 bucket. The model package must be in tar.gz or .zip format.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Attributes that define an Amazon S3 machine learning resource.'),
  ),
  v.metadata({ ref: 'S3MachineLearningModelResourceData' }),
)

export type S3MachineLearningModelResourceData = v.InferOutput<
  typeof S3MachineLearningModelResourceDataSchema
>

export const SageMakerMachineLearningModelResourceDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DestinationPath: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The absolute local path of the resource inside the Lambda environment.'),
          ),
        ]),
        OwnerSetting: ResourceDownloadOwnerSettingSchema,
        SageMakerJobArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the Amazon SageMaker training job that represents the source model.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Attributes that define an Amazon SageMaker machine learning resource.'),
  ),
  v.metadata({ ref: 'SageMakerMachineLearningModelResourceData' }),
)

export type SageMakerMachineLearningModelResourceData = v.InferOutput<
  typeof SageMakerMachineLearningModelResourceDataSchema
>

export const ListOfStringSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: '__listOf__string' }),
)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const SecretsManagerSecretResourceDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ARN: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The ARN of the Secrets Manager secret to make available on the core. The value of the secret's latest version (represented by the ''AWSCURRENT'' staging label) is included by default.",
            ),
          ),
        ]),
        AdditionalStagingLabelsToDownload: v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "Optional. The staging labels whose values you want to make available on the core, in addition to ''AWSCURRENT''.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Attributes that define a secret resource, which references a secret from AWS Secrets Manager. AWS IoT Greengrass stores a local, encrypted copy of the secret on the Greengrass core, where it can be securely accessed by connectors and Lambda functions.',
    ),
  ),
  v.metadata({ ref: 'SecretsManagerSecretResourceData' }),
)

export type SecretsManagerSecretResourceData = v.InferOutput<
  typeof SecretsManagerSecretResourceDataSchema
>

export const ResourceDataContainerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LocalDeviceResourceData: v.intersect([
          LocalDeviceResourceDataSchema,
          v.pipe(v.any(), v.description('Attributes that define the local device resource.')),
        ]),
        LocalVolumeResourceData: v.intersect([
          LocalVolumeResourceDataSchema,
          v.pipe(v.any(), v.description('Attributes that define the local volume resource.')),
        ]),
        S3MachineLearningModelResourceData: v.intersect([
          S3MachineLearningModelResourceDataSchema,
          v.pipe(
            v.any(),
            v.description('Attributes that define an Amazon S3 machine learning resource.'),
          ),
        ]),
        SageMakerMachineLearningModelResourceData: v.intersect([
          SageMakerMachineLearningModelResourceDataSchema,
          v.pipe(
            v.any(),
            v.description('Attributes that define an Amazon SageMaker machine learning resource.'),
          ),
        ]),
        SecretsManagerSecretResourceData: v.intersect([
          SecretsManagerSecretResourceDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes that define a secret resource, which references a secret from AWS Secrets Manager.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "A container for resource data. The container takes only one of the following supported resource data types: ''LocalDeviceResourceData'', ''LocalVolumeResourceData'', ''SageMakerMachineLearningModelResourceData'', ''S3MachineLearningModelResourceData'', ''SecretsManagerSecretResourceData''.",
    ),
  ),
  v.metadata({ ref: 'ResourceDataContainer' }),
)

export type ResourceDataContainer = v.InferOutput<typeof ResourceDataContainerSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource ID, used to refer to a resource in the Lambda function configuration. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''. This must be unique within a Greengrass group.",
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The descriptive resource name, which is displayed on the AWS IoT Greengrass console. Max length 128 characters with pattern ''[a-zA-Z0-9:_-]+''. This must be unique within a Greengrass group.",
          ),
        ),
      ]),
      ResourceDataContainer: v.intersect([
        ResourceDataContainerSchema,
        v.pipe(v.any(), v.description('A container of data for all resource types.')),
      ]),
    }),
    v.description('Information about a resource.'),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ListOfResourceSchema = v.pipe(
  v.array(ResourceSchema),
  v.metadata({ ref: '__listOfResource' }),
)

export type ListOfResource = v.InferOutput<typeof ListOfResourceSchema>

export const CreateResourceDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the version.'))]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the version was created.'),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the parent definition that the version is associated with.'),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateResourceDefinitionVersionResponse' }),
)

export type CreateResourceDefinitionVersionResponse = v.InferOutput<
  typeof CreateResourceDefinitionVersionResponseSchema
>

export const CreateSoftwareUpdateJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      IotJobArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IoT Job ARN corresponding to this update.')),
      ]),
      IotJobId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IoT Job Id corresponding to this update.')),
      ]),
      PlatformSoftwareVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The software version installed on the device or devices after the update.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSoftwareUpdateJobResponse' }),
)

export type CreateSoftwareUpdateJobResponse = v.InferOutput<
  typeof CreateSoftwareUpdateJobResponseSchema
>

export const CreateSubscriptionDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSubscriptionDefinitionResponse' }),
)

export type CreateSubscriptionDefinitionResponse = v.InferOutput<
  typeof CreateSubscriptionDefinitionResponseSchema
>

export const SubscriptionSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A descriptive or arbitrary ID for the subscription. This value must be unique within the subscription definition version. Max length is 128 characters with pattern ''[a-zA-Z0-9:_-]+''.",
          ),
        ),
      ]),
      Source: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The source of the subscription. Can be a thing ARN, a Lambda function ARN, a connector ARN, 'cloud' (which represents the AWS IoT cloud), or 'GGShadowService'.",
          ),
        ),
      ]),
      Subject: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The MQTT topic used to route the message.')),
      ]),
      Target: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Where the message is sent to. Can be a thing ARN, a Lambda function ARN, a connector ARN, 'cloud' (which represents the AWS IoT cloud), or 'GGShadowService'.",
          ),
        ),
      ]),
    }),
    v.description('Information about a subscription.'),
  ),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const ListOfSubscriptionSchema = v.pipe(
  v.array(SubscriptionSchema),
  v.metadata({ ref: '__listOfSubscription' }),
)

export type ListOfSubscription = v.InferOutput<typeof ListOfSubscriptionSchema>

export const CreateSubscriptionDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the version.'))]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time, in milliseconds since the epoch, when the version was created.'),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the parent definition that the version is associated with.'),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSubscriptionDefinitionVersionResponse' }),
)

export type CreateSubscriptionDefinitionVersionResponse = v.InferOutput<
  typeof CreateSubscriptionDefinitionVersionResponseSchema
>

export const DeleteConnectorDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConnectorDefinitionResponse' }),
)

export type DeleteConnectorDefinitionResponse = v.InferOutput<
  typeof DeleteConnectorDefinitionResponseSchema
>

export const DeleteCoreDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCoreDefinitionResponse' }),
)

export type DeleteCoreDefinitionResponse = v.InferOutput<typeof DeleteCoreDefinitionResponseSchema>

export const DeleteDeviceDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDeviceDefinitionResponse' }),
)

export type DeleteDeviceDefinitionResponse = v.InferOutput<
  typeof DeleteDeviceDefinitionResponseSchema
>

export const DeleteFunctionDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFunctionDefinitionResponse' }),
)

export type DeleteFunctionDefinitionResponse = v.InferOutput<
  typeof DeleteFunctionDefinitionResponseSchema
>

export const DeleteGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteGroupResponse' }),
)

export type DeleteGroupResponse = v.InferOutput<typeof DeleteGroupResponseSchema>

export const DeleteLoggerDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLoggerDefinitionResponse' }),
)

export type DeleteLoggerDefinitionResponse = v.InferOutput<
  typeof DeleteLoggerDefinitionResponseSchema
>

export const DeleteResourceDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourceDefinitionResponse' }),
)

export type DeleteResourceDefinitionResponse = v.InferOutput<
  typeof DeleteResourceDefinitionResponseSchema
>

export const DeleteSubscriptionDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSubscriptionDefinitionResponse' }),
)

export type DeleteSubscriptionDefinitionResponse = v.InferOutput<
  typeof DeleteSubscriptionDefinitionResponseSchema
>

export const DisassociateRoleFromGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      DisassociatedAt: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the role was disassociated from the group.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateRoleFromGroupResponse' }),
)

export type DisassociateRoleFromGroupResponse = v.InferOutput<
  typeof DisassociateRoleFromGroupResponseSchema
>

export const DisassociateServiceRoleFromAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      DisassociatedAt: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time when the service role was disassociated from the account.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateServiceRoleFromAccountResponse' }),
)

export type DisassociateServiceRoleFromAccountResponse = v.InferOutput<
  typeof DisassociateServiceRoleFromAccountResponseSchema
>

export const GetAssociatedRoleResponseSchema = v.pipe(
  v.partial(
    v.object({
      AssociatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time when the role was associated with the group.')),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the role that is associated with the group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAssociatedRoleResponse' }),
)

export type GetAssociatedRoleResponse = v.InferOutput<typeof GetAssociatedRoleResponseSchema>

export const BulkDeploymentMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InvalidInputRecords: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "The total number of records that returned a non-retryable error. For example, this can occur if a group record from the input file uses an invalid format or specifies a nonexistent group version, or if the execution role doesn't grant permission to deploy a group or group version.",
            ),
          ),
        ]),
        RecordsProcessed: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total number of group records from the input file that have been processed so far, or attempted.',
            ),
          ),
        ]),
        RetryAttempts: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "The total number of deployment attempts that returned a retryable error. For example, a retry is triggered if the attempt to deploy a group returns a throttling error. ''StartBulkDeployment'' retries a group deployment up to five times.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Relevant metrics on input records processed during bulk deployment.'),
  ),
  v.metadata({ ref: 'BulkDeploymentMetrics' }),
)

export type BulkDeploymentMetrics = v.InferOutput<typeof BulkDeploymentMetricsSchema>

export const BulkDeploymentStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['Initializing', 'Running', 'Completed', 'Stopping', 'Stopped', 'Failed']),
    v.description('The current status of the bulk deployment.'),
  ),
  v.metadata({ ref: 'BulkDeploymentStatus' }),
)

export type BulkDeploymentStatus = v.InferOutput<typeof BulkDeploymentStatusSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DetailedErrorCode: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A detailed error code.')),
        ]),
        DetailedErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A detailed error message.')),
        ]),
      }),
    ),
    v.description('Details about the error.'),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(v.array(ErrorDetailSchema), v.description('A list of error details.')),
  v.metadata({ ref: 'ErrorDetails' }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const TagsSchema = v.pipe(
  v.pipe(
    v.record(v.string(), StringSchema),
    v.description('The key-value pair for the resource tag.'),
  ),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const GetBulkDeploymentStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      BulkDeploymentMetrics: v.intersect([
        BulkDeploymentMetricsSchema,
        v.pipe(
          v.any(),
          v.description('Relevant metrics on input records processed during bulk deployment.'),
        ),
      ]),
      BulkDeploymentStatus: v.intersect([
        BulkDeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of the bulk deployment.')),
      ]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time, in ISO format, when the deployment was created.')),
      ]),
      ErrorDetails: v.intersect([
        ErrorDetailsSchema,
        v.pipe(v.any(), v.description('Error details')),
      ]),
      ErrorMessage: v.intersect([StringSchema, v.pipe(v.any(), v.description('Error message'))]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) attached to the resource arn.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBulkDeploymentStatusResponse' }),
)

export type GetBulkDeploymentStatusResponse = v.InferOutput<
  typeof GetBulkDeploymentStatusResponseSchema
>

export const ConnectivityInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HostAddress: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The endpoint for the Greengrass core. Can be an IP address or DNS.'),
          ),
        ]),
        Id: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the connectivity information.')),
        ]),
        Metadata: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Metadata for this endpoint.')),
        ]),
        PortNumber: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The port of the Greengrass core. Usually 8883.')),
        ]),
      }),
    ),
    v.description("Information about a Greengrass core's connectivity."),
  ),
  v.metadata({ ref: 'ConnectivityInfo' }),
)

export type ConnectivityInfo = v.InferOutput<typeof ConnectivityInfoSchema>

export const ListOfConnectivityInfoSchema = v.pipe(
  v.array(ConnectivityInfoSchema),
  v.metadata({ ref: '__listOfConnectivityInfo' }),
)

export type ListOfConnectivityInfo = v.InferOutput<typeof ListOfConnectivityInfoSchema>

export const GetConnectivityInfoResponseSchema = v.pipe(
  v.partial(
    v.object({
      ConnectivityInfo: v.intersect([
        ListOfConnectivityInfoSchema,
        v.pipe(v.any(), v.description('Connectivity info list.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message about the connectivity info request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectivityInfoResponse' }),
)

export type GetConnectivityInfoResponse = v.InferOutput<typeof GetConnectivityInfoResponseSchema>

export const GetConnectorDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) attached to the resource arn.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectorDefinitionResponse' }),
)

export type GetConnectorDefinitionResponse = v.InferOutput<
  typeof GetConnectorDefinitionResponseSchema
>

export const ConnectorDefinitionVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Connectors: v.intersect([
          ListOfConnectorSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of references to connectors in this version, with their corresponding configuration settings.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the connector definition version, which is a container for connectors.',
    ),
  ),
  v.metadata({ ref: 'ConnectorDefinitionVersion' }),
)

export type ConnectorDefinitionVersion = v.InferOutput<typeof ConnectorDefinitionVersionSchema>

export const GetConnectorDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the connector definition version.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the connector definition version was created.',
          ),
        ),
      ]),
      Definition: v.intersect([
        ConnectorDefinitionVersionSchema,
        v.pipe(v.any(), v.description('Information about the connector definition version.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the connector definition version.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the connector definition version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectorDefinitionVersionResponse' }),
)

export type GetConnectorDefinitionVersionResponse = v.InferOutput<
  typeof GetConnectorDefinitionVersionResponseSchema
>

export const GetCoreDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) attached to the resource arn.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCoreDefinitionResponse' }),
)

export type GetCoreDefinitionResponse = v.InferOutput<typeof GetCoreDefinitionResponseSchema>

export const CoreDefinitionVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Cores: v.intersect([
          ListOfCoreSchema,
          v.pipe(v.any(), v.description('A list of cores in the core definition version.')),
        ]),
      }),
    ),
    v.description('Information about a core definition version.'),
  ),
  v.metadata({ ref: 'CoreDefinitionVersion' }),
)

export type CoreDefinitionVersion = v.InferOutput<typeof CoreDefinitionVersionSchema>

export const GetCoreDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the core definition version.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the core definition version was created.',
          ),
        ),
      ]),
      Definition: v.intersect([
        CoreDefinitionVersionSchema,
        v.pipe(v.any(), v.description('Information about the core definition version.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the core definition version.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the core definition version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCoreDefinitionVersionResponse' }),
)

export type GetCoreDefinitionVersionResponse = v.InferOutput<
  typeof GetCoreDefinitionVersionResponseSchema
>

export const DeploymentTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['NewDeployment', 'Redeployment', 'ResetDeployment', 'ForceResetDeployment']),
    v.description(
      "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
    ),
  ),
  v.metadata({ ref: 'DeploymentType' }),
)

export type DeploymentType = v.InferOutput<typeof DeploymentTypeSchema>

export const GetDeploymentStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the deployment: ''InProgress'', ''Building'', ''Success'', or ''Failure''.",
          ),
        ),
      ]),
      DeploymentType: v.intersect([
        DeploymentTypeSchema,
        v.pipe(v.any(), v.description('The type of the deployment.')),
      ]),
      ErrorDetails: v.intersect([
        ErrorDetailsSchema,
        v.pipe(v.any(), v.description('Error details')),
      ]),
      ErrorMessage: v.intersect([StringSchema, v.pipe(v.any(), v.description('Error message'))]),
      UpdatedAt: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the deployment status was updated.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDeploymentStatusResponse' }),
)

export type GetDeploymentStatusResponse = v.InferOutput<typeof GetDeploymentStatusResponseSchema>

export const GetDeviceDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) attached to the resource arn.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDeviceDefinitionResponse' }),
)

export type GetDeviceDefinitionResponse = v.InferOutput<typeof GetDeviceDefinitionResponseSchema>

export const DeviceDefinitionVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Devices: v.intersect([
          ListOfDeviceSchema,
          v.pipe(v.any(), v.description('A list of devices in the definition version.')),
        ]),
      }),
    ),
    v.description('Information about a device definition version.'),
  ),
  v.metadata({ ref: 'DeviceDefinitionVersion' }),
)

export type DeviceDefinitionVersion = v.InferOutput<typeof DeviceDefinitionVersionSchema>

export const GetDeviceDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the device definition version.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the device definition version was created.',
          ),
        ),
      ]),
      Definition: v.intersect([
        DeviceDefinitionVersionSchema,
        v.pipe(v.any(), v.description('Information about the device definition version.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the device definition version.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the device definition version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDeviceDefinitionVersionResponse' }),
)

export type GetDeviceDefinitionVersionResponse = v.InferOutput<
  typeof GetDeviceDefinitionVersionResponseSchema
>

export const GetFunctionDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) attached to the resource arn.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFunctionDefinitionResponse' }),
)

export type GetFunctionDefinitionResponse = v.InferOutput<
  typeof GetFunctionDefinitionResponseSchema
>

export const FunctionDefinitionVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DefaultConfig: v.intersect([
          FunctionDefaultConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
            ),
          ),
        ]),
        Functions: v.intersect([
          ListOfFunctionSchema,
          v.pipe(
            v.any(),
            v.description('A list of Lambda functions in this function definition version.'),
          ),
        ]),
      }),
    ),
    v.description('Information about a function definition version.'),
  ),
  v.metadata({ ref: 'FunctionDefinitionVersion' }),
)

export type FunctionDefinitionVersion = v.InferOutput<typeof FunctionDefinitionVersionSchema>

export const GetFunctionDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the function definition version.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the function definition version was created.',
          ),
        ),
      ]),
      Definition: v.intersect([
        FunctionDefinitionVersionSchema,
        v.pipe(v.any(), v.description('Information on the definition.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the function definition version.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the function definition version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFunctionDefinitionVersionResponse' }),
)

export type GetFunctionDefinitionVersionResponse = v.InferOutput<
  typeof GetFunctionDefinitionVersionResponseSchema
>

export const GetGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) attached to the resource arn.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetGroupResponse' }),
)

export type GetGroupResponse = v.InferOutput<typeof GetGroupResponseSchema>

export const GetGroupCertificateAuthorityResponseSchema = v.pipe(
  v.partial(
    v.object({
      GroupCertificateAuthorityArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the certificate authority for the group.')),
      ]),
      GroupCertificateAuthorityId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the certificate authority for the group.')),
      ]),
      PemEncodedCertificate: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The PEM encoded certificate for the group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetGroupCertificateAuthorityResponse' }),
)

export type GetGroupCertificateAuthorityResponse = v.InferOutput<
  typeof GetGroupCertificateAuthorityResponseSchema
>

export const GetGroupCertificateConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      CertificateAuthorityExpiryInMilliseconds: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time remaining before the certificate authority expires, in milliseconds.',
          ),
        ),
      ]),
      CertificateExpiryInMilliseconds: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time remaining before the certificate expires, in milliseconds.',
          ),
        ),
      ]),
      GroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the group certificate configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetGroupCertificateConfigurationResponse' }),
)

export type GetGroupCertificateConfigurationResponse = v.InferOutput<
  typeof GetGroupCertificateConfigurationResponseSchema
>

export const GroupVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConnectorDefinitionVersionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the connector definition version for this group.'),
          ),
        ]),
        CoreDefinitionVersionArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the core definition version for this group.')),
        ]),
        DeviceDefinitionVersionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the device definition version for this group.'),
          ),
        ]),
        FunctionDefinitionVersionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the function definition version for this group.'),
          ),
        ]),
        LoggerDefinitionVersionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the logger definition version for this group.'),
          ),
        ]),
        ResourceDefinitionVersionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the resource definition version for this group.'),
          ),
        ]),
        SubscriptionDefinitionVersionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the subscription definition version for this group.'),
          ),
        ]),
      }),
    ),
    v.description('Information about a group version.'),
  ),
  v.metadata({ ref: 'GroupVersion' }),
)

export type GroupVersion = v.InferOutput<typeof GroupVersionSchema>

export const GetGroupVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the group version.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the group version was created.',
          ),
        ),
      ]),
      Definition: v.intersect([
        GroupVersionSchema,
        v.pipe(v.any(), v.description('Information about the group version definition.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the group that the version is associated with.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the group version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetGroupVersionResponse' }),
)

export type GetGroupVersionResponse = v.InferOutput<typeof GetGroupVersionResponseSchema>

export const GetLoggerDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) attached to the resource arn.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLoggerDefinitionResponse' }),
)

export type GetLoggerDefinitionResponse = v.InferOutput<typeof GetLoggerDefinitionResponseSchema>

export const LoggerDefinitionVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Loggers: v.intersect([
          ListOfLoggerSchema,
          v.pipe(v.any(), v.description('A list of loggers.')),
        ]),
      }),
    ),
    v.description('Information about a logger definition version.'),
  ),
  v.metadata({ ref: 'LoggerDefinitionVersion' }),
)

export type LoggerDefinitionVersion = v.InferOutput<typeof LoggerDefinitionVersionSchema>

export const GetLoggerDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the logger definition version.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the logger definition version was created.',
          ),
        ),
      ]),
      Definition: v.intersect([
        LoggerDefinitionVersionSchema,
        v.pipe(v.any(), v.description('Information about the logger definition version.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the logger definition version.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the logger definition version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLoggerDefinitionVersionResponse' }),
)

export type GetLoggerDefinitionVersionResponse = v.InferOutput<
  typeof GetLoggerDefinitionVersionResponseSchema
>

export const GetResourceDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) attached to the resource arn.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourceDefinitionResponse' }),
)

export type GetResourceDefinitionResponse = v.InferOutput<
  typeof GetResourceDefinitionResponseSchema
>

export const ResourceDefinitionVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Resources: v.intersect([
          ListOfResourceSchema,
          v.pipe(v.any(), v.description('A list of resources.')),
        ]),
      }),
    ),
    v.description('Information about a resource definition version.'),
  ),
  v.metadata({ ref: 'ResourceDefinitionVersion' }),
)

export type ResourceDefinitionVersion = v.InferOutput<typeof ResourceDefinitionVersionSchema>

export const GetResourceDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Arn of the resource definition version.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the resource definition version was created.',
          ),
        ),
      ]),
      Definition: v.intersect([
        ResourceDefinitionVersionSchema,
        v.pipe(v.any(), v.description('Information about the definition.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the resource definition version.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the resource definition version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResourceDefinitionVersionResponse' }),
)

export type GetResourceDefinitionVersionResponse = v.InferOutput<
  typeof GetResourceDefinitionVersionResponseSchema
>

export const GetServiceRoleForAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      AssociatedAt: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time when the service role was associated with the account.'),
        ),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the role which is associated with the account.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServiceRoleForAccountResponse' }),
)

export type GetServiceRoleForAccountResponse = v.InferOutput<
  typeof GetServiceRoleForAccountResponseSchema
>

export const GetSubscriptionDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the definition.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was created.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the definition.'))]),
      LastUpdatedTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the definition was last updated.',
          ),
        ),
      ]),
      LatestVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the latest version associated with the definition.'),
        ),
      ]),
      LatestVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the latest version associated with the definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) attached to the resource arn.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSubscriptionDefinitionResponse' }),
)

export type GetSubscriptionDefinitionResponse = v.InferOutput<
  typeof GetSubscriptionDefinitionResponseSchema
>

export const SubscriptionDefinitionVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Subscriptions: v.intersect([
          ListOfSubscriptionSchema,
          v.pipe(v.any(), v.description('A list of subscriptions.')),
        ]),
      }),
    ),
    v.description('Information about a subscription definition version.'),
  ),
  v.metadata({ ref: 'SubscriptionDefinitionVersion' }),
)

export type SubscriptionDefinitionVersion = v.InferOutput<
  typeof SubscriptionDefinitionVersionSchema
>

export const GetSubscriptionDefinitionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the subscription definition version.')),
      ]),
      CreationTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds since the epoch, when the subscription definition version was created.',
          ),
        ),
      ]),
      Definition: v.intersect([
        SubscriptionDefinitionVersionSchema,
        v.pipe(v.any(), v.description('Information about the subscription definition version.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the subscription definition version.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the subscription definition version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSubscriptionDefinitionVersionResponse' }),
)

export type GetSubscriptionDefinitionVersionResponse = v.InferOutput<
  typeof GetSubscriptionDefinitionVersionResponseSchema
>

export const ConfigurationSyncStatusSchema = v.pipe(
  v.picklist(['InSync', 'OutOfSync']),
  v.metadata({ ref: 'ConfigurationSyncStatus' }),
)

export type ConfigurationSyncStatus = v.InferOutput<typeof ConfigurationSyncStatusSchema>

export const TelemetrySchema = v.pipe(v.picklist(['On', 'Off']), v.metadata({ ref: 'Telemetry' }))

export type Telemetry = v.InferOutput<typeof TelemetrySchema>

export const TelemetryConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigurationSyncStatus: v.optional(
        v.intersect([
          ConfigurationSyncStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Synchronization status of the device reported configuration with the desired configuration.',
            ),
          ),
        ]),
      ),
      Telemetry: v.intersect([
        TelemetrySchema,
        v.pipe(v.any(), v.description('Configure telemetry to be on or off.')),
      ]),
    }),
    v.description('Configuration settings for running telemetry.'),
  ),
  v.metadata({ ref: 'TelemetryConfiguration' }),
)

export type TelemetryConfiguration = v.InferOutput<typeof TelemetryConfigurationSchema>

export const RuntimeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TelemetryConfiguration: v.intersect([
          TelemetryConfigurationSchema,
          v.pipe(v.any(), v.description('Configuration for telemetry service.')),
        ]),
      }),
    ),
    v.description('Runtime configuration for a thing.'),
  ),
  v.metadata({ ref: 'RuntimeConfiguration' }),
)

export type RuntimeConfiguration = v.InferOutput<typeof RuntimeConfigurationSchema>

export const GetThingRuntimeConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      RuntimeConfiguration: v.intersect([
        RuntimeConfigurationSchema,
        v.pipe(v.any(), v.description('Runtime configuration for a thing.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetThingRuntimeConfigurationResponse' }),
)

export type GetThingRuntimeConfigurationResponse = v.InferOutput<
  typeof GetThingRuntimeConfigurationResponseSchema
>

export const BulkDeploymentResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreatedAt: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The time, in ISO format, when the deployment was created.'),
          ),
        ]),
        DeploymentArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the group deployment.')),
        ]),
        DeploymentId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the group deployment.')),
        ]),
        DeploymentStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The current status of the group deployment: ''InProgress'', ''Building'', ''Success'', or ''Failure''.",
            ),
          ),
        ]),
        DeploymentType: v.intersect([
          DeploymentTypeSchema,
          v.pipe(v.any(), v.description('The type of the deployment.')),
        ]),
        ErrorDetails: v.intersect([
          ErrorDetailsSchema,
          v.pipe(v.any(), v.description('Details about the error.')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message for a failed deployment')),
        ]),
        GroupArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the Greengrass group.')),
        ]),
      }),
    ),
    v.description(
      'Information about an individual group deployment in a bulk deployment operation.',
    ),
  ),
  v.metadata({ ref: 'BulkDeploymentResult' }),
)

export type BulkDeploymentResult = v.InferOutput<typeof BulkDeploymentResultSchema>

export const BulkDeploymentResultsSchema = v.pipe(
  v.array(BulkDeploymentResultSchema),
  v.metadata({ ref: 'BulkDeploymentResults' }),
)

export type BulkDeploymentResults = v.InferOutput<typeof BulkDeploymentResultsSchema>

export const ListBulkDeploymentDetailedReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Deployments: v.intersect([
        BulkDeploymentResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the individual group deployments in the bulk deployment operation.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBulkDeploymentDetailedReportsResponse' }),
)

export type ListBulkDeploymentDetailedReportsResponse = v.InferOutput<
  typeof ListBulkDeploymentDetailedReportsResponseSchema
>

export const BulkDeploymentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BulkDeploymentArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the bulk deployment.')),
        ]),
        BulkDeploymentId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the bulk deployment.')),
        ]),
        CreatedAt: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The time, in ISO format, when the deployment was created.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a bulk deployment. You cannot start a new bulk deployment while another one is still running or in a non-terminal state.',
    ),
  ),
  v.metadata({ ref: 'BulkDeployment' }),
)

export type BulkDeployment = v.InferOutput<typeof BulkDeploymentSchema>

export const BulkDeploymentsSchema = v.pipe(
  v.array(BulkDeploymentSchema),
  v.metadata({ ref: 'BulkDeployments' }),
)

export type BulkDeployments = v.InferOutput<typeof BulkDeploymentsSchema>

export const ListBulkDeploymentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      BulkDeployments: v.intersect([
        BulkDeploymentsSchema,
        v.pipe(v.any(), v.description('A list of bulk deployments.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBulkDeploymentsResponse' }),
)

export type ListBulkDeploymentsResponse = v.InferOutput<typeof ListBulkDeploymentsResponseSchema>

export const VersionInformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the version.'))]),
        CreationTimestamp: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the version was created.',
            ),
          ),
        ]),
        Id: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the parent definition that the version is associated with.'),
          ),
        ]),
        Version: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the version.')),
        ]),
      }),
    ),
    v.description('Information about a version.'),
  ),
  v.metadata({ ref: 'VersionInformation' }),
)

export type VersionInformation = v.InferOutput<typeof VersionInformationSchema>

export const ListOfVersionInformationSchema = v.pipe(
  v.array(VersionInformationSchema),
  v.metadata({ ref: '__listOfVersionInformation' }),
)

export type ListOfVersionInformation = v.InferOutput<typeof ListOfVersionInformationSchema>

export const ListConnectorDefinitionVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Versions: v.intersect([
        ListOfVersionInformationSchema,
        v.pipe(v.any(), v.description('Information about a version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListConnectorDefinitionVersionsResponse' }),
)

export type ListConnectorDefinitionVersionsResponse = v.InferOutput<
  typeof ListConnectorDefinitionVersionsResponseSchema
>

export const DefinitionInformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the definition.')),
        ]),
        CreationTimestamp: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the definition was created.',
            ),
          ),
        ]),
        Id: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the definition.')),
        ]),
        LastUpdatedTimestamp: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the definition was last updated.',
            ),
          ),
        ]),
        LatestVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the latest version associated with the definition.'),
          ),
        ]),
        LatestVersionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the latest version associated with the definition.'),
          ),
        ]),
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the definition.')),
        ]),
        Tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('Tag(s) attached to the resource arn.')),
        ]),
      }),
    ),
    v.description('Information about a definition.'),
  ),
  v.metadata({ ref: 'DefinitionInformation' }),
)

export type DefinitionInformation = v.InferOutput<typeof DefinitionInformationSchema>

export const ListOfDefinitionInformationSchema = v.pipe(
  v.array(DefinitionInformationSchema),
  v.metadata({ ref: '__listOfDefinitionInformation' }),
)

export type ListOfDefinitionInformation = v.InferOutput<typeof ListOfDefinitionInformationSchema>

export const ListConnectorDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Definitions: v.intersect([
        ListOfDefinitionInformationSchema,
        v.pipe(v.any(), v.description('Information about a definition.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListConnectorDefinitionsResponse' }),
)

export type ListConnectorDefinitionsResponse = v.InferOutput<
  typeof ListConnectorDefinitionsResponseSchema
>

export const ListCoreDefinitionVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Versions: v.intersect([
        ListOfVersionInformationSchema,
        v.pipe(v.any(), v.description('Information about a version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCoreDefinitionVersionsResponse' }),
)

export type ListCoreDefinitionVersionsResponse = v.InferOutput<
  typeof ListCoreDefinitionVersionsResponseSchema
>

export const ListCoreDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Definitions: v.intersect([
        ListOfDefinitionInformationSchema,
        v.pipe(v.any(), v.description('Information about a definition.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCoreDefinitionsResponse' }),
)

export type ListCoreDefinitionsResponse = v.InferOutput<typeof ListCoreDefinitionsResponseSchema>

export const DeploymentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreatedAt: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the deployment was created.',
            ),
          ),
        ]),
        DeploymentArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the deployment.')),
        ]),
        DeploymentId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the deployment.')),
        ]),
        DeploymentType: v.intersect([
          DeploymentTypeSchema,
          v.pipe(v.any(), v.description('The type of the deployment.')),
        ]),
        GroupArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the group for this deployment.')),
        ]),
      }),
    ),
    v.description('Information about a deployment.'),
  ),
  v.metadata({ ref: 'Deployment' }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentsSchema = v.pipe(
  v.array(DeploymentSchema),
  v.metadata({ ref: 'Deployments' }),
)

export type Deployments = v.InferOutput<typeof DeploymentsSchema>

export const ListDeploymentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Deployments: v.intersect([
        DeploymentsSchema,
        v.pipe(v.any(), v.description('A list of deployments for the requested groups.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDeploymentsResponse' }),
)

export type ListDeploymentsResponse = v.InferOutput<typeof ListDeploymentsResponseSchema>

export const ListDeviceDefinitionVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Versions: v.intersect([
        ListOfVersionInformationSchema,
        v.pipe(v.any(), v.description('Information about a version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDeviceDefinitionVersionsResponse' }),
)

export type ListDeviceDefinitionVersionsResponse = v.InferOutput<
  typeof ListDeviceDefinitionVersionsResponseSchema
>

export const ListDeviceDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Definitions: v.intersect([
        ListOfDefinitionInformationSchema,
        v.pipe(v.any(), v.description('Information about a definition.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDeviceDefinitionsResponse' }),
)

export type ListDeviceDefinitionsResponse = v.InferOutput<
  typeof ListDeviceDefinitionsResponseSchema
>

export const ListFunctionDefinitionVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Versions: v.intersect([
        ListOfVersionInformationSchema,
        v.pipe(v.any(), v.description('Information about a version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFunctionDefinitionVersionsResponse' }),
)

export type ListFunctionDefinitionVersionsResponse = v.InferOutput<
  typeof ListFunctionDefinitionVersionsResponseSchema
>

export const ListFunctionDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Definitions: v.intersect([
        ListOfDefinitionInformationSchema,
        v.pipe(v.any(), v.description('Information about a definition.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFunctionDefinitionsResponse' }),
)

export type ListFunctionDefinitionsResponse = v.InferOutput<
  typeof ListFunctionDefinitionsResponseSchema
>

export const GroupCertificateAuthorityPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GroupCertificateAuthorityArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the certificate authority for the group.')),
        ]),
        GroupCertificateAuthorityId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the certificate authority for the group.')),
        ]),
      }),
    ),
    v.description('Information about a certificate authority for a group.'),
  ),
  v.metadata({ ref: 'GroupCertificateAuthorityProperties' }),
)

export type GroupCertificateAuthorityProperties = v.InferOutput<
  typeof GroupCertificateAuthorityPropertiesSchema
>

export const ListOfGroupCertificateAuthorityPropertiesSchema = v.pipe(
  v.array(GroupCertificateAuthorityPropertiesSchema),
  v.metadata({ ref: '__listOfGroupCertificateAuthorityProperties' }),
)

export type ListOfGroupCertificateAuthorityProperties = v.InferOutput<
  typeof ListOfGroupCertificateAuthorityPropertiesSchema
>

export const ListGroupCertificateAuthoritiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      GroupCertificateAuthorities: v.intersect([
        ListOfGroupCertificateAuthorityPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('A list of certificate authorities associated with the group.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGroupCertificateAuthoritiesResponse' }),
)

export type ListGroupCertificateAuthoritiesResponse = v.InferOutput<
  typeof ListGroupCertificateAuthoritiesResponseSchema
>

export const ListGroupVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Versions: v.intersect([
        ListOfVersionInformationSchema,
        v.pipe(v.any(), v.description('Information about a version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGroupVersionsResponse' }),
)

export type ListGroupVersionsResponse = v.InferOutput<typeof ListGroupVersionsResponseSchema>

export const GroupInformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the group.'))]),
        CreationTimestamp: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The time, in milliseconds since the epoch, when the group was created.'),
          ),
        ]),
        Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the group.'))]),
        LastUpdatedTimestamp: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the group was last updated.',
            ),
          ),
        ]),
        LatestVersion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the latest version associated with the group.')),
        ]),
        LatestVersionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the latest version associated with the group.'),
          ),
        ]),
        Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the group.'))]),
      }),
    ),
    v.description('Information about a group.'),
  ),
  v.metadata({ ref: 'GroupInformation' }),
)

export type GroupInformation = v.InferOutput<typeof GroupInformationSchema>

export const ListOfGroupInformationSchema = v.pipe(
  v.array(GroupInformationSchema),
  v.metadata({ ref: '__listOfGroupInformation' }),
)

export type ListOfGroupInformation = v.InferOutput<typeof ListOfGroupInformationSchema>

export const ListGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Groups: v.intersect([
        ListOfGroupInformationSchema,
        v.pipe(v.any(), v.description('Information about a group.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGroupsResponse' }),
)

export type ListGroupsResponse = v.InferOutput<typeof ListGroupsResponseSchema>

export const ListLoggerDefinitionVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Versions: v.intersect([
        ListOfVersionInformationSchema,
        v.pipe(v.any(), v.description('Information about a version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLoggerDefinitionVersionsResponse' }),
)

export type ListLoggerDefinitionVersionsResponse = v.InferOutput<
  typeof ListLoggerDefinitionVersionsResponseSchema
>

export const ListLoggerDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Definitions: v.intersect([
        ListOfDefinitionInformationSchema,
        v.pipe(v.any(), v.description('Information about a definition.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLoggerDefinitionsResponse' }),
)

export type ListLoggerDefinitionsResponse = v.InferOutput<
  typeof ListLoggerDefinitionsResponseSchema
>

export const ListResourceDefinitionVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Versions: v.intersect([
        ListOfVersionInformationSchema,
        v.pipe(v.any(), v.description('Information about a version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResourceDefinitionVersionsResponse' }),
)

export type ListResourceDefinitionVersionsResponse = v.InferOutput<
  typeof ListResourceDefinitionVersionsResponseSchema
>

export const ListResourceDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Definitions: v.intersect([
        ListOfDefinitionInformationSchema,
        v.pipe(v.any(), v.description('Information about a definition.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResourceDefinitionsResponse' }),
)

export type ListResourceDefinitionsResponse = v.InferOutput<
  typeof ListResourceDefinitionsResponseSchema
>

export const ListSubscriptionDefinitionVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
      Versions: v.intersect([
        ListOfVersionInformationSchema,
        v.pipe(v.any(), v.description('Information about a version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSubscriptionDefinitionVersionsResponse' }),
)

export type ListSubscriptionDefinitionVersionsResponse = v.InferOutput<
  typeof ListSubscriptionDefinitionVersionsResponseSchema
>

export const ListSubscriptionDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Definitions: v.intersect([
        ListOfDefinitionInformationSchema,
        v.pipe(v.any(), v.description('Information about a definition.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The token for the next set of results, or ''null'' if there are no additional results.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSubscriptionDefinitionsResponse' }),
)

export type ListSubscriptionDefinitionsResponse = v.InferOutput<
  typeof ListSubscriptionDefinitionsResponseSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(v.object({ tags: TagsSchema })),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResetDeploymentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeploymentArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the deployment.')),
      ]),
      DeploymentId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the deployment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ResetDeploymentsResponse' }),
)

export type ResetDeploymentsResponse = v.InferOutput<typeof ResetDeploymentsResponseSchema>

export const StartBulkDeploymentResponseSchema = v.pipe(
  v.partial(
    v.object({
      BulkDeploymentArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the bulk deployment.')),
      ]),
      BulkDeploymentId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the bulk deployment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartBulkDeploymentResponse' }),
)

export type StartBulkDeploymentResponse = v.InferOutput<typeof StartBulkDeploymentResponseSchema>

export const StopBulkDeploymentResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopBulkDeploymentResponse' }),
)

export type StopBulkDeploymentResponse = v.InferOutput<typeof StopBulkDeploymentResponseSchema>

export const UpdateConnectivityInfoResponseSchema = v.pipe(
  v.partial(
    v.object({
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message about the connectivity info update request.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The new version of the connectivity info.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateConnectivityInfoResponse' }),
)

export type UpdateConnectivityInfoResponse = v.InferOutput<
  typeof UpdateConnectivityInfoResponseSchema
>

export const UpdateConnectorDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateConnectorDefinitionResponse' }),
)

export type UpdateConnectorDefinitionResponse = v.InferOutput<
  typeof UpdateConnectorDefinitionResponseSchema
>

export const UpdateCoreDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateCoreDefinitionResponse' }),
)

export type UpdateCoreDefinitionResponse = v.InferOutput<typeof UpdateCoreDefinitionResponseSchema>

export const UpdateDeviceDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDeviceDefinitionResponse' }),
)

export type UpdateDeviceDefinitionResponse = v.InferOutput<
  typeof UpdateDeviceDefinitionResponseSchema
>

export const UpdateFunctionDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateFunctionDefinitionResponse' }),
)

export type UpdateFunctionDefinitionResponse = v.InferOutput<
  typeof UpdateFunctionDefinitionResponseSchema
>

export const UpdateGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateGroupResponse' }),
)

export type UpdateGroupResponse = v.InferOutput<typeof UpdateGroupResponseSchema>

export const UpdateGroupCertificateConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      CertificateAuthorityExpiryInMilliseconds: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time remaining before the certificate authority expires, in milliseconds.',
          ),
        ),
      ]),
      CertificateExpiryInMilliseconds: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time remaining before the certificate expires, in milliseconds.',
          ),
        ),
      ]),
      GroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the group certificate configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGroupCertificateConfigurationResponse' }),
)

export type UpdateGroupCertificateConfigurationResponse = v.InferOutput<
  typeof UpdateGroupCertificateConfigurationResponseSchema
>

export const UpdateLoggerDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateLoggerDefinitionResponse' }),
)

export type UpdateLoggerDefinitionResponse = v.InferOutput<
  typeof UpdateLoggerDefinitionResponseSchema
>

export const UpdateResourceDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateResourceDefinitionResponse' }),
)

export type UpdateResourceDefinitionResponse = v.InferOutput<
  typeof UpdateResourceDefinitionResponseSchema
>

export const UpdateSubscriptionDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateSubscriptionDefinitionResponse' }),
)

export type UpdateSubscriptionDefinitionResponse = v.InferOutput<
  typeof UpdateSubscriptionDefinitionResponseSchema
>

export const UpdateThingRuntimeConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateThingRuntimeConfigurationResponse' }),
)

export type UpdateThingRuntimeConfigurationResponse = v.InferOutput<
  typeof UpdateThingRuntimeConfigurationResponseSchema
>

export const AssociateRoleToGroupRequestSchema = v.pipe(
  v.object({
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateRoleToGroupRequest' }),
)

export type AssociateRoleToGroupRequest = v.InferOutput<typeof AssociateRoleToGroupRequestSchema>

export const AssociateServiceRoleToAccountRequestSchema = v.pipe(
  v.object({
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the service role you wish to associate with your account.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateServiceRoleToAccountRequest' }),
)

export type AssociateServiceRoleToAccountRequest = v.InferOutput<
  typeof AssociateServiceRoleToAccountRequestSchema
>

export const CreateConnectorDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      InitialVersion: v.intersect([
        ConnectorDefinitionVersionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the initial version of the connector definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the connector definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) to add to the new resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConnectorDefinitionRequest' }),
)

export type CreateConnectorDefinitionRequest = v.InferOutput<
  typeof CreateConnectorDefinitionRequestSchema
>

export const CreateConnectorDefinitionVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Connectors: v.intersect([
        ListOfConnectorSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of references to connectors in this version, with their corresponding configuration settings.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConnectorDefinitionVersionRequest' }),
)

export type CreateConnectorDefinitionVersionRequest = v.InferOutput<
  typeof CreateConnectorDefinitionVersionRequestSchema
>

export const CreateCoreDefinitionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InitialVersion: v.intersect([
          CoreDefinitionVersionSchema,
          v.pipe(
            v.any(),
            v.description('Information about the initial version of the core definition.'),
          ),
        ]),
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the core definition.')),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('Tag(s) to add to the new resource.')),
        ]),
      }),
    ),
    v.description('Information needed to create a core definition.'),
  ),
  v.metadata({ ref: 'CreateCoreDefinitionRequest' }),
)

export type CreateCoreDefinitionRequest = v.InferOutput<typeof CreateCoreDefinitionRequestSchema>

export const CreateCoreDefinitionVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Cores: v.intersect([
        ListOfCoreSchema,
        v.pipe(v.any(), v.description('A list of cores in the core definition version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCoreDefinitionVersionRequest' }),
)

export type CreateCoreDefinitionVersionRequest = v.InferOutput<
  typeof CreateCoreDefinitionVersionRequestSchema
>

export const CreateDeploymentRequestSchema = v.pipe(
  v.object({
    DeploymentId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the deployment if you wish to redeploy a previous deployment.'),
        ),
      ]),
    ),
    DeploymentType: v.intersect([
      DeploymentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
        ),
      ),
    ]),
    GroupVersionId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the group version to be deployed.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDeploymentRequest' }),
)

export type CreateDeploymentRequest = v.InferOutput<typeof CreateDeploymentRequestSchema>

export const CreateDeviceDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      InitialVersion: v.intersect([
        DeviceDefinitionVersionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the initial version of the device definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the device definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) to add to the new resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDeviceDefinitionRequest' }),
)

export type CreateDeviceDefinitionRequest = v.InferOutput<
  typeof CreateDeviceDefinitionRequestSchema
>

export const CreateDeviceDefinitionVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Devices: v.intersect([
        ListOfDeviceSchema,
        v.pipe(v.any(), v.description('A list of devices in the definition version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDeviceDefinitionVersionRequest' }),
)

export type CreateDeviceDefinitionVersionRequest = v.InferOutput<
  typeof CreateDeviceDefinitionVersionRequestSchema
>

export const CreateFunctionDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      InitialVersion: v.intersect([
        FunctionDefinitionVersionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the initial version of the function definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the function definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) to add to the new resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFunctionDefinitionRequest' }),
)

export type CreateFunctionDefinitionRequest = v.InferOutput<
  typeof CreateFunctionDefinitionRequestSchema
>

export const CreateFunctionDefinitionVersionRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DefaultConfig: v.intersect([
          FunctionDefaultConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
            ),
          ),
        ]),
        Functions: v.intersect([
          ListOfFunctionSchema,
          v.pipe(
            v.any(),
            v.description('A list of Lambda functions in this function definition version.'),
          ),
        ]),
      }),
    ),
    v.description('Information needed to create a function definition version.'),
  ),
  v.metadata({ ref: 'CreateFunctionDefinitionVersionRequest' }),
)

export type CreateFunctionDefinitionVersionRequest = v.InferOutput<
  typeof CreateFunctionDefinitionVersionRequestSchema
>

export const CreateGroupCertificateAuthorityRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateGroupCertificateAuthorityRequest' }),
)

export type CreateGroupCertificateAuthorityRequest = v.InferOutput<
  typeof CreateGroupCertificateAuthorityRequestSchema
>

export const CreateGroupRequestSchema = v.pipe(
  v.object({
    InitialVersion: v.optional(
      v.intersect([
        GroupVersionSchema,
        v.pipe(v.any(), v.description('Information about the initial version of the group.')),
      ]),
    ),
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the group.'))]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) to add to the new resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateGroupRequest' }),
)

export type CreateGroupRequest = v.InferOutput<typeof CreateGroupRequestSchema>

export const CreateGroupVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      ConnectorDefinitionVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the connector definition version for this group.'),
        ),
      ]),
      CoreDefinitionVersionArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the core definition version for this group.')),
      ]),
      DeviceDefinitionVersionArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the device definition version for this group.')),
      ]),
      FunctionDefinitionVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the function definition version for this group.'),
        ),
      ]),
      LoggerDefinitionVersionArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the logger definition version for this group.')),
      ]),
      ResourceDefinitionVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the resource definition version for this group.'),
        ),
      ]),
      SubscriptionDefinitionVersionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the subscription definition version for this group.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGroupVersionRequest' }),
)

export type CreateGroupVersionRequest = v.InferOutput<typeof CreateGroupVersionRequestSchema>

export const CreateLoggerDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      InitialVersion: v.intersect([
        LoggerDefinitionVersionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the initial version of the logger definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the logger definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) to add to the new resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateLoggerDefinitionRequest' }),
)

export type CreateLoggerDefinitionRequest = v.InferOutput<
  typeof CreateLoggerDefinitionRequestSchema
>

export const CreateLoggerDefinitionVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Loggers: v.intersect([
        ListOfLoggerSchema,
        v.pipe(v.any(), v.description('A list of loggers.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateLoggerDefinitionVersionRequest' }),
)

export type CreateLoggerDefinitionVersionRequest = v.InferOutput<
  typeof CreateLoggerDefinitionVersionRequestSchema
>

export const CreateResourceDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      InitialVersion: v.intersect([
        ResourceDefinitionVersionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the initial version of the resource definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the resource definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) to add to the new resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateResourceDefinitionRequest' }),
)

export type CreateResourceDefinitionRequest = v.InferOutput<
  typeof CreateResourceDefinitionRequestSchema
>

export const CreateResourceDefinitionVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Resources: v.intersect([
        ListOfResourceSchema,
        v.pipe(v.any(), v.description('A list of resources.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateResourceDefinitionVersionRequest' }),
)

export type CreateResourceDefinitionVersionRequest = v.InferOutput<
  typeof CreateResourceDefinitionVersionRequestSchema
>

export const S3UrlSignerRoleSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
    ),
  ),
  v.metadata({ ref: 'S3UrlSignerRole' }),
)

export type S3UrlSignerRole = v.InferOutput<typeof S3UrlSignerRoleSchema>

export const SoftwareToUpdateSchema = v.pipe(
  v.pipe(
    v.picklist(['core', 'ota_agent']),
    v.description('The piece of software on the Greengrass core that will be updated.'),
  ),
  v.metadata({ ref: 'SoftwareToUpdate' }),
)

export type SoftwareToUpdate = v.InferOutput<typeof SoftwareToUpdateSchema>

export const UpdateAgentLogLevelSchema = v.pipe(
  v.pipe(
    v.picklist(['NONE', 'TRACE', 'DEBUG', 'VERBOSE', 'INFO', 'WARN', 'ERROR', 'FATAL']),
    v.description(
      'The minimum level of log statements that should be logged by the OTA Agent during an update.',
    ),
  ),
  v.metadata({ ref: 'UpdateAgentLogLevel' }),
)

export type UpdateAgentLogLevel = v.InferOutput<typeof UpdateAgentLogLevelSchema>

export const UpdateTargetsSchema = v.pipe(
  v.pipe(
    v.array(StringSchema),
    v.description(
      'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
    ),
  ),
  v.metadata({ ref: 'UpdateTargets' }),
)

export type UpdateTargets = v.InferOutput<typeof UpdateTargetsSchema>

export const UpdateTargetsArchitectureSchema = v.pipe(
  v.pipe(
    v.picklist(['armv6l', 'armv7l', 'x86_64', 'aarch64']),
    v.description('The architecture of the cores which are the targets of an update.'),
  ),
  v.metadata({ ref: 'UpdateTargetsArchitecture' }),
)

export type UpdateTargetsArchitecture = v.InferOutput<typeof UpdateTargetsArchitectureSchema>

export const UpdateTargetsOperatingSystemSchema = v.pipe(
  v.pipe(
    v.picklist(['ubuntu', 'raspbian', 'amazon_linux', 'openwrt']),
    v.description('The operating system of the cores which are the targets of an update.'),
  ),
  v.metadata({ ref: 'UpdateTargetsOperatingSystem' }),
)

export type UpdateTargetsOperatingSystem = v.InferOutput<typeof UpdateTargetsOperatingSystemSchema>

export const CreateSoftwareUpdateJobRequestSchema = v.pipe(
  v.object({
    S3UrlSignerRole: S3UrlSignerRoleSchema,
    SoftwareToUpdate: SoftwareToUpdateSchema,
    UpdateAgentLogLevel: v.optional(UpdateAgentLogLevelSchema),
    UpdateTargets: UpdateTargetsSchema,
    UpdateTargetsArchitecture: UpdateTargetsArchitectureSchema,
    UpdateTargetsOperatingSystem: UpdateTargetsOperatingSystemSchema,
  }),
  v.metadata({ ref: 'CreateSoftwareUpdateJobRequest' }),
)

export type CreateSoftwareUpdateJobRequest = v.InferOutput<
  typeof CreateSoftwareUpdateJobRequestSchema
>

export const CreateSubscriptionDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      InitialVersion: v.intersect([
        SubscriptionDefinitionVersionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the initial version of the subscription definition.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the subscription definition.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) to add to the new resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSubscriptionDefinitionRequest' }),
)

export type CreateSubscriptionDefinitionRequest = v.InferOutput<
  typeof CreateSubscriptionDefinitionRequestSchema
>

export const CreateSubscriptionDefinitionVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Subscriptions: v.intersect([
        ListOfSubscriptionSchema,
        v.pipe(v.any(), v.description('A list of subscriptions.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSubscriptionDefinitionVersionRequest' }),
)

export type CreateSubscriptionDefinitionVersionRequest = v.InferOutput<
  typeof CreateSubscriptionDefinitionVersionRequestSchema
>

export const DeleteConnectorDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConnectorDefinitionRequest' }),
)

export type DeleteConnectorDefinitionRequest = v.InferOutput<
  typeof DeleteConnectorDefinitionRequestSchema
>

export const DeleteCoreDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCoreDefinitionRequest' }),
)

export type DeleteCoreDefinitionRequest = v.InferOutput<typeof DeleteCoreDefinitionRequestSchema>

export const DeleteDeviceDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDeviceDefinitionRequest' }),
)

export type DeleteDeviceDefinitionRequest = v.InferOutput<
  typeof DeleteDeviceDefinitionRequestSchema
>

export const DeleteFunctionDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFunctionDefinitionRequest' }),
)

export type DeleteFunctionDefinitionRequest = v.InferOutput<
  typeof DeleteFunctionDefinitionRequestSchema
>

export const DeleteGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteGroupRequest' }),
)

export type DeleteGroupRequest = v.InferOutput<typeof DeleteGroupRequestSchema>

export const DeleteLoggerDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLoggerDefinitionRequest' }),
)

export type DeleteLoggerDefinitionRequest = v.InferOutput<
  typeof DeleteLoggerDefinitionRequestSchema
>

export const DeleteResourceDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResourceDefinitionRequest' }),
)

export type DeleteResourceDefinitionRequest = v.InferOutput<
  typeof DeleteResourceDefinitionRequestSchema
>

export const DeleteSubscriptionDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSubscriptionDefinitionRequest' }),
)

export type DeleteSubscriptionDefinitionRequest = v.InferOutput<
  typeof DeleteSubscriptionDefinitionRequestSchema
>

export const DisassociateRoleFromGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateRoleFromGroupRequest' }),
)

export type DisassociateRoleFromGroupRequest = v.InferOutput<
  typeof DisassociateRoleFromGroupRequestSchema
>

export const DisassociateServiceRoleFromAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateServiceRoleFromAccountRequest' }),
)

export type DisassociateServiceRoleFromAccountRequest = v.InferOutput<
  typeof DisassociateServiceRoleFromAccountRequestSchema
>

export const GetAssociatedRoleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAssociatedRoleRequest' }),
)

export type GetAssociatedRoleRequest = v.InferOutput<typeof GetAssociatedRoleRequestSchema>

export const GetBulkDeploymentStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetBulkDeploymentStatusRequest' }),
)

export type GetBulkDeploymentStatusRequest = v.InferOutput<
  typeof GetBulkDeploymentStatusRequestSchema
>

export const GetConnectivityInfoRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConnectivityInfoRequest' }),
)

export type GetConnectivityInfoRequest = v.InferOutput<typeof GetConnectivityInfoRequestSchema>

export const GetConnectorDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConnectorDefinitionRequest' }),
)

export type GetConnectorDefinitionRequest = v.InferOutput<
  typeof GetConnectorDefinitionRequestSchema
>

export const GetConnectorDefinitionVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConnectorDefinitionVersionRequest' }),
)

export type GetConnectorDefinitionVersionRequest = v.InferOutput<
  typeof GetConnectorDefinitionVersionRequestSchema
>

export const GetCoreDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCoreDefinitionRequest' }),
)

export type GetCoreDefinitionRequest = v.InferOutput<typeof GetCoreDefinitionRequestSchema>

export const GetCoreDefinitionVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCoreDefinitionVersionRequest' }),
)

export type GetCoreDefinitionVersionRequest = v.InferOutput<
  typeof GetCoreDefinitionVersionRequestSchema
>

export const GetDeploymentStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDeploymentStatusRequest' }),
)

export type GetDeploymentStatusRequest = v.InferOutput<typeof GetDeploymentStatusRequestSchema>

export const GetDeviceDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDeviceDefinitionRequest' }),
)

export type GetDeviceDefinitionRequest = v.InferOutput<typeof GetDeviceDefinitionRequestSchema>

export const GetDeviceDefinitionVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDeviceDefinitionVersionRequest' }),
)

export type GetDeviceDefinitionVersionRequest = v.InferOutput<
  typeof GetDeviceDefinitionVersionRequestSchema
>

export const GetFunctionDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFunctionDefinitionRequest' }),
)

export type GetFunctionDefinitionRequest = v.InferOutput<typeof GetFunctionDefinitionRequestSchema>

export const GetFunctionDefinitionVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFunctionDefinitionVersionRequest' }),
)

export type GetFunctionDefinitionVersionRequest = v.InferOutput<
  typeof GetFunctionDefinitionVersionRequestSchema
>

export const GetGroupCertificateAuthorityRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetGroupCertificateAuthorityRequest' }),
)

export type GetGroupCertificateAuthorityRequest = v.InferOutput<
  typeof GetGroupCertificateAuthorityRequestSchema
>

export const GetGroupCertificateConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetGroupCertificateConfigurationRequest' }),
)

export type GetGroupCertificateConfigurationRequest = v.InferOutput<
  typeof GetGroupCertificateConfigurationRequestSchema
>

export const GetGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetGroupRequest' }),
)

export type GetGroupRequest = v.InferOutput<typeof GetGroupRequestSchema>

export const GetGroupVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetGroupVersionRequest' }),
)

export type GetGroupVersionRequest = v.InferOutput<typeof GetGroupVersionRequestSchema>

export const GetLoggerDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLoggerDefinitionRequest' }),
)

export type GetLoggerDefinitionRequest = v.InferOutput<typeof GetLoggerDefinitionRequestSchema>

export const GetLoggerDefinitionVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLoggerDefinitionVersionRequest' }),
)

export type GetLoggerDefinitionVersionRequest = v.InferOutput<
  typeof GetLoggerDefinitionVersionRequestSchema
>

export const GetResourceDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourceDefinitionRequest' }),
)

export type GetResourceDefinitionRequest = v.InferOutput<typeof GetResourceDefinitionRequestSchema>

export const GetResourceDefinitionVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourceDefinitionVersionRequest' }),
)

export type GetResourceDefinitionVersionRequest = v.InferOutput<
  typeof GetResourceDefinitionVersionRequestSchema
>

export const GetServiceRoleForAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetServiceRoleForAccountRequest' }),
)

export type GetServiceRoleForAccountRequest = v.InferOutput<
  typeof GetServiceRoleForAccountRequestSchema
>

export const GetSubscriptionDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSubscriptionDefinitionRequest' }),
)

export type GetSubscriptionDefinitionRequest = v.InferOutput<
  typeof GetSubscriptionDefinitionRequestSchema
>

export const GetSubscriptionDefinitionVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSubscriptionDefinitionVersionRequest' }),
)

export type GetSubscriptionDefinitionVersionRequest = v.InferOutput<
  typeof GetSubscriptionDefinitionVersionRequestSchema
>

export const GetThingRuntimeConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetThingRuntimeConfigurationRequest' }),
)

export type GetThingRuntimeConfigurationRequest = v.InferOutput<
  typeof GetThingRuntimeConfigurationRequestSchema
>

export const ListBulkDeploymentDetailedReportsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBulkDeploymentDetailedReportsRequest' }),
)

export type ListBulkDeploymentDetailedReportsRequest = v.InferOutput<
  typeof ListBulkDeploymentDetailedReportsRequestSchema
>

export const ListBulkDeploymentsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListBulkDeploymentsRequest' }),
)

export type ListBulkDeploymentsRequest = v.InferOutput<typeof ListBulkDeploymentsRequestSchema>

export const ListConnectorDefinitionVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListConnectorDefinitionVersionsRequest' }),
)

export type ListConnectorDefinitionVersionsRequest = v.InferOutput<
  typeof ListConnectorDefinitionVersionsRequestSchema
>

export const ListConnectorDefinitionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListConnectorDefinitionsRequest' }),
)

export type ListConnectorDefinitionsRequest = v.InferOutput<
  typeof ListConnectorDefinitionsRequestSchema
>

export const ListCoreDefinitionVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListCoreDefinitionVersionsRequest' }),
)

export type ListCoreDefinitionVersionsRequest = v.InferOutput<
  typeof ListCoreDefinitionVersionsRequestSchema
>

export const ListCoreDefinitionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListCoreDefinitionsRequest' }),
)

export type ListCoreDefinitionsRequest = v.InferOutput<typeof ListCoreDefinitionsRequestSchema>

export const ListDeploymentsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDeploymentsRequest' }),
)

export type ListDeploymentsRequest = v.InferOutput<typeof ListDeploymentsRequestSchema>

export const ListDeviceDefinitionVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDeviceDefinitionVersionsRequest' }),
)

export type ListDeviceDefinitionVersionsRequest = v.InferOutput<
  typeof ListDeviceDefinitionVersionsRequestSchema
>

export const ListDeviceDefinitionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDeviceDefinitionsRequest' }),
)

export type ListDeviceDefinitionsRequest = v.InferOutput<typeof ListDeviceDefinitionsRequestSchema>

export const ListFunctionDefinitionVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFunctionDefinitionVersionsRequest' }),
)

export type ListFunctionDefinitionVersionsRequest = v.InferOutput<
  typeof ListFunctionDefinitionVersionsRequestSchema
>

export const ListFunctionDefinitionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFunctionDefinitionsRequest' }),
)

export type ListFunctionDefinitionsRequest = v.InferOutput<
  typeof ListFunctionDefinitionsRequestSchema
>

export const ListGroupCertificateAuthoritiesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListGroupCertificateAuthoritiesRequest' }),
)

export type ListGroupCertificateAuthoritiesRequest = v.InferOutput<
  typeof ListGroupCertificateAuthoritiesRequestSchema
>

export const ListGroupVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListGroupVersionsRequest' }),
)

export type ListGroupVersionsRequest = v.InferOutput<typeof ListGroupVersionsRequestSchema>

export const ListGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListGroupsRequest' }),
)

export type ListGroupsRequest = v.InferOutput<typeof ListGroupsRequestSchema>

export const ListLoggerDefinitionVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListLoggerDefinitionVersionsRequest' }),
)

export type ListLoggerDefinitionVersionsRequest = v.InferOutput<
  typeof ListLoggerDefinitionVersionsRequestSchema
>

export const ListLoggerDefinitionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListLoggerDefinitionsRequest' }),
)

export type ListLoggerDefinitionsRequest = v.InferOutput<typeof ListLoggerDefinitionsRequestSchema>

export const ListResourceDefinitionVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListResourceDefinitionVersionsRequest' }),
)

export type ListResourceDefinitionVersionsRequest = v.InferOutput<
  typeof ListResourceDefinitionVersionsRequestSchema
>

export const ListResourceDefinitionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListResourceDefinitionsRequest' }),
)

export type ListResourceDefinitionsRequest = v.InferOutput<
  typeof ListResourceDefinitionsRequestSchema
>

export const ListSubscriptionDefinitionVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSubscriptionDefinitionVersionsRequest' }),
)

export type ListSubscriptionDefinitionVersionsRequest = v.InferOutput<
  typeof ListSubscriptionDefinitionVersionsRequestSchema
>

export const ListSubscriptionDefinitionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSubscriptionDefinitionsRequest' }),
)

export type ListSubscriptionDefinitionsRequest = v.InferOutput<
  typeof ListSubscriptionDefinitionsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ResetDeploymentsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Force: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('If true, performs a best-effort only core reset.')),
        ]),
      }),
    ),
    v.description('Information needed to reset deployments.'),
  ),
  v.metadata({ ref: 'ResetDeploymentsRequest' }),
)

export type ResetDeploymentsRequest = v.InferOutput<typeof ResetDeploymentsRequestSchema>

export const StartBulkDeploymentRequestSchema = v.pipe(
  v.object({
    ExecutionRoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
        ),
      ),
    ]),
    InputFileUri: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Tag(s) to add to the new resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartBulkDeploymentRequest' }),
)

export type StartBulkDeploymentRequest = v.InferOutput<typeof StartBulkDeploymentRequestSchema>

export const StopBulkDeploymentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopBulkDeploymentRequest' }),
)

export type StopBulkDeploymentRequest = v.InferOutput<typeof StopBulkDeploymentRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ tags: TagsSchema })),
    v.description('A map of the key-value pairs for the resource tag.'),
  ),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TelemetryConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      Telemetry: v.intersect([
        TelemetrySchema,
        v.pipe(v.any(), v.description('Configure telemetry to be on or off.')),
      ]),
    }),
    v.description('Configuration settings for running telemetry.'),
  ),
  v.metadata({ ref: 'TelemetryConfigurationUpdate' }),
)

export type TelemetryConfigurationUpdate = v.InferOutput<typeof TelemetryConfigurationUpdateSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateConnectivityInfoRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConnectivityInfo: v.intersect([
          ListOfConnectivityInfoSchema,
          v.pipe(v.any(), v.description('A list of connectivity info.')),
        ]),
      }),
    ),
    v.description('Connectivity information.'),
  ),
  v.metadata({ ref: 'UpdateConnectivityInfoRequest' }),
)

export type UpdateConnectivityInfoRequest = v.InferOutput<
  typeof UpdateConnectivityInfoRequestSchema
>

export const UpdateConnectorDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateConnectorDefinitionRequest' }),
)

export type UpdateConnectorDefinitionRequest = v.InferOutput<
  typeof UpdateConnectorDefinitionRequestSchema
>

export const UpdateCoreDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCoreDefinitionRequest' }),
)

export type UpdateCoreDefinitionRequest = v.InferOutput<typeof UpdateCoreDefinitionRequestSchema>

export const UpdateDeviceDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDeviceDefinitionRequest' }),
)

export type UpdateDeviceDefinitionRequest = v.InferOutput<
  typeof UpdateDeviceDefinitionRequestSchema
>

export const UpdateFunctionDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFunctionDefinitionRequest' }),
)

export type UpdateFunctionDefinitionRequest = v.InferOutput<
  typeof UpdateFunctionDefinitionRequestSchema
>

export const UpdateGroupCertificateConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      CertificateExpiryInMilliseconds: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time remaining before the certificate expires, in milliseconds.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGroupCertificateConfigurationRequest' }),
)

export type UpdateGroupCertificateConfigurationRequest = v.InferOutput<
  typeof UpdateGroupCertificateConfigurationRequestSchema
>

export const UpdateGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGroupRequest' }),
)

export type UpdateGroupRequest = v.InferOutput<typeof UpdateGroupRequestSchema>

export const UpdateLoggerDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateLoggerDefinitionRequest' }),
)

export type UpdateLoggerDefinitionRequest = v.InferOutput<
  typeof UpdateLoggerDefinitionRequestSchema
>

export const UpdateResourceDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateResourceDefinitionRequest' }),
)

export type UpdateResourceDefinitionRequest = v.InferOutput<
  typeof UpdateResourceDefinitionRequestSchema
>

export const UpdateSubscriptionDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSubscriptionDefinitionRequest' }),
)

export type UpdateSubscriptionDefinitionRequest = v.InferOutput<
  typeof UpdateSubscriptionDefinitionRequestSchema
>

export const UpdateThingRuntimeConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      TelemetryConfiguration: v.intersect([
        TelemetryConfigurationUpdateSchema,
        v.pipe(v.any(), v.description('Configuration for telemetry service.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateThingRuntimeConfigurationRequest' }),
)

export type UpdateThingRuntimeConfigurationRequest = v.InferOutput<
  typeof UpdateThingRuntimeConfigurationRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
