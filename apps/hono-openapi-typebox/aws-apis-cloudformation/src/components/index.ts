import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActivateOrganizationsAccessOutputSchema = Type.Object(
  {},
  { ref: 'ActivateOrganizationsAccessOutput' },
)

export type ActivateOrganizationsAccessOutput = Static<
  typeof ActivateOrganizationsAccessOutputSchema
>

export const InvalidOperationExceptionSchema = Type.Any({ ref: 'InvalidOperationException' })

export type InvalidOperationException = Static<typeof InvalidOperationExceptionSchema>

export const OperationNotFoundExceptionSchema = Type.Any({ ref: 'OperationNotFoundException' })

export type OperationNotFoundException = Static<typeof OperationNotFoundExceptionSchema>

export const PrivateTypeArnSchema = Type.String({
  ref: 'PrivateTypeArn',
  pattern: 'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type/.+',
  maxLength: 1024,
})

export type PrivateTypeArn = Static<typeof PrivateTypeArnSchema>

export const ActivateTypeOutputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        PrivateTypeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the activated extension, in this account and Region.',
        }),
      ]),
    ),
  },
  { ref: 'ActivateTypeOutput' },
)

export type ActivateTypeOutput = Static<typeof ActivateTypeOutputSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:.+:iam::[0-9]{12}:role/.+',
  minLength: 1,
  maxLength: 256,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const LogGroupNameSchema = Type.String({
  ref: 'LogGroupName',
  pattern: '[\\.\\-_/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export type LogGroupName = Static<typeof LogGroupNameSchema>

export const CFNRegistryExceptionSchema = Type.Any({ ref: 'CFNRegistryException' })

export type CFNRegistryException = Static<typeof CFNRegistryExceptionSchema>

export const TypeNotFoundExceptionSchema = Type.Any({ ref: 'TypeNotFoundException' })

export type TypeNotFoundException = Static<typeof TypeNotFoundExceptionSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode', minLength: 3, maxLength: 3 })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage', minLength: 1, maxLength: 255 })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const TypeArnSchema = Type.String({
  ref: 'TypeArn',
  pattern: 'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type/.+',
  maxLength: 1024,
})

export type TypeArn = Static<typeof TypeArnSchema>

export const TypeConfigurationAliasSchema = Type.String({
  ref: 'TypeConfigurationAlias',
  pattern: '^[a-zA-Z0-9]{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export type TypeConfigurationAlias = Static<typeof TypeConfigurationAliasSchema>

export const TypeConfigurationArnSchema = Type.String({
  ref: 'TypeConfigurationArn',
  pattern:
    'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration/.+',
  maxLength: 1024,
})

export type TypeConfigurationArn = Static<typeof TypeConfigurationArnSchema>

export const ThirdPartyTypeSchema = Type.Union(
  [Type.Literal('RESOURCE'), Type.Literal('MODULE'), Type.Literal('HOOK')],
  { ref: 'ThirdPartyType' },
)

export type ThirdPartyType = Static<typeof ThirdPartyTypeSchema>

export const TypeNameSchema = Type.String({
  ref: 'TypeName',
  pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
  minLength: 10,
  maxLength: 204,
})

export type TypeName = Static<typeof TypeNameSchema>

export const TypeConfigurationIdentifierSchema = Type.Object(
  {
    TypeArn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p>',
        }),
      ]),
    ),
    TypeConfigurationAlias: Type.Optional(
      Type.Intersect([
        TypeConfigurationAliasSchema,
        Type.Any({
          description:
            'The alias specified for this configuration, if one was specified when the configuration was set.',
        }),
      ]),
    ),
    TypeConfigurationArn: Type.Optional(
      Type.Intersect([
        TypeConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the configuration, in this account and Region.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([ThirdPartyTypeSchema, Type.Any({ description: 'The type of extension.' })]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description: 'The name of the extension type to which this configuration applies.',
        }),
      ]),
    ),
  },
  {
    ref: 'TypeConfigurationIdentifier',
    description: 'Identifying information for the configuration of a CloudFormation extension.',
  },
)

export type TypeConfigurationIdentifier = Static<typeof TypeConfigurationIdentifierSchema>

export const BatchDescribeTypeConfigurationsErrorSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([ErrorMessageSchema, Type.Any({ description: 'The error message.' })]),
    ),
    TypeConfigurationIdentifier: Type.Optional(
      Type.Intersect([
        TypeConfigurationIdentifierSchema,
        Type.Any({
          description:
            'Identifying information for the configuration of a CloudFormation extension.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDescribeTypeConfigurationsError',
    description:
      'Detailed information concerning an error generated during the setting of configuration data for a CloudFormation extension.',
  },
)

export type BatchDescribeTypeConfigurationsError = Static<
  typeof BatchDescribeTypeConfigurationsErrorSchema
>

export const BatchDescribeTypeConfigurationsErrorsSchema = Type.Array(
  BatchDescribeTypeConfigurationsErrorSchema,
  { ref: 'BatchDescribeTypeConfigurationsErrors' },
)

export type BatchDescribeTypeConfigurationsErrors = Static<
  typeof BatchDescribeTypeConfigurationsErrorsSchema
>

export const UnprocessedTypeConfigurationsSchema = Type.Array(TypeConfigurationIdentifierSchema, {
  ref: 'UnprocessedTypeConfigurations',
})

export type UnprocessedTypeConfigurations = Static<typeof UnprocessedTypeConfigurationsSchema>

export const TypeConfigurationSchema = Type.String({
  ref: 'TypeConfiguration',
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 204800,
})

export type TypeConfiguration = Static<typeof TypeConfigurationSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const IsDefaultConfigurationSchema = Type.Boolean({ ref: 'IsDefaultConfiguration' })

export type IsDefaultConfiguration = Static<typeof IsDefaultConfigurationSchema>

export const TypeConfigurationDetailsSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        TypeConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the configuration data, in this account and Region.',
        }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        TypeConfigurationAliasSchema,
        Type.Any({
          description:
            'The alias specified for this configuration, if one was specified when the configuration was set.',
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        TypeConfigurationSchema,
        Type.Any({
          description:
            "<p>A JSON string specifying the configuration data for the extension, in this account and Region.</p> <p>If a configuration hasn't been set for a specified extension, CloudFormation returns <code>{}</code>.</p>",
        }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "<p>When the configuration data was last updated for this extension.</p> <p>If a configuration hasn't been set for a specified extension, CloudFormation returns <code>null</code>.</p>",
        }),
      ]),
    ),
    TypeArn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([TypeNameSchema, Type.Any({ description: 'The name of the extension.' })]),
    ),
    IsDefaultConfiguration: Type.Optional(
      Type.Intersect([
        IsDefaultConfigurationSchema,
        Type.Any({
          description:
            'Whether this configuration data is the default configuration for the extension.',
        }),
      ]),
    ),
  },
  {
    ref: 'TypeConfigurationDetails',
    description:
      '<p>Detailed information concerning the specification of a CloudFormation extension in a given account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export type TypeConfigurationDetails = Static<typeof TypeConfigurationDetailsSchema>

export const TypeConfigurationDetailsListSchema = Type.Array(TypeConfigurationDetailsSchema, {
  ref: 'TypeConfigurationDetailsList',
})

export type TypeConfigurationDetailsList = Static<typeof TypeConfigurationDetailsListSchema>

export const BatchDescribeTypeConfigurationsOutputSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        BatchDescribeTypeConfigurationsErrorsSchema,
        Type.Any({
          description:
            'A list of information concerning any errors generated during the setting of the specified configurations.',
        }),
      ]),
    ),
    UnprocessedTypeConfigurations: Type.Optional(
      Type.Intersect([
        UnprocessedTypeConfigurationsSchema,
        Type.Any({
          description:
            'A list of any of the specified extension configurations that CloudFormation could not process for any reason.',
        }),
      ]),
    ),
    TypeConfigurations: Type.Optional(
      Type.Intersect([
        TypeConfigurationDetailsListSchema,
        Type.Any({
          description:
            'A list of any of the specified extension configurations from the CloudFormation registry.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDescribeTypeConfigurationsOutput' },
)

export type BatchDescribeTypeConfigurationsOutput = Static<
  typeof BatchDescribeTypeConfigurationsOutputSchema
>

export const TypeConfigurationNotFoundExceptionSchema = Type.Any({
  ref: 'TypeConfigurationNotFoundException',
})

export type TypeConfigurationNotFoundException = Static<
  typeof TypeConfigurationNotFoundExceptionSchema
>

export const TokenAlreadyExistsExceptionSchema = Type.Any({ ref: 'TokenAlreadyExistsException' })

export type TokenAlreadyExistsException = Static<typeof TokenAlreadyExistsExceptionSchema>

export const ContinueUpdateRollbackOutputSchema = Type.Object(
  {},
  {
    ref: 'ContinueUpdateRollbackOutput',
    description: 'The output for a <a>ContinueUpdateRollback</a> operation.',
  },
)

export type ContinueUpdateRollbackOutput = Static<typeof ContinueUpdateRollbackOutputSchema>

export const ResourceToSkipSchema = Type.String({
  ref: 'ResourceToSkip',
  pattern: '[a-zA-Z0-9]+|[a-zA-Z][-a-zA-Z0-9]*\\.[a-zA-Z0-9]+',
})

export type ResourceToSkip = Static<typeof ResourceToSkipSchema>

export const ChangeSetIdSchema = Type.String({
  ref: 'ChangeSetId',
  pattern: 'arn:[-a-zA-Z0-9:/]*',
  minLength: 1,
})

export type ChangeSetId = Static<typeof ChangeSetIdSchema>

export const StackIdSchema = Type.String({ ref: 'StackId' })

export type StackId = Static<typeof StackIdSchema>

export const CreateChangeSetOutputSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ChangeSetIdSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the change set.' }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'The unique ID of the stack.' })]),
    ),
  },
  {
    ref: 'CreateChangeSetOutput',
    description: 'The output for the <a>CreateChangeSet</a> action.',
  },
)

export type CreateChangeSetOutput = Static<typeof CreateChangeSetOutputSchema>

export const ParameterKeySchema = Type.String({ ref: 'ParameterKey' })

export type ParameterKey = Static<typeof ParameterKeySchema>

export const ParameterValueSchema = Type.String({ ref: 'ParameterValue' })

export type ParameterValue = Static<typeof ParameterValueSchema>

export const UsePreviousValueSchema = Type.Boolean({ ref: 'UsePreviousValue' })

export type UsePreviousValue = Static<typeof UsePreviousValueSchema>

export const ParameterSchema = Type.Object(
  {
    ParameterKey: Type.Optional(
      Type.Intersect([
        ParameterKeySchema,
        Type.Any({
          description:
            "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
        }),
      ]),
    ),
    ParameterValue: Type.Optional(
      Type.Intersect([
        ParameterValueSchema,
        Type.Any({ description: 'The input value associated with the parameter.' }),
      ]),
    ),
    UsePreviousValue: Type.Optional(
      Type.Intersect([
        UsePreviousValueSchema,
        Type.Any({
          description:
            'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
        }),
      ]),
    ),
    ResolvedValue: Type.Optional(
      Type.Intersect([
        ParameterValueSchema,
        Type.Any({
          description:
            'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
        }),
      ]),
    ),
  },
  { ref: 'Parameter', description: 'The Parameter data type.' },
)

export type Parameter = Static<typeof ParameterSchema>

export const CapabilitySchema = Type.Union(
  [
    Type.Literal('CAPABILITY_IAM'),
    Type.Literal('CAPABILITY_NAMED_IAM'),
    Type.Literal('CAPABILITY_AUTO_EXPAND'),
  ],
  { ref: 'Capability' },
)

export type Capability = Static<typeof CapabilitySchema>

export const ResourceTypeSchema = Type.String({ ref: 'ResourceType', minLength: 1, maxLength: 256 })

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ArnSchema = Type.String({ ref: 'Arn' })

export type Arn = Static<typeof ArnSchema>

export const TypeSchema = Type.String({ ref: 'Type' })

export type TypeType = Static<typeof TypeSchema>

export const RollbackTriggerSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the rollback trigger.</p> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>',
      }),
    ]),
    Type: Type.Intersect([
      TypeSchema,
      Type.Any({
        description:
          'The resource type of the rollback trigger. Specify either <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cw-alarm.html">AWS::CloudWatch::Alarm</a> or <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-cloudwatch-compositealarm.html">AWS::CloudWatch::CompositeAlarm</a> resource types.',
      }),
    ]),
  },
  {
    ref: 'RollbackTrigger',
    description:
      'A rollback trigger CloudFormation monitors during creation and updating of stacks. If any of the alarms you specify goes to ALARM state during the stack operation or within the specified monitoring period afterwards, CloudFormation rolls back the entire stack operation.',
  },
)

export type RollbackTrigger = Static<typeof RollbackTriggerSchema>

export const RollbackTriggersSchema = Type.Array(RollbackTriggerSchema, {
  ref: 'RollbackTriggers',
  maxItems: 5,
})

export type RollbackTriggers = Static<typeof RollbackTriggersSchema>

export const MonitoringTimeInMinutesSchema = Type.Integer({
  ref: 'MonitoringTimeInMinutes',
  minimum: 0,
  maximum: 180,
})

export type MonitoringTimeInMinutes = Static<typeof MonitoringTimeInMinutesSchema>

export const NotificationARNSchema = Type.String({ ref: 'NotificationARN' })

export type NotificationARN = Static<typeof NotificationARNSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 1, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          ' <i>Required</i>. A string used to identify this tag. You can specify a maximum of 128 characters for a tag key. Tags owned by Amazon Web Services (Amazon Web Services) have the reserved prefix: <code>aws:</code>.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          ' <i>Required</i>. A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'The Tag type enables you to specify a key-value pair that can be used to store information about an CloudFormation stack.',
  },
)

export type Tag = Static<typeof TagSchema>

export const LogicalResourceIdSchema = Type.String({ ref: 'LogicalResourceId' })

export type LogicalResourceId = Static<typeof LogicalResourceIdSchema>

export const ResourceIdentifierPropertyValueSchema = Type.String({
  ref: 'ResourceIdentifierPropertyValue',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceIdentifierPropertyValue = Static<typeof ResourceIdentifierPropertyValueSchema>

export const ResourceIdentifierPropertiesSchema = Type.Record(
  Type.String(),
  ResourceIdentifierPropertyValueSchema,
  { ref: 'ResourceIdentifierProperties', minProperties: 1, maxProperties: 256 },
)

export type ResourceIdentifierProperties = Static<typeof ResourceIdentifierPropertiesSchema>

export const ResourceToImportSchema = Type.Object(
  {
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          'The type of resource to import into your stack, such as <code>AWS::S3::Bucket</code>. For a list of supported resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resource-import-supported-resources.html">Resources that support import operations</a> in the CloudFormation User Guide.',
      }),
    ]),
    LogicalResourceId: Type.Intersect([
      LogicalResourceIdSchema,
      Type.Any({
        description: 'The logical ID of the target resource as specified in the template.',
      }),
    ]),
    ResourceIdentifier: Type.Intersect([
      ResourceIdentifierPropertiesSchema,
      Type.Any({
        description:
          'A key-value pair that identifies the target resource. The key is an identifier property (for example, <code>BucketName</code> for <code>AWS::S3::Bucket</code> resources) and the value is the actual property value (for example, <code>MyS3Bucket</code>).',
      }),
    ]),
  },
  { ref: 'ResourceToImport', description: 'Describes the target resource of an import operation.' },
)

export type ResourceToImport = Static<typeof ResourceToImportSchema>

export const AlreadyExistsExceptionSchema = Type.Any({ ref: 'AlreadyExistsException' })

export type AlreadyExistsException = Static<typeof AlreadyExistsExceptionSchema>

export const InsufficientCapabilitiesExceptionSchema = Type.Any({
  ref: 'InsufficientCapabilitiesException',
})

export type InsufficientCapabilitiesException = Static<
  typeof InsufficientCapabilitiesExceptionSchema
>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const CreateStackOutputSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'Unique identifier of the stack.' })]),
    ),
  },
  { ref: 'CreateStackOutput', description: 'The output for a <a>CreateStack</a> action.' },
)

export type CreateStackOutput = Static<typeof CreateStackOutputSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const CreateStackInstancesOutputSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({ description: 'The unique identifier for this stack set operation.' }),
      ]),
    ),
  },
  { ref: 'CreateStackInstancesOutput' },
)

export type CreateStackInstancesOutput = Static<typeof CreateStackInstancesOutputSchema>

export const AccountSchema = Type.String({ ref: 'Account', pattern: '^[0-9]{12}$' })

export type Account = Static<typeof AccountSchema>

export const AccountListSchema = Type.Array(AccountSchema, { ref: 'AccountList' })

export type AccountList = Static<typeof AccountListSchema>

export const AccountsUrlSchema = Type.String({
  ref: 'AccountsUrl',
  pattern: '(s3://|http(s?)://).+',
  minLength: 1,
  maxLength: 5120,
})

export type AccountsUrl = Static<typeof AccountsUrlSchema>

export const OrganizationalUnitIdSchema = Type.String({
  ref: 'OrganizationalUnitId',
  pattern: '^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$',
})

export type OrganizationalUnitId = Static<typeof OrganizationalUnitIdSchema>

export const OrganizationalUnitIdListSchema = Type.Array(OrganizationalUnitIdSchema, {
  ref: 'OrganizationalUnitIdList',
})

export type OrganizationalUnitIdList = Static<typeof OrganizationalUnitIdListSchema>

export const AccountFilterTypeSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('INTERSECTION'),
    Type.Literal('DIFFERENCE'),
    Type.Literal('UNION'),
  ],
  { ref: 'AccountFilterType' },
)

export type AccountFilterType = Static<typeof AccountFilterTypeSchema>

export const RegionSchema = Type.String({ ref: 'Region', pattern: '^[a-zA-Z0-9-]{1,128}$' })

export type Region = Static<typeof RegionSchema>

export const RegionConcurrencyTypeSchema = Type.Union(
  [Type.Literal('SEQUENTIAL'), Type.Literal('PARALLEL')],
  { ref: 'RegionConcurrencyType' },
)

export type RegionConcurrencyType = Static<typeof RegionConcurrencyTypeSchema>

export const RegionListSchema = Type.Array(RegionSchema, { ref: 'RegionList' })

export type RegionList = Static<typeof RegionListSchema>

export const FailureToleranceCountSchema = Type.Integer({
  ref: 'FailureToleranceCount',
  minimum: 0,
})

export type FailureToleranceCount = Static<typeof FailureToleranceCountSchema>

export const FailureTolerancePercentageSchema = Type.Integer({
  ref: 'FailureTolerancePercentage',
  minimum: 0,
  maximum: 100,
})

export type FailureTolerancePercentage = Static<typeof FailureTolerancePercentageSchema>

export const MaxConcurrentCountSchema = Type.Integer({ ref: 'MaxConcurrentCount', minimum: 1 })

export type MaxConcurrentCount = Static<typeof MaxConcurrentCountSchema>

export const MaxConcurrentPercentageSchema = Type.Integer({
  ref: 'MaxConcurrentPercentage',
  minimum: 1,
  maximum: 100,
})

export type MaxConcurrentPercentage = Static<typeof MaxConcurrentPercentageSchema>

export const StackSetNotFoundExceptionSchema = Type.Any({ ref: 'StackSetNotFoundException' })

export type StackSetNotFoundException = Static<typeof StackSetNotFoundExceptionSchema>

export const OperationInProgressExceptionSchema = Type.Any({ ref: 'OperationInProgressException' })

export type OperationInProgressException = Static<typeof OperationInProgressExceptionSchema>

export const OperationIdAlreadyExistsExceptionSchema = Type.Any({
  ref: 'OperationIdAlreadyExistsException',
})

export type OperationIdAlreadyExistsException = Static<
  typeof OperationIdAlreadyExistsExceptionSchema
>

export const StaleRequestExceptionSchema = Type.Any({ ref: 'StaleRequestException' })

export type StaleRequestException = Static<typeof StaleRequestExceptionSchema>

export const StackSetIdSchema = Type.String({ ref: 'StackSetId' })

export type StackSetId = Static<typeof StackSetIdSchema>

export const CreateStackSetOutputSchema = Type.Object(
  {
    StackSetId: Type.Optional(
      Type.Intersect([
        StackSetIdSchema,
        Type.Any({ description: "The ID of the stack set that you're creating." }),
      ]),
    ),
  },
  { ref: 'CreateStackSetOutput' },
)

export type CreateStackSetOutput = Static<typeof CreateStackSetOutputSchema>

export const AutoDeploymentNullableSchema = Type.Boolean({ ref: 'AutoDeploymentNullable' })

export type AutoDeploymentNullable = Static<typeof AutoDeploymentNullableSchema>

export const RetainStacksOnAccountRemovalNullableSchema = Type.Boolean({
  ref: 'RetainStacksOnAccountRemovalNullable',
})

export type RetainStacksOnAccountRemovalNullable = Static<
  typeof RetainStacksOnAccountRemovalNullableSchema
>

export const ManagedExecutionNullableSchema = Type.Boolean({ ref: 'ManagedExecutionNullable' })

export type ManagedExecutionNullable = Static<typeof ManagedExecutionNullableSchema>

export const NameAlreadyExistsExceptionSchema = Type.Any({ ref: 'NameAlreadyExistsException' })

export type NameAlreadyExistsException = Static<typeof NameAlreadyExistsExceptionSchema>

export const CreatedButModifiedExceptionSchema = Type.Any({ ref: 'CreatedButModifiedException' })

export type CreatedButModifiedException = Static<typeof CreatedButModifiedExceptionSchema>

export const DeactivateOrganizationsAccessOutputSchema = Type.Object(
  {},
  { ref: 'DeactivateOrganizationsAccessOutput' },
)

export type DeactivateOrganizationsAccessOutput = Static<
  typeof DeactivateOrganizationsAccessOutputSchema
>

export const DeactivateTypeOutputSchema = Type.Object({}, { ref: 'DeactivateTypeOutput' })

export type DeactivateTypeOutput = Static<typeof DeactivateTypeOutputSchema>

export const DeleteChangeSetOutputSchema = Type.Object(
  {},
  {
    ref: 'DeleteChangeSetOutput',
    description: 'The output for the <a>DeleteChangeSet</a> action.',
  },
)

export type DeleteChangeSetOutput = Static<typeof DeleteChangeSetOutputSchema>

export const InvalidChangeSetStatusExceptionSchema = Type.Any({
  ref: 'InvalidChangeSetStatusException',
})

export type InvalidChangeSetStatusException = Static<typeof InvalidChangeSetStatusExceptionSchema>

export const DeleteStackInstancesOutputSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({ description: 'The unique identifier for this stack set operation.' }),
      ]),
    ),
  },
  { ref: 'DeleteStackInstancesOutput' },
)

export type DeleteStackInstancesOutput = Static<typeof DeleteStackInstancesOutputSchema>

export const DeleteStackSetOutputSchema = Type.Object({}, { ref: 'DeleteStackSetOutput' })

export type DeleteStackSetOutput = Static<typeof DeleteStackSetOutputSchema>

export const StackSetNotEmptyExceptionSchema = Type.Any({ ref: 'StackSetNotEmptyException' })

export type StackSetNotEmptyException = Static<typeof StackSetNotEmptyExceptionSchema>

export const DeregisterTypeOutputSchema = Type.Object({}, { ref: 'DeregisterTypeOutput' })

export type DeregisterTypeOutput = Static<typeof DeregisterTypeOutputSchema>

export const LimitNameSchema = Type.String({ ref: 'LimitName' })

export type LimitName = Static<typeof LimitNameSchema>

export const LimitValueSchema = Type.Integer({ ref: 'LimitValue' })

export type LimitValue = Static<typeof LimitValueSchema>

export const AccountLimitSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        LimitNameSchema,
        Type.Any({
          description:
            '<p>The name of the account limit.</p> <p>Values: <code>ConcurrentResourcesLimit</code> | <code>StackLimit</code> | <code>StackOutputsLimit</code> </p>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        LimitValueSchema,
        Type.Any({ description: "The value that's associated with the account limit name." }),
      ]),
    ),
  },
  {
    ref: 'AccountLimit',
    description:
      '<p>The AccountLimit data type.</p> <p>CloudFormation has the following limits per account:</p> <ul> <li> <p>Number of concurrent resources</p> </li> <li> <p>Number of stacks</p> </li> <li> <p>Number of stack outputs</p> </li> </ul> <p>For more information about these account limits, and other CloudFormation limits, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html">CloudFormation quotas</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export type AccountLimit = Static<typeof AccountLimitSchema>

export const AccountLimitListSchema = Type.Array(AccountLimitSchema, { ref: 'AccountLimitList' })

export type AccountLimitList = Static<typeof AccountLimitListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 1024 })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeAccountLimitsOutputSchema = Type.Object(
  {
    AccountLimits: Type.Optional(
      Type.Intersect([
        AccountLimitListSchema,
        Type.Any({
          description:
            'An account limit structure that contain a list of CloudFormation account limits and their values.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the output exceeds 1 MB in size, a string that identifies the next page of limits. If no additional page exists, this value is null.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAccountLimitsOutput',
    description: 'The output for the <a>DescribeAccountLimits</a> action.',
  },
)

export type DescribeAccountLimitsOutput = Static<typeof DescribeAccountLimitsOutputSchema>

export const ChangeSetNameSchema = Type.String({
  ref: 'ChangeSetName',
  pattern: '[a-zA-Z][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export type ChangeSetName = Static<typeof ChangeSetNameSchema>

export const StackNameSchema = Type.String({ ref: 'StackName' })

export type StackName = Static<typeof StackNameSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 1, maxLength: 1024 })

export type Description = Static<typeof DescriptionSchema>

export const ParametersSchema = Type.Array(ParameterSchema, { ref: 'Parameters' })

export type Parameters = Static<typeof ParametersSchema>

export const CreationTimeSchema = Type.String({ ref: 'CreationTime', format: 'date-time' })

export type CreationTime = Static<typeof CreationTimeSchema>

export const ExecutionStatusSchema = Type.Union(
  [
    Type.Literal('UNAVAILABLE'),
    Type.Literal('AVAILABLE'),
    Type.Literal('EXECUTE_IN_PROGRESS'),
    Type.Literal('EXECUTE_COMPLETE'),
    Type.Literal('EXECUTE_FAILED'),
    Type.Literal('OBSOLETE'),
  ],
  { ref: 'ExecutionStatus' },
)

export type ExecutionStatus = Static<typeof ExecutionStatusSchema>

export const ChangeSetStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_PENDING'),
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_COMPLETE'),
    Type.Literal('DELETE_PENDING'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_COMPLETE'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ChangeSetStatus' },
)

export type ChangeSetStatus = Static<typeof ChangeSetStatusSchema>

export const ChangeSetStatusReasonSchema = Type.String({ ref: 'ChangeSetStatusReason' })

export type ChangeSetStatusReason = Static<typeof ChangeSetStatusReasonSchema>

export const NotificationARNsSchema = Type.Array(NotificationARNSchema, {
  ref: 'NotificationARNs',
  maxItems: 5,
})

export type NotificationARNs = Static<typeof NotificationARNsSchema>

export const RollbackConfigurationSchema = Type.Object(
  {
    RollbackTriggers: Type.Optional(
      Type.Intersect([
        RollbackTriggersSchema,
        Type.Any({
          description:
            "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
        }),
      ]),
    ),
    MonitoringTimeInMinutes: Type.Optional(
      Type.Intersect([
        MonitoringTimeInMinutesSchema,
        Type.Any({
          description:
            '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RollbackConfiguration',
    description:
      '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
  },
)

export type RollbackConfiguration = Static<typeof RollbackConfigurationSchema>

export const CapabilitiesSchema = Type.Array(CapabilitySchema, { ref: 'Capabilities' })

export type Capabilities = Static<typeof CapabilitiesSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags', maxItems: 50 })

export type Tags = Static<typeof TagsSchema>

export const ChangeTypeSchema = Type.Literal('Resource', { ref: 'ChangeType' })

export type ChangeType = Static<typeof ChangeTypeSchema>

export const HookInvocationCountSchema = Type.Integer({
  ref: 'HookInvocationCount',
  minimum: 1,
  maximum: 100,
})

export type HookInvocationCount = Static<typeof HookInvocationCountSchema>

export const ChangeActionSchema = Type.Union(
  [
    Type.Literal('Add'),
    Type.Literal('Modify'),
    Type.Literal('Remove'),
    Type.Literal('Import'),
    Type.Literal('Dynamic'),
  ],
  { ref: 'ChangeAction' },
)

export type ChangeAction = Static<typeof ChangeActionSchema>

export const PhysicalResourceIdSchema = Type.String({ ref: 'PhysicalResourceId' })

export type PhysicalResourceId = Static<typeof PhysicalResourceIdSchema>

export const ReplacementSchema = Type.Union(
  [Type.Literal('True'), Type.Literal('False'), Type.Literal('Conditional')],
  { ref: 'Replacement' },
)

export type Replacement = Static<typeof ReplacementSchema>

export const ResourceAttributeSchema = Type.Union(
  [
    Type.Literal('Properties'),
    Type.Literal('Metadata'),
    Type.Literal('CreationPolicy'),
    Type.Literal('UpdatePolicy'),
    Type.Literal('DeletionPolicy'),
    Type.Literal('Tags'),
  ],
  { ref: 'ResourceAttribute' },
)

export type ResourceAttribute = Static<typeof ResourceAttributeSchema>

export const ScopeSchema = Type.Array(ResourceAttributeSchema, { ref: 'Scope' })

export type Scope = Static<typeof ScopeSchema>

export const PropertyNameSchema = Type.String({ ref: 'PropertyName' })

export type PropertyName = Static<typeof PropertyNameSchema>

export const RequiresRecreationSchema = Type.Union(
  [Type.Literal('Never'), Type.Literal('Conditionally'), Type.Literal('Always')],
  { ref: 'RequiresRecreation' },
)

export type RequiresRecreation = Static<typeof RequiresRecreationSchema>

export const ResourceTargetDefinitionSchema = Type.Object(
  {
    Attribute: Type.Optional(
      Type.Intersect([
        ResourceAttributeSchema,
        Type.Any({
          description:
            "Indicates which resource attribute is triggering this update, such as a change in the resource attribute's <code>Metadata</code>, <code>Properties</code>, or <code>Tags</code>.",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        PropertyNameSchema,
        Type.Any({
          description:
            'If the <code>Attribute</code> value is <code>Properties</code>, the name of the property. For all other attributes, the value is null.',
        }),
      ]),
    ),
    RequiresRecreation: Type.Optional(
      Type.Intersect([
        RequiresRecreationSchema,
        Type.Any({
          description:
            'If the <code>Attribute</code> value is <code>Properties</code>, indicates whether a change to this property causes the resource to be recreated. The value can be <code>Never</code>, <code>Always</code>, or <code>Conditionally</code>. To determine the conditions for a <code>Conditionally</code> recreation, see the update behavior for that <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">property</a> in the CloudFormation User Guide.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceTargetDefinition',
    description:
      "The field that CloudFormation will change, such as the name of a resource's property, and whether the resource will be recreated.",
  },
)

export type ResourceTargetDefinition = Static<typeof ResourceTargetDefinitionSchema>

export const EvaluationTypeSchema = Type.Union([Type.Literal('Static'), Type.Literal('Dynamic')], {
  ref: 'EvaluationType',
})

export type EvaluationType = Static<typeof EvaluationTypeSchema>

export const ChangeSourceSchema = Type.Union(
  [
    Type.Literal('ResourceReference'),
    Type.Literal('ParameterReference'),
    Type.Literal('ResourceAttribute'),
    Type.Literal('DirectModification'),
    Type.Literal('Automatic'),
  ],
  { ref: 'ChangeSource' },
)

export type ChangeSource = Static<typeof ChangeSourceSchema>

export const CausingEntitySchema = Type.String({ ref: 'CausingEntity' })

export type CausingEntity = Static<typeof CausingEntitySchema>

export const ResourceChangeDetailSchema = Type.Object(
  {
    Target: Type.Optional(
      Type.Intersect([
        ResourceTargetDefinitionSchema,
        Type.Any({
          description:
            'A <code>ResourceTargetDefinition</code> structure that describes the field that CloudFormation will change and whether the resource will be recreated.',
        }),
      ]),
    ),
    Evaluation: Type.Optional(
      Type.Intersect([
        EvaluationTypeSchema,
        Type.Any({
          description:
            "<p>Indicates whether CloudFormation can determine the target value, and whether the target value will change before you execute a change set.</p> <p>For <code>Static</code> evaluations, CloudFormation can determine that the target value will change, and its value. For example, if you directly modify the <code>InstanceType</code> property of an EC2 instance, CloudFormation knows that this property value will change, and its value, so this is a <code>Static</code> evaluation.</p> <p>For <code>Dynamic</code> evaluations, can't determine the target value because it depends on the result of an intrinsic function, such as a <code>Ref</code> or <code>Fn::GetAtt</code> intrinsic function, when the stack is updated. For example, if your template includes a reference to a resource that's conditionally recreated, the value of the reference (the physical ID of the resource) might change, depending on if the resource is recreated. If the resource is recreated, it will have a new physical ID, so all references to that resource will also be updated.</p>",
        }),
      ]),
    ),
    ChangeSource: Type.Optional(
      Type.Intersect([
        ChangeSourceSchema,
        Type.Any({
          description:
            '<p>The group to which the <code>CausingEntity</code> value belongs. There are five entity groups:</p> <ul> <li> <p> <code>ResourceReference</code> entities are <code>Ref</code> intrinsic functions that refer to resources in the template, such as <code>{ "Ref" : "MyEC2InstanceResource" }</code>.</p> </li> <li> <p> <code>ParameterReference</code> entities are <code>Ref</code> intrinsic functions that get template parameter values, such as <code>{ "Ref" : "MyPasswordParameter" }</code>.</p> </li> <li> <p> <code>ResourceAttribute</code> entities are <code>Fn::GetAtt</code> intrinsic functions that get resource attribute values, such as <code>{ "Fn::GetAtt" : [ "MyEC2InstanceResource", "PublicDnsName" ] }</code>.</p> </li> <li> <p> <code>DirectModification</code> entities are changes that are made directly to the template.</p> </li> <li> <p> <code>Automatic</code> entities are <code>AWS::CloudFormation::Stack</code> resource types, which are also known as nested stacks. If you made no changes to the <code>AWS::CloudFormation::Stack</code> resource, CloudFormation sets the <code>ChangeSource</code> to <code>Automatic</code> because the nested stack\'s template might have changed. Changes to a nested stack\'s template aren\'t visible to CloudFormation until you run an update on the parent stack.</p> </li> </ul>',
        }),
      ]),
    ),
    CausingEntity: Type.Optional(
      Type.Intersect([
        CausingEntitySchema,
        Type.Any({
          description:
            "<p>The identity of the entity that triggered this change. This entity is a member of the group that's specified by the <code>ChangeSource</code> field. For example, if you modified the value of the <code>KeyPairName</code> parameter, the <code>CausingEntity</code> is the name of the parameter (<code>KeyPairName</code>).</p> <p>If the <code>ChangeSource</code> value is <code>DirectModification</code>, no value is given for <code>CausingEntity</code>.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceChangeDetail',
    description:
      'For a resource with <code>Modify</code> as the action, the <code>ResourceChange</code> structure describes the changes CloudFormation will make to that resource.',
  },
)

export type ResourceChangeDetail = Static<typeof ResourceChangeDetailSchema>

export const ResourceChangeDetailsSchema = Type.Array(ResourceChangeDetailSchema, {
  ref: 'ResourceChangeDetails',
})

export type ResourceChangeDetails = Static<typeof ResourceChangeDetailsSchema>

export const TypeHierarchySchema = Type.String({ ref: 'TypeHierarchy' })

export type TypeHierarchy = Static<typeof TypeHierarchySchema>

export const LogicalIdHierarchySchema = Type.String({ ref: 'LogicalIdHierarchy' })

export type LogicalIdHierarchy = Static<typeof LogicalIdHierarchySchema>

export const ModuleInfoSchema = Type.Object(
  {
    TypeHierarchy: Type.Optional(
      Type.Intersect([
        TypeHierarchySchema,
        Type.Any({
          description:
            "<p>A concatenated list of the module type or types containing the resource. Module types are listed starting with the inner-most nested module, and separated by <code>/</code>.</p> <p>In the following example, the resource was created from a module of type <code>AWS::First::Example::MODULE</code>, that's nested inside a parent module of type <code>AWS::Second::Example::MODULE</code>.</p> <p> <code>AWS::First::Example::MODULE/AWS::Second::Example::MODULE</code> </p>",
        }),
      ]),
    ),
    LogicalIdHierarchy: Type.Optional(
      Type.Intersect([
        LogicalIdHierarchySchema,
        Type.Any({
          description:
            '<p>A concatenated list of the logical IDs of the module or modules containing the resource. Modules are listed starting with the inner-most nested module, and separated by <code>/</code>.</p> <p>In the following example, the resource was created from a module, <code>moduleA</code>, that\'s nested inside a parent module, <code>moduleB</code>.</p> <p> <code>moduleA/moduleB</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html#module-ref-resources">Referencing resources in a module</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ModuleInfo',
    description:
      '<p>Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.</p> <p>For more information about modules, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html">Using modules to encapsulate and reuse resource configurations</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export type ModuleInfo = Static<typeof ModuleInfoSchema>

export const ResourceChangeSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ChangeActionSchema,
        Type.Any({
          description:
            "The action that CloudFormation takes on the resource, such as <code>Add</code> (adds a new resource), <code>Modify</code> (changes a resource), <code>Remove</code> (deletes a resource), <code>Import</code> (imports a resource), or <code>Dynamic</code> (exact action for the resource can't be determined).",
        }),
      ]),
    ),
    LogicalResourceId: Type.Optional(
      Type.Intersect([
        LogicalResourceIdSchema,
        Type.Any({
          description: "The resource's logical ID, which is defined in the stack's template.",
        }),
      ]),
    ),
    PhysicalResourceId: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdSchema,
        Type.Any({
          description:
            "The resource's physical ID (resource name). Resources that you are adding don't have physical IDs because they haven't been created.",
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description: 'The type of CloudFormation resource, such as <code>AWS::S3::Bucket</code>.',
        }),
      ]),
    ),
    Replacement: Type.Optional(
      Type.Intersect([
        ReplacementSchema,
        Type.Any({
          description:
            '<p>For the <code>Modify</code> action, indicates whether CloudFormation will replace the resource by creating a new one and deleting the old one. This value depends on the value of the <code>RequiresRecreation</code> property in the <code>ResourceTargetDefinition</code> structure. For example, if the <code>RequiresRecreation</code> field is <code>Always</code> and the <code>Evaluation</code> field is <code>Static</code>, <code>Replacement</code> is <code>True</code>. If the <code>RequiresRecreation</code> field is <code>Always</code> and the <code>Evaluation</code> field is <code>Dynamic</code>, <code>Replacement</code> is <code>Conditionally</code>.</p> <p>If you have multiple changes with different <code>RequiresRecreation</code> values, the <code>Replacement</code> value depends on the change with the most impact. A <code>RequiresRecreation</code> value of <code>Always</code> has the most impact, followed by <code>Conditionally</code>, and then <code>Never</code>.</p>',
        }),
      ]),
    ),
    Scope: Type.Optional(
      Type.Intersect([
        ScopeSchema,
        Type.Any({
          description:
            "For the <code>Modify</code> action, indicates which resource attribute is triggering this update, such as a change in the resource attribute's <code>Metadata</code>, <code>Properties</code>, or <code>Tags</code>.",
        }),
      ]),
    ),
    Details: Type.Optional(
      Type.Intersect([
        ResourceChangeDetailsSchema,
        Type.Any({
          description:
            'For the <code>Modify</code> action, a list of <code>ResourceChangeDetail</code> structures that describes the changes that CloudFormation will make to the resource.',
        }),
      ]),
    ),
    ChangeSetId: Type.Optional(
      Type.Intersect([
        ChangeSetIdSchema,
        Type.Any({ description: 'The change set ID of the nested change set.' }),
      ]),
    ),
    ModuleInfo: Type.Optional(
      Type.Intersect([
        ModuleInfoSchema,
        Type.Any({
          description:
            'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceChange',
    description:
      'The <code>ResourceChange</code> structure describes the resource and the action that CloudFormation will perform on it if you execute this change set.',
  },
)

export type ResourceChange = Static<typeof ResourceChangeSchema>

export const ChangeSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ChangeTypeSchema,
        Type.Any({
          description:
            'The type of entity that CloudFormation changes. Currently, the only entity type is <code>Resource</code>.',
        }),
      ]),
    ),
    HookInvocationCount: Type.Optional(
      Type.Intersect([
        HookInvocationCountSchema,
        Type.Any({
          description:
            'Is either <code>null</code>, if no hooks invoke for the resource, or contains the number of hooks that will invoke for the resource.',
        }),
      ]),
    ),
    ResourceChange: Type.Optional(
      Type.Intersect([
        ResourceChangeSchema,
        Type.Any({
          description:
            'A <code>ResourceChange</code> structure that describes the resource and action that CloudFormation will perform.',
        }),
      ]),
    ),
  },
  {
    ref: 'Change',
    description:
      'The <code>Change</code> structure describes the changes CloudFormation will perform if you execute the change set.',
  },
)

export type Change = Static<typeof ChangeSchema>

export const ChangesSchema = Type.Array(ChangeSchema, { ref: 'Changes' })

export type Changes = Static<typeof ChangesSchema>

export const IncludeNestedStacksSchema = Type.Boolean({ ref: 'IncludeNestedStacks' })

export type IncludeNestedStacks = Static<typeof IncludeNestedStacksSchema>

export const OnStackFailureSchema = Type.Union(
  [Type.Literal('DO_NOTHING'), Type.Literal('ROLLBACK'), Type.Literal('DELETE')],
  { ref: 'OnStackFailure' },
)

export type OnStackFailure = Static<typeof OnStackFailureSchema>

export const DescribeChangeSetOutputSchema = Type.Object(
  {
    ChangeSetName: Type.Optional(
      Type.Intersect([
        ChangeSetNameSchema,
        Type.Any({ description: 'The name of the change set.' }),
      ]),
    ),
    ChangeSetId: Type.Optional(
      Type.Intersect([
        ChangeSetIdSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the change set.' }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the stack that's associated with the change set.",
        }),
      ]),
    ),
    StackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({ description: "The name of the stack that's associated with the change set." }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Information about the change set.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'A list of <code>Parameter</code> structures that describes the input parameters and their values used to create the change set. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The start time when the change set was created, in UTC.' }),
      ]),
    ),
    ExecutionStatus: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            "If the change set execution status is <code>AVAILABLE</code>, you can execute the change set. If you can't execute the change set, the status indicates why. For example, a change set might be in an <code>UNAVAILABLE</code> state because CloudFormation is still creating it or in an <code>OBSOLETE</code> state because the stack was already updated.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ChangeSetStatusSchema,
        Type.Any({
          description:
            'The current status of the change set, such as <code>CREATE_IN_PROGRESS</code>, <code>CREATE_COMPLETE</code>, or <code>FAILED</code>.',
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        ChangeSetStatusReasonSchema,
        Type.Any({
          description:
            "A description of the change set's status. For example, if your attempt to create a change set failed, CloudFormation shows the error message.",
        }),
      ]),
    ),
    NotificationARNs: Type.Optional(
      Type.Intersect([
        NotificationARNsSchema,
        Type.Any({
          description:
            'The ARNs of the Amazon Simple Notification Service (Amazon SNS) topics that will be associated with the stack if you execute the change set.',
        }),
      ]),
    ),
    RollbackConfiguration: Type.Optional(
      Type.Intersect([
        RollbackConfigurationSchema,
        Type.Any({
          description:
            'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
        }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilitiesSchema,
        Type.Any({
          description:
            'If you execute the change set, the list of capabilities that were explicitly acknowledged when the change set was created.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'If you execute the change set, the tags that will be associated with the stack.',
        }),
      ]),
    ),
    Changes: Type.Optional(
      Type.Intersect([
        ChangesSchema,
        Type.Any({
          description:
            'A list of <code>Change</code> structures that describes the resources CloudFormation changes if you execute the change set.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the output exceeds 1 MB, a string that identifies the next page of changes. If there is no additional page, this value is null.',
        }),
      ]),
    ),
    IncludeNestedStacks: Type.Optional(
      Type.Intersect([
        IncludeNestedStacksSchema,
        Type.Any({
          description: 'Verifies if <code>IncludeNestedStacks</code> is set to <code>True</code>.',
        }),
      ]),
    ),
    ParentChangeSetId: Type.Optional(
      Type.Intersect([
        ChangeSetIdSchema,
        Type.Any({
          description:
            'Specifies the change set ID of the parent change set in the current nested change set hierarchy.',
        }),
      ]),
    ),
    RootChangeSetId: Type.Optional(
      Type.Intersect([
        ChangeSetIdSchema,
        Type.Any({
          description:
            'Specifies the change set ID of the root change set in the current nested change set hierarchy.',
        }),
      ]),
    ),
    OnStackFailure: Type.Optional(
      Type.Intersect([
        OnStackFailureSchema,
        Type.Any({
          description:
            '<p>Determines what action will be taken if stack creation fails. When this parameter is specified, the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation must not be specified. This must be one of these values:</p> <ul> <li> <p> <code>DELETE</code> - Deletes the change set if the stack creation fails. This is only valid when the <code>ChangeSetType</code> parameter is set to <code>CREATE</code>. If the deletion of the stack fails, the status of the stack is <code>DELETE_FAILED</code>.</p> </li> <li> <p> <code>DO_NOTHING</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>true</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> <li> <p> <code>ROLLBACK</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>false</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeChangeSetOutput',
    description: 'The output for the <a>DescribeChangeSet</a> action.',
  },
)

export type DescribeChangeSetOutput = Static<typeof DescribeChangeSetOutputSchema>

export const ChangeSetNotFoundExceptionSchema = Type.Any({ ref: 'ChangeSetNotFoundException' })

export type ChangeSetNotFoundException = Static<typeof ChangeSetNotFoundExceptionSchema>

export const HookInvocationPointSchema = Type.Literal('PRE_PROVISION', {
  ref: 'HookInvocationPoint',
})

export type HookInvocationPoint = Static<typeof HookInvocationPointSchema>

export const HookFailureModeSchema = Type.Union([Type.Literal('FAIL'), Type.Literal('WARN')], {
  ref: 'HookFailureMode',
})

export type HookFailureMode = Static<typeof HookFailureModeSchema>

export const HookTypeNameSchema = Type.String({
  ref: 'HookTypeName',
  minLength: 10,
  maxLength: 196,
})

export type HookTypeName = Static<typeof HookTypeNameSchema>

export const HookTypeVersionIdSchema = Type.String({
  ref: 'HookTypeVersionId',
  pattern: '[A-Za-z0-9-]+',
  minLength: 1,
  maxLength: 128,
})

export type HookTypeVersionId = Static<typeof HookTypeVersionIdSchema>

export const HookTypeConfigurationVersionIdSchema = Type.String({
  ref: 'HookTypeConfigurationVersionId',
  pattern: '[A-Za-z0-9-]+',
  minLength: 1,
  maxLength: 128,
})

export type HookTypeConfigurationVersionId = Static<typeof HookTypeConfigurationVersionIdSchema>

export const HookTargetTypeSchema = Type.Literal('RESOURCE', { ref: 'HookTargetType' })

export type HookTargetType = Static<typeof HookTargetTypeSchema>

export const HookTargetTypeNameSchema = Type.String({
  ref: 'HookTargetTypeName',
  pattern: '^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$',
  minLength: 1,
  maxLength: 256,
})

export type HookTargetTypeName = Static<typeof HookTargetTypeNameSchema>

export const ChangeSetHookResourceTargetDetailsSchema = Type.Object(
  {
    LogicalResourceId: Type.Optional(
      Type.Intersect([
        LogicalResourceIdSchema,
        Type.Any({
          description: "The resource's logical ID, which is defined in the stack's template.",
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        HookTargetTypeNameSchema,
        Type.Any({
          description: 'The type of CloudFormation resource, such as <code>AWS::S3::Bucket</code>.',
        }),
      ]),
    ),
    ResourceAction: Type.Optional(
      Type.Intersect([
        ChangeActionSchema,
        Type.Any({ description: 'Specifies the action of the resource.' }),
      ]),
    ),
  },
  {
    ref: 'ChangeSetHookResourceTargetDetails',
    description: 'Specifies <code>RESOURCE</code> type target details for activated hooks.',
  },
)

export type ChangeSetHookResourceTargetDetails = Static<
  typeof ChangeSetHookResourceTargetDetailsSchema
>

export const ChangeSetHookTargetDetailsSchema = Type.Object(
  {
    TargetType: Type.Optional(
      Type.Intersect([HookTargetTypeSchema, Type.Any({ description: 'The name of the type.' })]),
    ),
    ResourceTargetDetails: Type.Optional(
      Type.Intersect([
        ChangeSetHookResourceTargetDetailsSchema,
        Type.Any({ description: 'Required if <code>TargetType</code> is <code>RESOURCE</code>.' }),
      ]),
    ),
  },
  {
    ref: 'ChangeSetHookTargetDetails',
    description: 'Specifies target details for an activated hook.',
  },
)

export type ChangeSetHookTargetDetails = Static<typeof ChangeSetHookTargetDetailsSchema>

export const ChangeSetHookSchema = Type.Object(
  {
    InvocationPoint: Type.Optional(
      Type.Intersect([
        HookInvocationPointSchema,
        Type.Any({
          description: 'Specifies the points in provisioning logic where a hook is invoked.',
        }),
      ]),
    ),
    FailureMode: Type.Optional(
      Type.Intersect([
        HookFailureModeSchema,
        Type.Any({
          description:
            '<p>Specify the hook failure mode for non-compliant resources in the followings ways.</p> <ul> <li> <p> <code>FAIL</code> Stops provisioning resources.</p> </li> <li> <p> <code>WARN</code> Allows provisioning to continue with a warning message.</p> </li> </ul>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        HookTypeNameSchema,
        Type.Any({
          description:
            "<p>The unique name for your hook. Specifies a three-part namespace for your hook, with a recommended pattern of <code>Organization::Service::Hook</code>.</p> <note> <p>The following organization namespaces are reserved and can't be used in your hook type names:</p> <ul> <li> <p> <code>Alexa</code> </p> </li> <li> <p> <code>AMZN</code> </p> </li> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>ASK</code> </p> </li> <li> <p> <code>AWS</code> </p> </li> <li> <p> <code>Custom</code> </p> </li> <li> <p> <code>Dev</code> </p> </li> </ul> </note>",
        }),
      ]),
    ),
    TypeVersionId: Type.Optional(
      Type.Intersect([
        HookTypeVersionIdSchema,
        Type.Any({ description: 'The version ID of the type specified.' }),
      ]),
    ),
    TypeConfigurationVersionId: Type.Optional(
      Type.Intersect([
        HookTypeConfigurationVersionIdSchema,
        Type.Any({ description: 'The version ID of the type configuration.' }),
      ]),
    ),
    TargetDetails: Type.Optional(
      Type.Intersect([
        ChangeSetHookTargetDetailsSchema,
        Type.Any({
          description: 'Specifies details about the target that the hook will run against.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChangeSetHook',
    description: 'Specifies the resource, the hook, and the hook version to be invoked.',
  },
)

export type ChangeSetHook = Static<typeof ChangeSetHookSchema>

export const ChangeSetHooksSchema = Type.Array(ChangeSetHookSchema, { ref: 'ChangeSetHooks' })

export type ChangeSetHooks = Static<typeof ChangeSetHooksSchema>

export const ChangeSetHooksStatusSchema = Type.Union(
  [Type.Literal('PLANNING'), Type.Literal('PLANNED'), Type.Literal('UNAVAILABLE')],
  { ref: 'ChangeSetHooksStatus' },
)

export type ChangeSetHooksStatus = Static<typeof ChangeSetHooksStatusSchema>

export const DescribeChangeSetHooksOutputSchema = Type.Object(
  {
    ChangeSetId: Type.Optional(
      Type.Intersect([
        ChangeSetIdSchema,
        Type.Any({ description: 'The change set identifier (stack ID).' }),
      ]),
    ),
    ChangeSetName: Type.Optional(
      Type.Intersect([ChangeSetNameSchema, Type.Any({ description: 'The change set name.' })]),
    ),
    Hooks: Type.Optional(
      Type.Intersect([ChangeSetHooksSchema, Type.Any({ description: 'List of hook objects.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ChangeSetHooksStatusSchema,
        Type.Any({ description: 'Provides the status of the change set hook.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'Pagination token, <code>null</code> or empty if no more results.',
        }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({ description: 'The stack identifier (stack ID).' }),
      ]),
    ),
    StackName: Type.Optional(
      Type.Intersect([StackNameSchema, Type.Any({ description: 'The stack name.' })]),
    ),
  },
  { ref: 'DescribeChangeSetHooksOutput' },
)

export type DescribeChangeSetHooksOutput = Static<typeof DescribeChangeSetHooksOutputSchema>

export const OrganizationStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('DISABLED_PERMANENTLY')],
  { ref: 'OrganizationStatus' },
)

export type OrganizationStatus = Static<typeof OrganizationStatusSchema>

export const DescribeOrganizationsAccessOutputSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        OrganizationStatusSchema,
        Type.Any({ description: 'Presents the status of the <code>OrganizationAccess</code>.' }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationsAccessOutput' },
)

export type DescribeOrganizationsAccessOutput = Static<
  typeof DescribeOrganizationsAccessOutputSchema
>

export const PublisherIdSchema = Type.String({
  ref: 'PublisherId',
  pattern: '[0-9a-zA-Z]{12,40}',
  minLength: 1,
  maxLength: 40,
})

export type PublisherId = Static<typeof PublisherIdSchema>

export const PublisherStatusSchema = Type.Union(
  [Type.Literal('VERIFIED'), Type.Literal('UNVERIFIED')],
  { ref: 'PublisherStatus' },
)

export type PublisherStatus = Static<typeof PublisherStatusSchema>

export const IdentityProviderSchema = Type.Union(
  [Type.Literal('AWS_Marketplace'), Type.Literal('GitHub'), Type.Literal('Bitbucket')],
  { ref: 'IdentityProvider' },
)

export type IdentityProvider = Static<typeof IdentityProviderSchema>

export const PublisherProfileSchema = Type.String({
  ref: 'PublisherProfile',
  pattern: '(http:|https:)+[^\\s]+[\\w]',
  maxLength: 1024,
})

export type PublisherProfile = Static<typeof PublisherProfileSchema>

export const DescribePublisherOutputSchema = Type.Object(
  {
    PublisherId: Type.Optional(
      Type.Intersect([
        PublisherIdSchema,
        Type.Any({ description: 'The ID of the extension publisher.' }),
      ]),
    ),
    PublisherStatus: Type.Optional(
      Type.Intersect([
        PublisherStatusSchema,
        Type.Any({
          description:
            'Whether the publisher is verified. Currently, all registered publishers are verified.',
        }),
      ]),
    ),
    IdentityProvider: Type.Optional(
      Type.Intersect([
        IdentityProviderSchema,
        Type.Any({
          description:
            'The type of account used as the identity provider when registering this publisher with CloudFormation.',
        }),
      ]),
    ),
    PublisherProfile: Type.Optional(
      Type.Intersect([
        PublisherProfileSchema,
        Type.Any({ description: "The URL to the publisher's profile with the identity provider." }),
      ]),
    ),
  },
  { ref: 'DescribePublisherOutput' },
)

export type DescribePublisherOutput = Static<typeof DescribePublisherOutputSchema>

export const StackDriftDetectionIdSchema = Type.String({
  ref: 'StackDriftDetectionId',
  minLength: 1,
  maxLength: 36,
})

export type StackDriftDetectionId = Static<typeof StackDriftDetectionIdSchema>

export const StackDriftStatusSchema = Type.Union(
  [
    Type.Literal('DRIFTED'),
    Type.Literal('IN_SYNC'),
    Type.Literal('UNKNOWN'),
    Type.Literal('NOT_CHECKED'),
  ],
  { ref: 'StackDriftStatus' },
)

export type StackDriftStatus = Static<typeof StackDriftStatusSchema>

export const StackDriftDetectionStatusSchema = Type.Union(
  [
    Type.Literal('DETECTION_IN_PROGRESS'),
    Type.Literal('DETECTION_FAILED'),
    Type.Literal('DETECTION_COMPLETE'),
  ],
  { ref: 'StackDriftDetectionStatus' },
)

export type StackDriftDetectionStatus = Static<typeof StackDriftDetectionStatusSchema>

export const StackDriftDetectionStatusReasonSchema = Type.String({
  ref: 'StackDriftDetectionStatusReason',
})

export type StackDriftDetectionStatusReason = Static<typeof StackDriftDetectionStatusReasonSchema>

export const BoxedIntegerSchema = Type.Integer({ ref: 'BoxedInteger' })

export type BoxedInteger = Static<typeof BoxedIntegerSchema>

export const DescribeStackDriftDetectionStatusOutputSchema = Type.Object(
  {
    StackId: Type.Intersect([StackIdSchema, Type.Any({ description: 'The ID of the stack.' })]),
    StackDriftDetectionId: Type.Intersect([
      StackDriftDetectionIdSchema,
      Type.Any({
        description:
          '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of reports CloudFormation retains for any given stack, and for how long, may vary.</p>',
      }),
    ]),
    StackDriftStatus: Type.Optional(
      Type.Intersect([
        StackDriftStatusSchema,
        Type.Any({
          description:
            "<p>Status of the stack's actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
        }),
      ]),
    ),
    DetectionStatus: Type.Intersect([
      StackDriftDetectionStatusSchema,
      Type.Any({
        description:
          "<p>The status of the stack drift detection operation.</p> <ul> <li> <p> <code>DETECTION_COMPLETE</code>: The stack drift detection operation has successfully completed for all resources in the stack that support drift detection. (Resources that don't currently support stack detection remain unchecked.)</p> <p>If you specified logical resource IDs for CloudFormation to use as a filter for the stack drift detection operation, only the resources with those logical IDs are checked for drift.</p> </li> <li> <p> <code>DETECTION_FAILED</code>: The stack drift detection operation has failed for at least one resource in the stack. Results will be available for resources on which CloudFormation successfully completed drift detection.</p> </li> <li> <p> <code>DETECTION_IN_PROGRESS</code>: The stack drift detection operation is currently in progress.</p> </li> </ul>",
      }),
    ]),
    DetectionStatusReason: Type.Optional(
      Type.Intersect([
        StackDriftDetectionStatusReasonSchema,
        Type.Any({
          description: 'The reason the stack drift detection operation has its current status.',
        }),
      ]),
    ),
    DriftedStackResourceCount: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'Total number of stack resources that have drifted. This is NULL until the drift detection operation reaches a status of <code>DETECTION_COMPLETE</code>. This value will be 0 for stacks whose drift status is <code>IN_SYNC</code>.',
        }),
      ]),
    ),
    Timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Time at which the stack drift detection operation was initiated.' }),
    ]),
  },
  { ref: 'DescribeStackDriftDetectionStatusOutput' },
)

export type DescribeStackDriftDetectionStatusOutput = Static<
  typeof DescribeStackDriftDetectionStatusOutputSchema
>

export const EventIdSchema = Type.String({ ref: 'EventId' })

export type EventId = Static<typeof EventIdSchema>

export const ResourceStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('CREATE_COMPLETE'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('DELETE_COMPLETE'),
    Type.Literal('DELETE_SKIPPED'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_FAILED'),
    Type.Literal('UPDATE_COMPLETE'),
    Type.Literal('IMPORT_FAILED'),
    Type.Literal('IMPORT_COMPLETE'),
    Type.Literal('IMPORT_IN_PROGRESS'),
    Type.Literal('IMPORT_ROLLBACK_IN_PROGRESS'),
    Type.Literal('IMPORT_ROLLBACK_FAILED'),
    Type.Literal('IMPORT_ROLLBACK_COMPLETE'),
    Type.Literal('UPDATE_ROLLBACK_IN_PROGRESS'),
    Type.Literal('UPDATE_ROLLBACK_COMPLETE'),
    Type.Literal('UPDATE_ROLLBACK_FAILED'),
    Type.Literal('ROLLBACK_IN_PROGRESS'),
    Type.Literal('ROLLBACK_COMPLETE'),
    Type.Literal('ROLLBACK_FAILED'),
  ],
  { ref: 'ResourceStatus' },
)

export type ResourceStatus = Static<typeof ResourceStatusSchema>

export const ResourceStatusReasonSchema = Type.String({ ref: 'ResourceStatusReason' })

export type ResourceStatusReason = Static<typeof ResourceStatusReasonSchema>

export const ResourcePropertiesSchema = Type.String({ ref: 'ResourceProperties' })

export type ResourceProperties = Static<typeof ResourcePropertiesSchema>

export const HookTypeSchema = Type.String({ ref: 'HookType', minLength: 1, maxLength: 255 })

export type HookType = Static<typeof HookTypeSchema>

export const HookStatusSchema = Type.Union(
  [
    Type.Literal('HOOK_IN_PROGRESS'),
    Type.Literal('HOOK_COMPLETE_SUCCEEDED'),
    Type.Literal('HOOK_COMPLETE_FAILED'),
    Type.Literal('HOOK_FAILED'),
  ],
  { ref: 'HookStatus' },
)

export type HookStatus = Static<typeof HookStatusSchema>

export const HookStatusReasonSchema = Type.String({
  ref: 'HookStatusReason',
  minLength: 1,
  maxLength: 1024,
})

export type HookStatusReason = Static<typeof HookStatusReasonSchema>

export const StackEventSchema = Type.Object(
  {
    StackId: Type.Intersect([
      StackIdSchema,
      Type.Any({ description: 'The unique ID name of the instance of the stack.' }),
    ]),
    EventId: Type.Intersect([
      EventIdSchema,
      Type.Any({ description: 'The unique ID of this event.' }),
    ]),
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({ description: 'The name associated with a stack.' }),
    ]),
    LogicalResourceId: Type.Optional(
      Type.Intersect([
        LogicalResourceIdSchema,
        Type.Any({ description: 'The logical name of the resource specified in the template.' }),
      ]),
    ),
    PhysicalResourceId: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdSchema,
        Type.Any({
          description:
            'The name or unique identifier associated with the physical instance of the resource.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'Type of resource. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.)',
        }),
      ]),
    ),
    Timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Time the status was updated.' }),
    ]),
    ResourceStatus: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'Current status of the resource.' }),
      ]),
    ),
    ResourceStatusReason: Type.Optional(
      Type.Intersect([
        ResourceStatusReasonSchema,
        Type.Any({ description: 'Success/failure message associated with the resource.' }),
      ]),
    ),
    ResourceProperties: Type.Optional(
      Type.Intersect([
        ResourcePropertiesSchema,
        Type.Any({ description: 'BLOB of the properties used to create the resource.' }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p>The token passed to the operation that generated this event.</p> <p>All events triggered by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>',
        }),
      ]),
    ),
    HookType: Type.Optional(
      Type.Intersect([HookTypeSchema, Type.Any({ description: 'The name of the hook.' })]),
    ),
    HookStatus: Type.Optional(
      Type.Intersect([
        HookStatusSchema,
        Type.Any({ description: 'Provides the status of the change set hook.' }),
      ]),
    ),
    HookStatusReason: Type.Optional(
      Type.Intersect([
        HookStatusReasonSchema,
        Type.Any({ description: 'Provides the reason for the hook status.' }),
      ]),
    ),
    HookInvocationPoint: Type.Optional(
      Type.Intersect([
        HookInvocationPointSchema,
        Type.Any({
          description:
            'Invocation points are points in provisioning logic where hooks are initiated.',
        }),
      ]),
    ),
    HookFailureMode: Type.Optional(
      Type.Intersect([
        HookFailureModeSchema,
        Type.Any({
          description:
            '<p>Specify the hook failure mode for non-compliant resources in the followings ways.</p> <ul> <li> <p> <code>FAIL</code> Stops provisioning resources.</p> </li> <li> <p> <code>WARN</code> Allows provisioning to continue with a warning message.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StackEvent', description: 'The StackEvent data type.' },
)

export type StackEvent = Static<typeof StackEventSchema>

export const StackEventsSchema = Type.Array(StackEventSchema, { ref: 'StackEvents' })

export type StackEvents = Static<typeof StackEventsSchema>

export const DescribeStackEventsOutputSchema = Type.Object(
  {
    StackEvents: Type.Optional(
      Type.Intersect([
        StackEventsSchema,
        Type.Any({ description: 'A list of <code>StackEvents</code> structures.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the output exceeds 1 MB in size, a string that identifies the next page of events. If no additional page exists, this value is null.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeStackEventsOutput',
    description: 'The output for a <a>DescribeStackEvents</a> action.',
  },
)

export type DescribeStackEventsOutput = Static<typeof DescribeStackEventsOutputSchema>

export const StackInstanceStatusSchema = Type.Union(
  [Type.Literal('CURRENT'), Type.Literal('OUTDATED'), Type.Literal('INOPERABLE')],
  { ref: 'StackInstanceStatus' },
)

export type StackInstanceStatus = Static<typeof StackInstanceStatusSchema>

export const StackInstanceDetailedStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELLED'),
    Type.Literal('INOPERABLE'),
    Type.Literal('SKIPPED_SUSPENDED_ACCOUNT'),
  ],
  { ref: 'StackInstanceDetailedStatus' },
)

export type StackInstanceDetailedStatus = Static<typeof StackInstanceDetailedStatusSchema>

export const StackInstanceComprehensiveStatusSchema = Type.Object(
  {
    DetailedStatus: Type.Optional(
      Type.Intersect([
        StackInstanceDetailedStatusSchema,
        Type.Any({
          description:
            '<ul> <li> <p> <code>CANCELLED</code>: The operation in the specified account and Region has been canceled. This is either because a user has stopped the stack set operation, or because the failure tolerance of the stack set operation has been exceeded.</p> </li> <li> <p> <code>FAILED</code>: The operation in the specified account and Region failed. If the stack set operation fails in enough accounts within a Region, the failure tolerance for the stack set operation as a whole might be exceeded.</p> </li> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>PENDING</code>: The operation in the specified account and Region has yet to start.</p> </li> <li> <p> <code>RUNNING</code>: The operation in the specified account and Region is currently in progress.</p> </li> <li> <p> <code>SKIPPED_SUSPENDED_ACCOUNT</code>: The operation in the specified account and Region has been skipped because the account was suspended at the time of the operation.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation in the specified account and Region completed successfully.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'StackInstanceComprehensiveStatus',
    description: 'The detailed status of the stack instance.',
  },
)

export type StackInstanceComprehensiveStatus = Static<typeof StackInstanceComprehensiveStatusSchema>

export const ReasonSchema = Type.String({ ref: 'Reason' })

export type Reason = Static<typeof ReasonSchema>

export const StackInstanceSchema = Type.Object(
  {
    StackSetId: Type.Optional(
      Type.Intersect([
        StackSetIdSchema,
        Type.Any({
          description:
            'The name or unique ID of the stack set that the stack instance is associated with.',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description:
            'The name of the Amazon Web Services Region that the stack instance is associated with.',
        }),
      ]),
    ),
    Account: Type.Optional(
      Type.Intersect([
        AccountSchema,
        Type.Any({
          description:
            '[Self-managed permissions] The name of the Amazon Web Services account that the stack instance is associated with.',
        }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'The ID of the stack instance.' })]),
    ),
    ParameterOverrides: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'A list of parameters from the stack set template whose values have been overridden in this stack instance.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StackInstanceStatusSchema,
        Type.Any({
          description:
            "<p>The status of the stack instance, in terms of its synchronization with its associated stack set.</p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because:</p> <ul> <li> <p>The associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation.</p> </li> <li> <p>The stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> </ul> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
        }),
      ]),
    ),
    StackInstanceStatus: Type.Optional(
      Type.Intersect([
        StackInstanceComprehensiveStatusSchema,
        Type.Any({ description: 'The detailed status of the stack instance.' }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        ReasonSchema,
        Type.Any({
          description:
            "The explanation for the specific status code that's assigned to this stack instance.",
        }),
      ]),
    ),
    OrganizationalUnitId: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdSchema,
        Type.Any({
          description:
            '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
        }),
      ]),
    ),
    DriftStatus: Type.Optional(
      Type.Intersect([
        StackDriftStatusSchema,
        Type.Any({
          description:
            "<p>Status of the stack instance's actual configuration compared to the expected template and parameter configuration of the stack set to which it belongs.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from the expected template and parameter configuration of the stack set to which it belongs. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack instance differs from its expected stack set configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack instance's actual configuration matches its expected stack set configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
        }),
      ]),
    ),
    LastDriftCheckTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "Most recent time when CloudFormation performed a drift detection operation on the stack instance. This value will be <code>NULL</code> for any stack instance on which drift detection hasn't yet been performed.",
        }),
      ]),
    ),
    LastOperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description: 'The last unique ID of a StackSet operation performed on a stack instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackInstance',
    description:
      "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, in addition to the ID of the actual stack and the stack status.",
  },
)

export type StackInstance = Static<typeof StackInstanceSchema>

export const DescribeStackInstanceOutputSchema = Type.Object(
  {
    StackInstance: Type.Optional(
      Type.Intersect([
        StackInstanceSchema,
        Type.Any({
          description: 'The stack instance that matches the specified request parameters.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStackInstanceOutput' },
)

export type DescribeStackInstanceOutput = Static<typeof DescribeStackInstanceOutputSchema>

export const StackInstanceNotFoundExceptionSchema = Type.Any({
  ref: 'StackInstanceNotFoundException',
})

export type StackInstanceNotFoundException = Static<typeof StackInstanceNotFoundExceptionSchema>

export const MetadataSchema = Type.String({ ref: 'Metadata' })

export type Metadata = Static<typeof MetadataSchema>

export const StackResourceDriftStatusSchema = Type.Union(
  [
    Type.Literal('IN_SYNC'),
    Type.Literal('MODIFIED'),
    Type.Literal('DELETED'),
    Type.Literal('NOT_CHECKED'),
  ],
  { ref: 'StackResourceDriftStatus' },
)

export type StackResourceDriftStatus = Static<typeof StackResourceDriftStatusSchema>

export const StackResourceDriftInformationSchema = Type.Object(
  {
    StackResourceDriftStatus: Type.Intersect([
      StackResourceDriftStatusSchema,
      Type.Any({
        description:
          '<p>Status of the resource\'s actual configuration compared to its expected configuration</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected configuration in that it has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: The resource differs from its expected configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation has not checked if the resource differs from its expected configuration.</p> <p>Any resources that do not currently support drift detection have a status of <code>NOT_CHECKED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource\'s actual configuration matches its expected configuration.</p> </li> </ul>',
      }),
    ]),
    LastCheckTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'When CloudFormation last checked if the resource had drifted from its expected configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackResourceDriftInformation',
    description:
      "Contains information about whether the resource's actual configuration differs, or has <i>drifted</i>, from its expected configuration.",
  },
)

export type StackResourceDriftInformation = Static<typeof StackResourceDriftInformationSchema>

export const StackResourceDetailSchema = Type.Object(
  {
    StackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({ description: 'The name associated with the stack.' }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'Unique identifier of the stack.' })]),
    ),
    LogicalResourceId: Type.Intersect([
      LogicalResourceIdSchema,
      Type.Any({ description: 'The logical name of the resource specified in the template.' }),
    ]),
    PhysicalResourceId: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdSchema,
        Type.Any({
          description:
            'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
        }),
      ]),
    ),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
      }),
    ]),
    LastUpdatedTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Time the status was updated.' }),
    ]),
    ResourceStatus: Type.Intersect([
      ResourceStatusSchema,
      Type.Any({ description: 'Current status of the resource.' }),
    ]),
    ResourceStatusReason: Type.Optional(
      Type.Intersect([
        ResourceStatusReasonSchema,
        Type.Any({ description: 'Success/failure message associated with the resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'User defined description associated with the resource.' }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({
          description:
            'The content of the <code>Metadata</code> attribute declared for the resource. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-metadata.html">Metadata Attribute</a> in the CloudFormation User Guide.',
        }),
      ]),
    ),
    DriftInformation: Type.Optional(
      Type.Intersect([
        StackResourceDriftInformationSchema,
        Type.Any({
          description:
            'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
        }),
      ]),
    ),
    ModuleInfo: Type.Optional(
      Type.Intersect([
        ModuleInfoSchema,
        Type.Any({
          description:
            'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackResourceDetail',
    description: 'Contains detailed information about the specified stack resource.',
  },
)

export type StackResourceDetail = Static<typeof StackResourceDetailSchema>

export const DescribeStackResourceOutputSchema = Type.Object(
  {
    StackResourceDetail: Type.Optional(
      Type.Intersect([
        StackResourceDetailSchema,
        Type.Any({
          description:
            'A <code>StackResourceDetail</code> structure containing the description of the specified resource in the specified stack.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeStackResourceOutput',
    description: 'The output for a <a>DescribeStackResource</a> action.',
  },
)

export type DescribeStackResourceOutput = Static<typeof DescribeStackResourceOutputSchema>

export const KeySchema = Type.String({ ref: 'Key' })

export type Key = Static<typeof KeySchema>

export const ValueSchema = Type.String({ ref: 'Value' })

export type Value = Static<typeof ValueSchema>

export const PhysicalResourceIdContextKeyValuePairSchema = Type.Object(
  {
    Key: Type.Intersect([KeySchema, Type.Any({ description: 'The resource context key.' })]),
    Value: Type.Intersect([ValueSchema, Type.Any({ description: 'The resource context value.' })]),
  },
  {
    ref: 'PhysicalResourceIdContextKeyValuePair',
    description:
      "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a resource that contains the targeted resource.",
  },
)

export type PhysicalResourceIdContextKeyValuePair = Static<
  typeof PhysicalResourceIdContextKeyValuePairSchema
>

export const PhysicalResourceIdContextSchema = Type.Array(
  PhysicalResourceIdContextKeyValuePairSchema,
  { ref: 'PhysicalResourceIdContext', maxItems: 5 },
)

export type PhysicalResourceIdContext = Static<typeof PhysicalResourceIdContextSchema>

export const PropertiesSchema = Type.String({ ref: 'Properties' })

export type Properties = Static<typeof PropertiesSchema>

export const PropertyPathSchema = Type.String({ ref: 'PropertyPath' })

export type PropertyPath = Static<typeof PropertyPathSchema>

export const PropertyValueSchema = Type.String({ ref: 'PropertyValue' })

export type PropertyValue = Static<typeof PropertyValueSchema>

export const DifferenceTypeSchema = Type.Union(
  [Type.Literal('ADD'), Type.Literal('REMOVE'), Type.Literal('NOT_EQUAL')],
  { ref: 'DifferenceType' },
)

export type DifferenceType = Static<typeof DifferenceTypeSchema>

export const PropertyDifferenceSchema = Type.Object(
  {
    PropertyPath: Type.Intersect([
      PropertyPathSchema,
      Type.Any({ description: 'The fully-qualified path to the resource property.' }),
    ]),
    ExpectedValue: Type.Intersect([
      PropertyValueSchema,
      Type.Any({
        description:
          'The expected property value of the resource property, as defined in the stack template and any values specified as template parameters.',
      }),
    ]),
    ActualValue: Type.Intersect([
      PropertyValueSchema,
      Type.Any({ description: 'The actual property value of the resource property.' }),
    ]),
    DifferenceType: Type.Intersect([
      DifferenceTypeSchema,
      Type.Any({
        description:
          "<p>The type of property difference.</p> <ul> <li> <p> <code>ADD</code>: A value has been added to a resource property that's an array or list data type.</p> </li> <li> <p> <code>REMOVE</code>: The property has been removed from the current resource configuration.</p> </li> <li> <p> <code>NOT_EQUAL</code>: The current property value differs from its expected value (as defined in the stack template and any values specified as template parameters).</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'PropertyDifference',
    description:
      'Information about a resource property whose actual value differs from its expected value, as defined in the stack template and any values specified as template parameters. These will be present only for resources whose <code>StackResourceDriftStatus</code> is <code>MODIFIED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
  },
)

export type PropertyDifference = Static<typeof PropertyDifferenceSchema>

export const PropertyDifferencesSchema = Type.Array(PropertyDifferenceSchema, {
  ref: 'PropertyDifferences',
})

export type PropertyDifferences = Static<typeof PropertyDifferencesSchema>

export const StackResourceDriftSchema = Type.Object(
  {
    StackId: Type.Intersect([StackIdSchema, Type.Any({ description: 'The ID of the stack.' })]),
    LogicalResourceId: Type.Intersect([
      LogicalResourceIdSchema,
      Type.Any({ description: 'The logical name of the resource specified in the template.' }),
    ]),
    PhysicalResourceId: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdSchema,
        Type.Any({
          description:
            'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
        }),
      ]),
    ),
    PhysicalResourceIdContext: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdContextSchema,
        Type.Any({
          description:
            "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a unique resource that contains the targeted resource.",
        }),
      ]),
    ),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The type of the resource.' }),
    ]),
    ExpectedProperties: Type.Optional(
      Type.Intersect([
        PropertiesSchema,
        Type.Any({
          description:
            '<p>A JSON structure containing the expected property values of the stack resource, as defined in the stack template and any values specified as template parameters.</p> <p>For resources whose <code>StackResourceDriftStatus</code> is <code>DELETED</code>, this structure will not be present.</p>',
        }),
      ]),
    ),
    ActualProperties: Type.Optional(
      Type.Intersect([
        PropertiesSchema,
        Type.Any({
          description:
            '<p>A JSON structure containing the actual property values of the stack resource.</p> <p>For resources whose <code>StackResourceDriftStatus</code> is <code>DELETED</code>, this structure will not be present.</p>',
        }),
      ]),
    ),
    PropertyDifferences: Type.Optional(
      Type.Intersect([
        PropertyDifferencesSchema,
        Type.Any({
          description:
            'A collection of the resource properties whose actual values differ from their expected values. These will be present only for resources whose <code>StackResourceDriftStatus</code> is <code>MODIFIED</code>.',
        }),
      ]),
    ),
    StackResourceDriftStatus: Type.Intersect([
      StackResourceDriftStatusSchema,
      Type.Any({
        description:
          "<p>Status of the resource's actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration because the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected values (as defined in the stack template and any values specified as template parameters).</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation does not currently return this value.</p> </li> </ul>",
      }),
    ]),
    Timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'Time at which CloudFormation performed drift detection on the stack resource.',
      }),
    ]),
    ModuleInfo: Type.Optional(
      Type.Intersect([
        ModuleInfoSchema,
        Type.Any({
          description:
            'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackResourceDrift',
    description:
      '<p>Contains the drift information for a resource that has been checked for drift. This includes actual and expected property values for resources in which CloudFormation has detected drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Resources that don\'t currently support drift detection can\'t be checked. For a list of resources that support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p>',
  },
)

export type StackResourceDrift = Static<typeof StackResourceDriftSchema>

export const StackResourceDriftsSchema = Type.Array(StackResourceDriftSchema, {
  ref: 'StackResourceDrifts',
})

export type StackResourceDrifts = Static<typeof StackResourceDriftsSchema>

export const DescribeStackResourceDriftsOutputSchema = Type.Object(
  {
    StackResourceDrifts: Type.Intersect([
      StackResourceDriftsSchema,
      Type.Any({
        description:
          "<p>Drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that do not currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p>",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>DescribeStackResourceDrifts</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeStackResourceDriftsOutput' },
)

export type DescribeStackResourceDriftsOutput = Static<
  typeof DescribeStackResourceDriftsOutputSchema
>

export const StackResourceSchema = Type.Object(
  {
    StackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({ description: 'The name associated with the stack.' }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'Unique identifier of the stack.' })]),
    ),
    LogicalResourceId: Type.Intersect([
      LogicalResourceIdSchema,
      Type.Any({ description: 'The logical name of the resource specified in the template.' }),
    ]),
    PhysicalResourceId: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdSchema,
        Type.Any({
          description:
            'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
        }),
      ]),
    ),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
      }),
    ]),
    Timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Time the status was updated.' }),
    ]),
    ResourceStatus: Type.Intersect([
      ResourceStatusSchema,
      Type.Any({ description: 'Current status of the resource.' }),
    ]),
    ResourceStatusReason: Type.Optional(
      Type.Intersect([
        ResourceStatusReasonSchema,
        Type.Any({ description: 'Success/failure message associated with the resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'User defined description associated with the resource.' }),
      ]),
    ),
    DriftInformation: Type.Optional(
      Type.Intersect([
        StackResourceDriftInformationSchema,
        Type.Any({
          description:
            'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
        }),
      ]),
    ),
    ModuleInfo: Type.Optional(
      Type.Intersect([
        ModuleInfoSchema,
        Type.Any({
          description:
            'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
        }),
      ]),
    ),
  },
  { ref: 'StackResource', description: 'The StackResource data type.' },
)

export type StackResource = Static<typeof StackResourceSchema>

export const StackResourcesSchema = Type.Array(StackResourceSchema, { ref: 'StackResources' })

export type StackResources = Static<typeof StackResourcesSchema>

export const DescribeStackResourcesOutputSchema = Type.Object(
  {
    StackResources: Type.Optional(
      Type.Intersect([
        StackResourcesSchema,
        Type.Any({ description: 'A list of <code>StackResource</code> structures.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeStackResourcesOutput',
    description: 'The output for a <a>DescribeStackResources</a> action.',
  },
)

export type DescribeStackResourcesOutput = Static<typeof DescribeStackResourcesOutputSchema>

export const StackSetNameSchema = Type.String({ ref: 'StackSetName' })

export type StackSetName = Static<typeof StackSetNameSchema>

export const StackSetStatusSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('DELETED')], {
  ref: 'StackSetStatus',
})

export type StackSetStatus = Static<typeof StackSetStatusSchema>

export const TemplateBodySchema = Type.String({ ref: 'TemplateBody', minLength: 1 })

export type TemplateBody = Static<typeof TemplateBodySchema>

export const StackSetARNSchema = Type.String({ ref: 'StackSetARN' })

export type StackSetARN = Static<typeof StackSetARNSchema>

export const RoleARNSchema = Type.String({ ref: 'RoleARN', minLength: 20, maxLength: 2048 })

export type RoleARN = Static<typeof RoleARNSchema>

export const ExecutionRoleNameSchema = Type.String({
  ref: 'ExecutionRoleName',
  pattern: '[a-zA-Z_0-9+=,.@-]+',
  minLength: 1,
  maxLength: 64,
})

export type ExecutionRoleName = Static<typeof ExecutionRoleNameSchema>

export const StackSetDriftStatusSchema = Type.Union(
  [Type.Literal('DRIFTED'), Type.Literal('IN_SYNC'), Type.Literal('NOT_CHECKED')],
  { ref: 'StackSetDriftStatus' },
)

export type StackSetDriftStatus = Static<typeof StackSetDriftStatusSchema>

export const StackSetDriftDetectionStatusSchema = Type.Union(
  [
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('PARTIAL_SUCCESS'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'StackSetDriftDetectionStatus' },
)

export type StackSetDriftDetectionStatus = Static<typeof StackSetDriftDetectionStatusSchema>

export const TotalStackInstancesCountSchema = Type.Integer({
  ref: 'TotalStackInstancesCount',
  minimum: 0,
})

export type TotalStackInstancesCount = Static<typeof TotalStackInstancesCountSchema>

export const DriftedStackInstancesCountSchema = Type.Integer({
  ref: 'DriftedStackInstancesCount',
  minimum: 0,
})

export type DriftedStackInstancesCount = Static<typeof DriftedStackInstancesCountSchema>

export const InSyncStackInstancesCountSchema = Type.Integer({
  ref: 'InSyncStackInstancesCount',
  minimum: 0,
})

export type InSyncStackInstancesCount = Static<typeof InSyncStackInstancesCountSchema>

export const InProgressStackInstancesCountSchema = Type.Integer({
  ref: 'InProgressStackInstancesCount',
  minimum: 0,
})

export type InProgressStackInstancesCount = Static<typeof InProgressStackInstancesCountSchema>

export const FailedStackInstancesCountSchema = Type.Integer({
  ref: 'FailedStackInstancesCount',
  minimum: 0,
})

export type FailedStackInstancesCount = Static<typeof FailedStackInstancesCountSchema>

export const StackSetDriftDetectionDetailsSchema = Type.Object(
  {
    DriftStatus: Type.Optional(
      Type.Intersect([
        StackSetDriftStatusSchema,
        Type.Any({
          description:
            "<p>Status of the stack set's actual configuration compared to its expected template and parameter configuration. A stack set is considered to have drifted if one or more of its stack instances have drifted from their expected template and parameter configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: One or more of the stack instances belonging to the stack set stack differs from the expected template and parameter configuration. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked the stack set for drift.</p> </li> <li> <p> <code>IN_SYNC</code>: All of the stack instances belonging to the stack set stack match from the expected template and parameter configuration.</p> </li> </ul>",
        }),
      ]),
    ),
    DriftDetectionStatus: Type.Optional(
      Type.Intersect([
        StackSetDriftDetectionStatusSchema,
        Type.Any({
          description:
            '<p>The status of the stack set drift detection operation.</p> <ul> <li> <p> <code>COMPLETED</code>: The drift detection operation completed without failing on any stack instances.</p> </li> <li> <p> <code>FAILED</code>: The drift detection operation exceeded the specified failure tolerance.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: The drift detection operation completed without exceeding the failure tolerance for the operation.</p> </li> <li> <p> <code>IN_PROGRESS</code>: The drift detection operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the drift detection operation.</p> </li> </ul>',
        }),
      ]),
    ),
    LastDriftCheckTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "Most recent time when CloudFormation performed a drift detection operation on the stack set. This value will be <code>NULL</code> for any stack set on which drift detection hasn't yet been performed.",
        }),
      ]),
    ),
    TotalStackInstancesCount: Type.Optional(
      Type.Intersect([
        TotalStackInstancesCountSchema,
        Type.Any({
          description:
            '<p>The total number of stack instances belonging to this stack set.</p> <p>The total number of stack instances is equal to the total of:</p> <ul> <li> <p>Stack instances that match the stack set configuration.</p> </li> <li> <p>Stack instances that have drifted from the stack set configuration.</p> </li> <li> <p>Stack instances where the drift detection operation has failed.</p> </li> <li> <p>Stack instances currently being checked for drift.</p> </li> </ul>',
        }),
      ]),
    ),
    DriftedStackInstancesCount: Type.Optional(
      Type.Intersect([
        DriftedStackInstancesCountSchema,
        Type.Any({
          description:
            "The number of stack instances that have drifted from the expected template and parameter configuration of the stack set. A stack instance is considered to have drifted if one or more of the resources in the associated stack don't match their expected configuration.",
        }),
      ]),
    ),
    InSyncStackInstancesCount: Type.Optional(
      Type.Intersect([
        InSyncStackInstancesCountSchema,
        Type.Any({
          description:
            'The number of stack instances which match the expected template and parameter configuration of the stack set.',
        }),
      ]),
    ),
    InProgressStackInstancesCount: Type.Optional(
      Type.Intersect([
        InProgressStackInstancesCountSchema,
        Type.Any({
          description: 'The number of stack instances that are currently being checked for drift.',
        }),
      ]),
    ),
    FailedStackInstancesCount: Type.Optional(
      Type.Intersect([
        FailedStackInstancesCountSchema,
        Type.Any({
          description:
            'The number of stack instances for which the drift detection operation failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackSetDriftDetectionDetails',
    description:
      '<p>Detailed information about the drift status of the stack set.</p> <p>For stack sets, contains information about the last <i>completed</i> drift operation performed on the stack set. Information about drift operations in-progress isn\'t included.</p> <p>For stack set operations, includes information about drift operations currently being performed on the stack set.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting unmanaged changes in stack sets</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export type StackSetDriftDetectionDetails = Static<typeof StackSetDriftDetectionDetailsSchema>

export const AutoDeploymentSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        AutoDeploymentNullableSchema,
        Type.Any({
          description:
            'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
        }),
      ]),
    ),
    RetainStacksOnAccountRemoval: Type.Optional(
      Type.Intersect([
        RetainStacksOnAccountRemovalNullableSchema,
        Type.Any({
          description:
            'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoDeployment',
    description:
      '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
  },
)

export type AutoDeployment = Static<typeof AutoDeploymentSchema>

export const PermissionModelsSchema = Type.Union(
  [Type.Literal('SERVICE_MANAGED'), Type.Literal('SELF_MANAGED')],
  { ref: 'PermissionModels' },
)

export type PermissionModels = Static<typeof PermissionModelsSchema>

export const ManagedExecutionSchema = Type.Object(
  {
    Active: Type.Optional(
      Type.Intersect([
        ManagedExecutionNullableSchema,
        Type.Any({
          description:
            "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedExecution',
    description:
      'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
  },
)

export type ManagedExecution = Static<typeof ManagedExecutionSchema>

export const StackSetSchema = Type.Object(
  {
    StackSetName: Type.Optional(
      Type.Intersect([
        StackSetNameSchema,
        Type.Any({ description: "The name that's associated with the stack set." }),
      ]),
    ),
    StackSetId: Type.Optional(
      Type.Intersect([StackSetIdSchema, Type.Any({ description: 'The ID of the stack set.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the stack set that you specify when the stack set is created or updated.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StackSetStatusSchema,
        Type.Any({ description: 'The status of the stack set.' }),
      ]),
    ),
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            'The structure that contains the body of the template that was used to create or update the stack set.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({ description: 'A list of input parameters for a stack set.' }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilitiesSchema,
        Type.Any({
          description:
            'The capabilities that are allowed in the stack set. Some stack set templates might include resources that can affect permissions in your Amazon Web Services account—for example, by creating new Identity and Access Management (IAM) users. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates.</a> ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of tags that specify information about the stack set. A maximum number of 50 tags can be specified.',
        }),
      ]),
    ),
    StackSetARN: Type.Optional(
      Type.Intersect([
        StackSetARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the stack set.' }),
      ]),
    ),
    AdministrationRoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role used to create or update the stack set.</p> <p>Use customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Prerequisites: Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    ExecutionRoleName: Type.Optional(
      Type.Intersect([
        ExecutionRoleNameSchema,
        Type.Any({
          description:
            '<p>The name of the IAM execution role used to create or update the stack set.</p> <p>Use customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
        }),
      ]),
    ),
    StackSetDriftDetectionDetails: Type.Optional(
      Type.Intersect([
        StackSetDriftDetectionDetailsSchema,
        Type.Any({
          description:
            "<p>Detailed information about the drift status of the stack set.</p> <p>For stack sets, contains information about the last <i>completed</i> drift operation performed on the stack set. Information about drift operations currently in progress isn't included.</p>",
        }),
      ]),
    ),
    AutoDeployment: Type.Optional(
      Type.Intersect([
        AutoDeploymentSchema,
        Type.Any({
          description:
            '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
        }),
      ]),
    ),
    PermissionModel: Type.Optional(
      Type.Intersect([
        PermissionModelsSchema,
        Type.Any({
          description:
            '<p>Describes how the IAM roles required for stack set operations are created.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    OrganizationalUnitIds: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdListSchema,
        Type.Any({
          description:
            '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
        }),
      ]),
    ),
    ManagedExecution: Type.Optional(
      Type.Intersect([
        ManagedExecutionSchema,
        Type.Any({
          description:
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        }),
      ]),
    ),
    Regions: Type.Optional(
      Type.Intersect([
        RegionListSchema,
        Type.Any({
          description:
            'Returns a list of all Amazon Web Services Regions the given StackSet has stack instances deployed in. The Amazon Web Services Regions list output is in no particular order.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackSet',
    description:
      'A structure that contains information about a stack set. A stack set enables you to provision stacks into Amazon Web Services accounts and across Regions by using a single CloudFormation template. In the stack set, you specify the template to use, in addition to any parameters and capabilities that the template requires.',
  },
)

export type StackSet = Static<typeof StackSetSchema>

export const DescribeStackSetOutputSchema = Type.Object(
  {
    StackSet: Type.Optional(
      Type.Intersect([StackSetSchema, Type.Any({ description: 'The specified stack set.' })]),
    ),
  },
  { ref: 'DescribeStackSetOutput' },
)

export type DescribeStackSetOutput = Static<typeof DescribeStackSetOutputSchema>

export const StackSetOperationActionSchema = Type.Union(
  [
    Type.Literal('CREATE'),
    Type.Literal('UPDATE'),
    Type.Literal('DELETE'),
    Type.Literal('DETECT_DRIFT'),
  ],
  { ref: 'StackSetOperationAction' },
)

export type StackSetOperationAction = Static<typeof StackSetOperationActionSchema>

export const StackSetOperationStatusSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('QUEUED'),
  ],
  { ref: 'StackSetOperationStatus' },
)

export type StackSetOperationStatus = Static<typeof StackSetOperationStatusSchema>

export const StackSetOperationPreferencesSchema = Type.Object(
  {
    RegionConcurrencyType: Type.Optional(
      Type.Intersect([
        RegionConcurrencyTypeSchema,
        Type.Any({
          description:
            'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
        }),
      ]),
    ),
    RegionOrder: Type.Optional(
      Type.Intersect([
        RegionListSchema,
        Type.Any({
          description: 'The order of the Regions where you want to perform the stack operation.',
        }),
      ]),
    ),
    FailureToleranceCount: Type.Optional(
      Type.Intersect([
        FailureToleranceCountSchema,
        Type.Any({
          description:
            "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
        }),
      ]),
    ),
    FailureTolerancePercentage: Type.Optional(
      Type.Intersect([
        FailureTolerancePercentageSchema,
        Type.Any({
          description:
            "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
        }),
      ]),
    ),
    MaxConcurrentCount: Type.Optional(
      Type.Intersect([
        MaxConcurrentCountSchema,
        Type.Any({
          description:
            '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
        }),
      ]),
    ),
    MaxConcurrentPercentage: Type.Optional(
      Type.Intersect([
        MaxConcurrentPercentageSchema,
        Type.Any({
          description:
            '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'StackSetOperationPreferences',
    description:
      '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
  },
)

export type StackSetOperationPreferences = Static<typeof StackSetOperationPreferencesSchema>

export const RetainStacksNullableSchema = Type.Boolean({ ref: 'RetainStacksNullable' })

export type RetainStacksNullable = Static<typeof RetainStacksNullableSchema>

export const DeploymentTargetsSchema = Type.Object(
  {
    Accounts: Type.Optional(
      Type.Intersect([
        AccountListSchema,
        Type.Any({
          description:
            'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
        }),
      ]),
    ),
    AccountsUrl: Type.Optional(
      Type.Intersect([
        AccountsUrlSchema,
        Type.Any({ description: 'Returns the value of the <code>AccountsUrl</code> property.' }),
      ]),
    ),
    OrganizationalUnitIds: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdListSchema,
        Type.Any({
          description:
            'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
        }),
      ]),
    ),
    AccountFilterType: Type.Optional(
      Type.Intersect([
        AccountFilterTypeSchema,
        Type.Any({
          description:
            '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentTargets',
    description:
      "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
  },
)

export type DeploymentTargets = Static<typeof DeploymentTargetsSchema>

export const StackSetOperationStatusReasonSchema = Type.String({
  ref: 'StackSetOperationStatusReason',
})

export type StackSetOperationStatusReason = Static<typeof StackSetOperationStatusReasonSchema>

export const StackSetOperationStatusDetailsSchema = Type.Object(
  {
    FailedStackInstancesCount: Type.Optional(
      Type.Intersect([
        FailedStackInstancesCountSchema,
        Type.Any({
          description: 'The number of stack instances for which the StackSet operation failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackSetOperationStatusDetails',
    description: 'Detailed information about the StackSet operation.',
  },
)

export type StackSetOperationStatusDetails = Static<typeof StackSetOperationStatusDetailsSchema>

export const StackSetOperationSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({ description: 'The unique ID of a stack set operation.' }),
      ]),
    ),
    StackSetId: Type.Optional(
      Type.Intersect([StackSetIdSchema, Type.Any({ description: 'The ID of the stack set.' })]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        StackSetOperationActionSchema,
        Type.Any({
          description:
            'The type of stack set operation: <code>CREATE</code>, <code>UPDATE</code>, or <code>DELETE</code>. Create and delete operations affect only the specified stack set instances that are associated with the specified stack set. Update operations affect both the stack set itself, in addition to <i>all</i> associated stack set instances.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StackSetOperationStatusSchema,
        Type.Any({
          description:
            '<p>The status of the operation.</p> <ul> <li> <p> <code>FAILED</code>: The operation exceeded the specified failure tolerance. The failure tolerance value that you\'ve set for an operation is applied for each Region during stack create and update operations. If the number of failed stacks within a Region exceeds the failure tolerance, the status of the operation in the Region is set to <code>FAILED</code>. This in turn sets the status of the operation as a whole to <code>FAILED</code>, and CloudFormation cancels the operation in any remaining Regions.</p> </li> <li> <p> <code>QUEUED</code>: [Service-managed permissions] For automatic deployments that require a sequence of operations, the operation is queued to be performed. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-status-codes">stack set operation status codes</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>RUNNING</code>: The operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the operation.</p> </li> <li> <p> <code>STOPPING</code>: The operation is in the process of stopping, at user request.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation completed creating or updating all the specified stacks without exceeding the failure tolerance for the operation.</p> </li> </ul>',
        }),
      ]),
    ),
    OperationPreferences: Type.Optional(
      Type.Intersect([
        StackSetOperationPreferencesSchema,
        Type.Any({
          description: 'The preferences for how CloudFormation performs this stack set operation.',
        }),
      ]),
    ),
    RetainStacks: Type.Optional(
      Type.Intersect([
        RetainStacksNullableSchema,
        Type.Any({
          description:
            "For stack set operations of action type <code>DELETE</code>, specifies whether to remove the stack instances from the specified stack set, but doesn't delete the stacks. You can't re-associate a retained stack, or add an existing, saved stack to a new stack set.",
        }),
      ]),
    ),
    AdministrationRoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role used to perform this stack set operation.</p> <p>Use customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Define Permissions for Multiple Administrators</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    ExecutionRoleName: Type.Optional(
      Type.Intersect([
        ExecutionRoleNameSchema,
        Type.Any({
          description:
            '<p>The name of the IAM execution role used to create or update the stack set.</p> <p>Use customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
        }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which the operation was initiated. Note that the creation times for the stack set operation might differ from the creation time of the individual stacks themselves. This is because CloudFormation needs to perform preparatory work for the operation, such as dispatching the work to the requested Regions, before actually creating the first stacks.',
        }),
      ]),
    ),
    EndTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time at which the stack set operation ended, across all accounts and Regions specified. Note that this doesn't necessarily mean that the stack set operation was successful, or even attempted, in each account or Region.",
        }),
      ]),
    ),
    DeploymentTargets: Type.Optional(
      Type.Intersect([
        DeploymentTargetsSchema,
        Type.Any({
          description:
            '[Service-managed permissions] The Organizations accounts affected by the stack operation.',
        }),
      ]),
    ),
    StackSetDriftDetectionDetails: Type.Optional(
      Type.Intersect([
        StackSetDriftDetectionDetailsSchema,
        Type.Any({
          description:
            '<p>Detailed information about the drift status of the stack set. This includes information about drift operations currently being performed on the stack set.</p> <p>This information will only be present for stack set operations whose <code>Action</code> type is <code>DETECT_DRIFT</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting Unmanaged Changes in Stack Sets</a> in the CloudFormation User Guide.</p>',
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StackSetOperationStatusReasonSchema,
        Type.Any({ description: 'The status of the operation in details.' }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        StackSetOperationStatusDetailsSchema,
        Type.Any({ description: 'Detailed information about the StackSet operation.' }),
      ]),
    ),
  },
  {
    ref: 'StackSetOperation',
    description: 'The structure that contains information about a stack set operation.',
  },
)

export type StackSetOperation = Static<typeof StackSetOperationSchema>

export const DescribeStackSetOperationOutputSchema = Type.Object(
  {
    StackSetOperation: Type.Optional(
      Type.Intersect([
        StackSetOperationSchema,
        Type.Any({ description: 'The specified stack set operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeStackSetOperationOutput' },
)

export type DescribeStackSetOperationOutput = Static<typeof DescribeStackSetOperationOutputSchema>

export const DeletionTimeSchema = Type.String({ ref: 'DeletionTime', format: 'date-time' })

export type DeletionTime = Static<typeof DeletionTimeSchema>

export const LastUpdatedTimeSchema = Type.String({ ref: 'LastUpdatedTime', format: 'date-time' })

export type LastUpdatedTime = Static<typeof LastUpdatedTimeSchema>

export const StackStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('CREATE_COMPLETE'),
    Type.Literal('ROLLBACK_IN_PROGRESS'),
    Type.Literal('ROLLBACK_FAILED'),
    Type.Literal('ROLLBACK_COMPLETE'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('DELETE_COMPLETE'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_COMPLETE_CLEANUP_IN_PROGRESS'),
    Type.Literal('UPDATE_COMPLETE'),
    Type.Literal('UPDATE_FAILED'),
    Type.Literal('UPDATE_ROLLBACK_IN_PROGRESS'),
    Type.Literal('UPDATE_ROLLBACK_FAILED'),
    Type.Literal('UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS'),
    Type.Literal('UPDATE_ROLLBACK_COMPLETE'),
    Type.Literal('REVIEW_IN_PROGRESS'),
    Type.Literal('IMPORT_IN_PROGRESS'),
    Type.Literal('IMPORT_COMPLETE'),
    Type.Literal('IMPORT_ROLLBACK_IN_PROGRESS'),
    Type.Literal('IMPORT_ROLLBACK_FAILED'),
    Type.Literal('IMPORT_ROLLBACK_COMPLETE'),
  ],
  { ref: 'StackStatus' },
)

export type StackStatus = Static<typeof StackStatusSchema>

export const StackStatusReasonSchema = Type.String({ ref: 'StackStatusReason' })

export type StackStatusReason = Static<typeof StackStatusReasonSchema>

export const DisableRollbackSchema = Type.Boolean({ ref: 'DisableRollback' })

export type DisableRollback = Static<typeof DisableRollbackSchema>

export const TimeoutMinutesSchema = Type.Integer({ ref: 'TimeoutMinutes', minimum: 1 })

export type TimeoutMinutes = Static<typeof TimeoutMinutesSchema>

export const OutputKeySchema = Type.String({ ref: 'OutputKey' })

export type OutputKey = Static<typeof OutputKeySchema>

export const OutputValueSchema = Type.String({ ref: 'OutputValue' })

export type OutputValue = Static<typeof OutputValueSchema>

export const ExportNameSchema = Type.String({ ref: 'ExportName' })

export type ExportName = Static<typeof ExportNameSchema>

export const OutputSchema = Type.Object(
  {
    OutputKey: Type.Optional(
      Type.Intersect([
        OutputKeySchema,
        Type.Any({ description: 'The key associated with the output.' }),
      ]),
    ),
    OutputValue: Type.Optional(
      Type.Intersect([
        OutputValueSchema,
        Type.Any({ description: 'The value associated with the output.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'User defined description associated with the output.' }),
      ]),
    ),
    ExportName: Type.Optional(
      Type.Intersect([
        ExportNameSchema,
        Type.Any({ description: 'The name of the export associated with the output.' }),
      ]),
    ),
  },
  { ref: 'Output', description: 'The Output data type.' },
)

export type Output = Static<typeof OutputSchema>

export const OutputsSchema = Type.Array(OutputSchema, { ref: 'Outputs' })

export type Outputs = Static<typeof OutputsSchema>

export const EnableTerminationProtectionSchema = Type.Boolean({
  ref: 'EnableTerminationProtection',
})

export type EnableTerminationProtection = Static<typeof EnableTerminationProtectionSchema>

export const StackDriftInformationSchema = Type.Object(
  {
    StackDriftStatus: Type.Intersect([
      StackDriftStatusSchema,
      Type.Any({
        description:
          "<p>Status of the stack's actual configuration compared to its expected template configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
      }),
    ]),
    LastCheckTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Most recent time when a drift detection operation was initiated on the stack, or any of its individual resources that support drift detection.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackDriftInformation',
    description:
      "Contains information about whether the stack's actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted.",
  },
)

export type StackDriftInformation = Static<typeof StackDriftInformationSchema>

export const RetainExceptOnCreateSchema = Type.Boolean({ ref: 'RetainExceptOnCreate' })

export type RetainExceptOnCreate = Static<typeof RetainExceptOnCreateSchema>

export const StackSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'Unique identifier of the stack.' })]),
    ),
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({ description: 'The name associated with the stack.' }),
    ]),
    ChangeSetId: Type.Optional(
      Type.Intersect([
        ChangeSetIdSchema,
        Type.Any({ description: 'The unique ID of the change set.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A user-defined description associated with the stack.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({ description: 'A list of <code>Parameter</code> structures.' }),
      ]),
    ),
    CreationTime: Type.Intersect([
      CreationTimeSchema,
      Type.Any({ description: 'The time at which the stack was created.' }),
    ]),
    DeletionTime: Type.Optional(
      Type.Intersect([
        DeletionTimeSchema,
        Type.Any({ description: 'The time the stack was deleted.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        LastUpdatedTimeSchema,
        Type.Any({
          description:
            'The time the stack was last updated. This field will only be returned if the stack has been updated at least once.',
        }),
      ]),
    ),
    RollbackConfiguration: Type.Optional(
      Type.Intersect([
        RollbackConfigurationSchema,
        Type.Any({
          description:
            'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
        }),
      ]),
    ),
    StackStatus: Type.Intersect([
      StackStatusSchema,
      Type.Any({ description: 'Current status of the stack.' }),
    ]),
    StackStatusReason: Type.Optional(
      Type.Intersect([
        StackStatusReasonSchema,
        Type.Any({ description: 'Success/failure message associated with the stack status.' }),
      ]),
    ),
    DisableRollback: Type.Optional(
      Type.Intersect([
        DisableRollbackSchema,
        Type.Any({
          description:
            '<p>Boolean to enable or disable rollback on stack creation failures:</p> <ul> <li> <p> <code>true</code>: disable rollback.</p> </li> <li> <p> <code>false</code>: enable rollback.</p> </li> </ul>',
        }),
      ]),
    ),
    NotificationARNs: Type.Optional(
      Type.Intersect([
        NotificationARNsSchema,
        Type.Any({
          description:
            'Amazon SNS topic Amazon Resource Names (ARNs) to which stack related events are published.',
        }),
      ]),
    ),
    TimeoutInMinutes: Type.Optional(
      Type.Intersect([
        TimeoutMinutesSchema,
        Type.Any({
          description: 'The amount of time within which stack creation should complete.',
        }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilitiesSchema,
        Type.Any({ description: 'The capabilities allowed in the stack.' }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([OutputsSchema, Type.Any({ description: 'A list of output structures.' })]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that's associated with the stack. During a stack operation, CloudFormation uses this role's credentials to make calls on your behalf.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'A list of <code>Tag</code>s that specify information about the stack.',
        }),
      ]),
    ),
    EnableTerminationProtection: Type.Optional(
      Type.Intersect([
        EnableTerminationProtectionSchema,
        Type.Any({
          description:
            '<p>Whether termination protection is enabled for the stack.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    ParentId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({
          description:
            '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the direct parent of this stack. For the first level of nested stacks, the root stack is also the parent stack.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    RootId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({
          description:
            '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the top-level stack to which the nested stack ultimately belongs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    DriftInformation: Type.Optional(
      Type.Intersect([
        StackDriftInformationSchema,
        Type.Any({
          description:
            'Information about whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
        }),
      ]),
    ),
    RetainExceptOnCreate: Type.Optional(
      Type.Intersect([
        RetainExceptOnCreateSchema,
        Type.Any({
          description:
            'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
        }),
      ]),
    ),
  },
  { ref: 'Stack', description: 'The Stack data type.' },
)

export type Stack = Static<typeof StackSchema>

export const StacksSchema = Type.Array(StackSchema, { ref: 'Stacks' })

export type Stacks = Static<typeof StacksSchema>

export const DescribeStacksOutputSchema = Type.Object(
  {
    Stacks: Type.Optional(
      Type.Intersect([StacksSchema, Type.Any({ description: 'A list of stack structures.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the output exceeds 1 MB in size, a string that identifies the next page of stacks. If no additional page exists, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStacksOutput', description: 'The output for a <a>DescribeStacks</a> action.' },
)

export type DescribeStacksOutput = Static<typeof DescribeStacksOutputSchema>

export const RegistryTypeSchema = Type.Union(
  [Type.Literal('RESOURCE'), Type.Literal('MODULE'), Type.Literal('HOOK')],
  { ref: 'RegistryType' },
)

export type RegistryType = Static<typeof RegistryTypeSchema>

export const TypeVersionIdSchema = Type.String({
  ref: 'TypeVersionId',
  pattern: '[A-Za-z0-9-]+',
  minLength: 1,
  maxLength: 128,
})

export type TypeVersionId = Static<typeof TypeVersionIdSchema>

export const IsDefaultVersionSchema = Type.Boolean({ ref: 'IsDefaultVersion' })

export type IsDefaultVersion = Static<typeof IsDefaultVersionSchema>

export const TypeTestsStatusSchema = Type.Union(
  [
    Type.Literal('PASSED'),
    Type.Literal('FAILED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('NOT_TESTED'),
  ],
  { ref: 'TypeTestsStatus' },
)

export type TypeTestsStatus = Static<typeof TypeTestsStatusSchema>

export const TypeTestsStatusDescriptionSchema = Type.String({
  ref: 'TypeTestsStatusDescription',
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 1024,
})

export type TypeTestsStatusDescription = Static<typeof TypeTestsStatusDescriptionSchema>

export const TypeSchemaSchema = Type.String({
  ref: 'TypeSchema',
  minLength: 1,
  maxLength: 16777216,
})

export type TypeSchema = Static<typeof TypeSchemaSchema>

export const ProvisioningTypeSchema = Type.Union(
  [Type.Literal('NON_PROVISIONABLE'), Type.Literal('IMMUTABLE'), Type.Literal('FULLY_MUTABLE')],
  { ref: 'ProvisioningType' },
)

export type ProvisioningType = Static<typeof ProvisioningTypeSchema>

export const DeprecatedStatusSchema = Type.Union(
  [Type.Literal('LIVE'), Type.Literal('DEPRECATED')],
  { ref: 'DeprecatedStatus' },
)

export type DeprecatedStatus = Static<typeof DeprecatedStatusSchema>

export const LoggingConfigSchema = Type.Object(
  {
    LogRoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
      }),
    ]),
    LogGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({
        description:
          "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
      }),
    ]),
  },
  {
    ref: 'LoggingConfig',
    description: 'Contains logging configuration information for an extension.',
  },
)

export type LoggingConfig = Static<typeof LoggingConfigSchema>

export const SupportedMajorVersionSchema = Type.Integer({
  ref: 'SupportedMajorVersion',
  minimum: 1,
  maximum: 65535,
})

export type SupportedMajorVersion = Static<typeof SupportedMajorVersionSchema>

export const SupportedMajorVersionsSchema = Type.Array(SupportedMajorVersionSchema, {
  ref: 'SupportedMajorVersions',
})

export type SupportedMajorVersions = Static<typeof SupportedMajorVersionsSchema>

export const RequiredActivatedTypeSchema = Type.Object(
  {
    TypeNameAlias: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            'An alias assigned to the public extension, in this account and Region. If you specify an alias for the extension, CloudFormation treats the alias as the extension type name within this account and Region. You must use the alias to refer to the extension in your templates, API calls, and CloudFormation console.',
        }),
      ]),
    ),
    OriginalTypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    PublisherId: Type.Optional(
      Type.Intersect([
        PublisherIdSchema,
        Type.Any({ description: 'The publisher ID of the extension publisher.' }),
      ]),
    ),
    SupportedMajorVersions: Type.Optional(
      Type.Intersect([
        SupportedMajorVersionsSchema,
        Type.Any({
          description:
            'A list of the major versions of the extension type that the macro supports.',
        }),
      ]),
    ),
  },
  {
    ref: 'RequiredActivatedType',
    description:
      '<p>For extensions that are modules, a public third-party extension that must be activated in your account in order for the module itself to be activated.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html#module-enabling">Activating public modules for use in your account</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export type RequiredActivatedType = Static<typeof RequiredActivatedTypeSchema>

export const RequiredActivatedTypesSchema = Type.Array(RequiredActivatedTypeSchema, {
  ref: 'RequiredActivatedTypes',
})

export type RequiredActivatedTypes = Static<typeof RequiredActivatedTypesSchema>

export const VisibilitySchema = Type.Union([Type.Literal('PUBLIC'), Type.Literal('PRIVATE')], {
  ref: 'Visibility',
})

export type Visibility = Static<typeof VisibilitySchema>

export const OptionalSecureUrlSchema = Type.String({ ref: 'OptionalSecureUrl', maxLength: 4096 })

export type OptionalSecureUrl = Static<typeof OptionalSecureUrlSchema>

export const ConfigurationSchemaSchema = Type.String({
  ref: 'ConfigurationSchema',
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 60000,
})

export type ConfigurationSchema = Static<typeof ConfigurationSchemaSchema>

export const PublicVersionNumberSchema = Type.String({
  ref: 'PublicVersionNumber',
  pattern: '^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$',
  minLength: 5,
})

export type PublicVersionNumber = Static<typeof PublicVersionNumberSchema>

export const IsActivatedSchema = Type.Boolean({ ref: 'IsActivated' })

export type IsActivated = Static<typeof IsActivatedSchema>

export const AutoUpdateSchema = Type.Boolean({ ref: 'AutoUpdate' })

export type AutoUpdate = Static<typeof AutoUpdateSchema>

export const DescribeTypeOutputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the extension.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([RegistryTypeSchema, Type.Any({ description: 'The kind of extension.' })]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension.</p> <p>If the extension is a public third-party type you have activated with a type name alias, CloudFormation returns the type name alias. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p>',
        }),
      ]),
    ),
    DefaultVersionId: Type.Optional(
      Type.Intersect([
        TypeVersionIdSchema,
        Type.Any({
          description:
            '<p>The ID of the default version of the extension. The default version is used when the extension version isn\'t specified.</p> <p>This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon Web Services and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>To set the default version of an extension, use <a>SetTypeDefaultVersion</a>.</p>',
        }),
      ]),
    ),
    IsDefaultVersion: Type.Optional(
      Type.Intersect([
        IsDefaultVersionSchema,
        Type.Any({
          description:
            '<p>Whether the specified extension version is set as the default version.</p> <p>This applies only to private extensions you have registered in your account, and extensions published by Amazon Web Services. For public third-party extensions, whether they are activated in your account, CloudFormation returns <code>null</code>.</p>',
        }),
      ]),
    ),
    TypeTestsStatus: Type.Optional(
      Type.Intersect([
        TypeTestsStatusSchema,
        Type.Any({
          description:
            '<p>The contract test status of the registered extension version. To return the extension test status of a specific extension version, you must specify <code>VersionId</code>.</p> <p>This applies only to registered private extension versions. CloudFormation doesn\'t return this information for public extensions, whether they are activated in your account.</p> <ul> <li> <p> <code>PASSED</code>: The extension has passed all its contract tests.</p> <p>An extension must have a test status of <code>PASSED</code> before it can be published. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-publish.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation Command Line Interface User Guide</i>.</p> </li> <li> <p> <code>FAILED</code>: The extension has failed one or more contract tests.</p> </li> <li> <p> <code>IN_PROGRESS</code>: Contract tests are currently being performed on the extension.</p> </li> <li> <p> <code>NOT_TESTED</code>: Contract tests haven\'t been performed on the extension.</p> </li> </ul>',
        }),
      ]),
    ),
    TypeTestsStatusDescription: Type.Optional(
      Type.Intersect([
        TypeTestsStatusDescriptionSchema,
        Type.Any({
          description:
            "<p>The description of the test status. To return the extension test status of a specific extension version, you must specify <code>VersionId</code>.</p> <p>This applies only to registered private extension versions. CloudFormation doesn't return this information for public extensions, whether they are activated in your account.</p>",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the extension.' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        TypeSchemaSchema,
        Type.Any({
          description:
            '<p>The schema that defines the extension.</p> <p>For more information about extension schemas, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-schema.html">Resource Provider Schema</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
        }),
      ]),
    ),
    ProvisioningType: Type.Optional(
      Type.Intersect([
        ProvisioningTypeSchema,
        Type.Any({
          description:
            "<p>For resource type extensions, the provisioning behavior of the resource type. CloudFormation determines the provisioning type during registration, based on the types of handlers in the schema handler package submitted.</p> <p>Valid values include:</p> <ul> <li> <p> <code>FULLY_MUTABLE</code>: The resource type includes an update handler to process updates to the type during stack update operations.</p> </li> <li> <p> <code>IMMUTABLE</code>: The resource type doesn't include an update handler, so the type can't be updated and must instead be replaced during stack update operations.</p> </li> <li> <p> <code>NON_PROVISIONABLE</code>: The resource type doesn't include all the following handlers, and therefore can't actually be provisioned.</p> <ul> <li> <p>create</p> </li> <li> <p>read</p> </li> <li> <p>delete</p> </li> </ul> </li> </ul>",
        }),
      ]),
    ),
    DeprecatedStatus: Type.Optional(
      Type.Intersect([
        DeprecatedStatusSchema,
        Type.Any({
          description:
            '<p>The deprecation status of the extension version.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension is activated or registered and can be used in CloudFormation operations, dependent on its provisioning behavior and visibility scope.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension has been deactivated or deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul> <p>For public third-party extensions, CloudFormation returns <code>null</code>.</p>',
        }),
      ]),
    ),
    LoggingConfig: Type.Optional(
      Type.Intersect([
        LoggingConfigSchema,
        Type.Any({
          description:
            'Contains logging configuration information for private extensions. This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon Web Services and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.',
        }),
      ]),
    ),
    RequiredActivatedTypes: Type.Optional(
      Type.Intersect([
        RequiredActivatedTypesSchema,
        Type.Any({
          description:
            'For extensions that are modules, the public third-party extensions that must be activated in your account in order for the module itself to be activated.',
        }),
      ]),
    ),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM execution role used to register the extension. This applies only to private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>If the registered extension calls any Amazon Web Services APIs, you must create an <i> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM execution role</a> </i> that includes the necessary permissions to call those Amazon Web Services APIs, and provision that execution role in your account. CloudFormation then assumes that execution role to provide your extension with the appropriate credentials.</p>',
        }),
      ]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            '<p>The scope at which the extension is visible and usable in CloudFormation operations.</p> <p>Valid values include:</p> <ul> <li> <p> <code>PRIVATE</code>: The extension is only visible and usable within the account in which it is registered. CloudFormation marks any extensions you register as <code>PRIVATE</code>.</p> </li> <li> <p> <code>PUBLIC</code>: The extension is publicly visible and usable within any Amazon Web Services account.</p> </li> </ul>',
        }),
      ]),
    ),
    SourceUrl: Type.Optional(
      Type.Intersect([
        OptionalSecureUrlSchema,
        Type.Any({ description: 'The URL of the source code for the extension.' }),
      ]),
    ),
    DocumentationUrl: Type.Optional(
      Type.Intersect([
        OptionalSecureUrlSchema,
        Type.Any({
          description: 'The URL of a page providing detailed documentation for this extension.',
        }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>When the specified extension version was registered. This applies only to:</p> <ul> <li> <p>Private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> </li> <li> <p>Public extensions you have activated in your account with auto-update specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    TimeCreated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'When the specified private extension version was registered or activated in your account.',
        }),
      ]),
    ),
    ConfigurationSchema: Type.Optional(
      Type.Intersect([
        ConfigurationSchemaSchema,
        Type.Any({
          description:
            '<p>A JSON string that represent the current configuration data for the extension in this account and Region.</p> <p>To set the configuration data for an extension, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    PublisherId: Type.Optional(
      Type.Intersect([
        PublisherIdSchema,
        Type.Any({
          description:
            '<p>The publisher ID of the extension publisher.</p> <p>This applies only to public third-party extensions. For private registered extensions, and extensions provided by Amazon Web Services, CloudFormation returns <code>null</code>.</p>',
        }),
      ]),
    ),
    OriginalTypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>For public extensions that have been activated for this account and Region, the type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    OriginalTypeArn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            'For public extensions that have been activated for this account and Region, the Amazon Resource Name (ARN) of the public extension.',
        }),
      ]),
    ),
    PublicVersionNumber: Type.Optional(
      Type.Intersect([
        PublicVersionNumberSchema,
        Type.Any({
          description:
            '<p>The version number of a public third-party extension.</p> <p>This applies only if you specify a public extension you have activated in your account, or specify a public extension without specifying a version. For all other extensions, CloudFormation returns <code>null</code>.</p>',
        }),
      ]),
    ),
    LatestPublicVersion: Type.Optional(
      Type.Intersect([
        PublicVersionNumberSchema,
        Type.Any({
          description:
            "<p>The latest version of a public extension <i>that is available</i> for use.</p> <p>This only applies if you specify a public extension, and you don't specify a version. For all other requests, CloudFormation returns <code>null</code>.</p>",
        }),
      ]),
    ),
    IsActivated: Type.Optional(
      Type.Intersect([
        IsActivatedSchema,
        Type.Any({
          description:
            '<p>Whether the extension is activated in the account and Region.</p> <p>This only applies to public third-party extensions. For all other extensions, CloudFormation returns <code>null</code>.</p>',
        }),
      ]),
    ),
    AutoUpdate: Type.Optional(
      Type.Intersect([
        AutoUpdateSchema,
        Type.Any({
          description:
            'Whether CloudFormation automatically updates the extension in this account and Region when a new <i>minor</i> version is published by the extension publisher. Major versions released by the publisher must be manually updated. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable">Activating public extensions for use in your account</a> in the <i>CloudFormation User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTypeOutput' },
)

export type DescribeTypeOutput = Static<typeof DescribeTypeOutputSchema>

export const RegistrationStatusSchema = Type.Union(
  [Type.Literal('COMPLETE'), Type.Literal('IN_PROGRESS'), Type.Literal('FAILED')],
  { ref: 'RegistrationStatus' },
)

export type RegistrationStatus = Static<typeof RegistrationStatusSchema>

export const DescribeTypeRegistrationOutputSchema = Type.Object(
  {
    ProgressStatus: Type.Optional(
      Type.Intersect([
        RegistrationStatusSchema,
        Type.Any({ description: 'The current status of the extension registration request.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the extension registration request.' }),
      ]),
    ),
    TypeArn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension being registered.</p> <p>For registration requests with a <code>ProgressStatus</code> of other than <code>COMPLETE</code>, this will be <code>null</code>.</p>',
        }),
      ]),
    ),
    TypeVersionArn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of this specific version of the extension being registered.</p> <p>For registration requests with a <code>ProgressStatus</code> of other than <code>COMPLETE</code>, this will be <code>null</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTypeRegistrationOutput' },
)

export type DescribeTypeRegistrationOutput = Static<typeof DescribeTypeRegistrationOutputSchema>

export const DetectStackDriftOutputSchema = Type.Object(
  {
    StackDriftDetectionId: Type.Intersect([
      StackDriftDetectionIdSchema,
      Type.Any({
        description:
          '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of drift results CloudFormation retains for any given stack, and for how long, may vary.</p>',
      }),
    ]),
  },
  { ref: 'DetectStackDriftOutput' },
)

export type DetectStackDriftOutput = Static<typeof DetectStackDriftOutputSchema>

export const DetectStackResourceDriftOutputSchema = Type.Object(
  {
    StackResourceDrift: Type.Intersect([
      StackResourceDriftSchema,
      Type.Any({
        description:
          "Information about whether the resource's actual configuration has drifted from its expected template configuration, including actual and expected property values and any differences detected.",
      }),
    ]),
  },
  { ref: 'DetectStackResourceDriftOutput' },
)

export type DetectStackResourceDriftOutput = Static<typeof DetectStackResourceDriftOutputSchema>

export const DetectStackSetDriftOutputSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p>The ID of the drift detection stack set operation.</p> <p>You can use this operation ID with <a>DescribeStackSetOperation</a> to monitor the progress of the drift detection operation.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DetectStackSetDriftOutput' },
)

export type DetectStackSetDriftOutput = Static<typeof DetectStackSetDriftOutputSchema>

export const UrlSchema = Type.String({ ref: 'Url' })

export type Url = Static<typeof UrlSchema>

export const EstimateTemplateCostOutputSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'An Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
        }),
      ]),
    ),
  },
  {
    ref: 'EstimateTemplateCostOutput',
    description: 'The output for a <a>EstimateTemplateCost</a> action.',
  },
)

export type EstimateTemplateCostOutput = Static<typeof EstimateTemplateCostOutputSchema>

export const ExecuteChangeSetOutputSchema = Type.Object(
  {},
  {
    ref: 'ExecuteChangeSetOutput',
    description: 'The output for the <a>ExecuteChangeSet</a> action.',
  },
)

export type ExecuteChangeSetOutput = Static<typeof ExecuteChangeSetOutputSchema>

export const StackPolicyBodySchema = Type.String({
  ref: 'StackPolicyBody',
  minLength: 1,
  maxLength: 16384,
})

export type StackPolicyBody = Static<typeof StackPolicyBodySchema>

export const GetStackPolicyOutputSchema = Type.Object(
  {
    StackPolicyBody: Type.Optional(
      Type.Intersect([
        StackPolicyBodySchema,
        Type.Any({
          description:
            'Structure containing the stack policy body. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent Updates to Stack Resources</a> in the CloudFormation User Guide.)',
        }),
      ]),
    ),
  },
  { ref: 'GetStackPolicyOutput', description: 'The output for the <a>GetStackPolicy</a> action.' },
)

export type GetStackPolicyOutput = Static<typeof GetStackPolicyOutputSchema>

export const TemplateStageSchema = Type.Union(
  [Type.Literal('Original'), Type.Literal('Processed')],
  { ref: 'TemplateStage' },
)

export type TemplateStage = Static<typeof TemplateStageSchema>

export const StageListSchema = Type.Array(TemplateStageSchema, { ref: 'StageList' })

export type StageList = Static<typeof StageListSchema>

export const GetTemplateOutputSchema = Type.Object(
  {
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            '<p>Structure containing the template body. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>CloudFormation returns the same template that was used when the stack was created.</p>',
        }),
      ]),
    ),
    StagesAvailable: Type.Optional(
      Type.Intersect([
        StageListSchema,
        Type.Any({
          description:
            'The stage of the template that you can retrieve. For stacks, the <code>Original</code> and <code>Processed</code> templates are always available. For change sets, the <code>Original</code> template is always available. After CloudFormation finishes creating the change set, the <code>Processed</code> template becomes available.',
        }),
      ]),
    ),
  },
  { ref: 'GetTemplateOutput', description: 'The output for <a>GetTemplate</a> action.' },
)

export type GetTemplateOutput = Static<typeof GetTemplateOutputSchema>

export const ParameterTypeSchema = Type.String({ ref: 'ParameterType' })

export type ParameterType = Static<typeof ParameterTypeSchema>

export const NoEchoSchema = Type.Boolean({ ref: 'NoEcho' })

export type NoEcho = Static<typeof NoEchoSchema>

export const AllowedValueSchema = Type.String({ ref: 'AllowedValue' })

export type AllowedValue = Static<typeof AllowedValueSchema>

export const AllowedValuesSchema = Type.Array(AllowedValueSchema, { ref: 'AllowedValues' })

export type AllowedValues = Static<typeof AllowedValuesSchema>

export const ParameterConstraintsSchema = Type.Object(
  {
    AllowedValues: Type.Optional(
      Type.Intersect([
        AllowedValuesSchema,
        Type.Any({ description: 'A list of values that are permitted for a parameter.' }),
      ]),
    ),
  },
  {
    ref: 'ParameterConstraints',
    description:
      'A set of criteria that CloudFormation uses to validate parameter values. Although other constraints might be defined in the stack template, CloudFormation returns only the <code>AllowedValues</code> property.',
  },
)

export type ParameterConstraints = Static<typeof ParameterConstraintsSchema>

export const ParameterDeclarationSchema = Type.Object(
  {
    ParameterKey: Type.Optional(
      Type.Intersect([
        ParameterKeySchema,
        Type.Any({ description: "The name that's associated with the parameter." }),
      ]),
    ),
    DefaultValue: Type.Optional(
      Type.Intersect([
        ParameterValueSchema,
        Type.Any({ description: 'The default value of the parameter.' }),
      ]),
    ),
    ParameterType: Type.Optional(
      Type.Intersect([ParameterTypeSchema, Type.Any({ description: 'The type of parameter.' })]),
    ),
    NoEcho: Type.Optional(
      Type.Intersect([
        NoEchoSchema,
        Type.Any({
          description:
            'Flag that indicates whether the parameter value is shown as plain text in logs and in the Amazon Web Services Management Console.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: "The description that's associate with the parameter." }),
      ]),
    ),
    ParameterConstraints: Type.Optional(
      Type.Intersect([
        ParameterConstraintsSchema,
        Type.Any({
          description: 'The criteria that CloudFormation uses to validate parameter values.',
        }),
      ]),
    ),
  },
  { ref: 'ParameterDeclaration', description: 'The ParameterDeclaration data type.' },
)

export type ParameterDeclaration = Static<typeof ParameterDeclarationSchema>

export const ParameterDeclarationsSchema = Type.Array(ParameterDeclarationSchema, {
  ref: 'ParameterDeclarations',
})

export type ParameterDeclarations = Static<typeof ParameterDeclarationsSchema>

export const CapabilitiesReasonSchema = Type.String({ ref: 'CapabilitiesReason' })

export type CapabilitiesReason = Static<typeof CapabilitiesReasonSchema>

export const ResourceTypesSchema = Type.Array(ResourceTypeSchema, { ref: 'ResourceTypes' })

export type ResourceTypes = Static<typeof ResourceTypesSchema>

export const VersionSchema = Type.String({ ref: 'Version' })

export type Version = Static<typeof VersionSchema>

export const TransformNameSchema = Type.String({ ref: 'TransformName' })

export type TransformName = Static<typeof TransformNameSchema>

export const TransformsListSchema = Type.Array(TransformNameSchema, { ref: 'TransformsList' })

export type TransformsList = Static<typeof TransformsListSchema>

export const LogicalResourceIdsSchema = Type.Array(LogicalResourceIdSchema, {
  ref: 'LogicalResourceIds',
  minItems: 1,
  maxItems: 200,
})

export type LogicalResourceIds = Static<typeof LogicalResourceIdsSchema>

export const ResourceIdentifierPropertyKeySchema = Type.String({
  ref: 'ResourceIdentifierPropertyKey',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceIdentifierPropertyKey = Static<typeof ResourceIdentifierPropertyKeySchema>

export const ResourceIdentifiersSchema = Type.Array(ResourceIdentifierPropertyKeySchema, {
  ref: 'ResourceIdentifiers',
})

export type ResourceIdentifiers = Static<typeof ResourceIdentifiersSchema>

export const ResourceIdentifierSummarySchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The template resource type of the target resources, such as <code>AWS::S3::Bucket</code>.',
        }),
      ]),
    ),
    LogicalResourceIds: Type.Optional(
      Type.Intersect([
        LogicalResourceIdsSchema,
        Type.Any({
          description:
            'The logical IDs of the target resources of the specified <code>ResourceType</code>, as defined in the import template.',
        }),
      ]),
    ),
    ResourceIdentifiers: Type.Optional(
      Type.Intersect([
        ResourceIdentifiersSchema,
        Type.Any({
          description:
            'The resource properties you can provide during the import to identify your target resources. For example, <code>BucketName</code> is a possible identifier property for <code>AWS::S3::Bucket</code> resources.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceIdentifierSummary',
    description:
      'Describes the target resources of a specific type in your import template (for example, all <code>AWS::S3::Bucket</code> resources) and the properties you can provide during the import to identify resources of that type.',
  },
)

export type ResourceIdentifierSummary = Static<typeof ResourceIdentifierSummarySchema>

export const ResourceIdentifierSummariesSchema = Type.Array(ResourceIdentifierSummarySchema, {
  ref: 'ResourceIdentifierSummaries',
})

export type ResourceIdentifierSummaries = Static<typeof ResourceIdentifierSummariesSchema>

export const WarningsSchema = Type.Object(
  {
    UnrecognizedResourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypesSchema,
        Type.Any({
          description:
            'A list of all of the unrecognized resource types. This is only returned if the <code>TemplateSummaryConfig</code> parameter has the <code>TreatUnrecognizedResourceTypesAsWarning</code> configuration set to <code>True</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Warnings',
    description:
      'Contains any warnings returned by the <code>GetTemplateSummary</code> API action.',
  },
)

export type Warnings = Static<typeof WarningsSchema>

export const GetTemplateSummaryOutputSchema = Type.Object(
  {
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterDeclarationsSchema,
        Type.Any({
          description:
            'A list of parameter declarations that describe various properties for each parameter.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            "The value that's defined in the <code>Description</code> property of the template.",
        }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilitiesSchema,
        Type.Any({
          description:
            '<p>The capabilities found within the template. If your template contains IAM resources, you must specify the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> value for this parameter when you use the <a>CreateStack</a> or <a>UpdateStack</a> actions with your template; otherwise, those actions return an <code>InsufficientCapabilities</code> error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p>',
        }),
      ]),
    ),
    CapabilitiesReason: Type.Optional(
      Type.Intersect([
        CapabilitiesReasonSchema,
        Type.Any({
          description:
            'The list of resources that generated the values in the <code>Capabilities</code> response element.',
        }),
      ]),
    ),
    ResourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypesSchema,
        Type.Any({
          description:
            'A list of all the template resource types that are defined in the template, such as <code>AWS::EC2::Instance</code>, <code>AWS::Dynamo::Table</code>, and <code>Custom::MyCustomInstance</code>.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            'The Amazon Web Services template format version, which identifies the capabilities of the template.',
        }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({
          description:
            "The value that's defined for the <code>Metadata</code> property of the template.",
        }),
      ]),
    ),
    DeclaredTransforms: Type.Optional(
      Type.Intersect([
        TransformsListSchema,
        Type.Any({ description: 'A list of the transforms that are declared in the template.' }),
      ]),
    ),
    ResourceIdentifierSummaries: Type.Optional(
      Type.Intersect([
        ResourceIdentifierSummariesSchema,
        Type.Any({
          description:
            'A list of resource identifier summaries that describe the target resources of an import operation and the properties you can provide during the import to identify the target resources. For example, <code>BucketName</code> is a possible identifier property for an <code>AWS::S3::Bucket</code> resource.',
        }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        WarningsSchema,
        Type.Any({ description: 'An object containing any warnings returned.' }),
      ]),
    ),
  },
  {
    ref: 'GetTemplateSummaryOutput',
    description: 'The output for the <a>GetTemplateSummary</a> action.',
  },
)

export type GetTemplateSummaryOutput = Static<typeof GetTemplateSummaryOutputSchema>

export const TreatUnrecognizedResourceTypesAsWarningsSchema = Type.Boolean({
  ref: 'TreatUnrecognizedResourceTypesAsWarnings',
})

export type TreatUnrecognizedResourceTypesAsWarnings = Static<
  typeof TreatUnrecognizedResourceTypesAsWarningsSchema
>

export const ImportStacksToStackSetOutputSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({ description: 'The unique identifier for the stack set operation.' }),
      ]),
    ),
  },
  { ref: 'ImportStacksToStackSetOutput' },
)

export type ImportStacksToStackSetOutput = Static<typeof ImportStacksToStackSetOutputSchema>

export const StackNotFoundExceptionSchema = Type.Any({ ref: 'StackNotFoundException' })

export type StackNotFoundException = Static<typeof StackNotFoundExceptionSchema>

export const ChangeSetSummarySchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({ description: 'The ID of the stack with which the change set is associated.' }),
      ]),
    ),
    StackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({ description: 'The name of the stack with which the change set is associated.' }),
      ]),
    ),
    ChangeSetId: Type.Optional(
      Type.Intersect([ChangeSetIdSchema, Type.Any({ description: 'The ID of the change set.' })]),
    ),
    ChangeSetName: Type.Optional(
      Type.Intersect([
        ChangeSetNameSchema,
        Type.Any({ description: 'The name of the change set.' }),
      ]),
    ),
    ExecutionStatus: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            "If the change set execution status is <code>AVAILABLE</code>, you can execute the change set. If you can't execute the change set, the status indicates why. For example, a change set might be in an <code>UNAVAILABLE</code> state because CloudFormation is still creating it or in an <code>OBSOLETE</code> state because the stack was already updated.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ChangeSetStatusSchema,
        Type.Any({
          description:
            'The state of the change set, such as <code>CREATE_IN_PROGRESS</code>, <code>CREATE_COMPLETE</code>, or <code>FAILED</code>.',
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        ChangeSetStatusReasonSchema,
        Type.Any({
          description:
            "A description of the change set's status. For example, if your change set is in the <code>FAILED</code> state, CloudFormation shows the error message.",
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The start time when the change set was created, in UTC.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Descriptive information about the change set.' }),
      ]),
    ),
    IncludeNestedStacks: Type.Optional(
      Type.Intersect([
        IncludeNestedStacksSchema,
        Type.Any({
          description:
            'Specifies the current setting of <code>IncludeNestedStacks</code> for the change set.',
        }),
      ]),
    ),
    ParentChangeSetId: Type.Optional(
      Type.Intersect([ChangeSetIdSchema, Type.Any({ description: 'The parent change set ID.' })]),
    ),
    RootChangeSetId: Type.Optional(
      Type.Intersect([ChangeSetIdSchema, Type.Any({ description: 'The root change set ID.' })]),
    ),
  },
  {
    ref: 'ChangeSetSummary',
    description:
      "The <code>ChangeSetSummary</code> structure describes a change set, its status, and the stack with which it's associated.",
  },
)

export type ChangeSetSummary = Static<typeof ChangeSetSummarySchema>

export const ChangeSetSummariesSchema = Type.Array(ChangeSetSummarySchema, {
  ref: 'ChangeSetSummaries',
})

export type ChangeSetSummaries = Static<typeof ChangeSetSummariesSchema>

export const ListChangeSetsOutputSchema = Type.Object(
  {
    Summaries: Type.Optional(
      Type.Intersect([
        ChangeSetSummariesSchema,
        Type.Any({
          description:
            'A list of <code>ChangeSetSummary</code> structures that provides the ID and status of each change set for the specified stack.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the output exceeds 1 MB, a string that identifies the next page of change sets. If there is no additional page, this value is <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListChangeSetsOutput', description: 'The output for the <a>ListChangeSets</a> action.' },
)

export type ListChangeSetsOutput = Static<typeof ListChangeSetsOutputSchema>

export const ExportValueSchema = Type.String({ ref: 'ExportValue' })

export type ExportValue = Static<typeof ExportValueSchema>

export const ExportSchema = Type.Object(
  {
    ExportingStackId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({ description: 'The stack that contains the exported output name and value.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ExportNameSchema,
        Type.Any({
          description:
            "The name of exported output value. Use this name and the <code>Fn::ImportValue</code> function to import the associated value into other stacks. The name is defined in the <code>Export</code> field in the associated stack's <code>Outputs</code> section.",
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        ExportValueSchema,
        Type.Any({
          description:
            "The value of the exported output, such as a resource physical ID. This value is defined in the <code>Export</code> field in the associated stack's <code>Outputs</code> section.",
        }),
      ]),
    ),
  },
  {
    ref: 'Export',
    description:
      'The <code>Export</code> structure describes the exported output values for a stack.',
  },
)

export type Export = Static<typeof ExportSchema>

export const ExportsSchema = Type.Array(ExportSchema, { ref: 'Exports' })

export type Exports = Static<typeof ExportsSchema>

export const ListExportsOutputSchema = Type.Object(
  {
    Exports: Type.Optional(
      Type.Intersect([
        ExportsSchema,
        Type.Any({ description: 'The output for the <a>ListExports</a> action.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the output exceeds 100 exported output values, a string that identifies the next page of exports. If there is no additional page, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListExportsOutput' },
)

export type ListExportsOutput = Static<typeof ListExportsOutputSchema>

export const ImportsSchema = Type.Array(StackNameSchema, { ref: 'Imports' })

export type Imports = Static<typeof ImportsSchema>

export const ListImportsOutputSchema = Type.Object(
  {
    Imports: Type.Optional(
      Type.Intersect([
        ImportsSchema,
        Type.Any({
          description:
            'A list of stack names that are importing the specified exported output value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string that identifies the next page of exports. If there is no additional page, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListImportsOutput' },
)

export type ListImportsOutput = Static<typeof ListImportsOutputSchema>

export const StackInstanceResourceDriftsSummarySchema = Type.Object(
  {
    StackId: Type.Intersect([
      StackIdSchema,
      Type.Any({ description: 'The ID of the stack instance.' }),
    ]),
    LogicalResourceId: Type.Intersect([
      LogicalResourceIdSchema,
      Type.Any({ description: 'The logical name of the resource specified in the template.' }),
    ]),
    PhysicalResourceId: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdSchema,
        Type.Any({
          description:
            'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
        }),
      ]),
    ),
    PhysicalResourceIdContext: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdContextSchema,
        Type.Any({
          description:
            "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a unique resource that contains the targeted resource.",
        }),
      ]),
    ),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
      }),
    ]),
    PropertyDifferences: Type.Optional(
      Type.Intersect([
        PropertyDifferencesSchema,
        Type.Any({
          description:
            'Status of the actual configuration of the resource compared to its expected configuration. These will be present only for resources whose <code>StackInstanceResourceDriftStatus</code> is <code>MODIFIED</code>. ',
        }),
      ]),
    ),
    StackResourceDriftStatus: Type.Intersect([
      StackResourceDriftStatusSchema,
      Type.Any({
        description:
          "<p>The drift status of the resource in a stack instance.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
      }),
    ]),
    Timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'Time at which the stack instance drift detection operation was initiated.',
      }),
    ]),
  },
  {
    ref: 'StackInstanceResourceDriftsSummary',
    description:
      'The structure containing summary information about resource drifts for a stack instance.',
  },
)

export type StackInstanceResourceDriftsSummary = Static<
  typeof StackInstanceResourceDriftsSummarySchema
>

export const StackInstanceResourceDriftsSummariesSchema = Type.Array(
  StackInstanceResourceDriftsSummarySchema,
  { ref: 'StackInstanceResourceDriftsSummaries' },
)

export type StackInstanceResourceDriftsSummaries = Static<
  typeof StackInstanceResourceDriftsSummariesSchema
>

export const ListStackInstanceResourceDriftsOutputSchema = Type.Object(
  {
    Summaries: Type.Optional(
      Type.Intersect([
        StackInstanceResourceDriftsSummariesSchema,
        Type.Any({
          description:
            'A list of <code>StackInstanceResourceDriftSummary</code> structures that contain information about the specified stack instances.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListStackInstanceResourceDriftsOutput' },
)

export type ListStackInstanceResourceDriftsOutput = Static<
  typeof ListStackInstanceResourceDriftsOutputSchema
>

export const StackInstanceSummarySchema = Type.Object(
  {
    StackSetId: Type.Optional(
      Type.Intersect([
        StackSetIdSchema,
        Type.Any({
          description:
            'The name or unique ID of the stack set that the stack instance is associated with.',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description:
            'The name of the Amazon Web Services Region that the stack instance is associated with.',
        }),
      ]),
    ),
    Account: Type.Optional(
      Type.Intersect([
        AccountSchema,
        Type.Any({
          description:
            '[Self-managed permissions] The name of the Amazon Web Services account that the stack instance is associated with.',
        }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'The ID of the stack instance.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StackInstanceStatusSchema,
        Type.Any({
          description:
            "<p>The status of the stack instance, in terms of its synchronization with its associated stack set.</p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because:</p> <ul> <li> <p>The associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation.</p> </li> <li> <p>The stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> </ul> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        ReasonSchema,
        Type.Any({
          description:
            'The explanation for the specific status code assigned to this stack instance.',
        }),
      ]),
    ),
    StackInstanceStatus: Type.Optional(
      Type.Intersect([
        StackInstanceComprehensiveStatusSchema,
        Type.Any({ description: 'The detailed status of the stack instance.' }),
      ]),
    ),
    OrganizationalUnitId: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdSchema,
        Type.Any({
          description:
            '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
        }),
      ]),
    ),
    DriftStatus: Type.Optional(
      Type.Intersect([
        StackDriftStatusSchema,
        Type.Any({
          description:
            "<p>Status of the stack instance's actual configuration compared to the expected template and parameter configuration of the stack set to which it belongs.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from the expected template and parameter configuration of the stack set to which it belongs. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack instance differs from its expected stack set configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack instance's actual configuration matches its expected stack set configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
        }),
      ]),
    ),
    LastDriftCheckTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "Most recent time when CloudFormation performed a drift detection operation on the stack instance. This value will be <code>NULL</code> for any stack instance on which drift detection hasn't yet been performed.",
        }),
      ]),
    ),
    LastOperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description: 'The last unique ID of a StackSet operation performed on a stack instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackInstanceSummary',
    description: 'The structure that contains summary information about a stack instance.',
  },
)

export type StackInstanceSummary = Static<typeof StackInstanceSummarySchema>

export const StackInstanceSummariesSchema = Type.Array(StackInstanceSummarySchema, {
  ref: 'StackInstanceSummaries',
})

export type StackInstanceSummaries = Static<typeof StackInstanceSummariesSchema>

export const ListStackInstancesOutputSchema = Type.Object(
  {
    Summaries: Type.Optional(
      Type.Intersect([
        StackInstanceSummariesSchema,
        Type.Any({
          description:
            'A list of <code>StackInstanceSummary</code> structures that contain information about the specified stack instances.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListStackInstancesOutput' },
)

export type ListStackInstancesOutput = Static<typeof ListStackInstancesOutputSchema>

export const StackInstanceFilterNameSchema = Type.Union(
  [
    Type.Literal('DETAILED_STATUS'),
    Type.Literal('LAST_OPERATION_ID'),
    Type.Literal('DRIFT_STATUS'),
  ],
  { ref: 'StackInstanceFilterName' },
)

export type StackInstanceFilterName = Static<typeof StackInstanceFilterNameSchema>

export const StackInstanceFilterValuesSchema = Type.String({
  ref: 'StackInstanceFilterValues',
  pattern: '^\\S{1,128}$',
  minLength: 1,
  maxLength: 128,
})

export type StackInstanceFilterValues = Static<typeof StackInstanceFilterValuesSchema>

export const StackInstanceFilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StackInstanceFilterNameSchema,
        Type.Any({ description: 'The type of filter to apply.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        StackInstanceFilterValuesSchema,
        Type.Any({ description: 'The status to filter by.' }),
      ]),
    ),
  },
  { ref: 'StackInstanceFilter', description: 'The filter to apply to stack instances' },
)

export type StackInstanceFilter = Static<typeof StackInstanceFilterSchema>

export const StackResourceDriftInformationSummarySchema = Type.Object(
  {
    StackResourceDriftStatus: Type.Intersect([
      StackResourceDriftStatusSchema,
      Type.Any({
        description:
          '<p>Status of the resource\'s actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected configuration in that it has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: The resource differs from its expected configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn\'t checked if the resource differs from its expected configuration.</p> <p>Any resources that don\'t currently support drift detection have a status of <code>NOT_CHECKED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>. If you performed an <a>ContinueUpdateRollback</a> operation on a stack, any resources included in <code>ResourcesToSkip</code> will also have a status of <code>NOT_CHECKED</code>. For more information about skipping resources during rollback operations, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html">Continue Rolling Back an Update</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource\'s actual configuration matches its expected configuration.</p> </li> </ul>',
      }),
    ]),
    LastCheckTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'When CloudFormation last checked if the resource had drifted from its expected configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackResourceDriftInformationSummary',
    description:
      "Summarizes information about whether the resource's actual configuration differs, or has <i>drifted</i>, from its expected configuration.",
  },
)

export type StackResourceDriftInformationSummary = Static<
  typeof StackResourceDriftInformationSummarySchema
>

export const StackResourceSummarySchema = Type.Object(
  {
    LogicalResourceId: Type.Intersect([
      LogicalResourceIdSchema,
      Type.Any({ description: 'The logical name of the resource specified in the template.' }),
    ]),
    PhysicalResourceId: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdSchema,
        Type.Any({
          description:
            'The name or unique identifier that corresponds to a physical instance ID of the resource.',
        }),
      ]),
    ),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          'Type of resource. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.)',
      }),
    ]),
    LastUpdatedTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Time the status was updated.' }),
    ]),
    ResourceStatus: Type.Intersect([
      ResourceStatusSchema,
      Type.Any({ description: 'Current status of the resource.' }),
    ]),
    ResourceStatusReason: Type.Optional(
      Type.Intersect([
        ResourceStatusReasonSchema,
        Type.Any({ description: 'Success/failure message associated with the resource.' }),
      ]),
    ),
    DriftInformation: Type.Optional(
      Type.Intersect([
        StackResourceDriftInformationSummarySchema,
        Type.Any({
          description:
            'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
        }),
      ]),
    ),
    ModuleInfo: Type.Optional(
      Type.Intersect([
        ModuleInfoSchema,
        Type.Any({
          description:
            'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackResourceSummary',
    description: 'Contains high-level information about the specified stack resource.',
  },
)

export type StackResourceSummary = Static<typeof StackResourceSummarySchema>

export const StackResourceSummariesSchema = Type.Array(StackResourceSummarySchema, {
  ref: 'StackResourceSummaries',
})

export type StackResourceSummaries = Static<typeof StackResourceSummariesSchema>

export const ListStackResourcesOutputSchema = Type.Object(
  {
    StackResourceSummaries: Type.Optional(
      Type.Intersect([
        StackResourceSummariesSchema,
        Type.Any({ description: 'A list of <code>StackResourceSummary</code> structures.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the output exceeds 1 MB, a string that identifies the next page of stack resources. If no additional page exists, this value is null.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListStackResourcesOutput',
    description: 'The output for a <a>ListStackResources</a> action.',
  },
)

export type ListStackResourcesOutput = Static<typeof ListStackResourcesOutputSchema>

export const StackSetOperationResultStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'StackSetOperationResultStatus' },
)

export type StackSetOperationResultStatus = Static<typeof StackSetOperationResultStatusSchema>

export const AccountGateStatusSchema = Type.Union(
  [Type.Literal('SUCCEEDED'), Type.Literal('FAILED'), Type.Literal('SKIPPED')],
  { ref: 'AccountGateStatus' },
)

export type AccountGateStatus = Static<typeof AccountGateStatusSchema>

export const AccountGateStatusReasonSchema = Type.String({ ref: 'AccountGateStatusReason' })

export type AccountGateStatusReason = Static<typeof AccountGateStatusReasonSchema>

export const AccountGateResultSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        AccountGateStatusSchema,
        Type.Any({
          description:
            "<p>The status of the account gate function.</p> <ul> <li> <p> <code>SUCCEEDED</code>: The account gate function has determined that the account and Region passes any requirements for a stack set operation to occur. CloudFormation proceeds with the stack operation in that account and Region.</p> </li> <li> <p> <code>FAILED</code>: The account gate function has determined that the account and Region doesn't meet the requirements for a stack set operation to occur. CloudFormation cancels the stack set operation in that account and Region, and sets the stack set operation result status for that account and Region to <code>FAILED</code>.</p> </li> <li> <p> <code>SKIPPED</code>: CloudFormation has skipped calling the account gate function for this account and Region, for one of the following reasons:</p> <ul> <li> <p>An account gate function hasn't been specified for the account and Region. CloudFormation proceeds with the stack set operation in this account and Region.</p> </li> <li> <p>The <code>AWSCloudFormationStackSetExecutionRole</code> of the stack set administration account lacks permissions to invoke the function. CloudFormation proceeds with the stack set operation in this account and Region.</p> </li> <li> <p>Either no action is necessary, or no action is possible, on the stack. CloudFormation skips the stack set operation in this account and Region.</p> </li> </ul> </li> </ul>",
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        AccountGateStatusReasonSchema,
        Type.Any({
          description:
            'The reason for the account gate status assigned to this account and Region for the stack set operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountGateResult',
    description:
      '<p>Structure that contains the results of the account gate function which CloudFormation invokes, if present, before proceeding with a stack set operation in an account and Region.</p> <p>For each account and Region, CloudFormation lets you specify a Lambda function that encapsulates any requirements that must be met before CloudFormation can proceed with a stack set operation in that account and Region. CloudFormation invokes the function each time a stack set operation is requested for that account and Region; if the function returns <code>FAILED</code>, CloudFormation cancels the operation in that account and Region, and sets the stack set operation result status for that account and Region to <code>FAILED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-account-gating.html">Configuring a target account gate</a>.</p>',
  },
)

export type AccountGateResult = Static<typeof AccountGateResultSchema>

export const StackSetOperationResultSummarySchema = Type.Object(
  {
    Account: Type.Optional(
      Type.Intersect([
        AccountSchema,
        Type.Any({
          description:
            '[Self-managed permissions] The name of the Amazon Web Services account for this operation result.',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description: 'The name of the Amazon Web Services Region for this operation result.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StackSetOperationResultStatusSchema,
        Type.Any({
          description:
            '<p>The result status of the stack set operation for the given account in the given Region.</p> <ul> <li> <p> <code>CANCELLED</code>: The operation in the specified account and Region has been canceled. This is either because a user has stopped the stack set operation, or because the failure tolerance of the stack set operation has been exceeded.</p> </li> <li> <p> <code>FAILED</code>: The operation in the specified account and Region failed.</p> <p>If the stack set operation fails in enough accounts within a Region, the failure tolerance for the stack set operation as a whole might be exceeded.</p> </li> <li> <p> <code>RUNNING</code>: The operation in the specified account and Region is currently in progress.</p> </li> <li> <p> <code>PENDING</code>: The operation in the specified account and Region has yet to start.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation in the specified account and Region completed successfully.</p> </li> </ul>',
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        ReasonSchema,
        Type.Any({ description: 'The reason for the assigned result status.' }),
      ]),
    ),
    AccountGateResult: Type.Optional(
      Type.Intersect([
        AccountGateResultSchema,
        Type.Any({
          description:
            'The results of the account gate function CloudFormation invokes, if present, before proceeding with stack set operations in an account.',
        }),
      ]),
    ),
    OrganizationalUnitId: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdSchema,
        Type.Any({
          description:
            '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackSetOperationResultSummary',
    description:
      "The structure that contains information about a specified operation's results for a given account in a given Region.",
  },
)

export type StackSetOperationResultSummary = Static<typeof StackSetOperationResultSummarySchema>

export const StackSetOperationResultSummariesSchema = Type.Array(
  StackSetOperationResultSummarySchema,
  { ref: 'StackSetOperationResultSummaries' },
)

export type StackSetOperationResultSummaries = Static<typeof StackSetOperationResultSummariesSchema>

export const ListStackSetOperationResultsOutputSchema = Type.Object(
  {
    Summaries: Type.Optional(
      Type.Intersect([
        StackSetOperationResultSummariesSchema,
        Type.Any({
          description:
            'A list of <code>StackSetOperationResultSummary</code> structures that contain information about the specified operation results, for accounts and Amazon Web Services Regions that are included in the operation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the request doesn't return all results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, <code>NextToken</code> is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListStackSetOperationResultsOutput' },
)

export type ListStackSetOperationResultsOutput = Static<
  typeof ListStackSetOperationResultsOutputSchema
>

export const OperationResultFilterNameSchema = Type.Literal('OPERATION_RESULT_STATUS', {
  ref: 'OperationResultFilterName',
})

export type OperationResultFilterName = Static<typeof OperationResultFilterNameSchema>

export const OperationResultFilterValuesSchema = Type.String({
  ref: 'OperationResultFilterValues',
  pattern: '^\\S{6,9}$',
  minLength: 6,
  maxLength: 9,
})

export type OperationResultFilterValues = Static<typeof OperationResultFilterValuesSchema>

export const OperationResultFilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        OperationResultFilterNameSchema,
        Type.Any({ description: 'The type of filter to apply.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        OperationResultFilterValuesSchema,
        Type.Any({ description: 'The value to filter by.' }),
      ]),
    ),
  },
  {
    ref: 'OperationResultFilter',
    description: 'The status that operation results are filtered by.',
  },
)

export type OperationResultFilter = Static<typeof OperationResultFilterSchema>

export const StackSetOperationSummarySchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({ description: 'The unique ID of the stack set operation.' }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        StackSetOperationActionSchema,
        Type.Any({
          description:
            'The type of operation: <code>CREATE</code>, <code>UPDATE</code>, or <code>DELETE</code>. Create and delete operations affect only the specified stack instances that are associated with the specified stack set. Update operations affect both the stack set itself and <i>all</i> associated stack set instances.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StackSetOperationStatusSchema,
        Type.Any({
          description:
            '<p>The overall status of the operation.</p> <ul> <li> <p> <code>FAILED</code>: The operation exceeded the specified failure tolerance. The failure tolerance value that you\'ve set for an operation is applied for each Region during stack create and update operations. If the number of failed stacks within a Region exceeds the failure tolerance, the status of the operation in the Region is set to <code>FAILED</code>. This in turn sets the status of the operation as a whole to <code>FAILED</code>, and CloudFormation cancels the operation in any remaining Regions.</p> </li> <li> <p> <code>QUEUED</code>: [Service-managed permissions] For automatic deployments that require a sequence of operations, the operation is queued to be performed. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-status-codes">stack set operation status codes</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>RUNNING</code>: The operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the operation.</p> </li> <li> <p> <code>STOPPING</code>: The operation is in the process of stopping, at user request.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation completed creating or updating all the specified stacks without exceeding the failure tolerance for the operation.</p> </li> </ul>',
        }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which the operation was initiated. Note that the creation times for the stack set operation might differ from the creation time of the individual stacks themselves. This is because CloudFormation needs to perform preparatory work for the operation, such as dispatching the work to the requested Regions, before actually creating the first stacks.',
        }),
      ]),
    ),
    EndTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time at which the stack set operation ended, across all accounts and Regions specified. Note that this doesn't necessarily mean that the stack set operation was successful, or even attempted, in each account or Region.",
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StackSetOperationStatusReasonSchema,
        Type.Any({ description: 'The status of the operation in details.' }),
      ]),
    ),
    StatusDetails: Type.Optional(
      Type.Intersect([
        StackSetOperationStatusDetailsSchema,
        Type.Any({ description: 'Detailed information about the stack set operation.' }),
      ]),
    ),
    OperationPreferences: Type.Optional(
      Type.Intersect([
        StackSetOperationPreferencesSchema,
        Type.Any({
          description:
            '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'StackSetOperationSummary',
    description: 'The structures that contain summary information about the specified operation.',
  },
)

export type StackSetOperationSummary = Static<typeof StackSetOperationSummarySchema>

export const StackSetOperationSummariesSchema = Type.Array(StackSetOperationSummarySchema, {
  ref: 'StackSetOperationSummaries',
})

export type StackSetOperationSummaries = Static<typeof StackSetOperationSummariesSchema>

export const ListStackSetOperationsOutputSchema = Type.Object(
  {
    Summaries: Type.Optional(
      Type.Intersect([
        StackSetOperationSummariesSchema,
        Type.Any({
          description:
            'A list of <code>StackSetOperationSummary</code> structures that contain summary information about operations for the specified stack set.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the request doesn't return all results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, <code>NextToken</code> is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListStackSetOperationsOutput' },
)

export type ListStackSetOperationsOutput = Static<typeof ListStackSetOperationsOutputSchema>

export const StackSetSummarySchema = Type.Object(
  {
    StackSetName: Type.Optional(
      Type.Intersect([StackSetNameSchema, Type.Any({ description: 'The name of the stack set.' })]),
    ),
    StackSetId: Type.Optional(
      Type.Intersect([StackSetIdSchema, Type.Any({ description: 'The ID of the stack set.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the stack set that you specify when the stack set is created or updated.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StackSetStatusSchema,
        Type.Any({ description: 'The status of the stack set.' }),
      ]),
    ),
    AutoDeployment: Type.Optional(
      Type.Intersect([
        AutoDeploymentSchema,
        Type.Any({
          description:
            '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organizational unit (OU).',
        }),
      ]),
    ),
    PermissionModel: Type.Optional(
      Type.Intersect([
        PermissionModelsSchema,
        Type.Any({
          description:
            '<p>Describes how the IAM roles required for stack set operations are created.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    DriftStatus: Type.Optional(
      Type.Intersect([
        StackDriftStatusSchema,
        Type.Any({
          description:
            "<p>Status of the stack set's actual configuration compared to its expected template and parameter configuration. A stack set is considered to have drifted if one or more of its stack instances have drifted from their expected template and parameter configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: One or more of the stack instances belonging to the stack set stack differs from the expected template and parameter configuration. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked the stack set for drift.</p> </li> <li> <p> <code>IN_SYNC</code>: All the stack instances belonging to the stack set stack match from the expected template and parameter configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
        }),
      ]),
    ),
    LastDriftCheckTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "Most recent time when CloudFormation performed a drift detection operation on the stack set. This value will be <code>NULL</code> for any stack set on which drift detection hasn't yet been performed.",
        }),
      ]),
    ),
    ManagedExecution: Type.Optional(
      Type.Intersect([
        ManagedExecutionSchema,
        Type.Any({
          description:
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackSetSummary',
    description: 'The structures that contain summary information about the specified stack set.',
  },
)

export type StackSetSummary = Static<typeof StackSetSummarySchema>

export const StackSetSummariesSchema = Type.Array(StackSetSummarySchema, {
  ref: 'StackSetSummaries',
})

export type StackSetSummaries = Static<typeof StackSetSummariesSchema>

export const ListStackSetsOutputSchema = Type.Object(
  {
    Summaries: Type.Optional(
      Type.Intersect([
        StackSetSummariesSchema,
        Type.Any({
          description:
            "A list of <code>StackSetSummary</code> structures that contain information about the user's stack sets.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the request doesn't return all of the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListStackSetsOutput' },
)

export type ListStackSetsOutput = Static<typeof ListStackSetsOutputSchema>

export const TemplateDescriptionSchema = Type.String({ ref: 'TemplateDescription' })

export type TemplateDescription = Static<typeof TemplateDescriptionSchema>

export const StackDriftInformationSummarySchema = Type.Object(
  {
    StackDriftStatus: Type.Intersect([
      StackDriftStatusSchema,
      Type.Any({
        description:
          "<p>Status of the stack's actual configuration compared to its expected template configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
      }),
    ]),
    LastCheckTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Most recent time when a drift detection operation was initiated on the stack, or any of its individual resources that support drift detection.',
        }),
      ]),
    ),
  },
  {
    ref: 'StackDriftInformationSummary',
    description:
      "Contains information about whether the stack's actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted.",
  },
)

export type StackDriftInformationSummary = Static<typeof StackDriftInformationSummarySchema>

export const StackSummarySchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'Unique stack identifier.' })]),
    ),
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({ description: 'The name associated with the stack.' }),
    ]),
    TemplateDescription: Type.Optional(
      Type.Intersect([
        TemplateDescriptionSchema,
        Type.Any({
          description: 'The template description of the template used to create the stack.',
        }),
      ]),
    ),
    CreationTime: Type.Intersect([
      CreationTimeSchema,
      Type.Any({ description: 'The time the stack was created.' }),
    ]),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        LastUpdatedTimeSchema,
        Type.Any({
          description:
            'The time the stack was last updated. This field will only be returned if the stack has been updated at least once.',
        }),
      ]),
    ),
    DeletionTime: Type.Optional(
      Type.Intersect([
        DeletionTimeSchema,
        Type.Any({ description: 'The time the stack was deleted.' }),
      ]),
    ),
    StackStatus: Type.Intersect([
      StackStatusSchema,
      Type.Any({ description: 'The current status of the stack.' }),
    ]),
    StackStatusReason: Type.Optional(
      Type.Intersect([
        StackStatusReasonSchema,
        Type.Any({ description: 'Success/Failure message associated with the stack status.' }),
      ]),
    ),
    ParentId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({
          description:
            '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the direct parent of this stack. For the first level of nested stacks, the root stack is also the parent stack.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    RootId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({
          description:
            '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the top-level stack to which the nested stack ultimately belongs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    DriftInformation: Type.Optional(
      Type.Intersect([
        StackDriftInformationSummarySchema,
        Type.Any({
          description:
            'Summarizes information about whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'StackSummary', description: 'The StackSummary Data Type' },
)

export type StackSummary = Static<typeof StackSummarySchema>

export const StackSummariesSchema = Type.Array(StackSummarySchema, { ref: 'StackSummaries' })

export type StackSummaries = Static<typeof StackSummariesSchema>

export const ListStacksOutputSchema = Type.Object(
  {
    StackSummaries: Type.Optional(
      Type.Intersect([
        StackSummariesSchema,
        Type.Any({
          description:
            'A list of <code>StackSummary</code> structures containing information about the specified stacks.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the output exceeds 1 MB in size, a string that identifies the next page of stacks. If no additional page exists, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListStacksOutput', description: 'The output for <a>ListStacks</a> action.' },
)

export type ListStacksOutput = Static<typeof ListStacksOutputSchema>

export const RegistrationTokenSchema = Type.String({
  ref: 'RegistrationToken',
  pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export type RegistrationToken = Static<typeof RegistrationTokenSchema>

export const RegistrationTokenListSchema = Type.Array(RegistrationTokenSchema, {
  ref: 'RegistrationTokenList',
})

export type RegistrationTokenList = Static<typeof RegistrationTokenListSchema>

export const ListTypeRegistrationsOutputSchema = Type.Object(
  {
    RegistrationTokenList: Type.Optional(
      Type.Intersect([
        RegistrationTokenListSchema,
        Type.Any({
          description:
            '<p>A list of extension registration tokens.</p> <p>Use <a>DescribeTypeRegistration</a> to return detailed information about a type registration request.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListTypeRegistrationsOutput' },
)

export type ListTypeRegistrationsOutput = Static<typeof ListTypeRegistrationsOutputSchema>

export const TypeVersionSummarySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([RegistryTypeSchema, Type.Any({ description: 'The kind of extension.' })]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([TypeNameSchema, Type.Any({ description: 'The name of the extension.' })]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        TypeVersionIdSchema,
        Type.Any({
          description:
            "The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it's registered.",
        }),
      ]),
    ),
    IsDefaultVersion: Type.Optional(
      Type.Intersect([
        IsDefaultVersionSchema,
        Type.Any({
          description:
            '<p>Whether the specified extension version is set as the default version.</p> <p>This applies only to private extensions you have registered in your account, and extensions published by Amazon. For public third-party extensions, CloudFormation returns <code>null</code>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the extension version.' }),
      ]),
    ),
    TimeCreated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the version was registered.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the extension version.' }),
      ]),
    ),
    PublicVersionNumber: Type.Optional(
      Type.Intersect([
        PublicVersionNumberSchema,
        Type.Any({
          description:
            '<p>For public extensions that have been activated for this account and Region, the version of the public extension to be used for CloudFormation operations in this account and Region. For any extensions other than activated third-arty extensions, CloudFormation returns <code>null</code>.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'TypeVersionSummary',
    description:
      'Contains summary information about a specific version of a CloudFormation extension.',
  },
)

export type TypeVersionSummary = Static<typeof TypeVersionSummarySchema>

export const TypeVersionSummariesSchema = Type.Array(TypeVersionSummarySchema, {
  ref: 'TypeVersionSummaries',
})

export type TypeVersionSummaries = Static<typeof TypeVersionSummariesSchema>

export const ListTypeVersionsOutputSchema = Type.Object(
  {
    TypeVersionSummaries: Type.Optional(
      Type.Intersect([
        TypeVersionSummariesSchema,
        Type.Any({
          description:
            "A list of <code>TypeVersionSummary</code> structures that contain information about the specified extension's versions.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the request doesn't return all of the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListTypeVersionsOutput' },
)

export type ListTypeVersionsOutput = Static<typeof ListTypeVersionsOutputSchema>

export const PublisherNameSchema = Type.String({
  ref: 'PublisherName',
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 100,
})

export type PublisherName = Static<typeof PublisherNameSchema>

export const TypeSummarySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([RegistryTypeSchema, Type.Any({ description: 'The kind of extension.' })]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension.</p> <p>If you specified a <code>TypeNameAlias</code> when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate this extension</a> in your account and Region, CloudFormation considers that alias as the type name.</p>',
        }),
      ]),
    ),
    DefaultVersionId: Type.Optional(
      Type.Intersect([
        TypeVersionIdSchema,
        Type.Any({
          description:
            '<p>The ID of the default version of the extension. The default version is used when the extension version isn\'t specified.</p> <p>This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>To set the default version of an extension, use <a>SetTypeDefaultVersion</a>.</p>',
        }),
      ]),
    ),
    TypeArn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the extension.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>When the specified extension version was registered. This applies only to:</p> <ul> <li> <p>Private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> </li> <li> <p>Public extensions you have activated in your account with auto-update specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p> </li> </ul> <p>For all other extension types, CloudFormation returns <code>null</code>.</p>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the extension.' }),
      ]),
    ),
    PublisherId: Type.Optional(
      Type.Intersect([
        PublisherIdSchema,
        Type.Any({
          description:
            "The ID of the extension publisher, if the extension is published by a third party. Extensions published by Amazon don't return a publisher ID.",
        }),
      ]),
    ),
    OriginalTypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>For public extensions that have been activated for this account and Region, the type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    PublicVersionNumber: Type.Optional(
      Type.Intersect([
        PublicVersionNumberSchema,
        Type.Any({
          description:
            '<p>For public extensions that have been activated for this account and Region, the version of the public extension to be used for CloudFormation operations in this account and Region.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    LatestPublicVersion: Type.Optional(
      Type.Intersect([
        PublicVersionNumberSchema,
        Type.Any({
          description:
            '<p>For public extensions that have been activated for this account and Region, the latest version of the public extension <i>that is available</i>. For any extensions other than activated third-arty extensions, CloudFormation returns <code>null</code>.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    PublisherIdentity: Type.Optional(
      Type.Intersect([
        IdentityProviderSchema,
        Type.Any({
          description:
            '<p>The service used to verify the publisher identity.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Registering your account to publish CloudFormation extensions</a> in the <i> CFN-CLI User Guide for Extension Development</i>.</p>',
        }),
      ]),
    ),
    PublisherName: Type.Optional(
      Type.Intersect([
        PublisherNameSchema,
        Type.Any({
          description:
            'The publisher name, as defined in the public profile for that publisher in the service used to verify the publisher identity.',
        }),
      ]),
    ),
    IsActivated: Type.Optional(
      Type.Intersect([
        IsActivatedSchema,
        Type.Any({
          description:
            '<p>Whether the extension is activated for this account and Region.</p> <p>This applies only to third-party public extensions. Extensions published by Amazon are activated by default.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'TypeSummary',
    description: 'Contains summary information about the specified CloudFormation extension.',
  },
)

export type TypeSummary = Static<typeof TypeSummarySchema>

export const TypeSummariesSchema = Type.Array(TypeSummarySchema, { ref: 'TypeSummaries' })

export type TypeSummaries = Static<typeof TypeSummariesSchema>

export const ListTypesOutputSchema = Type.Object(
  {
    TypeSummaries: Type.Optional(
      Type.Intersect([
        TypeSummariesSchema,
        Type.Any({
          description:
            'A list of <code>TypeSummary</code> structures that contain information about the specified extensions.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListTypesOutput' },
)

export type ListTypesOutput = Static<typeof ListTypesOutputSchema>

export const CategorySchema = Type.Union(
  [
    Type.Literal('REGISTERED'),
    Type.Literal('ACTIVATED'),
    Type.Literal('THIRD_PARTY'),
    Type.Literal('AWS_TYPES'),
  ],
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const TypeNamePrefixSchema = Type.String({
  ref: 'TypeNamePrefix',
  pattern: '([A-Za-z0-9]{2,64}::){0,2}([A-Za-z0-9]{2,64}:?){0,1}',
  minLength: 1,
  maxLength: 204,
})

export type TypeNamePrefix = Static<typeof TypeNamePrefixSchema>

export const PublishTypeOutputSchema = Type.Object(
  {
    PublicTypeArn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) assigned to the public extension upon publication.',
        }),
      ]),
    ),
  },
  { ref: 'PublishTypeOutput' },
)

export type PublishTypeOutput = Static<typeof PublishTypeOutputSchema>

export const RecordHandlerProgressOutputSchema = Type.Object(
  {},
  { ref: 'RecordHandlerProgressOutput' },
)

export type RecordHandlerProgressOutput = Static<typeof RecordHandlerProgressOutputSchema>

export const InvalidStateTransitionExceptionSchema = Type.Any({
  ref: 'InvalidStateTransitionException',
})

export type InvalidStateTransitionException = Static<typeof InvalidStateTransitionExceptionSchema>

export const OperationStatusCheckFailedExceptionSchema = Type.Any({
  ref: 'OperationStatusCheckFailedException',
})

export type OperationStatusCheckFailedException = Static<
  typeof OperationStatusCheckFailedExceptionSchema
>

export const RegisterPublisherOutputSchema = Type.Object(
  {
    PublisherId: Type.Optional(
      Type.Intersect([
        PublisherIdSchema,
        Type.Any({
          description: 'The ID assigned this account by CloudFormation for publishing extensions.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterPublisherOutput' },
)

export type RegisterPublisherOutput = Static<typeof RegisterPublisherOutputSchema>

export const RegisterTypeOutputSchema = Type.Object(
  {
    RegistrationToken: Type.Optional(
      Type.Intersect([
        RegistrationTokenSchema,
        Type.Any({
          description:
            '<p>The identifier for this registration request.</p> <p>Use this registration token when calling <a>DescribeTypeRegistration</a>, which returns information about the status and IDs of the extension registration.</p>',
        }),
      ]),
    ),
  },
  { ref: 'RegisterTypeOutput' },
)

export type RegisterTypeOutput = Static<typeof RegisterTypeOutputSchema>

export const RollbackStackOutputSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'Unique identifier of the stack.' })]),
    ),
  },
  { ref: 'RollbackStackOutput' },
)

export type RollbackStackOutput = Static<typeof RollbackStackOutputSchema>

export const SetTypeConfigurationOutputSchema = Type.Object(
  {
    ConfigurationArn: Type.Optional(
      Type.Intersect([
        TypeConfigurationArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the configuration data, in this account and Region.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'SetTypeConfigurationOutput' },
)

export type SetTypeConfigurationOutput = Static<typeof SetTypeConfigurationOutputSchema>

export const SetTypeDefaultVersionOutputSchema = Type.Object(
  {},
  { ref: 'SetTypeDefaultVersionOutput' },
)

export type SetTypeDefaultVersionOutput = Static<typeof SetTypeDefaultVersionOutputSchema>

export const StopStackSetOperationOutputSchema = Type.Object(
  {},
  { ref: 'StopStackSetOperationOutput' },
)

export type StopStackSetOperationOutput = Static<typeof StopStackSetOperationOutputSchema>

export const TestTypeOutputSchema = Type.Object(
  {
    TypeVersionArn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the extension.' }),
      ]),
    ),
  },
  { ref: 'TestTypeOutput' },
)

export type TestTypeOutput = Static<typeof TestTypeOutputSchema>

export const UpdateStackOutputSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'Unique identifier of the stack.' })]),
    ),
  },
  { ref: 'UpdateStackOutput', description: 'The output for an <a>UpdateStack</a> action.' },
)

export type UpdateStackOutput = Static<typeof UpdateStackOutputSchema>

export const UpdateStackInstancesOutputSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({ description: 'The unique identifier for this stack set operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateStackInstancesOutput' },
)

export type UpdateStackInstancesOutput = Static<typeof UpdateStackInstancesOutputSchema>

export const UpdateStackSetOutputSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({ description: 'The unique ID for this stack set operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateStackSetOutput' },
)

export type UpdateStackSetOutput = Static<typeof UpdateStackSetOutputSchema>

export const UpdateTerminationProtectionOutputSchema = Type.Object(
  {
    StackId: Type.Optional(
      Type.Intersect([StackIdSchema, Type.Any({ description: 'The unique ID of the stack.' })]),
    ),
  },
  { ref: 'UpdateTerminationProtectionOutput' },
)

export type UpdateTerminationProtectionOutput = Static<
  typeof UpdateTerminationProtectionOutputSchema
>

export const TemplateParameterSchema = Type.Object(
  {
    ParameterKey: Type.Optional(
      Type.Intersect([
        ParameterKeySchema,
        Type.Any({ description: 'The name associated with the parameter.' }),
      ]),
    ),
    DefaultValue: Type.Optional(
      Type.Intersect([
        ParameterValueSchema,
        Type.Any({ description: 'The default value associated with the parameter.' }),
      ]),
    ),
    NoEcho: Type.Optional(
      Type.Intersect([
        NoEchoSchema,
        Type.Any({
          description:
            'Flag indicating whether the parameter should be displayed as plain text in logs and UIs.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'User defined description associated with the parameter.' }),
      ]),
    ),
  },
  { ref: 'TemplateParameter', description: 'The TemplateParameter data type.' },
)

export type TemplateParameter = Static<typeof TemplateParameterSchema>

export const TemplateParametersSchema = Type.Array(TemplateParameterSchema, {
  ref: 'TemplateParameters',
})

export type TemplateParameters = Static<typeof TemplateParametersSchema>

export const ValidateTemplateOutputSchema = Type.Object(
  {
    Parameters: Type.Optional(
      Type.Intersect([
        TemplateParametersSchema,
        Type.Any({ description: 'A list of <code>TemplateParameter</code> structures.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description found within the template.' }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilitiesSchema,
        Type.Any({
          description:
            '<p>The capabilities found within the template. If your template contains IAM resources, you must specify the CAPABILITY_IAM or CAPABILITY_NAMED_IAM value for this parameter when you use the <a>CreateStack</a> or <a>UpdateStack</a> actions with your template; otherwise, those actions return an InsufficientCapabilities error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p>',
        }),
      ]),
    ),
    CapabilitiesReason: Type.Optional(
      Type.Intersect([
        CapabilitiesReasonSchema,
        Type.Any({
          description:
            'The list of resources that generated the values in the <code>Capabilities</code> response element.',
        }),
      ]),
    ),
    DeclaredTransforms: Type.Optional(
      Type.Intersect([
        TransformsListSchema,
        Type.Any({ description: 'A list of the transforms that are declared in the template.' }),
      ]),
    ),
  },
  { ref: 'ValidateTemplateOutput', description: 'The output for <a>ValidateTemplate</a> action.' },
)

export type ValidateTemplateOutput = Static<typeof ValidateTemplateOutputSchema>

export const AcceptTermsAndConditionsSchema = Type.Boolean({ ref: 'AcceptTermsAndConditions' })

export type AcceptTermsAndConditions = Static<typeof AcceptTermsAndConditionsSchema>

export const ActivateOrganizationsAccessInputSchema = Type.Object(
  {},
  { ref: 'ActivateOrganizationsAccessInput' },
)

export type ActivateOrganizationsAccessInput = Static<typeof ActivateOrganizationsAccessInputSchema>

export const ThirdPartyTypeArnSchema = Type.String({
  ref: 'ThirdPartyTypeArn',
  pattern:
    'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type/.+/[0-9a-zA-Z]{12,40}/.+',
  maxLength: 1024,
})

export type ThirdPartyTypeArn = Static<typeof ThirdPartyTypeArnSchema>

export const VersionBumpSchema = Type.Union([Type.Literal('MAJOR'), Type.Literal('MINOR')], {
  ref: 'VersionBump',
})

export type VersionBump = Static<typeof VersionBumpSchema>

export const MajorVersionSchema = Type.Integer({ ref: 'MajorVersion', minimum: 1, maximum: 100000 })

export type MajorVersion = Static<typeof MajorVersionSchema>

export const ActivateTypeInputSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ThirdPartyTypeSchema,
        Type.Any({
          description:
            '<p>The extension type.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        }),
      ]),
    ),
    PublicTypeArn: Type.Optional(
      Type.Intersect([
        ThirdPartyTypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the public extension.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        }),
      ]),
    ),
    PublisherId: Type.Optional(
      Type.Intersect([
        PublisherIdSchema,
        Type.Any({
          description:
            '<p>The ID of the extension publisher.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        }),
      ]),
    ),
    TypeNameAlias: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>An alias to assign to the public extension, in this account and Region. If you specify an alias for the extension, CloudFormation treats the alias as the extension type name within this account and Region. You must use the alias to refer to the extension in your templates, API calls, and CloudFormation console.</p> <p>An extension alias must be unique within a given account and Region. You can activate the same public resource multiple times in the same account and Region, using different type name aliases.</p>',
        }),
      ]),
    ),
    AutoUpdate: Type.Optional(
      Type.Intersect([
        AutoUpdateSchema,
        Type.Any({
          description:
            '<p>Whether to automatically update the extension in this account and Region when a new <i>minor</i> version is published by the extension publisher. Major versions released by the publisher must be manually updated.</p> <p>The default is <code>true</code>.</p>',
        }),
      ]),
    ),
    LoggingConfig: Type.Optional(
      Type.Intersect([
        LoggingConfigSchema,
        Type.Any({ description: 'Contains logging configuration information for an extension.' }),
      ]),
    ),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description: 'The name of the IAM execution role to use to activate the extension.',
        }),
      ]),
    ),
    VersionBump: Type.Optional(
      Type.Intersect([
        VersionBumpSchema,
        Type.Any({
          description:
            '<p>Manually updates a previously-activated type to a new major or minor version, if available. You can also use this parameter to update the value of <code>AutoUpdate</code>.</p> <ul> <li> <p> <code>MAJOR</code>: CloudFormation updates the extension to the newest major version, if one is available.</p> </li> <li> <p> <code>MINOR</code>: CloudFormation updates the extension to the newest minor version, if one is available.</p> </li> </ul>',
        }),
      ]),
    ),
    MajorVersion: Type.Optional(
      Type.Intersect([
        MajorVersionSchema,
        Type.Any({
          description:
            '<p>The major version of this extension you want to activate, if multiple major versions are available. The default is the latest major version. CloudFormation uses the latest available <i>minor</i> version of the major version selected.</p> <p>You can specify <code>MajorVersion</code> or <code>VersionBump</code>, but not both.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ActivateTypeInput' },
)

export type ActivateTypeInput = Static<typeof ActivateTypeInputSchema>

export const TypeConfigurationIdentifiersSchema = Type.Array(TypeConfigurationIdentifierSchema, {
  ref: 'TypeConfigurationIdentifiers',
  minItems: 1,
})

export type TypeConfigurationIdentifiers = Static<typeof TypeConfigurationIdentifiersSchema>

export const BatchDescribeTypeConfigurationsInputSchema = Type.Object(
  {
    TypeConfigurationIdentifiers: Type.Intersect([
      TypeConfigurationIdentifiersSchema,
      Type.Any({
        description: 'The list of identifiers for the desired extension configurations.',
      }),
    ]),
  },
  { ref: 'BatchDescribeTypeConfigurationsInput' },
)

export type BatchDescribeTypeConfigurationsInput = Static<
  typeof BatchDescribeTypeConfigurationsInputSchema
>

export const BoxedMaxResultsSchema = Type.Integer({
  ref: 'BoxedMaxResults',
  minimum: 1,
  maximum: 100,
})

export type BoxedMaxResults = Static<typeof BoxedMaxResultsSchema>

export const CallAsSchema = Type.Union([Type.Literal('SELF'), Type.Literal('DELEGATED_ADMIN')], {
  ref: 'CallAs',
})

export type CallAs = Static<typeof CallAsSchema>

export const CancelUpdateStackInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({
        description:
          '<note> <p>If you don\'t pass a parameter to <code>StackName</code>, the API returns a response that describes all resources in the account.</p> <p>The IAM policy below can be added to IAM policies when you want to limit resource-level permissions and avoid returning a response when no parameter is sent in the request:</p> <p> <code>{ "Version": "2012-10-17", "Statement": [{ "Effect": "Deny", "Action": "cloudformation:DescribeStacks", "NotResource": "arn:aws:cloudformation:*:*:stack/*/*" }] }</code> </p> </note> <p>The name or the unique stack ID that\'s associated with the stack.</p>',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "A unique identifier for this <code>CancelUpdateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to cancel an update on a stack with the same name. You might retry <code>CancelUpdateStack</code> requests to ensure that CloudFormation successfully received them.",
        }),
      ]),
    ),
  },
  {
    ref: 'CancelUpdateStackInput',
    description: 'The input for the <a>CancelUpdateStack</a> action.',
  },
)

export type CancelUpdateStackInput = Static<typeof CancelUpdateStackInputSchema>

export const ChangeSetNameOrIdSchema = Type.String({
  ref: 'ChangeSetNameOrId',
  pattern: '[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*',
  minLength: 1,
  maxLength: 1600,
})

export type ChangeSetNameOrId = Static<typeof ChangeSetNameOrIdSchema>

export const ChangeSetTypeSchema = Type.Union(
  [Type.Literal('CREATE'), Type.Literal('UPDATE'), Type.Literal('IMPORT')],
  { ref: 'ChangeSetType' },
)

export type ChangeSetType = Static<typeof ChangeSetTypeSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 1, maxLength: 128 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const ConnectionArnSchema = Type.String({
  ref: 'ConnectionArn',
  pattern: 'arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+',
  minLength: 1,
  maxLength: 256,
})

export type ConnectionArn = Static<typeof ConnectionArnSchema>

export const StackNameOrIdSchema = Type.String({
  ref: 'StackNameOrId',
  pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
  minLength: 1,
})

export type StackNameOrId = Static<typeof StackNameOrIdSchema>

export const ResourcesToSkipSchema = Type.Array(ResourceToSkipSchema, { ref: 'ResourcesToSkip' })

export type ResourcesToSkip = Static<typeof ResourcesToSkipSchema>

export const ContinueUpdateRollbackInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameOrIdSchema,
      Type.Any({
        description:
          "<p>The name or the unique ID of the stack that you want to continue rolling back.</p> <note> <p>Don't specify the name of a nested stack (a stack that was created by using the <code>AWS::CloudFormation::Stack</code> resource). Instead, use this operation on the parent stack (the stack that contains the <code>AWS::CloudFormation::Stack</code> resource).</p> </note>",
      }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to roll back the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least permission.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
        }),
      ]),
    ),
    ResourcesToSkip: Type.Optional(
      Type.Intersect([
        ResourcesToSkipSchema,
        Type.Any({
          description:
            "<p>A list of the logical IDs of the resources that CloudFormation skips during the continue update rollback operation. You can specify only resources that are in the <code>UPDATE_FAILED</code> state because a rollback failed. You can't specify resources that are in the <code>UPDATE_FAILED</code> state for other reasons, for example, because an update was canceled. To check why a resource update failed, use the <a>DescribeStackResources</a> action, and view the resource status reason.</p> <important> <p>Specify this property to skip rolling back resources that CloudFormation can't successfully roll back. We recommend that you <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> troubleshoot</a> resources before skipping them. CloudFormation sets the status of the specified resources to <code>UPDATE_COMPLETE</code> and continues to roll back the stack. After the rollback is complete, the state of the skipped resources will be inconsistent with the state of the resources in the stack template. Before performing another stack update, you must update the stack or resources to be consistent with each other. If you don't, subsequent stack updates might fail, and the stack will become unrecoverable.</p> </important> <p>Specify the minimum number of resources required to successfully roll back your stack. For example, a failed resource update might cause dependent resources to fail. In this case, it might not be necessary to skip the dependent resources.</p> <p>To skip resources that are part of nested stacks, use the following format: <code>NestedStackName.ResourceLogicalID</code>. If you want to specify the logical ID of a stack resource (<code>Type: AWS::CloudFormation::Stack</code>) in the <code>ResourcesToSkip</code> list, then its corresponding embedded stack must be in one of the following states: <code>DELETE_IN_PROGRESS</code>, <code>DELETE_COMPLETE</code>, or <code>DELETE_FAILED</code>.</p> <note> <p>Don't confuse a child stack's name with its corresponding logical ID defined in the parent stack. For an example of a continue update rollback operation with nested stacks, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html#nested-stacks\">Using ResourcesToSkip to recover a nested stacks hierarchy</a>.</p> </note>",
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "A unique identifier for this <code>ContinueUpdateRollback</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to continue the rollback to a stack with the same name. You might retry <code>ContinueUpdateRollback</code> requests to ensure that CloudFormation successfully received them.",
        }),
      ]),
    ),
  },
  {
    ref: 'ContinueUpdateRollbackInput',
    description: 'The input for the <a>ContinueUpdateRollback</a> action.',
  },
)

export type ContinueUpdateRollbackInput = Static<typeof ContinueUpdateRollbackInputSchema>

export const TemplateURLSchema = Type.String({ ref: 'TemplateURL', minLength: 1, maxLength: 1024 })

export type TemplateURL = Static<typeof TemplateURLSchema>

export const UsePreviousTemplateSchema = Type.Boolean({ ref: 'UsePreviousTemplate' })

export type UsePreviousTemplate = Static<typeof UsePreviousTemplateSchema>

export const ResourcesToImportSchema = Type.Array(ResourceToImportSchema, {
  ref: 'ResourcesToImport',
  maxItems: 200,
})

export type ResourcesToImport = Static<typeof ResourcesToImportSchema>

export const CreateChangeSetInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameOrIdSchema,
      Type.Any({
        description:
          "The name or the unique ID of the stack for which you are creating a change set. CloudFormation generates the change set by comparing this stack's information with the information that you submit, such as a modified template or different parameter input values.",
      }),
    ]),
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            '<p>A structure that contains the body of the revised template, with a minimum length of 1 byte and a maximum length of 51,200 bytes. CloudFormation generates the change set by comparing this template with the template of the stack that you specified.</p> <p>Conditional: You must specify only <code>TemplateBody</code> or <code>TemplateURL</code>.</p>',
        }),
      ]),
    ),
    TemplateURL: Type.Optional(
      Type.Intersect([
        TemplateURLSchema,
        Type.Any({
          description:
            "<p>The location of the file that contains the revised template. The URL must point to a template (max size: 460,800 bytes) that's located in an Amazon S3 bucket or a Systems Manager document. CloudFormation generates the change set by comparing this template with the stack that you specified.</p> <p>Conditional: You must specify only <code>TemplateBody</code> or <code>TemplateURL</code>.</p>",
        }),
      ]),
    ),
    UsePreviousTemplate: Type.Optional(
      Type.Intersect([
        UsePreviousTemplateSchema,
        Type.Any({
          description:
            "Whether to reuse the template that's associated with the stack to create the change set.",
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'A list of <code>Parameter</code> structures that specify input parameters for the change set. For more information, see the <a>Parameter</a> data type.',
        }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilitiesSchema,
        Type.Any({
          description:
            '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to create the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we suggest that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM resources in CloudFormation templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually creating the stack. If your stack template contains one or more macros, and you choose to create a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <note> <p>This capacity doesn\'t apply to creating change sets, and specifying it when creating change sets has no effect.</p> <p>If you want to create a stack from a stack template that contains macros <i>and</i> nested stacks, you must create or update the stack directly from the template using the <a>CreateStack</a> or <a>UpdateStack</a> action, and specifying this capability.</p> </note> <p>For more information about macros, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation macros to perform custom processing on templates</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    ResourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypesSchema,
        Type.Any({
          description:
            '<p>The template resource types that you have permissions to work with if you execute this change set, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>.</p> <p>If the list of resource types doesn\'t include a resource type that you\'re updating, the stack update fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for condition keys in IAM policies for CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling access with Identity and Access Management</a> in the CloudFormation User Guide.</p>',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes when executing the change set. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least permission.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that is generated from your user credentials.</p>",
        }),
      ]),
    ),
    RollbackConfiguration: Type.Optional(
      Type.Intersect([
        RollbackConfigurationSchema,
        Type.Any({
          description:
            'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
        }),
      ]),
    ),
    NotificationARNs: Type.Optional(
      Type.Intersect([
        NotificationARNsSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of Amazon Simple Notification Service (Amazon SNS) topics that CloudFormation associates with the stack. To remove all associated notification topics, specify an empty list.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Key-value pairs to associate with this stack. CloudFormation also propagates these tags to resources in the stack. You can specify a maximum of 50 tags.',
        }),
      ]),
    ),
    ChangeSetName: Type.Intersect([
      ChangeSetNameSchema,
      Type.Any({
        description:
          "<p>The name of the change set. The name must be unique among all change sets that are associated with the specified stack.</p> <p>A change set name can contain only alphanumeric, case sensitive characters, and hyphens. It must start with an alphabetical character and can't exceed 128 characters.</p>",
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique identifier for this <code>CreateChangeSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create another change set with the same name. You might retry <code>CreateChangeSet</code> requests to ensure that CloudFormation successfully received them.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description to help you identify this change set.' }),
      ]),
    ),
    ChangeSetType: Type.Optional(
      Type.Intersect([
        ChangeSetTypeSchema,
        Type.Any({
          description:
            '<p>The type of change set operation. To create a change set for a new stack, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code>. To create a change set for an import operation, specify <code>IMPORT</code>.</p> <p>If you create a change set for a new stack, CloudFormation creates a stack with a unique stack ID, but no template or resources. The stack will be in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-describing-stacks.html#d0e11995">REVIEW_IN_PROGRESS</a> state until you execute the change set.</p> <p>By default, CloudFormation specifies <code>UPDATE</code>. You can\'t use the <code>UPDATE</code> type to create a change set for a new stack or the <code>CREATE</code> type to create a change set for an existing stack.</p>',
        }),
      ]),
    ),
    ResourcesToImport: Type.Optional(
      Type.Intersect([
        ResourcesToImportSchema,
        Type.Any({ description: 'The resources to import into your stack.' }),
      ]),
    ),
    IncludeNestedStacks: Type.Optional(
      Type.Intersect([
        IncludeNestedStacksSchema,
        Type.Any({
          description:
            'Creates a change set for the all nested stacks specified in the template. The default behavior of this action is set to <code>False</code>. To include nested sets in a change set, specify <code>True</code>.',
        }),
      ]),
    ),
    OnStackFailure: Type.Optional(
      Type.Intersect([
        OnStackFailureSchema,
        Type.Any({
          description:
            '<p>Determines what action will be taken if stack creation fails. If this parameter is specified, the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation must not be specified. This must be one of these values:</p> <ul> <li> <p> <code>DELETE</code> - Deletes the change set if the stack creation fails. This is only valid when the <code>ChangeSetType</code> parameter is set to <code>CREATE</code>. If the deletion of the stack fails, the status of the stack is <code>DELETE_FAILED</code>.</p> </li> <li> <p> <code>DO_NOTHING</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>true</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> <li> <p> <code>ROLLBACK</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>false</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> </ul> <p>For nested stacks, when the <code>OnStackFailure</code> parameter is set to <code>DELETE</code> for the change set for the parent stack, any failure in a child stack will cause the parent stack creation to fail and all stacks to be deleted.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateChangeSetInput', description: 'The input for the <a>CreateChangeSet</a> action.' },
)

export type CreateChangeSetInput = Static<typeof CreateChangeSetInputSchema>

export const OnFailureSchema = Type.Union(
  [Type.Literal('DO_NOTHING'), Type.Literal('ROLLBACK'), Type.Literal('DELETE')],
  { ref: 'OnFailure' },
)

export type OnFailure = Static<typeof OnFailureSchema>

export const StackPolicyURLSchema = Type.String({
  ref: 'StackPolicyURL',
  minLength: 1,
  maxLength: 1350,
})

export type StackPolicyURL = Static<typeof StackPolicyURLSchema>

export const CreateStackInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({
        description:
          "<p>The name that's associated with the stack. The name must be unique in the Region in which you are creating the stack.</p> <note> <p>A stack name can contain only alphanumeric characters (case sensitive) and hyphens. It must start with an alphabetical character and can't be longer than 128 characters.</p> </note>",
      }),
    ]),
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the <code>TemplateBody</code> or the <code>TemplateURL</code> parameter, but not both.</p>',
        }),
      ]),
    ),
    TemplateURL: Type.Optional(
      Type.Intersect([
        TemplateURLSchema,
        Type.Any({
          description:
            '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the <code>TemplateBody</code> or the <code>TemplateURL</code> parameter, but not both.</p>',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'A list of <code>Parameter</code> structures that specify input parameters for the stack. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
        }),
      ]),
    ),
    DisableRollback: Type.Optional(
      Type.Intersect([
        DisableRollbackSchema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to disable rollback of the stack if stack creation failed. You can specify either <code>DisableRollback</code> or <code>OnFailure</code>, but not both.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    RollbackConfiguration: Type.Optional(
      Type.Intersect([
        RollbackConfigurationSchema,
        Type.Any({
          description:
            'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
        }),
      ]),
    ),
    TimeoutInMinutes: Type.Optional(
      Type.Intersect([
        TimeoutMinutesSchema,
        Type.Any({
          description:
            'The amount of time that can pass before the stack status becomes CREATE_FAILED; if <code>DisableRollback</code> is not set or is set to <code>false</code>, the stack will be rolled back.',
        }),
      ]),
    ),
    NotificationARNs: Type.Optional(
      Type.Intersect([
        NotificationARNsSchema,
        Type.Any({
          description:
            'The Amazon Simple Notification Service (Amazon SNS) topic ARNs to publish stack related events. You can find your Amazon SNS topic ARNs using the Amazon SNS console or your Command Line Interface (CLI).',
        }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilitiesSchema,
        Type.Any({
          description:
            '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to create the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually creating the stack. If your stack template contains one or more macros, and you choose to create a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <p>If you want to create a stack from a stack template that contains macros <i>and</i> nested stacks, you must create the stack directly from the template using this capability.</p> <important> <p>You should only create stacks directly from a stack template that contains macros if you know what processing the macro performs.</p> <p>Each macro relies on an underlying Lambda service function for processing stack templates. Be aware that the Lambda function owner can update the function operation without CloudFormation being notified.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation macros to perform custom processing on templates</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    ResourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypesSchema,
        Type.Any({
          description:
            '<p>The template resource types that you have permissions to work with for this create stack action, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>. Use the following syntax to describe template resource types: <code>AWS::*</code> (for all Amazon Web Services resources), <code>Custom::*</code> (for all custom resources), <code>Custom::<i>logical_ID</i> </code> (for a specific custom resource), <code>AWS::<i>service_name</i>::*</code> (for all resources of a particular Amazon Web Services service), and <code>AWS::<i>service_name</i>::<i>resource_logical_ID</i> </code> (for a specific Amazon Web Services resource).</p> <p>If the list of resource types doesn\'t include a resource that you\'re creating, the stack creation fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for CloudFormation-specific condition keys in IAM policies. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling Access with Identity and Access Management</a>.</p>',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to create the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least privilege.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
        }),
      ]),
    ),
    OnFailure: Type.Optional(
      Type.Intersect([
        OnFailureSchema,
        Type.Any({
          description:
            '<p>Determines what action will be taken if stack creation fails. This must be one of: <code>DO_NOTHING</code>, <code>ROLLBACK</code>, or <code>DELETE</code>. You can specify either <code>OnFailure</code> or <code>DisableRollback</code>, but not both.</p> <p>Default: <code>ROLLBACK</code> </p>',
        }),
      ]),
    ),
    StackPolicyBody: Type.Optional(
      Type.Intersect([
        StackPolicyBodySchema,
        Type.Any({
          description:
            'Structure containing the stack policy body. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent Updates to Stack Resources</a> in the <i>CloudFormation User Guide</i>. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
        }),
      ]),
    ),
    StackPolicyURL: Type.Optional(
      Type.Intersect([
        StackPolicyURLSchema,
        Type.Any({
          description:
            'Location of a file containing the stack policy. The URL must point to a policy (maximum size: 16 KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Key-value pairs to associate with this stack. CloudFormation also propagates these tags to the resources created in the stack. A maximum number of 50 tags can be specified.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "<p>A unique identifier for this <code>CreateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create a stack with the same name. You might retry <code>CreateStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events initiated by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
        }),
      ]),
    ),
    EnableTerminationProtection: Type.Optional(
      Type.Intersect([
        EnableTerminationProtectionSchema,
        Type.Any({
          description:
            '<p>Whether to enable termination protection on the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>. Termination protection is deactivated on stacks by default.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack.</p>',
        }),
      ]),
    ),
    RetainExceptOnCreate: Type.Optional(
      Type.Intersect([
        RetainExceptOnCreateSchema,
        Type.Any({
          description:
            'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStackInput', description: 'The input for <a>CreateStack</a> action.' },
)

export type CreateStackInput = Static<typeof CreateStackInputSchema>

export const CreateStackInstancesInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description:
          'The name or unique ID of the stack set that you want to create stack instances from.',
      }),
    ]),
    Accounts: Type.Optional(
      Type.Intersect([
        AccountListSchema,
        Type.Any({
          description:
            '<p>[Self-managed permissions] The names of one or more Amazon Web Services accounts that you want to create stack instances in the specified Region(s) for.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        }),
      ]),
    ),
    DeploymentTargets: Type.Optional(
      Type.Intersect([
        DeploymentTargetsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] The Organizations accounts for which to create stack instances in the specified Amazon Web Services Regions.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        }),
      ]),
    ),
    Regions: Type.Intersect([
      RegionListSchema,
      Type.Any({
        description:
          'The names of one or more Amazon Web Services Regions where you want to create stack instances using the specified Amazon Web Services accounts.',
      }),
    ]),
    ParameterOverrides: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            "<p>A list of stack set parameters whose values you want to override in the selected stack instances.</p> <p>Any overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions. When specifying parameters and their values, be aware of how CloudFormation sets parameter values during stack instance operations:</p> <ul> <li> <p>To override the current value for a parameter, include the parameter and specify its value.</p> </li> <li> <p>To leave an overridden parameter set to its present value, include the parameter and specify <code>UsePreviousValue</code> as <code>true</code>. (You can't specify both a value and set <code>UsePreviousValue</code> to <code>true</code>.)</p> </li> <li> <p>To set an overridden parameter back to the value specified in the stack set, specify a parameter list but don't include the parameter in the list.</p> </li> <li> <p>To leave all parameters set to their present values, don't specify this property at all.</p> </li> </ul> <p>During stack set updates, any parameter values overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only override the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update the stack set template.</p>",
        }),
      ]),
    ),
    OperationPreferences: Type.Optional(
      Type.Intersect([
        StackSetOperationPreferencesSchema,
        Type.Any({
          description: 'Preferences for how CloudFormation performs this stack set operation.',
        }),
      ]),
    ),
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "<p>The unique identifier for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
        }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateStackInstancesInput' },
)

export type CreateStackInstancesInput = Static<typeof CreateStackInstancesInputSchema>

export const CreateStackSetInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description:
          "<p>The name to associate with the stack set. The name must be unique in the Region where you create your stack set.</p> <note> <p>A stack name can contain only alphanumeric characters (case-sensitive) and hyphens. It must start with an alphabetic character and can't be longer than 128 characters.</p> </note>",
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            "A description of the stack set. You can use the description to identify the stack set's purpose or other important information.",
        }),
      ]),
    ),
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            '<p>The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not both.</p>',
        }),
      ]),
    ),
    TemplateURL: Type.Optional(
      Type.Intersect([
        TemplateURLSchema,
        Type.Any({
          description:
            '<p>The location of the file that contains the template body. The URL must point to a template (maximum size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not both.</p>',
        }),
      ]),
    ),
    StackId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({
          description:
            'The stack ID you are importing into a new stack set. Specify the Amazon Resource Name (ARN) of the stack.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({ description: 'The input parameters for the stack set template.' }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilitiesSchema,
        Type.Any({
          description:
            '<p>In some cases, you must explicitly acknowledge that your stack set template contains certain capabilities in order for CloudFormation to create the stack set and related stack instances.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stack sets, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some templates reference macros. If your stack set template references one or more macros, you must create the stack set directly from the processed template, without first reviewing the resulting changes in a change set. To create the stack set directly, you must acknowledge this capability. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> <important> <p>Stack sets with service-managed permissions don\'t currently support the use of macros in templates. (This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.) Even if you specify this capability for a stack set with service-managed permissions, if you reference a macro in your template the stack set operation will fail.</p> </important> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>The key-value pairs to associate with this stack set and the stacks created from it. CloudFormation also propagates these tags to supported resources that are created in the stacks. A maximum number of 50 tags can be specified.</p> <p>If you specify tags as part of a <code>CreateStackSet</code> action, CloudFormation checks to see if you have the required IAM permission to tag resources. If you don't, the entire <code>CreateStackSet</code> action fails with an <code>access denied</code> error, and the stack set is not created.</p>",
        }),
      ]),
    ),
    AdministrationRoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role to use to create this stack set.</p> <p>Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Prerequisites: Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p>',
        }),
      ]),
    ),
    ExecutionRoleName: Type.Optional(
      Type.Intersect([
        ExecutionRoleNameSchema,
        Type.Any({
          description:
            '<p>The name of the IAM execution role to use to create the stack set. If you do not specify an execution role, CloudFormation uses the <code>AWSCloudFormationStackSetExecutionRole</code> role for the stack set operation.</p> <p>Specify an IAM role only if you are using customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
        }),
      ]),
    ),
    PermissionModel: Type.Optional(
      Type.Intersect([
        PermissionModelsSchema,
        Type.Any({
          description:
            '<p>Describes how the IAM roles required for stack set operations are created. By default, <code>SELF-MANAGED</code> is specified.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    AutoDeployment: Type.Optional(
      Type.Intersect([
        AutoDeploymentSchema,
        Type.Any({
          description:
            'Describes whether StackSets automatically deploys to Organizations accounts that are added to the target organization or organizational unit (OU). Specify only if <code>PermissionModel</code> is <code>SERVICE_MANAGED</code>.',
        }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>To create a stack set with service-managed permissions while signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>To create a stack set with service-managed permissions while signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated admin in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul> <p>Stack sets with service-managed permissions are created in the management account, including stack sets that are created by delegated administrators.</p>',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "<p>A unique identifier for this <code>CreateStackSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create another stack set with the same name. You might retry <code>CreateStackSet</code> requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p>",
        }),
      ]),
    ),
    ManagedExecution: Type.Optional(
      Type.Intersect([
        ManagedExecutionSchema,
        Type.Any({
          description:
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStackSetInput' },
)

export type CreateStackSetInput = Static<typeof CreateStackSetInputSchema>

export const DeactivateOrganizationsAccessInputSchema = Type.Object(
  {},
  { ref: 'DeactivateOrganizationsAccessInput' },
)

export type DeactivateOrganizationsAccessInput = Static<
  typeof DeactivateOrganizationsAccessInputSchema
>

export const DeactivateTypeInputSchema = Type.Object(
  {
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The type name of the extension, in this account and Region. If you specified a type name alias when enabling the extension, use the type name alias.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ThirdPartyTypeSchema,
        Type.Any({
          description:
            '<p>The extension type.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        PrivateTypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DeactivateTypeInput' },
)

export type DeactivateTypeInput = Static<typeof DeactivateTypeInputSchema>

export const DeleteChangeSetInputSchema = Type.Object(
  {
    ChangeSetName: Type.Intersect([
      ChangeSetNameOrIdSchema,
      Type.Any({
        description:
          'The name or Amazon Resource Name (ARN) of the change set that you want to delete.',
      }),
    ]),
    StackName: Type.Optional(
      Type.Intersect([
        StackNameOrIdSchema,
        Type.Any({
          description:
            "If you specified the name of a change set to delete, specify the stack name or Amazon Resource Name (ARN) that's associated with it.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteChangeSetInput', description: 'The input for the <a>DeleteChangeSet</a> action.' },
)

export type DeleteChangeSetInput = Static<typeof DeleteChangeSetInputSchema>

export const RetainResourcesSchema = Type.Array(LogicalResourceIdSchema, { ref: 'RetainResources' })

export type RetainResources = Static<typeof RetainResourcesSchema>

export const DeleteStackInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({
        description: "The name or the unique stack ID that's associated with the stack.",
      }),
    ]),
    RetainResources: Type.Optional(
      Type.Intersect([
        RetainResourcesSchema,
        Type.Any({
          description:
            "<p>For stacks in the <code>DELETE_FAILED</code> state, a list of resource logical IDs that are associated with the resources you want to retain. During deletion, CloudFormation deletes the stack but doesn't delete the retained resources.</p> <p>Retaining resources is useful when you can't delete a resource, such as a non-empty S3 bucket, but you want to delete the stack.</p>",
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to delete the stack. CloudFormation uses the role's credentials to make calls on your behalf.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "<p>A unique identifier for this <code>DeleteStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to delete a stack with the same name. You might retry <code>DeleteStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events initiated by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'DeleteStackInput', description: 'The input for <a>DeleteStack</a> action.' },
)

export type DeleteStackInput = Static<typeof DeleteStackInputSchema>

export const RetainStacksSchema = Type.Boolean({ ref: 'RetainStacks' })

export type RetainStacks = Static<typeof RetainStacksSchema>

export const DeleteStackInstancesInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description:
          'The name or unique ID of the stack set that you want to delete stack instances for.',
      }),
    ]),
    Accounts: Type.Optional(
      Type.Intersect([
        AccountListSchema,
        Type.Any({
          description:
            '<p>[Self-managed permissions] The names of the Amazon Web Services accounts that you want to delete stack instances for.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        }),
      ]),
    ),
    DeploymentTargets: Type.Optional(
      Type.Intersect([
        DeploymentTargetsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] The Organizations accounts from which to delete stack instances.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        }),
      ]),
    ),
    Regions: Type.Intersect([
      RegionListSchema,
      Type.Any({
        description:
          'The Amazon Web Services Regions where you want to delete stack set instances.',
      }),
    ]),
    OperationPreferences: Type.Optional(
      Type.Intersect([
        StackSetOperationPreferencesSchema,
        Type.Any({
          description: 'Preferences for how CloudFormation performs this stack set operation.',
        }),
      ]),
    ),
    RetainStacks: Type.Intersect([
      RetainStacksSchema,
      Type.Any({
        description:
          '<p>Removes the stack instances from the specified stack set, but doesn\'t delete the stacks. You can\'t reassociate a retained stack or add an existing, saved stack to a new stack set.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      }),
    ]),
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "<p>The unique identifier for this stack set operation.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You can retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
        }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteStackInstancesInput' },
)

export type DeleteStackInstancesInput = Static<typeof DeleteStackInstancesInputSchema>

export const DeleteStackSetInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description:
          "The name or unique ID of the stack set that you're deleting. You can obtain this value by running <a>ListStackSets</a>.",
      }),
    ]),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteStackSetInput' },
)

export type DeleteStackSetInput = Static<typeof DeleteStackSetInputSchema>

export const DeregisterTypeInputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        PrivateTypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RegistryTypeSchema,
        Type.Any({
          description:
            '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        TypeVersionIdSchema,
        Type.Any({
          description:
            'The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.',
        }),
      ]),
    ),
  },
  { ref: 'DeregisterTypeInput' },
)

export type DeregisterTypeInput = Static<typeof DeregisterTypeInputSchema>

export const DescribeAccountLimitsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string that identifies the next page of limits that you want to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAccountLimitsInput',
    description: 'The input for the <a>DescribeAccountLimits</a> action.',
  },
)

export type DescribeAccountLimitsInput = Static<typeof DescribeAccountLimitsInputSchema>

export const DescribeChangeSetHooksInputSchema = Type.Object(
  {
    ChangeSetName: Type.Intersect([
      ChangeSetNameOrIdSchema,
      Type.Any({
        description:
          'The name or Amazon Resource Name (ARN) of the change set that you want to describe.',
      }),
    ]),
    StackName: Type.Optional(
      Type.Intersect([
        StackNameOrIdSchema,
        Type.Any({
          description:
            'If you specified the name of a change set, specify the stack name or stack ID (ARN) of the change set you want to describe.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string, provided by the <code>DescribeChangeSetHooks</code> response output, that identifies the next page of information that you want to retrieve.',
        }),
      ]),
    ),
    LogicalResourceId: Type.Optional(
      Type.Intersect([
        LogicalResourceIdSchema,
        Type.Any({
          description:
            'If specified, lists only the hooks related to the specified <code>LogicalResourceId</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeChangeSetHooksInput' },
)

export type DescribeChangeSetHooksInput = Static<typeof DescribeChangeSetHooksInputSchema>

export const DescribeChangeSetInputSchema = Type.Object(
  {
    ChangeSetName: Type.Intersect([
      ChangeSetNameOrIdSchema,
      Type.Any({
        description:
          'The name or Amazon Resource Name (ARN) of the change set that you want to describe.',
      }),
    ]),
    StackName: Type.Optional(
      Type.Intersect([
        StackNameOrIdSchema,
        Type.Any({
          description:
            'If you specified the name of a change set, specify the stack name or ID (ARN) of the change set you want to describe.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string (provided by the <a>DescribeChangeSet</a> response output) that identifies the next page of information that you want to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeChangeSetInput',
    description: 'The input for the <a>DescribeChangeSet</a> action.',
  },
)

export type DescribeChangeSetInput = Static<typeof DescribeChangeSetInputSchema>

export const DescribeOrganizationsAccessInputSchema = Type.Object(
  {
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationsAccessInput' },
)

export type DescribeOrganizationsAccessInput = Static<typeof DescribeOrganizationsAccessInputSchema>

export const DescribePublisherInputSchema = Type.Object(
  {
    PublisherId: Type.Optional(
      Type.Intersect([
        PublisherIdSchema,
        Type.Any({
          description:
            "<p>The ID of the extension publisher.</p> <p>If you don't supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p>",
        }),
      ]),
    ),
  },
  { ref: 'DescribePublisherInput' },
)

export type DescribePublisherInput = Static<typeof DescribePublisherInputSchema>

export const DescribeStackDriftDetectionStatusInputSchema = Type.Object(
  {
    StackDriftDetectionId: Type.Intersect([
      StackDriftDetectionIdSchema,
      Type.Any({
        description:
          '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of drift results CloudFormation retains for any given stack, and for how long, may vary.</p>',
      }),
    ]),
  },
  { ref: 'DescribeStackDriftDetectionStatusInput' },
)

export type DescribeStackDriftDetectionStatusInput = Static<
  typeof DescribeStackDriftDetectionStatusInputSchema
>

export const DescribeStackEventsInputSchema = Type.Object(
  {
    StackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({
          description:
            "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string that identifies the next page of events that you want to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeStackEventsInput',
    description: 'The input for <a>DescribeStackEvents</a> action.',
  },
)

export type DescribeStackEventsInput = Static<typeof DescribeStackEventsInputSchema>

export const DescribeStackInstanceInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description:
          'The name or the unique stack ID of the stack set that you want to get stack instance information for.',
      }),
    ]),
    StackInstanceAccount: Type.Intersect([
      AccountSchema,
      Type.Any({
        description:
          "The ID of an Amazon Web Services account that's associated with this stack instance.",
      }),
    ]),
    StackInstanceRegion: Type.Intersect([
      RegionSchema,
      Type.Any({ description: "The name of a Region that's associated with this stack instance." }),
    ]),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStackInstanceInput' },
)

export type DescribeStackInstanceInput = Static<typeof DescribeStackInstanceInputSchema>

export const StackResourceDriftStatusFiltersSchema = Type.Array(StackResourceDriftStatusSchema, {
  ref: 'StackResourceDriftStatusFilters',
  minItems: 1,
  maxItems: 4,
})

export type StackResourceDriftStatusFilters = Static<typeof StackResourceDriftStatusFiltersSchema>

export const DescribeStackResourceDriftsInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameOrIdSchema,
      Type.Any({ description: 'The name of the stack for which you want drift information.' }),
    ]),
    StackResourceDriftStatusFilters: Type.Optional(
      Type.Intersect([
        StackResourceDriftStatusFiltersSchema,
        Type.Any({
          description:
            "<p>The resource drift status values to use as filters for the resource drift results returned.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A string that identifies the next page of stack resource drift results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxedMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStackResourceDriftsInput' },
)

export type DescribeStackResourceDriftsInput = Static<typeof DescribeStackResourceDriftsInputSchema>

export const DescribeStackResourceInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({
        description:
          "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
      }),
    ]),
    LogicalResourceId: Type.Intersect([
      LogicalResourceIdSchema,
      Type.Any({
        description:
          '<p>The logical name of the resource as specified in the template.</p> <p>Default: There is no default value.</p>',
      }),
    ]),
  },
  {
    ref: 'DescribeStackResourceInput',
    description: 'The input for <a>DescribeStackResource</a> action.',
  },
)

export type DescribeStackResourceInput = Static<typeof DescribeStackResourceInputSchema>

export const DescribeStackResourcesInputSchema = Type.Object(
  {
    StackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({
          description:
            "<p>The name or the unique stack ID that is associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p> <p>Required: Conditional. If you don't specify <code>StackName</code>, you must specify <code>PhysicalResourceId</code>.</p>",
        }),
      ]),
    ),
    LogicalResourceId: Type.Optional(
      Type.Intersect([
        LogicalResourceIdSchema,
        Type.Any({
          description:
            '<p>The logical name of the resource as specified in the template.</p> <p>Default: There is no default value.</p>',
        }),
      ]),
    ),
    PhysicalResourceId: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdSchema,
        Type.Any({
          description:
            "<p>The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.</p> <p>For example, for an Amazon Elastic Compute Cloud (EC2) instance, <code>PhysicalResourceId</code> corresponds to the <code>InstanceId</code>. You can pass the EC2 <code>InstanceId</code> to <code>DescribeStackResources</code> to find which stack the instance belongs to and what other resources are part of the stack.</p> <p>Required: Conditional. If you don't specify <code>PhysicalResourceId</code>, you must specify <code>StackName</code>.</p> <p>Default: There is no default value.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeStackResourcesInput',
    description: 'The input for <a>DescribeStackResources</a> action.',
  },
)

export type DescribeStackResourcesInput = Static<typeof DescribeStackResourcesInputSchema>

export const DescribeStackSetInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description: 'The name or unique ID of the stack set whose description you want.',
      }),
    ]),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStackSetInput' },
)

export type DescribeStackSetInput = Static<typeof DescribeStackSetInputSchema>

export const DescribeStackSetOperationInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description: 'The name or the unique stack ID of the stack set for the stack operation.',
      }),
    ]),
    OperationId: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({ description: 'The unique ID of the stack set operation.' }),
    ]),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStackSetOperationInput' },
)

export type DescribeStackSetOperationInput = Static<typeof DescribeStackSetOperationInputSchema>

export const DescribeStacksInputSchema = Type.Object(
  {
    StackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({
          description:
            '<note> <p>If you don\'t pass a parameter to <code>StackName</code>, the API returns a response that describes all resources in the account. This requires <code>ListStacks</code> and <code>DescribeStacks</code> permissions.</p> <p>The IAM policy below can be added to IAM policies when you want to limit resource-level permissions and avoid returning a response when no parameter is sent in the request:</p> <p>{ "Version": "2012-10-17", "Statement": [{ "Effect": "Deny", "Action": "cloudformation:DescribeStacks", "NotResource": "arn:aws:cloudformation:*:*:stack/*/*" }] }</p> </note> <p>The name or the unique stack ID that\'s associated with the stack, which aren\'t always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack\'s name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string that identifies the next page of stacks that you want to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStacksInput', description: 'The input for <a>DescribeStacks</a> action.' },
)

export type DescribeStacksInput = Static<typeof DescribeStacksInputSchema>

export const DescribeTypeInputSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        RegistryTypeSchema,
        Type.Any({
          description:
            '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        TypeVersionIdSchema,
        Type.Any({
          description:
            '<p>The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>',
        }),
      ]),
    ),
    PublisherId: Type.Optional(
      Type.Intersect([
        PublisherIdSchema,
        Type.Any({
          description:
            '<p>The publisher ID of the extension publisher.</p> <p>Extensions provided by Amazon Web Services are not assigned a publisher ID.</p>',
        }),
      ]),
    ),
    PublicVersionNumber: Type.Optional(
      Type.Intersect([
        PublicVersionNumberSchema,
        Type.Any({ description: 'The version number of a public third-party extension.' }),
      ]),
    ),
  },
  { ref: 'DescribeTypeInput' },
)

export type DescribeTypeInput = Static<typeof DescribeTypeInputSchema>

export const DescribeTypeRegistrationInputSchema = Type.Object(
  {
    RegistrationToken: Type.Intersect([
      RegistrationTokenSchema,
      Type.Any({
        description:
          '<p>The identifier for this registration request.</p> <p>This registration token is generated by CloudFormation when you initiate a registration request using <a>RegisterType</a>.</p>',
      }),
    ]),
  },
  { ref: 'DescribeTypeRegistrationInput' },
)

export type DescribeTypeRegistrationInput = Static<typeof DescribeTypeRegistrationInputSchema>

export const DetectStackDriftInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameOrIdSchema,
      Type.Any({ description: 'The name of the stack for which you want to detect drift.' }),
    ]),
    LogicalResourceIds: Type.Optional(
      Type.Intersect([
        LogicalResourceIdsSchema,
        Type.Any({ description: 'The logical names of any resources you want to use as filters.' }),
      ]),
    ),
  },
  { ref: 'DetectStackDriftInput' },
)

export type DetectStackDriftInput = Static<typeof DetectStackDriftInputSchema>

export const DetectStackResourceDriftInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameOrIdSchema,
      Type.Any({ description: 'The name of the stack to which the resource belongs.' }),
    ]),
    LogicalResourceId: Type.Intersect([
      LogicalResourceIdSchema,
      Type.Any({
        description: 'The logical name of the resource for which to return drift information.',
      }),
    ]),
  },
  { ref: 'DetectStackResourceDriftInput' },
)

export type DetectStackResourceDriftInput = Static<typeof DetectStackResourceDriftInputSchema>

export const StackSetNameOrIdSchema = Type.String({
  ref: 'StackSetNameOrId',
  pattern:
    '[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?',
})

export type StackSetNameOrId = Static<typeof StackSetNameOrIdSchema>

export const DetectStackSetDriftInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameOrIdSchema,
      Type.Any({
        description: 'The name of the stack set on which to perform the drift detection operation.',
      }),
    ]),
    OperationPreferences: Type.Optional(
      Type.Intersect([
        StackSetOperationPreferencesSchema,
        Type.Any({
          description:
            '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        }),
      ]),
    ),
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({ description: ' <i>The ID of the stack set operation.</i> ' }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DetectStackSetDriftInput' },
)

export type DetectStackSetDriftInput = Static<typeof DetectStackSetDriftInputSchema>

export const EstimateTemplateCostInputSchema = Type.Object(
  {
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>Conditional: You must pass <code>TemplateBody</code> or <code>TemplateURL</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
        }),
      ]),
    ),
    TemplateURL: Type.Optional(
      Type.Intersect([
        TemplateURLSchema,
        Type.Any({
          description:
            '<p>Location of file containing the template body. The URL must point to a template that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description: 'A list of <code>Parameter</code> structures that specify input parameters.',
        }),
      ]),
    ),
  },
  {
    ref: 'EstimateTemplateCostInput',
    description: 'The input for an <a>EstimateTemplateCost</a> action.',
  },
)

export type EstimateTemplateCostInput = Static<typeof EstimateTemplateCostInputSchema>

export const ExecuteChangeSetInputSchema = Type.Object(
  {
    ChangeSetName: Type.Intersect([
      ChangeSetNameOrIdSchema,
      Type.Any({
        description:
          'The name or Amazon Resource Name (ARN) of the change set that you want use to update the specified stack.',
      }),
    ]),
    StackName: Type.Optional(
      Type.Intersect([
        StackNameOrIdSchema,
        Type.Any({
          description:
            "If you specified the name of a change set, specify the stack name or Amazon Resource Name (ARN) that's associated with the change set you want to execute.",
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "A unique identifier for this <code>ExecuteChangeSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to execute a change set to update a stack with the same name. You might retry <code>ExecuteChangeSet</code> requests to ensure that CloudFormation successfully received them.",
        }),
      ]),
    ),
    DisableRollback: Type.Optional(
      Type.Intersect([
        DisableRollbackSchema,
        Type.Any({
          description:
            '<p>Preserves the state of previously provisioned resources when an operation fails. This parameter can\'t be specified when the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation was specified.</p> <ul> <li> <p> <code>True</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>DO_NOTHING</code> for the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation.</p> </li> <li> <p> <code>False</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>ROLLBACK</code> for the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation.</p> </li> </ul> <p>Default: <code>True</code> </p>',
        }),
      ]),
    ),
    RetainExceptOnCreate: Type.Optional(
      Type.Intersect([
        RetainExceptOnCreateSchema,
        Type.Any({
          description:
            'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecuteChangeSetInput',
    description: 'The input for the <a>ExecuteChangeSet</a> action.',
  },
)

export type ExecuteChangeSetInput = Static<typeof ExecuteChangeSetInputSchema>

export const GetStackPolicyInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({
        description:
          "The name or unique stack ID that's associated with the stack whose policy you want to get.",
      }),
    ]),
  },
  { ref: 'GetStackPolicyInput', description: 'The input for the <a>GetStackPolicy</a> action.' },
)

export type GetStackPolicyInput = Static<typeof GetStackPolicyInputSchema>

export const GetTemplateInputSchema = Type.Object(
  {
    StackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({
          description:
            "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
        }),
      ]),
    ),
    ChangeSetName: Type.Optional(
      Type.Intersect([
        ChangeSetNameOrIdSchema,
        Type.Any({
          description:
            'The name or Amazon Resource Name (ARN) of a change set for which CloudFormation returns the associated template. If you specify a name, you must also specify the <code>StackName</code>.',
        }),
      ]),
    ),
    TemplateStage: Type.Optional(
      Type.Intersect([
        TemplateStageSchema,
        Type.Any({
          description:
            "<p>For templates that include transforms, the stage of the template that CloudFormation returns. To get the user-submitted template, specify <code>Original</code>. To get the template after CloudFormation has processed all transforms, specify <code>Processed</code>.</p> <p>If the template doesn't include transforms, <code>Original</code> and <code>Processed</code> return the same template. By default, CloudFormation specifies <code>Processed</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'GetTemplateInput', description: 'The input for a <a>GetTemplate</a> action.' },
)

export type GetTemplateInput = Static<typeof GetTemplateInputSchema>

export const TemplateSummaryConfigSchema = Type.Object(
  {
    TreatUnrecognizedResourceTypesAsWarnings: Type.Optional(
      Type.Intersect([
        TreatUnrecognizedResourceTypesAsWarningsSchema,
        Type.Any({
          description:
            'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateSummaryConfig',
    description: 'Options for the <code>GetTemplateSummary</code> API action.',
  },
)

export type TemplateSummaryConfig = Static<typeof TemplateSummaryConfigSchema>

export const GetTemplateSummaryInputSchema = Type.Object(
  {
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information about templates, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
        }),
      ]),
    ),
    TemplateURL: Type.Optional(
      Type.Intersect([
        TemplateURLSchema,
        Type.Any({
          description:
            '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information about templates, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
        }),
      ]),
    ),
    StackName: Type.Optional(
      Type.Intersect([
        StackNameOrIdSchema,
        Type.Any({
          description:
            "<p>The name or the stack ID that's associated with the stack, which aren't always interchangeable. For running stacks, you can specify either the stack's name or its unique stack ID. For deleted stack, you must specify the unique stack ID.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>",
        }),
      ]),
    ),
    StackSetName: Type.Optional(
      Type.Intersect([
        StackSetNameOrIdSchema,
        Type.Any({
          description:
            '<p>The name or unique ID of the stack set from which the stack was created.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
        }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
    TemplateSummaryConfig: Type.Optional(
      Type.Intersect([
        TemplateSummaryConfigSchema,
        Type.Any({
          description: 'Specifies options for the <code>GetTemplateSummary</code> API action.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetTemplateSummaryInput',
    description: 'The input for the <a>GetTemplateSummary</a> action.',
  },
)

export type GetTemplateSummaryInput = Static<typeof GetTemplateSummaryInputSchema>

export const HandlerErrorCodeSchema = Type.Union(
  [
    Type.Literal('NotUpdatable'),
    Type.Literal('InvalidRequest'),
    Type.Literal('AccessDenied'),
    Type.Literal('InvalidCredentials'),
    Type.Literal('AlreadyExists'),
    Type.Literal('NotFound'),
    Type.Literal('ResourceConflict'),
    Type.Literal('Throttling'),
    Type.Literal('ServiceLimitExceeded'),
    Type.Literal('NotStabilized'),
    Type.Literal('GeneralServiceException'),
    Type.Literal('ServiceInternalError'),
    Type.Literal('NetworkFailure'),
    Type.Literal('InternalFailure'),
    Type.Literal('InvalidTypeConfiguration'),
    Type.Literal('HandlerInternalFailure'),
    Type.Literal('NonCompliant'),
    Type.Literal('Unknown'),
    Type.Literal('UnsupportedTarget'),
  ],
  { ref: 'HandlerErrorCode' },
)

export type HandlerErrorCode = Static<typeof HandlerErrorCodeSchema>

export const StackIdListSchema = Type.Array(StackIdSchema, { ref: 'StackIdList' })

export type StackIdList = Static<typeof StackIdListSchema>

export const StackIdsUrlSchema = Type.String({
  ref: 'StackIdsUrl',
  pattern: '(s3://|http(s?)://).+',
  minLength: 1,
  maxLength: 5120,
})

export type StackIdsUrl = Static<typeof StackIdsUrlSchema>

export const ImportStacksToStackSetInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameOrIdSchema,
      Type.Any({
        description:
          'The name of the stack set. The name must be unique in the Region where you create your stack set.',
      }),
    ]),
    StackIds: Type.Optional(
      Type.Intersect([
        StackIdListSchema,
        Type.Any({
          description:
            '<p>The IDs of the stacks you are importing into a stack set. You import up to 10 stacks per stack set at a time.</p> <p>Specify either <code>StackIds</code> or <code>StackIdsUrl</code>.</p>',
        }),
      ]),
    ),
    StackIdsUrl: Type.Optional(
      Type.Intersect([
        StackIdsUrlSchema,
        Type.Any({
          description:
            '<p>The Amazon S3 URL which contains list of stack ids to be inputted.</p> <p>Specify either <code>StackIds</code> or <code>StackIdsUrl</code>.</p>',
        }),
      ]),
    ),
    OrganizationalUnitIds: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdListSchema,
        Type.Any({
          description:
            "The list of OU ID's to which the stacks being imported has to be mapped as deployment target.",
        }),
      ]),
    ),
    OperationPreferences: Type.Optional(
      Type.Intersect([
        StackSetOperationPreferencesSchema,
        Type.Any({
          description:
            '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        }),
      ]),
    ),
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description: 'A unique, user defined, identifier for the stack set operation.',
        }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>For service managed stack sets, specify <code>DELEGATED_ADMIN</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ImportStacksToStackSetInput' },
)

export type ImportStacksToStackSetInput = Static<typeof ImportStacksToStackSetInputSchema>

export const ListChangeSetsInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameOrIdSchema,
      Type.Any({
        description:
          'The name or the Amazon Resource Name (ARN) of the stack for which you want to list change sets.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string (provided by the <a>ListChangeSets</a> response output) that identifies the next page of change sets that you want to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListChangeSetsInput', description: 'The input for the <a>ListChangeSets</a> action.' },
)

export type ListChangeSetsInput = Static<typeof ListChangeSetsInputSchema>

export const ListExportsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string (provided by the <a>ListExports</a> response output) that identifies the next page of exported output values that you asked to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'ListExportsInput' },
)

export type ListExportsInput = Static<typeof ListExportsInputSchema>

export const ListImportsInputSchema = Type.Object(
  {
    ExportName: Type.Intersect([
      ExportNameSchema,
      Type.Any({
        description:
          'The name of the exported output value. CloudFormation returns the stack names that are importing this value.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string (provided by the <a>ListImports</a> response output) that identifies the next page of stacks that are importing the specified exported output value.',
        }),
      ]),
    ),
  },
  { ref: 'ListImportsInput' },
)

export type ListImportsInput = Static<typeof ListImportsInputSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListStackInstanceResourceDriftsInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameOrIdSchema,
      Type.Any({
        description:
          'The name or unique ID of the stack set that you want to list drifted resources for.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
    StackInstanceResourceDriftStatuses: Type.Optional(
      Type.Intersect([
        StackResourceDriftStatusFiltersSchema,
        Type.Any({
          description:
            "<p>The resource drift status of the stack instance. </p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
        }),
      ]),
    ),
    StackInstanceAccount: Type.Intersect([
      AccountSchema,
      Type.Any({
        description:
          'The name of the Amazon Web Services account that you want to list resource drifts for.',
      }),
    ]),
    StackInstanceRegion: Type.Intersect([
      RegionSchema,
      Type.Any({ description: 'The name of the Region where you want to list resource drifts.' }),
    ]),
    OperationId: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({ description: 'The unique ID of the drift operation.' }),
    ]),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListStackInstanceResourceDriftsInput' },
)

export type ListStackInstanceResourceDriftsInput = Static<
  typeof ListStackInstanceResourceDriftsInputSchema
>

export const StackInstanceFiltersSchema = Type.Array(StackInstanceFilterSchema, {
  ref: 'StackInstanceFilters',
  maxItems: 3,
})

export type StackInstanceFilters = Static<typeof StackInstanceFiltersSchema>

export const ListStackInstancesInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description:
          'The name or unique ID of the stack set that you want to list stack instances for.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the previous request didn't return all the remaining results, the response's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        StackInstanceFiltersSchema,
        Type.Any({ description: 'The filter to apply to stack instances' }),
      ]),
    ),
    StackInstanceAccount: Type.Optional(
      Type.Intersect([
        AccountSchema,
        Type.Any({
          description:
            'The name of the Amazon Web Services account that you want to list stack instances for.',
        }),
      ]),
    ),
    StackInstanceRegion: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({ description: 'The name of the Region where you want to list stack instances.' }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListStackInstancesInput' },
)

export type ListStackInstancesInput = Static<typeof ListStackInstancesInputSchema>

export const ListStackResourcesInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({
        description:
          "<p>The name or the unique stack ID that is associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string that identifies the next page of stack resources that you want to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListStackResourcesInput',
    description: 'The input for the <a>ListStackResource</a> action.',
  },
)

export type ListStackResourcesInput = Static<typeof ListStackResourcesInputSchema>

export const OperationResultFiltersSchema = Type.Array(OperationResultFilterSchema, {
  ref: 'OperationResultFilters',
  maxItems: 1,
})

export type OperationResultFilters = Static<typeof OperationResultFiltersSchema>

export const ListStackSetOperationResultsInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description:
          'The name or unique ID of the stack set that you want to get operation results for.',
      }),
    ]),
    OperationId: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({ description: 'The ID of the stack set operation.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the previous request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSetOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        OperationResultFiltersSchema,
        Type.Any({ description: 'The filter to apply to operation results.' }),
      ]),
    ),
  },
  { ref: 'ListStackSetOperationResultsInput' },
)

export type ListStackSetOperationResultsInput = Static<
  typeof ListStackSetOperationResultsInputSchema
>

export const ListStackSetOperationsInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description:
          'The name or unique ID of the stack set that you want to get operation summaries for.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSetOperations</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListStackSetOperationsInput' },
)

export type ListStackSetOperationsInput = Static<typeof ListStackSetOperationsInputSchema>

export const ListStackSetsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSets</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StackSetStatusSchema,
        Type.Any({
          description:
            'The status of the stack sets that you want to get summary information about.',
        }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListStackSetsInput' },
)

export type ListStackSetsInput = Static<typeof ListStackSetsInputSchema>

export const StackStatusFilterSchema = Type.Array(StackStatusSchema, { ref: 'StackStatusFilter' })

export type StackStatusFilter = Static<typeof StackStatusFilterSchema>

export const ListStacksInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string that identifies the next page of stacks that you want to retrieve.',
        }),
      ]),
    ),
    StackStatusFilter: Type.Optional(
      Type.Intersect([
        StackStatusFilterSchema,
        Type.Any({
          description:
            'Stack status to use as a filter. Specify one or more stack status codes to list only stacks with the specified status codes. For a complete list of stack status codes, see the <code>StackStatus</code> parameter of the <a>Stack</a> data type.',
        }),
      ]),
    ),
  },
  { ref: 'ListStacksInput', description: 'The input for <a>ListStacks</a> action.' },
)

export type ListStacksInput = Static<typeof ListStacksInputSchema>

export const ListTypeRegistrationsInputSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        RegistryTypeSchema,
        Type.Any({
          description:
            '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    TypeArn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    RegistrationStatusFilter: Type.Optional(
      Type.Intersect([
        RegistrationStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the extension registration request.</p> <p>The default is <code>IN_PROGRESS</code>.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListTypeRegistrationsInput' },
)

export type ListTypeRegistrationsInput = Static<typeof ListTypeRegistrationsInputSchema>

export const ListTypeVersionsInputSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        RegistryTypeSchema,
        Type.Any({
          description:
            '<p>The kind of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
      ]),
    ),
    DeprecatedStatus: Type.Optional(
      Type.Intersect([
        DeprecatedStatusSchema,
        Type.Any({
          description:
            '<p>The deprecation status of the extension versions that you want to get summary information about.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension version is registered and can be used in CloudFormation operations, dependent on its provisioning behavior and visibility scope.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension version has been deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul> <p>The default is <code>LIVE</code>.</p>',
        }),
      ]),
    ),
    PublisherId: Type.Optional(
      Type.Intersect([
        PublisherIdSchema,
        Type.Any({
          description:
            "<p>The publisher ID of the extension publisher.</p> <p>Extensions published by Amazon aren't assigned a publisher ID.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListTypeVersionsInput' },
)

export type ListTypeVersionsInput = Static<typeof ListTypeVersionsInputSchema>

export const TypeFiltersSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Intersect([
        CategorySchema,
        Type.Any({
          description:
            '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
        }),
      ]),
    ),
    PublisherId: Type.Optional(
      Type.Intersect([
        PublisherIdSchema,
        Type.Any({
          description:
            "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
        }),
      ]),
    ),
    TypeNamePrefix: Type.Optional(
      Type.Intersect([
        TypeNamePrefixSchema,
        Type.Any({ description: 'A prefix to use as a filter for results.' }),
      ]),
    ),
  },
  {
    ref: 'TypeFilters',
    description: 'Filter criteria to use in determining which extensions to return.',
  },
)

export type TypeFilters = Static<typeof TypeFiltersSchema>

export const ListTypesInputSchema = Type.Object(
  {
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilitySchema,
        Type.Any({
          description:
            '<p>The scope at which the extensions are visible and usable in CloudFormation operations.</p> <p>Valid values include:</p> <ul> <li> <p> <code>PRIVATE</code>: Extensions that are visible and usable within this account and Region. This includes:</p> <ul> <li> <p>Private extensions you have registered in this account and Region.</p> </li> <li> <p>Public extensions that you have activated in this account and Region.</p> </li> </ul> </li> <li> <p> <code>PUBLIC</code>: Extensions that are publicly visible and available to be activated within any Amazon Web Services account. This includes extensions from Amazon Web Services, in addition to third-party publishers.</p> </li> </ul> <p>The default is <code>PRIVATE</code>.</p>',
        }),
      ]),
    ),
    ProvisioningType: Type.Optional(
      Type.Intersect([
        ProvisioningTypeSchema,
        Type.Any({
          description:
            "<p>For resource types, the provisioning behavior of the resource type. CloudFormation determines the provisioning type during registration, based on the types of handlers in the schema handler package submitted.</p> <p>Valid values include:</p> <ul> <li> <p> <code>FULLY_MUTABLE</code>: The resource type includes an update handler to process updates to the type during stack update operations.</p> </li> <li> <p> <code>IMMUTABLE</code>: The resource type doesn't include an update handler, so the type can't be updated and must instead be replaced during stack update operations.</p> </li> <li> <p> <code>NON_PROVISIONABLE</code>: The resource type doesn't include create, read, and delete handlers, and therefore can't actually be provisioned.</p> </li> </ul> <p>The default is <code>FULLY_MUTABLE</code>.</p>",
        }),
      ]),
    ),
    DeprecatedStatus: Type.Optional(
      Type.Intersect([
        DeprecatedStatusSchema,
        Type.Any({
          description:
            '<p>The deprecation status of the extension that you want to get summary information about.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension is registered for use in CloudFormation operations.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension has been deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([RegistryTypeSchema, Type.Any({ description: 'The type of extension.' })]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        TypeFiltersSchema,
        Type.Any({
          description:
            '<p>Filter criteria to use in determining which extensions to return.</p> <p>Filters must be compatible with <code>Visibility</code> to return valid results. For example, specifying <code>AWS_TYPES</code> for <code>Category</code> and <code>PRIVATE</code> for <code>Visibility</code> returns an empty list of types, but specifying <code>PUBLIC</code> for <code>Visibility</code> returns the desired list.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ListTypesInput' },
)

export type ListTypesInput = Static<typeof ListTypesInputSchema>

export const OperationStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
  ],
  { ref: 'OperationStatus' },
)

export type OperationStatus = Static<typeof OperationStatusSchema>

export const PublishTypeInputSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ThirdPartyTypeSchema,
        Type.Any({
          description:
            '<p>The type of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        PrivateTypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
      ]),
    ),
    PublicVersionNumber: Type.Optional(
      Type.Intersect([
        PublicVersionNumberSchema,
        Type.Any({
          description:
            '<p>The version number to assign to this version of the extension.</p> <p>Use the following format, and adhere to semantic versioning when assigning a version number to your extension:</p> <p> <code>MAJOR.MINOR.PATCH</code> </p> <p>For more information, see <a href="https://semver.org/">Semantic Versioning 2.0.0</a>.</p> <p>If you don\'t specify a version number, CloudFormation increments the version number by one minor version release.</p> <p>You cannot specify a version number the first time you publish a type. CloudFormation automatically sets the first version number to be <code>1.0.0</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PublishTypeInput' },
)

export type PublishTypeInput = Static<typeof PublishTypeInputSchema>

export const StatusMessageSchema = Type.String({ ref: 'StatusMessage', maxLength: 1024 })

export type StatusMessage = Static<typeof StatusMessageSchema>

export const ResourceModelSchema = Type.String({
  ref: 'ResourceModel',
  minLength: 1,
  maxLength: 16384,
})

export type ResourceModel = Static<typeof ResourceModelSchema>

export const RecordHandlerProgressInputSchema = Type.Object(
  {
    BearerToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
      }),
    ]),
    OperationStatus: Type.Intersect([
      OperationStatusSchema,
      Type.Any({
        description:
          'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
      }),
    ]),
    CurrentOperationStatus: Type.Optional(
      Type.Intersect([
        OperationStatusSchema,
        Type.Any({
          description:
            'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        HandlerErrorCodeSchema,
        Type.Any({
          description:
            'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        }),
      ]),
    ),
    ResourceModel: Type.Optional(
      Type.Intersect([
        ResourceModelSchema,
        Type.Any({
          description:
            'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        }),
      ]),
    ),
  },
  { ref: 'RecordHandlerProgressInput' },
)

export type RecordHandlerProgressInput = Static<typeof RecordHandlerProgressInputSchema>

export const RegisterPublisherInputSchema = Type.Object(
  {
    AcceptTermsAndConditions: Type.Optional(
      Type.Intersect([
        AcceptTermsAndConditionsSchema,
        Type.Any({
          description:
            '<p>Whether you accept the <a href="https://cloudformation-registry-documents.s3.amazonaws.com/Terms_and_Conditions_for_AWS_CloudFormation_Registry_Publishers.pdf">Terms and Conditions</a> for publishing extensions in the CloudFormation registry. You must accept the terms and conditions in order to register to publish public extensions to the CloudFormation registry.</p> <p>The default is <code>false</code>.</p>',
        }),
      ]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({
          description:
            '<p>If you are using a Bitbucket or GitHub account for identity verification, the Amazon Resource Name (ARN) for your connection to that account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'RegisterPublisherInput' },
)

export type RegisterPublisherInput = Static<typeof RegisterPublisherInputSchema>

export const S3UrlSchema = Type.String({ ref: 'S3Url', minLength: 1, maxLength: 4096 })

export type S3Url = Static<typeof S3UrlSchema>

export const RequestTokenSchema = Type.String({
  ref: 'RequestToken',
  pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export type RequestToken = Static<typeof RequestTokenSchema>

export const RegisterTypeInputSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([RegistryTypeSchema, Type.Any({ description: 'The kind of extension.' })]),
    ),
    TypeName: Type.Intersect([
      TypeNameSchema,
      Type.Any({
        description:
          "<p>The name of the extension being registered.</p> <p>We suggest that extension names adhere to the following patterns:</p> <ul> <li> <p>For resource types, <i>company_or_organization</i>::<i>service</i>::<i>type</i>.</p> </li> <li> <p>For modules, <i>company_or_organization</i>::<i>service</i>::<i>type</i>::MODULE.</p> </li> <li> <p>For hooks, <i>MyCompany</i>::<i>Testing</i>::<i>MyTestHook</i>.</p> </li> </ul> <note> <p>The following organization namespaces are reserved and can't be used in your extension names:</p> <ul> <li> <p> <code>Alexa</code> </p> </li> <li> <p> <code>AMZN</code> </p> </li> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>AWS</code> </p> </li> <li> <p> <code>Custom</code> </p> </li> <li> <p> <code>Dev</code> </p> </li> </ul> </note>",
      }),
    ]),
    SchemaHandlerPackage: Type.Intersect([
      S3UrlSchema,
      Type.Any({
        description:
          '<p>A URL to the S3 bucket containing the extension project package that contains the necessary files for the extension you want to register.</p> <p>For information about generating a schema handler package for the extension you want to register, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-cli-submit.html">submit</a> in the <i>CloudFormation CLI User Guide</i>.</p> <note> <p>The user registering the extension must be able to access the package in the S3 bucket. That\'s, the user needs to have <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html">GetObject</a> permissions for the schema handler package. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazons3.html">Actions, Resources, and Condition Keys for Amazon S3</a> in the <i>Identity and Access Management User Guide</i>.</p> </note>',
      }),
    ]),
    LoggingConfig: Type.Optional(
      Type.Intersect([
        LoggingConfigSchema,
        Type.Any({ description: 'Specifies logging configuration information for an extension.' }),
      ]),
    ),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role for CloudFormation to assume when invoking the extension.</p> <p>For CloudFormation to assume the specified execution role, the role must contain a trust relationship with the CloudFormation service principle (<code>resources.cloudformation.amazonaws.com</code>). For more information about adding trust relationships, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-managingrole-editing-console.html#roles-managingrole_edit-trust-policy">Modifying a role trust policy</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>If your extension calls Amazon Web Services APIs in any of its handlers, you must create an <i> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM execution role</a> </i> that includes the necessary permissions to call those Amazon Web Services APIs, and provision that execution role in your account. When CloudFormation needs to invoke the resource type handler, CloudFormation assumes this execution role to create a temporary session token, which it then passes to the resource type handler, thereby supplying your resource type with the appropriate credentials.</p>',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        RequestTokenSchema,
        Type.Any({
          description:
            'A unique identifier that acts as an idempotency key for this registration request. Specifying a client request token prevents CloudFormation from generating more than one version of an extension from the same registration request, even if the request is submitted multiple times.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterTypeInput' },
)

export type RegisterTypeInput = Static<typeof RegisterTypeInputSchema>

export const ResourceSignalStatusSchema = Type.Union(
  [Type.Literal('SUCCESS'), Type.Literal('FAILURE')],
  { ref: 'ResourceSignalStatus' },
)

export type ResourceSignalStatus = Static<typeof ResourceSignalStatusSchema>

export const ResourceSignalUniqueIdSchema = Type.String({
  ref: 'ResourceSignalUniqueId',
  minLength: 1,
  maxLength: 64,
})

export type ResourceSignalUniqueId = Static<typeof ResourceSignalUniqueIdSchema>

export const RollbackStackInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameOrIdSchema,
      Type.Any({ description: "The name that's associated with the stack." }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an Identity and Access Management role that CloudFormation assumes to rollback the stack.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description: 'A unique identifier for this <code>RollbackStack</code> request.',
        }),
      ]),
    ),
    RetainExceptOnCreate: Type.Optional(
      Type.Intersect([
        RetainExceptOnCreateSchema,
        Type.Any({
          description:
            'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
        }),
      ]),
    ),
  },
  { ref: 'RollbackStackInput' },
)

export type RollbackStackInput = Static<typeof RollbackStackInputSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '[\\s\\S]+',
  minLength: 3,
  maxLength: 63,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const SetStackPolicyInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({
        description: 'The name or unique stack ID that you want to associate a policy with.',
      }),
    ]),
    StackPolicyBody: Type.Optional(
      Type.Intersect([
        StackPolicyBodySchema,
        Type.Any({
          description:
            'Structure containing the stack policy body. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent updates to stack resources</a> in the CloudFormation User Guide. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
        }),
      ]),
    ),
    StackPolicyURL: Type.Optional(
      Type.Intersect([
        StackPolicyURLSchema,
        Type.Any({
          description:
            'Location of a file containing the stack policy. The URL must point to a policy (maximum size: 16 KB) located in an Amazon S3 bucket in the same Amazon Web Services Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
        }),
      ]),
    ),
  },
  { ref: 'SetStackPolicyInput', description: 'The input for the <a>SetStackPolicy</a> action.' },
)

export type SetStackPolicyInput = Static<typeof SetStackPolicyInputSchema>

export const SetTypeConfigurationInputSchema = Type.Object(
  {
    TypeArn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p> <p>Do not include the extension versions suffix at the end of the ARN. You can set the configuration for an extension, but not for a specific extension version.</p>',
        }),
      ]),
    ),
    Configuration: Type.Intersect([
      TypeConfigurationSchema,
      Type.Any({
        description:
          '<p>The configuration data for the extension, in this account and Region.</p> <p>The configuration data must be formatted as JSON, and validate against the schema returned in the <code>ConfigurationSchema</code> response element of <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-model.html#resource-type-howto-configuration">Defining account-level configuration data for an extension</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
      }),
    ]),
    ConfigurationAlias: Type.Optional(
      Type.Intersect([
        TypeConfigurationAliasSchema,
        Type.Any({
          description:
            '<p>An alias by which to refer to this extension configuration data.</p> <p>Conditional: Specifying a configuration alias is required when setting a configuration for a resource type extension.</p>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ThirdPartyTypeSchema,
        Type.Any({
          description:
            '<p>The type of extension.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'SetTypeConfigurationInput' },
)

export type SetTypeConfigurationInput = Static<typeof SetTypeConfigurationInputSchema>

export const SetTypeDefaultVersionInputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        PrivateTypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RegistryTypeSchema,
        Type.Any({
          description:
            '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        TypeVersionIdSchema,
        Type.Any({
          description:
            'The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.',
        }),
      ]),
    ),
  },
  { ref: 'SetTypeDefaultVersionInput' },
)

export type SetTypeDefaultVersionInput = Static<typeof SetTypeDefaultVersionInputSchema>

export const SignalResourceInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameOrIdSchema,
      Type.Any({
        description:
          'The stack name or unique stack ID that includes the resource that you want to signal.',
      }),
    ]),
    LogicalResourceId: Type.Intersect([
      LogicalResourceIdSchema,
      Type.Any({
        description:
          'The logical ID of the resource that you want to signal. The logical ID is the name of the resource that given in the template.',
      }),
    ]),
    UniqueId: Type.Intersect([
      ResourceSignalUniqueIdSchema,
      Type.Any({
        description:
          'A unique ID of the signal. When you signal Amazon EC2 instances or Auto Scaling groups, specify the instance ID that you are signaling as the unique ID. If you send multiple signals to a single resource (such as signaling a wait condition), each signal requires a different unique ID.',
      }),
    ]),
    Status: Type.Intersect([
      ResourceSignalStatusSchema,
      Type.Any({
        description:
          'The status of the signal, which is either success or failure. A failure signal causes CloudFormation to immediately fail the stack creation or update.',
      }),
    ]),
  },
  { ref: 'SignalResourceInput', description: 'The input for the <a>SignalResource</a> action.' },
)

export type SignalResourceInput = Static<typeof SignalResourceInputSchema>

export const StackPolicyDuringUpdateBodySchema = Type.String({
  ref: 'StackPolicyDuringUpdateBody',
  minLength: 1,
  maxLength: 16384,
})

export type StackPolicyDuringUpdateBody = Static<typeof StackPolicyDuringUpdateBodySchema>

export const StackPolicyDuringUpdateURLSchema = Type.String({
  ref: 'StackPolicyDuringUpdateURL',
  minLength: 1,
  maxLength: 1350,
})

export type StackPolicyDuringUpdateURL = Static<typeof StackPolicyDuringUpdateURLSchema>

export const StopStackSetOperationInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({
        description:
          'The name or unique ID of the stack set that you want to stop the operation for.',
      }),
    ]),
    OperationId: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({ description: 'The ID of the stack operation.' }),
    ]),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StopStackSetOperationInput' },
)

export type StopStackSetOperationInput = Static<typeof StopStackSetOperationInputSchema>

export const TestTypeInputSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        TypeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ThirdPartyTypeSchema,
        Type.Any({
          description:
            '<p>The type of the extension to test.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            '<p>The name of the extension to test.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        TypeVersionIdSchema,
        Type.Any({
          description:
            "<p>The version of the extension to test.</p> <p>You can specify the version id with either <code>Arn</code>, or with <code>TypeName</code> and <code>Type</code>.</p> <p>If you don't specify a version, CloudFormation uses the default version of the extension in this account and Region for testing.</p>",
        }),
      ]),
    ),
    LogDeliveryBucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({
          description:
            '<p>The S3 bucket to which CloudFormation delivers the contract test execution logs.</p> <p>CloudFormation delivers the logs by the time contract testing has completed and the extension has been assigned a test type status of <code>PASSED</code> or <code>FAILED</code>.</p> <p>The user calling <code>TestType</code> must be able to access items in the specified S3 bucket. Specifically, the user needs the following permissions:</p> <ul> <li> <p> <code>GetObject</code> </p> </li> <li> <p> <code>PutObject</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazons3.html">Actions, Resources, and Condition Keys for Amazon S3</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'TestTypeInput' },
)

export type TestTypeInput = Static<typeof TestTypeInputSchema>

export const UpdateStackInputSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StackNameSchema,
      Type.Any({ description: 'The name or unique stack ID of the stack to update.' }),
    ]),
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
        }),
      ]),
    ),
    TemplateURL: Type.Optional(
      Type.Intersect([
        TemplateURLSchema,
        Type.Any({
          description:
            '<p>Location of file containing the template body. The URL must point to a template that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
        }),
      ]),
    ),
    UsePreviousTemplate: Type.Optional(
      Type.Intersect([
        UsePreviousTemplateSchema,
        Type.Any({
          description:
            '<p>Reuse the existing template that is associated with the stack that you are updating.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
        }),
      ]),
    ),
    StackPolicyDuringUpdateBody: Type.Optional(
      Type.Intersect([
        StackPolicyDuringUpdateBodySchema,
        Type.Any({
          description:
            "<p>Structure containing the temporary overriding stack policy body. You can specify either the <code>StackPolicyDuringUpdateBody</code> or the <code>StackPolicyDuringUpdateURL</code> parameter, but not both.</p> <p>If you want to update protected resources, specify a temporary overriding stack policy during this update. If you don't specify a stack policy, the current policy that is associated with the stack will be used.</p>",
        }),
      ]),
    ),
    StackPolicyDuringUpdateURL: Type.Optional(
      Type.Intersect([
        StackPolicyDuringUpdateURLSchema,
        Type.Any({
          description:
            "<p>Location of a file containing the temporary overriding stack policy. The URL must point to a policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyDuringUpdateBody</code> or the <code>StackPolicyDuringUpdateURL</code> parameter, but not both.</p> <p>If you want to update protected resources, specify a temporary overriding stack policy during this update. If you don't specify a stack policy, the current policy that is associated with the stack will be used.</p>",
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'A list of <code>Parameter</code> structures that specify input parameters for the stack. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
        }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilitiesSchema,
        Type.Any({
          description:
            '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to update the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we suggest that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually updating the stack. If your stack template contains one or more macros, and you choose to update a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <p>If you want to update a stack from a stack template that contains macros <i>and</i> nested stacks, you must update the stack directly from the template using this capability.</p> <important> <p>You should only update stacks directly from a stack template that contains macros if you know what processing the macro performs.</p> <p>Each macro relies on an underlying Lambda service function for processing stack templates. Be aware that the Lambda function owner can update the function operation without CloudFormation being notified.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    ResourceTypes: Type.Optional(
      Type.Intersect([
        ResourceTypesSchema,
        Type.Any({
          description:
            '<p>The template resource types that you have permissions to work with for this update stack action, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>.</p> <p>If the list of resource types doesn\'t include a resource that you\'re updating, the stack update fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for CloudFormation-specific condition keys in IAM policies. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling Access with Identity and Access Management</a>.</p>',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to update the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least privilege.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that is generated from your user credentials.</p>",
        }),
      ]),
    ),
    RollbackConfiguration: Type.Optional(
      Type.Intersect([
        RollbackConfigurationSchema,
        Type.Any({
          description:
            'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
        }),
      ]),
    ),
    StackPolicyBody: Type.Optional(
      Type.Intersect([
        StackPolicyBodySchema,
        Type.Any({
          description:
            "<p>Structure containing a new stack policy body. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.</p> <p>You might update the stack policy, for example, in order to protect a new resource that you created during a stack update. If you don't specify a stack policy, the current policy that is associated with the stack is unchanged.</p>",
        }),
      ]),
    ),
    StackPolicyURL: Type.Optional(
      Type.Intersect([
        StackPolicyURLSchema,
        Type.Any({
          description:
            "<p>Location of a file containing the updated stack policy. The URL must point to a policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.</p> <p>You might update the stack policy, for example, in order to protect a new resource that you created during a stack update. If you don't specify a stack policy, the current policy that is associated with the stack is unchanged.</p>",
        }),
      ]),
    ),
    NotificationARNs: Type.Optional(
      Type.Intersect([
        NotificationARNsSchema,
        Type.Any({
          description:
            'Amazon Simple Notification Service topic Amazon Resource Names (ARNs) that CloudFormation associates with the stack. Specify an empty list to remove all notification topics.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>Key-value pairs to associate with this stack. CloudFormation also propagates these tags to supported resources in the stack. You can specify a maximum number of 50 tags.</p> <p>If you don't specify this parameter, CloudFormation doesn't modify the stack's tags. If you specify an empty value, CloudFormation removes all associated tags.</p>",
        }),
      ]),
    ),
    DisableRollback: Type.Optional(
      Type.Intersect([
        DisableRollbackSchema,
        Type.Any({
          description:
            '<p>Preserve the state of previously provisioned resources when an operation fails.</p> <p>Default: <code>False</code> </p>',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "<p>A unique identifier for this <code>UpdateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to update a stack with the same name. You might retry <code>UpdateStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events triggered by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
        }),
      ]),
    ),
    RetainExceptOnCreate: Type.Optional(
      Type.Intersect([
        RetainExceptOnCreateSchema,
        Type.Any({
          description:
            'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStackInput', description: 'The input for an <a>UpdateStack</a> action.' },
)

export type UpdateStackInput = Static<typeof UpdateStackInputSchema>

export const UpdateStackInstancesInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameOrIdSchema,
      Type.Any({
        description: 'The name or unique ID of the stack set associated with the stack instances.',
      }),
    ]),
    Accounts: Type.Optional(
      Type.Intersect([
        AccountListSchema,
        Type.Any({
          description:
            '<p>[Self-managed permissions] The names of one or more Amazon Web Services accounts for which you want to update parameter values for stack instances. The overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        }),
      ]),
    ),
    DeploymentTargets: Type.Optional(
      Type.Intersect([
        DeploymentTargetsSchema,
        Type.Any({
          description:
            "<p>[Service-managed permissions] The Organizations accounts for which you want to update parameter values for stack instances. If your update targets OUs, the overridden parameter values only apply to the accounts that are currently in the target OUs and their child OUs. Accounts added to the target OUs and their child OUs in the future won't use the overridden values.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>",
        }),
      ]),
    ),
    Regions: Type.Intersect([
      RegionListSchema,
      Type.Any({
        description:
          'The names of one or more Amazon Web Services Regions in which you want to update parameter values for stack instances. The overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions.',
      }),
    ]),
    ParameterOverrides: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            "<p>A list of input parameters whose values you want to update for the specified stack instances.</p> <p>Any overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions. When specifying parameters and their values, be aware of how CloudFormation sets parameter values during stack instance update operations:</p> <ul> <li> <p>To override the current value for a parameter, include the parameter and specify its value.</p> </li> <li> <p>To leave an overridden parameter set to its present value, include the parameter and specify <code>UsePreviousValue</code> as <code>true</code>. (You can't specify both a value and set <code>UsePreviousValue</code> to <code>true</code>.)</p> </li> <li> <p>To set an overridden parameter back to the value specified in the stack set, specify a parameter list but don't include the parameter in the list.</p> </li> <li> <p>To leave all parameters set to their present values, don't specify this property at all.</p> </li> </ul> <p>During stack set updates, any parameter values overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only override the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <code>UpdateStackSet</code> to update the stack set template. If you add a parameter to a template, before you can override the parameter value specified in the stack set you must first use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update all stack instances with the updated template and parameter value specified in the stack set. Once a stack instance has been updated with the new parameter, you can then override the parameter value using <code>UpdateStackInstances</code>.</p>",
        }),
      ]),
    ),
    OperationPreferences: Type.Optional(
      Type.Intersect([
        StackSetOperationPreferencesSchema,
        Type.Any({
          description: 'Preferences for how CloudFormation performs this stack set operation.',
        }),
      ]),
    ),
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "<p>The unique identifier for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p>",
        }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStackInstancesInput' },
)

export type UpdateStackInstancesInput = Static<typeof UpdateStackInstancesInputSchema>

export const UpdateStackSetInputSchema = Type.Object(
  {
    StackSetName: Type.Intersect([
      StackSetNameSchema,
      Type.Any({ description: 'The name or unique ID of the stack set that you want to update.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A brief description of updates that you are making.' }),
      ]),
    ),
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            '<p>The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>',
        }),
      ]),
    ),
    TemplateURL: Type.Optional(
      Type.Intersect([
        TemplateURLSchema,
        Type.Any({
          description:
            '<p>The location of the file that contains the template body. The URL must point to a template (maximum size: 460,800 bytes) that is located in an Amazon S3 bucket or a Systems Manager document. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>',
        }),
      ]),
    ),
    UsePreviousTemplate: Type.Optional(
      Type.Intersect([
        UsePreviousTemplateSchema,
        Type.Any({
          description:
            "<p>Use the existing template that's associated with the stack set that you're updating.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>",
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({ description: 'A list of input parameters for the stack set template.' }),
      ]),
    ),
    Capabilities: Type.Optional(
      Type.Intersect([
        CapabilitiesSchema,
        Type.Any({
          description:
            '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to update the stack set and its associated stack instances.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks sets, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html"> AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html"> AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some templates reference macros. If your stack set template references one or more macros, you must update the stack set directly from the processed template, without first reviewing the resulting changes in a change set. To update the stack set directly, you must acknowledge this capability. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> <important> <p>Stack sets with service-managed permissions do not currently support the use of macros in templates. (This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.) Even if you specify this capability for a stack set with service-managed permissions, if you reference a macro in your template the stack set operation will fail.</p> </important> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>The key-value pairs to associate with this stack set and the stacks created from it. CloudFormation also propagates these tags to supported resources that are created in the stacks. You can specify a maximum number of 50 tags.</p> <p>If you specify tags for this parameter, those tags replace any list of tags that are currently associated with this stack set. This means:</p> <ul> <li> <p>If you don't specify this parameter, CloudFormation doesn't modify the stack's tags.</p> </li> <li> <p>If you specify <i>any</i> tags using this parameter, you must specify <i>all</i> the tags that you want associated with this stack set, even tags you've specified before (for example, when creating the stack set or during a previous update of the stack set.). Any tags that you don't include in the updated list of tags are removed from the stack set, and therefore from the stacks and resources as well.</p> </li> <li> <p>If you specify an empty value, CloudFormation removes all currently associated tags.</p> </li> </ul> <p>If you specify new tags as part of an <code>UpdateStackSet</code> action, CloudFormation checks to see if you have the required IAM permission to tag resources. If you omit tags that are currently associated with the stack set from the list of tags you specify, CloudFormation assumes that you want to remove those tags from the stack set, and checks to see if you have permission to untag resources. If you don't have the necessary permission(s), the entire <code>UpdateStackSet</code> action fails with an <code>access denied</code> error, and the stack set is not updated.</p>",
        }),
      ]),
    ),
    OperationPreferences: Type.Optional(
      Type.Intersect([
        StackSetOperationPreferencesSchema,
        Type.Any({
          description: 'Preferences for how CloudFormation performs this stack set operation.',
        }),
      ]),
    ),
    AdministrationRoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role to use to update this stack set.</p> <p>Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p> <p>If you specified a customized administrator role when you created the stack set, you must specify a customized administrator role, even if it is the same customized administrator role used with this stack set previously.</p>',
        }),
      ]),
    ),
    ExecutionRoleName: Type.Optional(
      Type.Intersect([
        ExecutionRoleNameSchema,
        Type.Any({
          description:
            '<p>The name of the IAM execution role to use to update the stack set. If you do not specify an execution role, CloudFormation uses the <code>AWSCloudFormationStackSetExecutionRole</code> role for the stack set operation.</p> <p>Specify an IAM role only if you are using customized execution roles to control which stack resources users and groups can include in their stack sets.</p> <p>If you specify a customized execution role, CloudFormation uses that role to update the stack. If you do not specify a customized execution role, CloudFormation performs the update using the role previously associated with the stack set, so long as you have permissions to perform operations on the stack set.</p>',
        }),
      ]),
    ),
    DeploymentTargets: Type.Optional(
      Type.Intersect([
        DeploymentTargetsSchema,
        Type.Any({
          description:
            "<p>[Service-managed permissions] The Organizations accounts in which to update associated stack instances.</p> <p>To update all the stack instances associated with this stack set, do not specify <code>DeploymentTargets</code> or <code>Regions</code>.</p> <p>If the stack set update includes changes to the template (that is, if <code>TemplateBody</code> or <code>TemplateURL</code> is specified), or the <code>Parameters</code>, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Amazon Web Services Regions. If the stack set update doesn't include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Regions, while leaving all other stack instances with their existing stack instance status.</p>",
        }),
      ]),
    ),
    PermissionModel: Type.Optional(
      Type.Intersect([
        PermissionModelsSchema,
        Type.Any({
          description:
            '<p>Describes how the IAM roles required for stack set operations are created. You cannot modify <code>PermissionModel</code> if there are stack instances associated with your stack set.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    AutoDeployment: Type.Optional(
      Type.Intersect([
        AutoDeploymentSchema,
        Type.Any({
          description:
            "<p>[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).</p> <p>If you specify <code>AutoDeployment</code>, don't specify <code>DeploymentTargets</code> or <code>Regions</code>.</p>",
        }),
      ]),
    ),
    OperationId: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            "<p>The unique ID for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, CloudFormation generates one automatically.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
        }),
      ]),
    ),
    Accounts: Type.Optional(
      Type.Intersect([
        AccountListSchema,
        Type.Any({
          description:
            "<p>[Self-managed permissions] The accounts in which to update associated stack instances. If you specify accounts, you must also specify the Amazon Web Services Regions in which to update stack set instances.</p> <p>To update <i>all</i> the stack instances associated with this stack set, don't specify the <code>Accounts</code> or <code>Regions</code> properties.</p> <p>If the stack set update includes changes to the template (that is, if the <code>TemplateBody</code> or <code>TemplateURL</code> properties are specified), or the <code>Parameters</code> property, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Amazon Web Services Regions. If the stack set update does not include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Amazon Web Services Regions, while leaving all other stack instances with their existing stack instance status.</p>",
        }),
      ]),
    ),
    Regions: Type.Optional(
      Type.Intersect([
        RegionListSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services Regions in which to update associated stack instances. If you specify Regions, you must also specify accounts in which to update stack set instances.</p> <p>To update <i>all</i> the stack instances associated with this stack set, do not specify the <code>Accounts</code> or <code>Regions</code> properties.</p> <p>If the stack set update includes changes to the template (that is, if the <code>TemplateBody</code> or <code>TemplateURL</code> properties are specified), or the <code>Parameters</code> property, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Regions. If the stack set update does not include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Regions, while leaving all other stack instances with their existing stack instance status.</p>',
        }),
      ]),
    ),
    CallAs: Type.Optional(
      Type.Intersect([
        CallAsSchema,
        Type.Any({
          description:
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
    ManagedExecution: Type.Optional(
      Type.Intersect([
        ManagedExecutionSchema,
        Type.Any({
          description:
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStackSetInput' },
)

export type UpdateStackSetInput = Static<typeof UpdateStackSetInputSchema>

export const UpdateTerminationProtectionInputSchema = Type.Object(
  {
    EnableTerminationProtection: Type.Intersect([
      EnableTerminationProtectionSchema,
      Type.Any({ description: 'Whether to enable termination protection on the specified stack.' }),
    ]),
    StackName: Type.Intersect([
      StackNameOrIdSchema,
      Type.Any({
        description:
          'The name or unique ID of the stack for which you want to set termination protection.',
      }),
    ]),
  },
  { ref: 'UpdateTerminationProtectionInput' },
)

export type UpdateTerminationProtectionInput = Static<typeof UpdateTerminationProtectionInputSchema>

export const ValidateTemplateInputSchema = Type.Object(
  {
    TemplateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description:
            '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
        }),
      ]),
    ),
    TemplateURL: Type.Optional(
      Type.Intersect([
        TemplateURLSchema,
        Type.Any({
          description:
            '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that is located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ValidateTemplateInput', description: 'The input for <a>ValidateTemplate</a> action.' },
)

export type ValidateTemplateInput = Static<typeof ValidateTemplateInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
