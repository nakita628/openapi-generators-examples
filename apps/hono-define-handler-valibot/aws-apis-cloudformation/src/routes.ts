import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivateOrganizationsAccessOutputSchema = v.partial(v.object({}))

export type ActivateOrganizationsAccessOutput = v.InferOutput<
  typeof ActivateOrganizationsAccessOutputSchema
>

export const InvalidOperationExceptionSchema = v.any()

export type InvalidOperationException = v.InferOutput<typeof InvalidOperationExceptionSchema>

export const OperationNotFoundExceptionSchema = v.any()

export type OperationNotFoundException = v.InferOutput<typeof OperationNotFoundExceptionSchema>

export const PrivateTypeArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/),
  v.maxCodePoints(1024),
)

export type PrivateTypeArn = v.InferOutput<typeof PrivateTypeArnSchema>

export const ActivateTypeOutputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      PrivateTypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the activated extension, in this account and Region.',
        ),
      ),
    ]),
  }),
)

export type ActivateTypeOutput = v.InferOutput<typeof ActivateTypeOutputSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:.+:iam::[0-9]{12}:role\/.+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const LogGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_\/#A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type LogGroupName = v.InferOutput<typeof LogGroupNameSchema>

export const CFNRegistryExceptionSchema = v.any()

export type CFNRegistryException = v.InferOutput<typeof CFNRegistryExceptionSchema>

export const TypeNotFoundExceptionSchema = v.any()

export type TypeNotFoundException = v.InferOutput<typeof TypeNotFoundExceptionSchema>

export const ErrorCodeSchema = v.pipe(v.string(), v.codePoints(3))

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const TypeArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/),
  v.maxCodePoints(1024),
)

export type TypeArn = v.InferOutput<typeof TypeArnSchema>

export const TypeConfigurationAliasSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]{1,256}$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type TypeConfigurationAlias = v.InferOutput<typeof TypeConfigurationAliasSchema>

export const TypeConfigurationArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\/.+/,
  ),
  v.maxCodePoints(1024),
)

export type TypeConfigurationArn = v.InferOutput<typeof TypeConfigurationArnSchema>

export const ThirdPartyTypeSchema = v.picklist(['RESOURCE', 'MODULE', 'HOOK'])

export type ThirdPartyType = v.InferOutput<typeof ThirdPartyTypeSchema>

export const TypeNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
  v.minCodePoints(10),
  v.maxCodePoints(204),
)

export type TypeName = v.InferOutput<typeof TypeNameSchema>

export const TypeConfigurationIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      TypeArn: v.intersect([
        TypeArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p>',
          ),
        ),
      ]),
      TypeConfigurationAlias: v.intersect([
        TypeConfigurationAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias specified for this configuration, if one was specified when the configuration was set.',
          ),
        ),
      ]),
      TypeConfigurationArn: v.intersect([
        TypeConfigurationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the configuration, in this account and Region.',
          ),
        ),
      ]),
      Type: v.intersect([
        ThirdPartyTypeSchema,
        v.pipe(v.any(), v.description('The type of extension.')),
      ]),
      TypeName: v.intersect([
        TypeNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the extension type to which this configuration applies.'),
        ),
      ]),
    }),
  ),
  v.description('Identifying information for the configuration of a CloudFormation extension.'),
)

export type TypeConfigurationIdentifier = v.InferOutput<typeof TypeConfigurationIdentifierSchema>

export const BatchDescribeTypeConfigurationsErrorSchema = v.pipe(
  v.partial(
    v.object({
      ErrorCode: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The error message.')),
      ]),
      TypeConfigurationIdentifier: v.intersect([
        TypeConfigurationIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifying information for the configuration of a CloudFormation extension.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Detailed information concerning an error generated during the setting of configuration data for a CloudFormation extension.',
  ),
)

export type BatchDescribeTypeConfigurationsError = v.InferOutput<
  typeof BatchDescribeTypeConfigurationsErrorSchema
>

export const BatchDescribeTypeConfigurationsErrorsSchema = v.array(
  BatchDescribeTypeConfigurationsErrorSchema,
)

export type BatchDescribeTypeConfigurationsErrors = v.InferOutput<
  typeof BatchDescribeTypeConfigurationsErrorsSchema
>

export const UnprocessedTypeConfigurationsSchema = v.array(TypeConfigurationIdentifierSchema)

export type UnprocessedTypeConfigurations = v.InferOutput<
  typeof UnprocessedTypeConfigurationsSchema
>

export const TypeConfigurationSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(204800),
)

export type TypeConfiguration = v.InferOutput<typeof TypeConfigurationSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const IsDefaultConfigurationSchema = v.boolean()

export type IsDefaultConfiguration = v.InferOutput<typeof IsDefaultConfigurationSchema>

export const TypeConfigurationDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        TypeConfigurationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the configuration data, in this account and Region.',
          ),
        ),
      ]),
      Alias: v.intersect([
        TypeConfigurationAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias specified for this configuration, if one was specified when the configuration was set.',
          ),
        ),
      ]),
      Configuration: v.intersect([
        TypeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A JSON string specifying the configuration data for the extension, in this account and Region.</p> <p>If a configuration hasn't been set for a specified extension, CloudFormation returns <code>{}</code>.</p>",
          ),
        ),
      ]),
      LastUpdated: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>When the configuration data was last updated for this extension.</p> <p>If a configuration hasn't been set for a specified extension, CloudFormation returns <code>null</code>.</p>",
          ),
        ),
      ]),
      TypeArn: v.intersect([
        TypeArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p>',
          ),
        ),
      ]),
      TypeName: v.intersect([
        TypeNameSchema,
        v.pipe(v.any(), v.description('The name of the extension.')),
      ]),
      IsDefaultConfiguration: v.intersect([
        IsDefaultConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether this configuration data is the default configuration for the extension.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Detailed information concerning the specification of a CloudFormation extension in a given account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
  ),
)

export type TypeConfigurationDetails = v.InferOutput<typeof TypeConfigurationDetailsSchema>

export const TypeConfigurationDetailsListSchema = v.array(TypeConfigurationDetailsSchema)

export type TypeConfigurationDetailsList = v.InferOutput<typeof TypeConfigurationDetailsListSchema>

export const BatchDescribeTypeConfigurationsOutputSchema = v.partial(
  v.object({
    Errors: v.intersect([
      BatchDescribeTypeConfigurationsErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of information concerning any errors generated during the setting of the specified configurations.',
        ),
      ),
    ]),
    UnprocessedTypeConfigurations: v.intersect([
      UnprocessedTypeConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of any of the specified extension configurations that CloudFormation could not process for any reason.',
        ),
      ),
    ]),
    TypeConfigurations: v.intersect([
      TypeConfigurationDetailsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of any of the specified extension configurations from the CloudFormation registry.',
        ),
      ),
    ]),
  }),
)

export type BatchDescribeTypeConfigurationsOutput = v.InferOutput<
  typeof BatchDescribeTypeConfigurationsOutputSchema
>

export const TypeConfigurationNotFoundExceptionSchema = v.any()

export type TypeConfigurationNotFoundException = v.InferOutput<
  typeof TypeConfigurationNotFoundExceptionSchema
>

export const TokenAlreadyExistsExceptionSchema = v.any()

export type TokenAlreadyExistsException = v.InferOutput<typeof TokenAlreadyExistsExceptionSchema>

export const ContinueUpdateRollbackOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output for a <a>ContinueUpdateRollback</a> operation.'),
)

export type ContinueUpdateRollbackOutput = v.InferOutput<typeof ContinueUpdateRollbackOutputSchema>

export const ResourceToSkipSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9]+|[a-zA-Z][-a-zA-Z0-9]*\.[a-zA-Z0-9]+/),
)

export type ResourceToSkip = v.InferOutput<typeof ResourceToSkipSchema>

export const ChangeSetIdSchema = v.pipe(
  v.string(),
  v.regex(/arn:[-a-zA-Z0-9:\/]*/),
  v.minCodePoints(1),
)

export type ChangeSetId = v.InferOutput<typeof ChangeSetIdSchema>

export const StackIdSchema = v.string()

export type StackId = v.InferOutput<typeof StackIdSchema>

export const CreateChangeSetOutputSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ChangeSetIdSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the change set.')),
      ]),
      StackId: v.intersect([
        StackIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the stack.')),
      ]),
    }),
  ),
  v.description('The output for the <a>CreateChangeSet</a> action.'),
)

export type CreateChangeSetOutput = v.InferOutput<typeof CreateChangeSetOutputSchema>

export const ParameterKeySchema = v.string()

export type ParameterKey = v.InferOutput<typeof ParameterKeySchema>

export const ParameterValueSchema = v.string()

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const UsePreviousValueSchema = v.boolean()

export type UsePreviousValue = v.InferOutput<typeof UsePreviousValueSchema>

export const ParameterSchema = v.pipe(
  v.partial(
    v.object({
      ParameterKey: v.intersect([
        ParameterKeySchema,
        v.pipe(
          v.any(),
          v.description(
            "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
          ),
        ),
      ]),
      ParameterValue: v.intersect([
        ParameterValueSchema,
        v.pipe(v.any(), v.description('The input value associated with the parameter.')),
      ]),
      UsePreviousValue: v.intersect([
        UsePreviousValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
          ),
        ),
      ]),
      ResolvedValue: v.intersect([
        ParameterValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The Parameter data type.'),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const CapabilitySchema = v.picklist([
  'CAPABILITY_IAM',
  'CAPABILITY_NAMED_IAM',
  'CAPABILITY_AUTO_EXPAND',
])

export type Capability = v.InferOutput<typeof CapabilitySchema>

export const ResourceTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ArnSchema = v.string()

export type Arn = v.InferOutput<typeof ArnSchema>

export const TypeSchema = v.string()

export type Type = v.InferOutput<typeof TypeSchema>

export const RollbackTriggerSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the rollback trigger.</p> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>',
        ),
      ),
    ]),
    Type: v.intersect([
      TypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource type of the rollback trigger. Specify either <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cw-alarm.html">AWS::CloudWatch::Alarm</a> or <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-cloudwatch-compositealarm.html">AWS::CloudWatch::CompositeAlarm</a> resource types.',
        ),
      ),
    ]),
  }),
  v.description(
    'A rollback trigger CloudFormation monitors during creation and updating of stacks. If any of the alarms you specify goes to ALARM state during the stack operation or within the specified monitoring period afterwards, CloudFormation rolls back the entire stack operation.',
  ),
)

export type RollbackTrigger = v.InferOutput<typeof RollbackTriggerSchema>

export const RollbackTriggersSchema = v.pipe(v.array(RollbackTriggerSchema), v.maxLength(5))

export type RollbackTriggers = v.InferOutput<typeof RollbackTriggersSchema>

export const MonitoringTimeInMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(180),
)

export type MonitoringTimeInMinutes = v.InferOutput<typeof MonitoringTimeInMinutesSchema>

export const NotificationARNSchema = v.string()

export type NotificationARN = v.InferOutput<typeof NotificationARNSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          ' <i>Required</i>. A string used to identify this tag. You can specify a maximum of 128 characters for a tag key. Tags owned by Amazon Web Services (Amazon Web Services) have the reserved prefix: <code>aws:</code>.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <i>Required</i>. A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.',
        ),
      ),
    ]),
  }),
  v.description(
    'The Tag type enables you to specify a key-value pair that can be used to store information about an CloudFormation stack.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const LogicalResourceIdSchema = v.string()

export type LogicalResourceId = v.InferOutput<typeof LogicalResourceIdSchema>

export const ResourceIdentifierPropertyValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ResourceIdentifierPropertyValue = v.InferOutput<
  typeof ResourceIdentifierPropertyValueSchema
>

export const ResourceIdentifierPropertiesSchema = v.record(
  v.string(),
  ResourceIdentifierPropertyValueSchema,
)

export type ResourceIdentifierProperties = v.InferOutput<typeof ResourceIdentifierPropertiesSchema>

export const ResourceToImportSchema = v.pipe(
  v.object({
    ResourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of resource to import into your stack, such as <code>AWS::S3::Bucket</code>. For a list of supported resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resource-import-supported-resources.html">Resources that support import operations</a> in the CloudFormation User Guide.',
        ),
      ),
    ]),
    LogicalResourceId: v.intersect([
      LogicalResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The logical ID of the target resource as specified in the template.'),
      ),
    ]),
    ResourceIdentifier: v.intersect([
      ResourceIdentifierPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key-value pair that identifies the target resource. The key is an identifier property (for example, <code>BucketName</code> for <code>AWS::S3::Bucket</code> resources) and the value is the actual property value (for example, <code>MyS3Bucket</code>).',
        ),
      ),
    ]),
  }),
  v.description('Describes the target resource of an import operation.'),
)

export type ResourceToImport = v.InferOutput<typeof ResourceToImportSchema>

export const AlreadyExistsExceptionSchema = v.any()

export type AlreadyExistsException = v.InferOutput<typeof AlreadyExistsExceptionSchema>

export const InsufficientCapabilitiesExceptionSchema = v.any()

export type InsufficientCapabilitiesException = v.InferOutput<
  typeof InsufficientCapabilitiesExceptionSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const CreateStackOutputSchema = v.pipe(
  v.partial(
    v.object({
      StackId: v.intersect([
        StackIdSchema,
        v.pipe(v.any(), v.description('Unique identifier of the stack.')),
      ]),
    }),
  ),
  v.description('The output for a <a>CreateStack</a> action.'),
)

export type CreateStackOutput = v.InferOutput<typeof CreateStackOutputSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const CreateStackInstancesOutputSchema = v.partial(
  v.object({
    OperationId: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(v.any(), v.description('The unique identifier for this stack set operation.')),
    ]),
  }),
)

export type CreateStackInstancesOutput = v.InferOutput<typeof CreateStackInstancesOutputSchema>

export const AccountSchema = v.pipe(v.string(), v.regex(/^[0-9]{12}$/))

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountListSchema = v.array(AccountSchema)

export type AccountList = v.InferOutput<typeof AccountListSchema>

export const AccountsUrlSchema = v.pipe(
  v.string(),
  v.regex(/(s3:\/\/|http(s?):\/\/).+/),
  v.minCodePoints(1),
  v.maxCodePoints(5120),
)

export type AccountsUrl = v.InferOutput<typeof AccountsUrlSchema>

export const OrganizationalUnitIdSchema = v.pipe(
  v.string(),
  v.regex(/^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$/),
)

export type OrganizationalUnitId = v.InferOutput<typeof OrganizationalUnitIdSchema>

export const OrganizationalUnitIdListSchema = v.array(OrganizationalUnitIdSchema)

export type OrganizationalUnitIdList = v.InferOutput<typeof OrganizationalUnitIdListSchema>

export const AccountFilterTypeSchema = v.picklist(['NONE', 'INTERSECTION', 'DIFFERENCE', 'UNION'])

export type AccountFilterType = v.InferOutput<typeof AccountFilterTypeSchema>

export const RegionSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/))

export type Region = v.InferOutput<typeof RegionSchema>

export const RegionConcurrencyTypeSchema = v.picklist(['SEQUENTIAL', 'PARALLEL'])

export type RegionConcurrencyType = v.InferOutput<typeof RegionConcurrencyTypeSchema>

export const RegionListSchema = v.array(RegionSchema)

export type RegionList = v.InferOutput<typeof RegionListSchema>

export const FailureToleranceCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type FailureToleranceCount = v.InferOutput<typeof FailureToleranceCountSchema>

export const FailureTolerancePercentageSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(100),
)

export type FailureTolerancePercentage = v.InferOutput<typeof FailureTolerancePercentageSchema>

export const MaxConcurrentCountSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxConcurrentCount = v.InferOutput<typeof MaxConcurrentCountSchema>

export const MaxConcurrentPercentageSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxConcurrentPercentage = v.InferOutput<typeof MaxConcurrentPercentageSchema>

export const StackSetNotFoundExceptionSchema = v.any()

export type StackSetNotFoundException = v.InferOutput<typeof StackSetNotFoundExceptionSchema>

export const OperationInProgressExceptionSchema = v.any()

export type OperationInProgressException = v.InferOutput<typeof OperationInProgressExceptionSchema>

export const OperationIdAlreadyExistsExceptionSchema = v.any()

export type OperationIdAlreadyExistsException = v.InferOutput<
  typeof OperationIdAlreadyExistsExceptionSchema
>

export const StaleRequestExceptionSchema = v.any()

export type StaleRequestException = v.InferOutput<typeof StaleRequestExceptionSchema>

export const StackSetIdSchema = v.string()

export type StackSetId = v.InferOutput<typeof StackSetIdSchema>

export const CreateStackSetOutputSchema = v.partial(
  v.object({
    StackSetId: v.intersect([
      StackSetIdSchema,
      v.pipe(v.any(), v.description("The ID of the stack set that you're creating.")),
    ]),
  }),
)

export type CreateStackSetOutput = v.InferOutput<typeof CreateStackSetOutputSchema>

export const AutoDeploymentNullableSchema = v.boolean()

export type AutoDeploymentNullable = v.InferOutput<typeof AutoDeploymentNullableSchema>

export const RetainStacksOnAccountRemovalNullableSchema = v.boolean()

export type RetainStacksOnAccountRemovalNullable = v.InferOutput<
  typeof RetainStacksOnAccountRemovalNullableSchema
>

export const ManagedExecutionNullableSchema = v.boolean()

export type ManagedExecutionNullable = v.InferOutput<typeof ManagedExecutionNullableSchema>

export const NameAlreadyExistsExceptionSchema = v.any()

export type NameAlreadyExistsException = v.InferOutput<typeof NameAlreadyExistsExceptionSchema>

export const CreatedButModifiedExceptionSchema = v.any()

export type CreatedButModifiedException = v.InferOutput<typeof CreatedButModifiedExceptionSchema>

export const DeactivateOrganizationsAccessOutputSchema = v.partial(v.object({}))

export type DeactivateOrganizationsAccessOutput = v.InferOutput<
  typeof DeactivateOrganizationsAccessOutputSchema
>

export const DeactivateTypeOutputSchema = v.partial(v.object({}))

export type DeactivateTypeOutput = v.InferOutput<typeof DeactivateTypeOutputSchema>

export const DeleteChangeSetOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output for the <a>DeleteChangeSet</a> action.'),
)

export type DeleteChangeSetOutput = v.InferOutput<typeof DeleteChangeSetOutputSchema>

export const InvalidChangeSetStatusExceptionSchema = v.any()

export type InvalidChangeSetStatusException = v.InferOutput<
  typeof InvalidChangeSetStatusExceptionSchema
>

export const DeleteStackInstancesOutputSchema = v.partial(
  v.object({
    OperationId: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(v.any(), v.description('The unique identifier for this stack set operation.')),
    ]),
  }),
)

export type DeleteStackInstancesOutput = v.InferOutput<typeof DeleteStackInstancesOutputSchema>

export const DeleteStackSetOutputSchema = v.partial(v.object({}))

export type DeleteStackSetOutput = v.InferOutput<typeof DeleteStackSetOutputSchema>

export const StackSetNotEmptyExceptionSchema = v.any()

export type StackSetNotEmptyException = v.InferOutput<typeof StackSetNotEmptyExceptionSchema>

export const DeregisterTypeOutputSchema = v.partial(v.object({}))

export type DeregisterTypeOutput = v.InferOutput<typeof DeregisterTypeOutputSchema>

export const LimitNameSchema = v.string()

export type LimitName = v.InferOutput<typeof LimitNameSchema>

export const LimitValueSchema = v.pipe(v.number(), v.integer())

export type LimitValue = v.InferOutput<typeof LimitValueSchema>

export const AccountLimitSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        LimitNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the account limit.</p> <p>Values: <code>ConcurrentResourcesLimit</code> | <code>StackLimit</code> | <code>StackOutputsLimit</code> </p>',
          ),
        ),
      ]),
      Value: v.intersect([
        LimitValueSchema,
        v.pipe(v.any(), v.description("The value that's associated with the account limit name.")),
      ]),
    }),
  ),
  v.description(
    '<p>The AccountLimit data type.</p> <p>CloudFormation has the following limits per account:</p> <ul> <li> <p>Number of concurrent resources</p> </li> <li> <p>Number of stacks</p> </li> <li> <p>Number of stack outputs</p> </li> </ul> <p>For more information about these account limits, and other CloudFormation limits, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html">CloudFormation quotas</a> in the <i>CloudFormation User Guide</i>.</p>',
  ),
)

export type AccountLimit = v.InferOutput<typeof AccountLimitSchema>

export const AccountLimitListSchema = v.array(AccountLimitSchema)

export type AccountLimitList = v.InferOutput<typeof AccountLimitListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeAccountLimitsOutputSchema = v.pipe(
  v.partial(
    v.object({
      AccountLimits: v.intersect([
        AccountLimitListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An account limit structure that contain a list of CloudFormation account limits and their values.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the output exceeds 1 MB in size, a string that identifies the next page of limits. If no additional page exists, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for the <a>DescribeAccountLimits</a> action.'),
)

export type DescribeAccountLimitsOutput = v.InferOutput<typeof DescribeAccountLimitsOutputSchema>

export const ChangeSetNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z][-a-zA-Z0-9]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ChangeSetName = v.InferOutput<typeof ChangeSetNameSchema>

export const StackNameSchema = v.string()

export type StackName = v.InferOutput<typeof StackNameSchema>

export const DescriptionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ParametersSchema = v.array(ParameterSchema)

export type Parameters = v.InferOutput<typeof ParametersSchema>

export const CreationTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreationTime = v.InferOutput<typeof CreationTimeSchema>

export const ExecutionStatusSchema = v.picklist([
  'UNAVAILABLE',
  'AVAILABLE',
  'EXECUTE_IN_PROGRESS',
  'EXECUTE_COMPLETE',
  'EXECUTE_FAILED',
  'OBSOLETE',
])

export type ExecutionStatus = v.InferOutput<typeof ExecutionStatusSchema>

export const ChangeSetStatusSchema = v.picklist([
  'CREATE_PENDING',
  'CREATE_IN_PROGRESS',
  'CREATE_COMPLETE',
  'DELETE_PENDING',
  'DELETE_IN_PROGRESS',
  'DELETE_COMPLETE',
  'DELETE_FAILED',
  'FAILED',
])

export type ChangeSetStatus = v.InferOutput<typeof ChangeSetStatusSchema>

export const ChangeSetStatusReasonSchema = v.string()

export type ChangeSetStatusReason = v.InferOutput<typeof ChangeSetStatusReasonSchema>

export const NotificationARNsSchema = v.pipe(v.array(NotificationARNSchema), v.maxLength(5))

export type NotificationARNs = v.InferOutput<typeof NotificationARNsSchema>

export const RollbackConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      RollbackTriggers: v.intersect([
        RollbackTriggersSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
          ),
        ),
      ]),
      MonitoringTimeInMinutes: v.intersect([
        MonitoringTimeInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
  ),
)

export type RollbackConfiguration = v.InferOutput<typeof RollbackConfigurationSchema>

export const CapabilitiesSchema = v.array(CapabilitySchema)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const TagsSchema = v.pipe(v.array(TagSchema), v.maxLength(50))

export type Tags = v.InferOutput<typeof TagsSchema>

export const ChangeTypeSchema = v.literal('Resource')

export type ChangeType = v.InferOutput<typeof ChangeTypeSchema>

export const HookInvocationCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type HookInvocationCount = v.InferOutput<typeof HookInvocationCountSchema>

export const ChangeActionSchema = v.picklist(['Add', 'Modify', 'Remove', 'Import', 'Dynamic'])

export type ChangeAction = v.InferOutput<typeof ChangeActionSchema>

export const PhysicalResourceIdSchema = v.string()

export type PhysicalResourceId = v.InferOutput<typeof PhysicalResourceIdSchema>

export const ReplacementSchema = v.picklist(['True', 'False', 'Conditional'])

export type Replacement = v.InferOutput<typeof ReplacementSchema>

export const ResourceAttributeSchema = v.picklist([
  'Properties',
  'Metadata',
  'CreationPolicy',
  'UpdatePolicy',
  'DeletionPolicy',
  'Tags',
])

export type ResourceAttribute = v.InferOutput<typeof ResourceAttributeSchema>

export const ScopeSchema = v.array(ResourceAttributeSchema)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const PropertyNameSchema = v.string()

export type PropertyName = v.InferOutput<typeof PropertyNameSchema>

export const RequiresRecreationSchema = v.picklist(['Never', 'Conditionally', 'Always'])

export type RequiresRecreation = v.InferOutput<typeof RequiresRecreationSchema>

export const ResourceTargetDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      Attribute: v.intersect([
        ResourceAttributeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Indicates which resource attribute is triggering this update, such as a change in the resource attribute's <code>Metadata</code>, <code>Properties</code>, or <code>Tags</code>.",
          ),
        ),
      ]),
      Name: v.intersect([
        PropertyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <code>Attribute</code> value is <code>Properties</code>, the name of the property. For all other attributes, the value is null.',
          ),
        ),
      ]),
      RequiresRecreation: v.intersect([
        RequiresRecreationSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <code>Attribute</code> value is <code>Properties</code>, indicates whether a change to this property causes the resource to be recreated. The value can be <code>Never</code>, <code>Always</code>, or <code>Conditionally</code>. To determine the conditions for a <code>Conditionally</code> recreation, see the update behavior for that <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">property</a> in the CloudFormation User Guide.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The field that CloudFormation will change, such as the name of a resource's property, and whether the resource will be recreated.",
  ),
)

export type ResourceTargetDefinition = v.InferOutput<typeof ResourceTargetDefinitionSchema>

export const EvaluationTypeSchema = v.picklist(['Static', 'Dynamic'])

export type EvaluationType = v.InferOutput<typeof EvaluationTypeSchema>

export const ChangeSourceSchema = v.picklist([
  'ResourceReference',
  'ParameterReference',
  'ResourceAttribute',
  'DirectModification',
  'Automatic',
])

export type ChangeSource = v.InferOutput<typeof ChangeSourceSchema>

export const CausingEntitySchema = v.string()

export type CausingEntity = v.InferOutput<typeof CausingEntitySchema>

export const ResourceChangeDetailSchema = v.pipe(
  v.partial(
    v.object({
      Target: v.intersect([
        ResourceTargetDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ResourceTargetDefinition</code> structure that describes the field that CloudFormation will change and whether the resource will be recreated.',
          ),
        ),
      ]),
      Evaluation: v.intersect([
        EvaluationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether CloudFormation can determine the target value, and whether the target value will change before you execute a change set.</p> <p>For <code>Static</code> evaluations, CloudFormation can determine that the target value will change, and its value. For example, if you directly modify the <code>InstanceType</code> property of an EC2 instance, CloudFormation knows that this property value will change, and its value, so this is a <code>Static</code> evaluation.</p> <p>For <code>Dynamic</code> evaluations, can't determine the target value because it depends on the result of an intrinsic function, such as a <code>Ref</code> or <code>Fn::GetAtt</code> intrinsic function, when the stack is updated. For example, if your template includes a reference to a resource that's conditionally recreated, the value of the reference (the physical ID of the resource) might change, depending on if the resource is recreated. If the resource is recreated, it will have a new physical ID, so all references to that resource will also be updated.</p>",
          ),
        ),
      ]),
      ChangeSource: v.intersect([
        ChangeSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The group to which the <code>CausingEntity</code> value belongs. There are five entity groups:</p> <ul> <li> <p> <code>ResourceReference</code> entities are <code>Ref</code> intrinsic functions that refer to resources in the template, such as <code>{ "Ref" : "MyEC2InstanceResource" }</code>.</p> </li> <li> <p> <code>ParameterReference</code> entities are <code>Ref</code> intrinsic functions that get template parameter values, such as <code>{ "Ref" : "MyPasswordParameter" }</code>.</p> </li> <li> <p> <code>ResourceAttribute</code> entities are <code>Fn::GetAtt</code> intrinsic functions that get resource attribute values, such as <code>{ "Fn::GetAtt" : [ "MyEC2InstanceResource", "PublicDnsName" ] }</code>.</p> </li> <li> <p> <code>DirectModification</code> entities are changes that are made directly to the template.</p> </li> <li> <p> <code>Automatic</code> entities are <code>AWS::CloudFormation::Stack</code> resource types, which are also known as nested stacks. If you made no changes to the <code>AWS::CloudFormation::Stack</code> resource, CloudFormation sets the <code>ChangeSource</code> to <code>Automatic</code> because the nested stack\'s template might have changed. Changes to a nested stack\'s template aren\'t visible to CloudFormation until you run an update on the parent stack.</p> </li> </ul>',
          ),
        ),
      ]),
      CausingEntity: v.intersect([
        CausingEntitySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identity of the entity that triggered this change. This entity is a member of the group that's specified by the <code>ChangeSource</code> field. For example, if you modified the value of the <code>KeyPairName</code> parameter, the <code>CausingEntity</code> is the name of the parameter (<code>KeyPairName</code>).</p> <p>If the <code>ChangeSource</code> value is <code>DirectModification</code>, no value is given for <code>CausingEntity</code>.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'For a resource with <code>Modify</code> as the action, the <code>ResourceChange</code> structure describes the changes CloudFormation will make to that resource.',
  ),
)

export type ResourceChangeDetail = v.InferOutput<typeof ResourceChangeDetailSchema>

export const ResourceChangeDetailsSchema = v.array(ResourceChangeDetailSchema)

export type ResourceChangeDetails = v.InferOutput<typeof ResourceChangeDetailsSchema>

export const TypeHierarchySchema = v.string()

export type TypeHierarchy = v.InferOutput<typeof TypeHierarchySchema>

export const LogicalIdHierarchySchema = v.string()

export type LogicalIdHierarchy = v.InferOutput<typeof LogicalIdHierarchySchema>

export const ModuleInfoSchema = v.pipe(
  v.partial(
    v.object({
      TypeHierarchy: v.intersect([
        TypeHierarchySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A concatenated list of the module type or types containing the resource. Module types are listed starting with the inner-most nested module, and separated by <code>/</code>.</p> <p>In the following example, the resource was created from a module of type <code>AWS::First::Example::MODULE</code>, that's nested inside a parent module of type <code>AWS::Second::Example::MODULE</code>.</p> <p> <code>AWS::First::Example::MODULE/AWS::Second::Example::MODULE</code> </p>",
          ),
        ),
      ]),
      LogicalIdHierarchy: v.intersect([
        LogicalIdHierarchySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A concatenated list of the logical IDs of the module or modules containing the resource. Modules are listed starting with the inner-most nested module, and separated by <code>/</code>.</p> <p>In the following example, the resource was created from a module, <code>moduleA</code>, that\'s nested inside a parent module, <code>moduleB</code>.</p> <p> <code>moduleA/moduleB</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html#module-ref-resources">Referencing resources in a module</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.</p> <p>For more information about modules, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html">Using modules to encapsulate and reuse resource configurations</a> in the <i>CloudFormation User Guide</i>.</p>',
  ),
)

export type ModuleInfo = v.InferOutput<typeof ModuleInfoSchema>

export const ResourceChangeSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ChangeActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The action that CloudFormation takes on the resource, such as <code>Add</code> (adds a new resource), <code>Modify</code> (changes a resource), <code>Remove</code> (deletes a resource), <code>Import</code> (imports a resource), or <code>Dynamic</code> (exact action for the resource can't be determined).",
          ),
        ),
      ]),
      LogicalResourceId: v.intersect([
        LogicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description("The resource's logical ID, which is defined in the stack's template."),
        ),
      ]),
      PhysicalResourceId: v.intersect([
        PhysicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource's physical ID (resource name). Resources that you are adding don't have physical IDs because they haven't been created.",
          ),
        ),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of CloudFormation resource, such as <code>AWS::S3::Bucket</code>.',
          ),
        ),
      ]),
      Replacement: v.intersect([
        ReplacementSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For the <code>Modify</code> action, indicates whether CloudFormation will replace the resource by creating a new one and deleting the old one. This value depends on the value of the <code>RequiresRecreation</code> property in the <code>ResourceTargetDefinition</code> structure. For example, if the <code>RequiresRecreation</code> field is <code>Always</code> and the <code>Evaluation</code> field is <code>Static</code>, <code>Replacement</code> is <code>True</code>. If the <code>RequiresRecreation</code> field is <code>Always</code> and the <code>Evaluation</code> field is <code>Dynamic</code>, <code>Replacement</code> is <code>Conditionally</code>.</p> <p>If you have multiple changes with different <code>RequiresRecreation</code> values, the <code>Replacement</code> value depends on the change with the most impact. A <code>RequiresRecreation</code> value of <code>Always</code> has the most impact, followed by <code>Conditionally</code>, and then <code>Never</code>.</p>',
          ),
        ),
      ]),
      Scope: v.intersect([
        ScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            "For the <code>Modify</code> action, indicates which resource attribute is triggering this update, such as a change in the resource attribute's <code>Metadata</code>, <code>Properties</code>, or <code>Tags</code>.",
          ),
        ),
      ]),
      Details: v.intersect([
        ResourceChangeDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'For the <code>Modify</code> action, a list of <code>ResourceChangeDetail</code> structures that describes the changes that CloudFormation will make to the resource.',
          ),
        ),
      ]),
      ChangeSetId: v.intersect([
        ChangeSetIdSchema,
        v.pipe(v.any(), v.description('The change set ID of the nested change set.')),
      ]),
      ModuleInfo: v.intersect([
        ModuleInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>ResourceChange</code> structure describes the resource and the action that CloudFormation will perform on it if you execute this change set.',
  ),
)

export type ResourceChange = v.InferOutput<typeof ResourceChangeSchema>

export const ChangeSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        ChangeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of entity that CloudFormation changes. Currently, the only entity type is <code>Resource</code>.',
          ),
        ),
      ]),
      HookInvocationCount: v.intersect([
        HookInvocationCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'Is either <code>null</code>, if no hooks invoke for the resource, or contains the number of hooks that will invoke for the resource.',
          ),
        ),
      ]),
      ResourceChange: v.intersect([
        ResourceChangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>ResourceChange</code> structure that describes the resource and action that CloudFormation will perform.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>Change</code> structure describes the changes CloudFormation will perform if you execute the change set.',
  ),
)

export type Change = v.InferOutput<typeof ChangeSchema>

export const ChangesSchema = v.array(ChangeSchema)

export type Changes = v.InferOutput<typeof ChangesSchema>

export const IncludeNestedStacksSchema = v.boolean()

export type IncludeNestedStacks = v.InferOutput<typeof IncludeNestedStacksSchema>

export const OnStackFailureSchema = v.picklist(['DO_NOTHING', 'ROLLBACK', 'DELETE'])

export type OnStackFailure = v.InferOutput<typeof OnStackFailureSchema>

export const DescribeChangeSetOutputSchema = v.pipe(
  v.partial(
    v.object({
      ChangeSetName: v.intersect([
        ChangeSetNameSchema,
        v.pipe(v.any(), v.description('The name of the change set.')),
      ]),
      ChangeSetId: v.intersect([
        ChangeSetIdSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the change set.')),
      ]),
      StackId: v.intersect([
        StackIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the stack that's associated with the change set.",
          ),
        ),
      ]),
      StackName: v.intersect([
        StackNameSchema,
        v.pipe(
          v.any(),
          v.description("The name of the stack that's associated with the change set."),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Information about the change set.')),
      ]),
      Parameters: v.intersect([
        ParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>Parameter</code> structures that describes the input parameters and their values used to create the change set. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        CreationTimeSchema,
        v.pipe(v.any(), v.description('The start time when the change set was created, in UTC.')),
      ]),
      ExecutionStatus: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the change set execution status is <code>AVAILABLE</code>, you can execute the change set. If you can't execute the change set, the status indicates why. For example, a change set might be in an <code>UNAVAILABLE</code> state because CloudFormation is still creating it or in an <code>OBSOLETE</code> state because the stack was already updated.",
          ),
        ),
      ]),
      Status: v.intersect([
        ChangeSetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the change set, such as <code>CREATE_IN_PROGRESS</code>, <code>CREATE_COMPLETE</code>, or <code>FAILED</code>.',
          ),
        ),
      ]),
      StatusReason: v.intersect([
        ChangeSetStatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            "A description of the change set's status. For example, if your attempt to create a change set failed, CloudFormation shows the error message.",
          ),
        ),
      ]),
      NotificationARNs: v.intersect([
        NotificationARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARNs of the Amazon Simple Notification Service (Amazon SNS) topics that will be associated with the stack if you execute the change set.',
          ),
        ),
      ]),
      RollbackConfiguration: v.intersect([
        RollbackConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
          ),
        ),
      ]),
      Capabilities: v.intersect([
        CapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you execute the change set, the list of capabilities that were explicitly acknowledged when the change set was created.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you execute the change set, the tags that will be associated with the stack.',
          ),
        ),
      ]),
      Changes: v.intersect([
        ChangesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>Change</code> structures that describes the resources CloudFormation changes if you execute the change set.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the output exceeds 1 MB, a string that identifies the next page of changes. If there is no additional page, this value is null.',
          ),
        ),
      ]),
      IncludeNestedStacks: v.intersect([
        IncludeNestedStacksSchema,
        v.pipe(
          v.any(),
          v.description(
            'Verifies if <code>IncludeNestedStacks</code> is set to <code>True</code>.',
          ),
        ),
      ]),
      ParentChangeSetId: v.intersect([
        ChangeSetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the change set ID of the parent change set in the current nested change set hierarchy.',
          ),
        ),
      ]),
      RootChangeSetId: v.intersect([
        ChangeSetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the change set ID of the root change set in the current nested change set hierarchy.',
          ),
        ),
      ]),
      OnStackFailure: v.intersect([
        OnStackFailureSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines what action will be taken if stack creation fails. When this parameter is specified, the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation must not be specified. This must be one of these values:</p> <ul> <li> <p> <code>DELETE</code> - Deletes the change set if the stack creation fails. This is only valid when the <code>ChangeSetType</code> parameter is set to <code>CREATE</code>. If the deletion of the stack fails, the status of the stack is <code>DELETE_FAILED</code>.</p> </li> <li> <p> <code>DO_NOTHING</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>true</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> <li> <p> <code>ROLLBACK</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>false</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for the <a>DescribeChangeSet</a> action.'),
)

export type DescribeChangeSetOutput = v.InferOutput<typeof DescribeChangeSetOutputSchema>

export const ChangeSetNotFoundExceptionSchema = v.any()

export type ChangeSetNotFoundException = v.InferOutput<typeof ChangeSetNotFoundExceptionSchema>

export const HookInvocationPointSchema = v.literal('PRE_PROVISION')

export type HookInvocationPoint = v.InferOutput<typeof HookInvocationPointSchema>

export const HookFailureModeSchema = v.picklist(['FAIL', 'WARN'])

export type HookFailureMode = v.InferOutput<typeof HookFailureModeSchema>

export const HookTypeNameSchema = v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(196))

export type HookTypeName = v.InferOutput<typeof HookTypeNameSchema>

export const HookTypeVersionIdSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type HookTypeVersionId = v.InferOutput<typeof HookTypeVersionIdSchema>

export const HookTypeConfigurationVersionIdSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type HookTypeConfigurationVersionId = v.InferOutput<
  typeof HookTypeConfigurationVersionIdSchema
>

export const HookTargetTypeSchema = v.literal('RESOURCE')

export type HookTargetType = v.InferOutput<typeof HookTargetTypeSchema>

export const HookTargetTypeNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type HookTargetTypeName = v.InferOutput<typeof HookTargetTypeNameSchema>

export const ChangeSetHookResourceTargetDetailsSchema = v.pipe(
  v.partial(
    v.object({
      LogicalResourceId: v.intersect([
        LogicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description("The resource's logical ID, which is defined in the stack's template."),
        ),
      ]),
      ResourceType: v.intersect([
        HookTargetTypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of CloudFormation resource, such as <code>AWS::S3::Bucket</code>.',
          ),
        ),
      ]),
      ResourceAction: v.intersect([
        ChangeActionSchema,
        v.pipe(v.any(), v.description('Specifies the action of the resource.')),
      ]),
    }),
  ),
  v.description('Specifies <code>RESOURCE</code> type target details for activated hooks.'),
)

export type ChangeSetHookResourceTargetDetails = v.InferOutput<
  typeof ChangeSetHookResourceTargetDetailsSchema
>

export const ChangeSetHookTargetDetailsSchema = v.pipe(
  v.partial(
    v.object({
      TargetType: v.intersect([
        HookTargetTypeSchema,
        v.pipe(v.any(), v.description('The name of the type.')),
      ]),
      ResourceTargetDetails: v.intersect([
        ChangeSetHookResourceTargetDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Required if <code>TargetType</code> is <code>RESOURCE</code>.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies target details for an activated hook.'),
)

export type ChangeSetHookTargetDetails = v.InferOutput<typeof ChangeSetHookTargetDetailsSchema>

export const ChangeSetHookSchema = v.pipe(
  v.partial(
    v.object({
      InvocationPoint: v.intersect([
        HookInvocationPointSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the points in provisioning logic where a hook is invoked.'),
        ),
      ]),
      FailureMode: v.intersect([
        HookFailureModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the hook failure mode for non-compliant resources in the followings ways.</p> <ul> <li> <p> <code>FAIL</code> Stops provisioning resources.</p> </li> <li> <p> <code>WARN</code> Allows provisioning to continue with a warning message.</p> </li> </ul>',
          ),
        ),
      ]),
      TypeName: v.intersect([
        HookTypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The unique name for your hook. Specifies a three-part namespace for your hook, with a recommended pattern of <code>Organization::Service::Hook</code>.</p> <note> <p>The following organization namespaces are reserved and can't be used in your hook type names:</p> <ul> <li> <p> <code>Alexa</code> </p> </li> <li> <p> <code>AMZN</code> </p> </li> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>ASK</code> </p> </li> <li> <p> <code>AWS</code> </p> </li> <li> <p> <code>Custom</code> </p> </li> <li> <p> <code>Dev</code> </p> </li> </ul> </note>",
          ),
        ),
      ]),
      TypeVersionId: v.intersect([
        HookTypeVersionIdSchema,
        v.pipe(v.any(), v.description('The version ID of the type specified.')),
      ]),
      TypeConfigurationVersionId: v.intersect([
        HookTypeConfigurationVersionIdSchema,
        v.pipe(v.any(), v.description('The version ID of the type configuration.')),
      ]),
      TargetDetails: v.intersect([
        ChangeSetHookTargetDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies details about the target that the hook will run against.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies the resource, the hook, and the hook version to be invoked.'),
)

export type ChangeSetHook = v.InferOutput<typeof ChangeSetHookSchema>

export const ChangeSetHooksSchema = v.array(ChangeSetHookSchema)

export type ChangeSetHooks = v.InferOutput<typeof ChangeSetHooksSchema>

export const ChangeSetHooksStatusSchema = v.picklist(['PLANNING', 'PLANNED', 'UNAVAILABLE'])

export type ChangeSetHooksStatus = v.InferOutput<typeof ChangeSetHooksStatusSchema>

export const DescribeChangeSetHooksOutputSchema = v.partial(
  v.object({
    ChangeSetId: v.intersect([
      ChangeSetIdSchema,
      v.pipe(v.any(), v.description('The change set identifier (stack ID).')),
    ]),
    ChangeSetName: v.intersect([
      ChangeSetNameSchema,
      v.pipe(v.any(), v.description('The change set name.')),
    ]),
    Hooks: v.intersect([
      ChangeSetHooksSchema,
      v.pipe(v.any(), v.description('List of hook objects.')),
    ]),
    Status: v.intersect([
      ChangeSetHooksStatusSchema,
      v.pipe(v.any(), v.description('Provides the status of the change set hook.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('Pagination token, <code>null</code> or empty if no more results.'),
      ),
    ]),
    StackId: v.intersect([
      StackIdSchema,
      v.pipe(v.any(), v.description('The stack identifier (stack ID).')),
    ]),
    StackName: v.intersect([StackNameSchema, v.pipe(v.any(), v.description('The stack name.'))]),
  }),
)

export type DescribeChangeSetHooksOutput = v.InferOutput<typeof DescribeChangeSetHooksOutputSchema>

export const OrganizationStatusSchema = v.picklist(['ENABLED', 'DISABLED', 'DISABLED_PERMANENTLY'])

export type OrganizationStatus = v.InferOutput<typeof OrganizationStatusSchema>

export const DescribeOrganizationsAccessOutputSchema = v.partial(
  v.object({
    Status: v.intersect([
      OrganizationStatusSchema,
      v.pipe(v.any(), v.description('Presents the status of the <code>OrganizationAccess</code>.')),
    ]),
  }),
)

export type DescribeOrganizationsAccessOutput = v.InferOutput<
  typeof DescribeOrganizationsAccessOutputSchema
>

export const PublisherIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-zA-Z]{12,40}/),
  v.minCodePoints(1),
  v.maxCodePoints(40),
)

export type PublisherId = v.InferOutput<typeof PublisherIdSchema>

export const PublisherStatusSchema = v.picklist(['VERIFIED', 'UNVERIFIED'])

export type PublisherStatus = v.InferOutput<typeof PublisherStatusSchema>

export const IdentityProviderSchema = v.picklist(['AWS_Marketplace', 'GitHub', 'Bitbucket'])

export type IdentityProvider = v.InferOutput<typeof IdentityProviderSchema>

export const PublisherProfileSchema = v.pipe(
  v.string(),
  v.regex(/(http:|https:)+[^\s]+[\w]/),
  v.maxCodePoints(1024),
)

export type PublisherProfile = v.InferOutput<typeof PublisherProfileSchema>

export const DescribePublisherOutputSchema = v.partial(
  v.object({
    PublisherId: v.intersect([
      PublisherIdSchema,
      v.pipe(v.any(), v.description('The ID of the extension publisher.')),
    ]),
    PublisherStatus: v.intersect([
      PublisherStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether the publisher is verified. Currently, all registered publishers are verified.',
        ),
      ),
    ]),
    IdentityProvider: v.intersect([
      IdentityProviderSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of account used as the identity provider when registering this publisher with CloudFormation.',
        ),
      ),
    ]),
    PublisherProfile: v.intersect([
      PublisherProfileSchema,
      v.pipe(
        v.any(),
        v.description("The URL to the publisher's profile with the identity provider."),
      ),
    ]),
  }),
)

export type DescribePublisherOutput = v.InferOutput<typeof DescribePublisherOutputSchema>

export const StackDriftDetectionIdSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type StackDriftDetectionId = v.InferOutput<typeof StackDriftDetectionIdSchema>

export const StackDriftStatusSchema = v.picklist(['DRIFTED', 'IN_SYNC', 'UNKNOWN', 'NOT_CHECKED'])

export type StackDriftStatus = v.InferOutput<typeof StackDriftStatusSchema>

export const StackDriftDetectionStatusSchema = v.picklist([
  'DETECTION_IN_PROGRESS',
  'DETECTION_FAILED',
  'DETECTION_COMPLETE',
])

export type StackDriftDetectionStatus = v.InferOutput<typeof StackDriftDetectionStatusSchema>

export const StackDriftDetectionStatusReasonSchema = v.string()

export type StackDriftDetectionStatusReason = v.InferOutput<
  typeof StackDriftDetectionStatusReasonSchema
>

export const BoxedIntegerSchema = v.pipe(v.number(), v.integer())

export type BoxedInteger = v.InferOutput<typeof BoxedIntegerSchema>

export const DescribeStackDriftDetectionStatusOutputSchema = v.object({
  StackId: v.intersect([StackIdSchema, v.pipe(v.any(), v.description('The ID of the stack.'))]),
  StackDriftDetectionId: v.intersect([
    StackDriftDetectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of reports CloudFormation retains for any given stack, and for how long, may vary.</p>',
      ),
    ),
  ]),
  StackDriftStatus: v.optional(
    v.intersect([
      StackDriftStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Status of the stack's actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  DetectionStatus: v.intersect([
    StackDriftDetectionStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The status of the stack drift detection operation.</p> <ul> <li> <p> <code>DETECTION_COMPLETE</code>: The stack drift detection operation has successfully completed for all resources in the stack that support drift detection. (Resources that don't currently support stack detection remain unchecked.)</p> <p>If you specified logical resource IDs for CloudFormation to use as a filter for the stack drift detection operation, only the resources with those logical IDs are checked for drift.</p> </li> <li> <p> <code>DETECTION_FAILED</code>: The stack drift detection operation has failed for at least one resource in the stack. Results will be available for resources on which CloudFormation successfully completed drift detection.</p> </li> <li> <p> <code>DETECTION_IN_PROGRESS</code>: The stack drift detection operation is currently in progress.</p> </li> </ul>",
      ),
    ),
  ]),
  DetectionStatusReason: v.optional(
    v.intersect([
      StackDriftDetectionStatusReasonSchema,
      v.pipe(
        v.any(),
        v.description('The reason the stack drift detection operation has its current status.'),
      ),
    ]),
  ),
  DriftedStackResourceCount: v.optional(
    v.intersect([
      BoxedIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Total number of stack resources that have drifted. This is NULL until the drift detection operation reaches a status of <code>DETECTION_COMPLETE</code>. This value will be 0 for stacks whose drift status is <code>IN_SYNC</code>.',
        ),
      ),
    ]),
  ),
  Timestamp: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('Time at which the stack drift detection operation was initiated.'),
    ),
  ]),
})

export type DescribeStackDriftDetectionStatusOutput = v.InferOutput<
  typeof DescribeStackDriftDetectionStatusOutputSchema
>

export const EventIdSchema = v.string()

export type EventId = v.InferOutput<typeof EventIdSchema>

export const ResourceStatusSchema = v.picklist([
  'CREATE_IN_PROGRESS',
  'CREATE_FAILED',
  'CREATE_COMPLETE',
  'DELETE_IN_PROGRESS',
  'DELETE_FAILED',
  'DELETE_COMPLETE',
  'DELETE_SKIPPED',
  'UPDATE_IN_PROGRESS',
  'UPDATE_FAILED',
  'UPDATE_COMPLETE',
  'IMPORT_FAILED',
  'IMPORT_COMPLETE',
  'IMPORT_IN_PROGRESS',
  'IMPORT_ROLLBACK_IN_PROGRESS',
  'IMPORT_ROLLBACK_FAILED',
  'IMPORT_ROLLBACK_COMPLETE',
  'UPDATE_ROLLBACK_IN_PROGRESS',
  'UPDATE_ROLLBACK_COMPLETE',
  'UPDATE_ROLLBACK_FAILED',
  'ROLLBACK_IN_PROGRESS',
  'ROLLBACK_COMPLETE',
  'ROLLBACK_FAILED',
])

export type ResourceStatus = v.InferOutput<typeof ResourceStatusSchema>

export const ResourceStatusReasonSchema = v.string()

export type ResourceStatusReason = v.InferOutput<typeof ResourceStatusReasonSchema>

export const ResourcePropertiesSchema = v.string()

export type ResourceProperties = v.InferOutput<typeof ResourcePropertiesSchema>

export const HookTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type HookType = v.InferOutput<typeof HookTypeSchema>

export const HookStatusSchema = v.picklist([
  'HOOK_IN_PROGRESS',
  'HOOK_COMPLETE_SUCCEEDED',
  'HOOK_COMPLETE_FAILED',
  'HOOK_FAILED',
])

export type HookStatus = v.InferOutput<typeof HookStatusSchema>

export const HookStatusReasonSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type HookStatusReason = v.InferOutput<typeof HookStatusReasonSchema>

export const StackEventSchema = v.pipe(
  v.object({
    StackId: v.intersect([
      StackIdSchema,
      v.pipe(v.any(), v.description('The unique ID name of the instance of the stack.')),
    ]),
    EventId: v.intersect([
      EventIdSchema,
      v.pipe(v.any(), v.description('The unique ID of this event.')),
    ]),
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(v.any(), v.description('The name associated with a stack.')),
    ]),
    LogicalResourceId: v.optional(
      v.intersect([
        LogicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The logical name of the resource specified in the template.'),
        ),
      ]),
    ),
    PhysicalResourceId: v.optional(
      v.intersect([
        PhysicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or unique identifier associated with the physical instance of the resource.',
          ),
        ),
      ]),
    ),
    ResourceType: v.optional(
      v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Type of resource. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.)',
          ),
        ),
      ]),
    ),
    Timestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Time the status was updated.')),
    ]),
    ResourceStatus: v.optional(
      v.intersect([
        ResourceStatusSchema,
        v.pipe(v.any(), v.description('Current status of the resource.')),
      ]),
    ),
    ResourceStatusReason: v.optional(
      v.intersect([
        ResourceStatusReasonSchema,
        v.pipe(v.any(), v.description('Success/failure message associated with the resource.')),
      ]),
    ),
    ResourceProperties: v.optional(
      v.intersect([
        ResourcePropertiesSchema,
        v.pipe(v.any(), v.description('BLOB of the properties used to create the resource.')),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The token passed to the operation that generated this event.</p> <p>All events triggered by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>',
          ),
        ),
      ]),
    ),
    HookType: v.optional(
      v.intersect([HookTypeSchema, v.pipe(v.any(), v.description('The name of the hook.'))]),
    ),
    HookStatus: v.optional(
      v.intersect([
        HookStatusSchema,
        v.pipe(v.any(), v.description('Provides the status of the change set hook.')),
      ]),
    ),
    HookStatusReason: v.optional(
      v.intersect([
        HookStatusReasonSchema,
        v.pipe(v.any(), v.description('Provides the reason for the hook status.')),
      ]),
    ),
    HookInvocationPoint: v.optional(
      v.intersect([
        HookInvocationPointSchema,
        v.pipe(
          v.any(),
          v.description(
            'Invocation points are points in provisioning logic where hooks are initiated.',
          ),
        ),
      ]),
    ),
    HookFailureMode: v.optional(
      v.intersect([
        HookFailureModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the hook failure mode for non-compliant resources in the followings ways.</p> <ul> <li> <p> <code>FAIL</code> Stops provisioning resources.</p> </li> <li> <p> <code>WARN</code> Allows provisioning to continue with a warning message.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('The StackEvent data type.'),
)

export type StackEvent = v.InferOutput<typeof StackEventSchema>

export const StackEventsSchema = v.array(StackEventSchema)

export type StackEvents = v.InferOutput<typeof StackEventsSchema>

export const DescribeStackEventsOutputSchema = v.pipe(
  v.partial(
    v.object({
      StackEvents: v.intersect([
        StackEventsSchema,
        v.pipe(v.any(), v.description('A list of <code>StackEvents</code> structures.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the output exceeds 1 MB in size, a string that identifies the next page of events. If no additional page exists, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for a <a>DescribeStackEvents</a> action.'),
)

export type DescribeStackEventsOutput = v.InferOutput<typeof DescribeStackEventsOutputSchema>

export const StackInstanceStatusSchema = v.picklist(['CURRENT', 'OUTDATED', 'INOPERABLE'])

export type StackInstanceStatus = v.InferOutput<typeof StackInstanceStatusSchema>

export const StackInstanceDetailedStatusSchema = v.picklist([
  'PENDING',
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
  'CANCELLED',
  'INOPERABLE',
  'SKIPPED_SUSPENDED_ACCOUNT',
])

export type StackInstanceDetailedStatus = v.InferOutput<typeof StackInstanceDetailedStatusSchema>

export const StackInstanceComprehensiveStatusSchema = v.pipe(
  v.partial(
    v.object({
      DetailedStatus: v.intersect([
        StackInstanceDetailedStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<ul> <li> <p> <code>CANCELLED</code>: The operation in the specified account and Region has been canceled. This is either because a user has stopped the stack set operation, or because the failure tolerance of the stack set operation has been exceeded.</p> </li> <li> <p> <code>FAILED</code>: The operation in the specified account and Region failed. If the stack set operation fails in enough accounts within a Region, the failure tolerance for the stack set operation as a whole might be exceeded.</p> </li> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>PENDING</code>: The operation in the specified account and Region has yet to start.</p> </li> <li> <p> <code>RUNNING</code>: The operation in the specified account and Region is currently in progress.</p> </li> <li> <p> <code>SKIPPED_SUSPENDED_ACCOUNT</code>: The operation in the specified account and Region has been skipped because the account was suspended at the time of the operation.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation in the specified account and Region completed successfully.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The detailed status of the stack instance.'),
)

export type StackInstanceComprehensiveStatus = v.InferOutput<
  typeof StackInstanceComprehensiveStatusSchema
>

export const ReasonSchema = v.string()

export type Reason = v.InferOutput<typeof ReasonSchema>

export const StackInstanceSchema = v.pipe(
  v.partial(
    v.object({
      StackSetId: v.intersect([
        StackSetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or unique ID of the stack set that the stack instance is associated with.',
          ),
        ),
      ]),
      Region: v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon Web Services Region that the stack instance is associated with.',
          ),
        ),
      ]),
      Account: v.intersect([
        AccountSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Self-managed permissions] The name of the Amazon Web Services account that the stack instance is associated with.',
          ),
        ),
      ]),
      StackId: v.intersect([
        StackIdSchema,
        v.pipe(v.any(), v.description('The ID of the stack instance.')),
      ]),
      ParameterOverrides: v.intersect([
        ParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of parameters from the stack set template whose values have been overridden in this stack instance.',
          ),
        ),
      ]),
      Status: v.intersect([
        StackInstanceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the stack instance, in terms of its synchronization with its associated stack set.</p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because:</p> <ul> <li> <p>The associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation.</p> </li> <li> <p>The stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> </ul> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
          ),
        ),
      ]),
      StackInstanceStatus: v.intersect([
        StackInstanceComprehensiveStatusSchema,
        v.pipe(v.any(), v.description('The detailed status of the stack instance.')),
      ]),
      StatusReason: v.intersect([
        ReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            "The explanation for the specific status code that's assigned to this stack instance.",
          ),
        ),
      ]),
      OrganizationalUnitId: v.intersect([
        OrganizationalUnitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
          ),
        ),
      ]),
      DriftStatus: v.intersect([
        StackDriftStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Status of the stack instance's actual configuration compared to the expected template and parameter configuration of the stack set to which it belongs.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from the expected template and parameter configuration of the stack set to which it belongs. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack instance differs from its expected stack set configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack instance's actual configuration matches its expected stack set configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
          ),
        ),
      ]),
      LastDriftCheckTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "Most recent time when CloudFormation performed a drift detection operation on the stack instance. This value will be <code>NULL</code> for any stack instance on which drift detection hasn't yet been performed.",
          ),
        ),
      ]),
      LastOperationId: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last unique ID of a StackSet operation performed on a stack instance.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, in addition to the ID of the actual stack and the stack status.",
  ),
)

export type StackInstance = v.InferOutput<typeof StackInstanceSchema>

export const DescribeStackInstanceOutputSchema = v.partial(
  v.object({
    StackInstance: v.intersect([
      StackInstanceSchema,
      v.pipe(
        v.any(),
        v.description('The stack instance that matches the specified request parameters.'),
      ),
    ]),
  }),
)

export type DescribeStackInstanceOutput = v.InferOutput<typeof DescribeStackInstanceOutputSchema>

export const StackInstanceNotFoundExceptionSchema = v.any()

export type StackInstanceNotFoundException = v.InferOutput<
  typeof StackInstanceNotFoundExceptionSchema
>

export const MetadataSchema = v.string()

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const StackResourceDriftStatusSchema = v.picklist([
  'IN_SYNC',
  'MODIFIED',
  'DELETED',
  'NOT_CHECKED',
])

export type StackResourceDriftStatus = v.InferOutput<typeof StackResourceDriftStatusSchema>

export const StackResourceDriftInformationSchema = v.pipe(
  v.object({
    StackResourceDriftStatus: v.intersect([
      StackResourceDriftStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Status of the resource\'s actual configuration compared to its expected configuration</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected configuration in that it has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: The resource differs from its expected configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation has not checked if the resource differs from its expected configuration.</p> <p>Any resources that do not currently support drift detection have a status of <code>NOT_CHECKED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource\'s actual configuration matches its expected configuration.</p> </li> </ul>',
        ),
      ),
    ]),
    LastCheckTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'When CloudFormation last checked if the resource had drifted from its expected configuration.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "Contains information about whether the resource's actual configuration differs, or has <i>drifted</i>, from its expected configuration.",
  ),
)

export type StackResourceDriftInformation = v.InferOutput<
  typeof StackResourceDriftInformationSchema
>

export const StackResourceDetailSchema = v.pipe(
  v.object({
    StackName: v.optional(
      v.intersect([
        StackNameSchema,
        v.pipe(v.any(), v.description('The name associated with the stack.')),
      ]),
    ),
    StackId: v.optional(
      v.intersect([
        StackIdSchema,
        v.pipe(v.any(), v.description('Unique identifier of the stack.')),
      ]),
    ),
    LogicalResourceId: v.intersect([
      LogicalResourceIdSchema,
      v.pipe(v.any(), v.description('The logical name of the resource specified in the template.')),
    ]),
    PhysicalResourceId: v.optional(
      v.intersect([
        PhysicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
          ),
        ),
      ]),
    ),
    ResourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
        ),
      ),
    ]),
    LastUpdatedTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Time the status was updated.')),
    ]),
    ResourceStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('Current status of the resource.')),
    ]),
    ResourceStatusReason: v.optional(
      v.intersect([
        ResourceStatusReasonSchema,
        v.pipe(v.any(), v.description('Success/failure message associated with the resource.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('User defined description associated with the resource.')),
      ]),
    ),
    Metadata: v.optional(
      v.intersect([
        MetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content of the <code>Metadata</code> attribute declared for the resource. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-metadata.html">Metadata Attribute</a> in the CloudFormation User Guide.',
          ),
        ),
      ]),
    ),
    DriftInformation: v.optional(
      v.intersect([
        StackResourceDriftInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
          ),
        ),
      ]),
    ),
    ModuleInfo: v.optional(
      v.intersect([
        ModuleInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains detailed information about the specified stack resource.'),
)

export type StackResourceDetail = v.InferOutput<typeof StackResourceDetailSchema>

export const DescribeStackResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      StackResourceDetail: v.intersect([
        StackResourceDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>StackResourceDetail</code> structure containing the description of the specified resource in the specified stack.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for a <a>DescribeStackResource</a> action.'),
)

export type DescribeStackResourceOutput = v.InferOutput<typeof DescribeStackResourceOutputSchema>

export const KeySchema = v.string()

export type Key = v.InferOutput<typeof KeySchema>

export const ValueSchema = v.string()

export type Value = v.InferOutput<typeof ValueSchema>

export const PhysicalResourceIdContextKeyValuePairSchema = v.pipe(
  v.object({
    Key: v.intersect([KeySchema, v.pipe(v.any(), v.description('The resource context key.'))]),
    Value: v.intersect([
      ValueSchema,
      v.pipe(v.any(), v.description('The resource context value.')),
    ]),
  }),
  v.description(
    "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a resource that contains the targeted resource.",
  ),
)

export type PhysicalResourceIdContextKeyValuePair = v.InferOutput<
  typeof PhysicalResourceIdContextKeyValuePairSchema
>

export const PhysicalResourceIdContextSchema = v.pipe(
  v.array(PhysicalResourceIdContextKeyValuePairSchema),
  v.maxLength(5),
)

export type PhysicalResourceIdContext = v.InferOutput<typeof PhysicalResourceIdContextSchema>

export const PropertiesSchema = v.string()

export type Properties = v.InferOutput<typeof PropertiesSchema>

export const PropertyPathSchema = v.string()

export type PropertyPath = v.InferOutput<typeof PropertyPathSchema>

export const PropertyValueSchema = v.string()

export type PropertyValue = v.InferOutput<typeof PropertyValueSchema>

export const DifferenceTypeSchema = v.picklist(['ADD', 'REMOVE', 'NOT_EQUAL'])

export type DifferenceType = v.InferOutput<typeof DifferenceTypeSchema>

export const PropertyDifferenceSchema = v.pipe(
  v.object({
    PropertyPath: v.intersect([
      PropertyPathSchema,
      v.pipe(v.any(), v.description('The fully-qualified path to the resource property.')),
    ]),
    ExpectedValue: v.intersect([
      PropertyValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The expected property value of the resource property, as defined in the stack template and any values specified as template parameters.',
        ),
      ),
    ]),
    ActualValue: v.intersect([
      PropertyValueSchema,
      v.pipe(v.any(), v.description('The actual property value of the resource property.')),
    ]),
    DifferenceType: v.intersect([
      DifferenceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of property difference.</p> <ul> <li> <p> <code>ADD</code>: A value has been added to a resource property that's an array or list data type.</p> </li> <li> <p> <code>REMOVE</code>: The property has been removed from the current resource configuration.</p> </li> <li> <p> <code>NOT_EQUAL</code>: The current property value differs from its expected value (as defined in the stack template and any values specified as template parameters).</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description(
    'Information about a resource property whose actual value differs from its expected value, as defined in the stack template and any values specified as template parameters. These will be present only for resources whose <code>StackResourceDriftStatus</code> is <code>MODIFIED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
  ),
)

export type PropertyDifference = v.InferOutput<typeof PropertyDifferenceSchema>

export const PropertyDifferencesSchema = v.array(PropertyDifferenceSchema)

export type PropertyDifferences = v.InferOutput<typeof PropertyDifferencesSchema>

export const StackResourceDriftSchema = v.pipe(
  v.object({
    StackId: v.intersect([StackIdSchema, v.pipe(v.any(), v.description('The ID of the stack.'))]),
    LogicalResourceId: v.intersect([
      LogicalResourceIdSchema,
      v.pipe(v.any(), v.description('The logical name of the resource specified in the template.')),
    ]),
    PhysicalResourceId: v.optional(
      v.intersect([
        PhysicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
          ),
        ),
      ]),
    ),
    PhysicalResourceIdContext: v.optional(
      v.intersect([
        PhysicalResourceIdContextSchema,
        v.pipe(
          v.any(),
          v.description(
            "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a unique resource that contains the targeted resource.",
          ),
        ),
      ]),
    ),
    ResourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(v.any(), v.description('The type of the resource.')),
    ]),
    ExpectedProperties: v.optional(
      v.intersect([
        PropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON structure containing the expected property values of the stack resource, as defined in the stack template and any values specified as template parameters.</p> <p>For resources whose <code>StackResourceDriftStatus</code> is <code>DELETED</code>, this structure will not be present.</p>',
          ),
        ),
      ]),
    ),
    ActualProperties: v.optional(
      v.intersect([
        PropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON structure containing the actual property values of the stack resource.</p> <p>For resources whose <code>StackResourceDriftStatus</code> is <code>DELETED</code>, this structure will not be present.</p>',
          ),
        ),
      ]),
    ),
    PropertyDifferences: v.optional(
      v.intersect([
        PropertyDifferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of the resource properties whose actual values differ from their expected values. These will be present only for resources whose <code>StackResourceDriftStatus</code> is <code>MODIFIED</code>.',
          ),
        ),
      ]),
    ),
    StackResourceDriftStatus: v.intersect([
      StackResourceDriftStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Status of the resource's actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration because the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected values (as defined in the stack template and any values specified as template parameters).</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation does not currently return this value.</p> </li> </ul>",
        ),
      ),
    ]),
    Timestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Time at which CloudFormation performed drift detection on the stack resource.',
        ),
      ),
    ]),
    ModuleInfo: v.optional(
      v.intersect([
        ModuleInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains the drift information for a resource that has been checked for drift. This includes actual and expected property values for resources in which CloudFormation has detected drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Resources that don\'t currently support drift detection can\'t be checked. For a list of resources that support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p>',
  ),
)

export type StackResourceDrift = v.InferOutput<typeof StackResourceDriftSchema>

export const StackResourceDriftsSchema = v.array(StackResourceDriftSchema)

export type StackResourceDrifts = v.InferOutput<typeof StackResourceDriftsSchema>

export const DescribeStackResourceDriftsOutputSchema = v.object({
  StackResourceDrifts: v.intersect([
    StackResourceDriftsSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that do not currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p>",
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>DescribeStackResourceDrifts</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        ),
      ),
    ]),
  ),
})

export type DescribeStackResourceDriftsOutput = v.InferOutput<
  typeof DescribeStackResourceDriftsOutputSchema
>

export const StackResourceSchema = v.pipe(
  v.object({
    StackName: v.optional(
      v.intersect([
        StackNameSchema,
        v.pipe(v.any(), v.description('The name associated with the stack.')),
      ]),
    ),
    StackId: v.optional(
      v.intersect([
        StackIdSchema,
        v.pipe(v.any(), v.description('Unique identifier of the stack.')),
      ]),
    ),
    LogicalResourceId: v.intersect([
      LogicalResourceIdSchema,
      v.pipe(v.any(), v.description('The logical name of the resource specified in the template.')),
    ]),
    PhysicalResourceId: v.optional(
      v.intersect([
        PhysicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
          ),
        ),
      ]),
    ),
    ResourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
        ),
      ),
    ]),
    Timestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Time the status was updated.')),
    ]),
    ResourceStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('Current status of the resource.')),
    ]),
    ResourceStatusReason: v.optional(
      v.intersect([
        ResourceStatusReasonSchema,
        v.pipe(v.any(), v.description('Success/failure message associated with the resource.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('User defined description associated with the resource.')),
      ]),
    ),
    DriftInformation: v.optional(
      v.intersect([
        StackResourceDriftInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
          ),
        ),
      ]),
    ),
    ModuleInfo: v.optional(
      v.intersect([
        ModuleInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The StackResource data type.'),
)

export type StackResource = v.InferOutput<typeof StackResourceSchema>

export const StackResourcesSchema = v.array(StackResourceSchema)

export type StackResources = v.InferOutput<typeof StackResourcesSchema>

export const DescribeStackResourcesOutputSchema = v.pipe(
  v.partial(
    v.object({
      StackResources: v.intersect([
        StackResourcesSchema,
        v.pipe(v.any(), v.description('A list of <code>StackResource</code> structures.')),
      ]),
    }),
  ),
  v.description('The output for a <a>DescribeStackResources</a> action.'),
)

export type DescribeStackResourcesOutput = v.InferOutput<typeof DescribeStackResourcesOutputSchema>

export const StackSetNameSchema = v.string()

export type StackSetName = v.InferOutput<typeof StackSetNameSchema>

export const StackSetStatusSchema = v.picklist(['ACTIVE', 'DELETED'])

export type StackSetStatus = v.InferOutput<typeof StackSetStatusSchema>

export const TemplateBodySchema = v.pipe(v.string(), v.minCodePoints(1))

export type TemplateBody = v.InferOutput<typeof TemplateBodySchema>

export const StackSetARNSchema = v.string()

export type StackSetARN = v.InferOutput<typeof StackSetARNSchema>

export const RoleARNSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type RoleARN = v.InferOutput<typeof RoleARNSchema>

export const ExecutionRoleNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z_0-9+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ExecutionRoleName = v.InferOutput<typeof ExecutionRoleNameSchema>

export const StackSetDriftStatusSchema = v.picklist(['DRIFTED', 'IN_SYNC', 'NOT_CHECKED'])

export type StackSetDriftStatus = v.InferOutput<typeof StackSetDriftStatusSchema>

export const StackSetDriftDetectionStatusSchema = v.picklist([
  'COMPLETED',
  'FAILED',
  'PARTIAL_SUCCESS',
  'IN_PROGRESS',
  'STOPPED',
])

export type StackSetDriftDetectionStatus = v.InferOutput<typeof StackSetDriftDetectionStatusSchema>

export const TotalStackInstancesCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type TotalStackInstancesCount = v.InferOutput<typeof TotalStackInstancesCountSchema>

export const DriftedStackInstancesCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type DriftedStackInstancesCount = v.InferOutput<typeof DriftedStackInstancesCountSchema>

export const InSyncStackInstancesCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type InSyncStackInstancesCount = v.InferOutput<typeof InSyncStackInstancesCountSchema>

export const InProgressStackInstancesCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type InProgressStackInstancesCount = v.InferOutput<
  typeof InProgressStackInstancesCountSchema
>

export const FailedStackInstancesCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type FailedStackInstancesCount = v.InferOutput<typeof FailedStackInstancesCountSchema>

export const StackSetDriftDetectionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      DriftStatus: v.intersect([
        StackSetDriftStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Status of the stack set's actual configuration compared to its expected template and parameter configuration. A stack set is considered to have drifted if one or more of its stack instances have drifted from their expected template and parameter configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: One or more of the stack instances belonging to the stack set stack differs from the expected template and parameter configuration. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked the stack set for drift.</p> </li> <li> <p> <code>IN_SYNC</code>: All of the stack instances belonging to the stack set stack match from the expected template and parameter configuration.</p> </li> </ul>",
          ),
        ),
      ]),
      DriftDetectionStatus: v.intersect([
        StackSetDriftDetectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the stack set drift detection operation.</p> <ul> <li> <p> <code>COMPLETED</code>: The drift detection operation completed without failing on any stack instances.</p> </li> <li> <p> <code>FAILED</code>: The drift detection operation exceeded the specified failure tolerance.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: The drift detection operation completed without exceeding the failure tolerance for the operation.</p> </li> <li> <p> <code>IN_PROGRESS</code>: The drift detection operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the drift detection operation.</p> </li> </ul>',
          ),
        ),
      ]),
      LastDriftCheckTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "Most recent time when CloudFormation performed a drift detection operation on the stack set. This value will be <code>NULL</code> for any stack set on which drift detection hasn't yet been performed.",
          ),
        ),
      ]),
      TotalStackInstancesCount: v.intersect([
        TotalStackInstancesCountSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The total number of stack instances belonging to this stack set.</p> <p>The total number of stack instances is equal to the total of:</p> <ul> <li> <p>Stack instances that match the stack set configuration.</p> </li> <li> <p>Stack instances that have drifted from the stack set configuration.</p> </li> <li> <p>Stack instances where the drift detection operation has failed.</p> </li> <li> <p>Stack instances currently being checked for drift.</p> </li> </ul>',
          ),
        ),
      ]),
      DriftedStackInstancesCount: v.intersect([
        DriftedStackInstancesCountSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of stack instances that have drifted from the expected template and parameter configuration of the stack set. A stack instance is considered to have drifted if one or more of the resources in the associated stack don't match their expected configuration.",
          ),
        ),
      ]),
      InSyncStackInstancesCount: v.intersect([
        InSyncStackInstancesCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of stack instances which match the expected template and parameter configuration of the stack set.',
          ),
        ),
      ]),
      InProgressStackInstancesCount: v.intersect([
        InProgressStackInstancesCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of stack instances that are currently being checked for drift.',
          ),
        ),
      ]),
      FailedStackInstancesCount: v.intersect([
        FailedStackInstancesCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of stack instances for which the drift detection operation failed.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Detailed information about the drift status of the stack set.</p> <p>For stack sets, contains information about the last <i>completed</i> drift operation performed on the stack set. Information about drift operations in-progress isn\'t included.</p> <p>For stack set operations, includes information about drift operations currently being performed on the stack set.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting unmanaged changes in stack sets</a> in the <i>CloudFormation User Guide</i>.</p>',
  ),
)

export type StackSetDriftDetectionDetails = v.InferOutput<
  typeof StackSetDriftDetectionDetailsSchema
>

export const AutoDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        AutoDeploymentNullableSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
          ),
        ),
      ]),
      RetainStacksOnAccountRemoval: v.intersect([
        RetainStacksOnAccountRemovalNullableSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
  ),
)

export type AutoDeployment = v.InferOutput<typeof AutoDeploymentSchema>

export const PermissionModelsSchema = v.picklist(['SERVICE_MANAGED', 'SELF_MANAGED'])

export type PermissionModels = v.InferOutput<typeof PermissionModelsSchema>

export const ManagedExecutionSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.intersect([
        ManagedExecutionNullableSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
  ),
)

export type ManagedExecution = v.InferOutput<typeof ManagedExecutionSchema>

export const StackSetSchema = v.pipe(
  v.partial(
    v.object({
      StackSetName: v.intersect([
        StackSetNameSchema,
        v.pipe(v.any(), v.description("The name that's associated with the stack set.")),
      ]),
      StackSetId: v.intersect([
        StackSetIdSchema,
        v.pipe(v.any(), v.description('The ID of the stack set.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the stack set that you specify when the stack set is created or updated.',
          ),
        ),
      ]),
      Status: v.intersect([
        StackSetStatusSchema,
        v.pipe(v.any(), v.description('The status of the stack set.')),
      ]),
      TemplateBody: v.intersect([
        TemplateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            'The structure that contains the body of the template that was used to create or update the stack set.',
          ),
        ),
      ]),
      Parameters: v.intersect([
        ParametersSchema,
        v.pipe(v.any(), v.description('A list of input parameters for a stack set.')),
      ]),
      Capabilities: v.intersect([
        CapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The capabilities that are allowed in the stack set. Some stack set templates might include resources that can affect permissions in your Amazon Web Services account—for example, by creating new Identity and Access Management (IAM) users. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates.</a> ',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that specify information about the stack set. A maximum number of 50 tags can be specified.',
          ),
        ),
      ]),
      StackSetARN: v.intersect([
        StackSetARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stack set.')),
      ]),
      AdministrationRoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM role used to create or update the stack set.</p> <p>Use customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Prerequisites: Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
      ExecutionRoleName: v.intersect([
        ExecutionRoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the IAM execution role used to create or update the stack set.</p> <p>Use customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
          ),
        ),
      ]),
      StackSetDriftDetectionDetails: v.intersect([
        StackSetDriftDetectionDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Detailed information about the drift status of the stack set.</p> <p>For stack sets, contains information about the last <i>completed</i> drift operation performed on the stack set. Information about drift operations currently in progress isn't included.</p>",
          ),
        ),
      ]),
      AutoDeployment: v.intersect([
        AutoDeploymentSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
          ),
        ),
      ]),
      PermissionModel: v.intersect([
        PermissionModelsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes how the IAM roles required for stack set operations are created.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      OrganizationalUnitIds: v.intersect([
        OrganizationalUnitIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
          ),
        ),
      ]),
      ManagedExecution: v.intersect([
        ManagedExecutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
          ),
        ),
      ]),
      Regions: v.intersect([
        RegionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a list of all Amazon Web Services Regions the given StackSet has stack instances deployed in. The Amazon Web Services Regions list output is in no particular order.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A structure that contains information about a stack set. A stack set enables you to provision stacks into Amazon Web Services accounts and across Regions by using a single CloudFormation template. In the stack set, you specify the template to use, in addition to any parameters and capabilities that the template requires.',
  ),
)

export type StackSet = v.InferOutput<typeof StackSetSchema>

export const DescribeStackSetOutputSchema = v.partial(
  v.object({
    StackSet: v.intersect([
      StackSetSchema,
      v.pipe(v.any(), v.description('The specified stack set.')),
    ]),
  }),
)

export type DescribeStackSetOutput = v.InferOutput<typeof DescribeStackSetOutputSchema>

export const StackSetOperationActionSchema = v.picklist([
  'CREATE',
  'UPDATE',
  'DELETE',
  'DETECT_DRIFT',
])

export type StackSetOperationAction = v.InferOutput<typeof StackSetOperationActionSchema>

export const StackSetOperationStatusSchema = v.picklist([
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
  'STOPPING',
  'STOPPED',
  'QUEUED',
])

export type StackSetOperationStatus = v.InferOutput<typeof StackSetOperationStatusSchema>

export const StackSetOperationPreferencesSchema = v.pipe(
  v.partial(
    v.object({
      RegionConcurrencyType: v.intersect([
        RegionConcurrencyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
          ),
        ),
      ]),
      RegionOrder: v.intersect([
        RegionListSchema,
        v.pipe(
          v.any(),
          v.description('The order of the Regions where you want to perform the stack operation.'),
        ),
      ]),
      FailureToleranceCount: v.intersect([
        FailureToleranceCountSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
      ]),
      FailureTolerancePercentage: v.intersect([
        FailureTolerancePercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
      ]),
      MaxConcurrentCount: v.intersect([
        MaxConcurrentCountSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
      ]),
      MaxConcurrentPercentage: v.intersect([
        MaxConcurrentPercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
  ),
)

export type StackSetOperationPreferences = v.InferOutput<typeof StackSetOperationPreferencesSchema>

export const RetainStacksNullableSchema = v.boolean()

export type RetainStacksNullable = v.InferOutput<typeof RetainStacksNullableSchema>

export const DeploymentTargetsSchema = v.pipe(
  v.partial(
    v.object({
      Accounts: v.intersect([
        AccountListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
          ),
        ),
      ]),
      AccountsUrl: v.intersect([
        AccountsUrlSchema,
        v.pipe(
          v.any(),
          v.description('Returns the value of the <code>AccountsUrl</code> property.'),
        ),
      ]),
      OrganizationalUnitIds: v.intersect([
        OrganizationalUnitIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
          ),
        ),
      ]),
      AccountFilterType: v.intersect([
        AccountFilterTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
  ),
)

export type DeploymentTargets = v.InferOutput<typeof DeploymentTargetsSchema>

export const StackSetOperationStatusReasonSchema = v.string()

export type StackSetOperationStatusReason = v.InferOutput<
  typeof StackSetOperationStatusReasonSchema
>

export const StackSetOperationStatusDetailsSchema = v.pipe(
  v.partial(
    v.object({
      FailedStackInstancesCount: v.intersect([
        FailedStackInstancesCountSchema,
        v.pipe(
          v.any(),
          v.description('The number of stack instances for which the StackSet operation failed.'),
        ),
      ]),
    }),
  ),
  v.description('Detailed information about the StackSet operation.'),
)

export type StackSetOperationStatusDetails = v.InferOutput<
  typeof StackSetOperationStatusDetailsSchema
>

export const StackSetOperationSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(v.any(), v.description('The unique ID of a stack set operation.')),
      ]),
      StackSetId: v.intersect([
        StackSetIdSchema,
        v.pipe(v.any(), v.description('The ID of the stack set.')),
      ]),
      Action: v.intersect([
        StackSetOperationActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of stack set operation: <code>CREATE</code>, <code>UPDATE</code>, or <code>DELETE</code>. Create and delete operations affect only the specified stack set instances that are associated with the specified stack set. Update operations affect both the stack set itself, in addition to <i>all</i> associated stack set instances.',
          ),
        ),
      ]),
      Status: v.intersect([
        StackSetOperationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the operation.</p> <ul> <li> <p> <code>FAILED</code>: The operation exceeded the specified failure tolerance. The failure tolerance value that you\'ve set for an operation is applied for each Region during stack create and update operations. If the number of failed stacks within a Region exceeds the failure tolerance, the status of the operation in the Region is set to <code>FAILED</code>. This in turn sets the status of the operation as a whole to <code>FAILED</code>, and CloudFormation cancels the operation in any remaining Regions.</p> </li> <li> <p> <code>QUEUED</code>: [Service-managed permissions] For automatic deployments that require a sequence of operations, the operation is queued to be performed. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-status-codes">stack set operation status codes</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>RUNNING</code>: The operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the operation.</p> </li> <li> <p> <code>STOPPING</code>: The operation is in the process of stopping, at user request.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation completed creating or updating all the specified stacks without exceeding the failure tolerance for the operation.</p> </li> </ul>',
          ),
        ),
      ]),
      OperationPreferences: v.intersect([
        StackSetOperationPreferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The preferences for how CloudFormation performs this stack set operation.',
          ),
        ),
      ]),
      RetainStacks: v.intersect([
        RetainStacksNullableSchema,
        v.pipe(
          v.any(),
          v.description(
            "For stack set operations of action type <code>DELETE</code>, specifies whether to remove the stack instances from the specified stack set, but doesn't delete the stacks. You can't re-associate a retained stack, or add an existing, saved stack to a new stack set.",
          ),
        ),
      ]),
      AdministrationRoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM role used to perform this stack set operation.</p> <p>Use customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Define Permissions for Multiple Administrators</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
      ExecutionRoleName: v.intersect([
        ExecutionRoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the IAM execution role used to create or update the stack set.</p> <p>Use customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
          ),
        ),
      ]),
      CreationTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the operation was initiated. Note that the creation times for the stack set operation might differ from the creation time of the individual stacks themselves. This is because CloudFormation needs to perform preparatory work for the operation, such as dispatching the work to the requested Regions, before actually creating the first stacks.',
          ),
        ),
      ]),
      EndTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time at which the stack set operation ended, across all accounts and Regions specified. Note that this doesn't necessarily mean that the stack set operation was successful, or even attempted, in each account or Region.",
          ),
        ),
      ]),
      DeploymentTargets: v.intersect([
        DeploymentTargetsSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Service-managed permissions] The Organizations accounts affected by the stack operation.',
          ),
        ),
      ]),
      StackSetDriftDetectionDetails: v.intersect([
        StackSetDriftDetectionDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Detailed information about the drift status of the stack set. This includes information about drift operations currently being performed on the stack set.</p> <p>This information will only be present for stack set operations whose <code>Action</code> type is <code>DETECT_DRIFT</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting Unmanaged Changes in Stack Sets</a> in the CloudFormation User Guide.</p>',
          ),
        ),
      ]),
      StatusReason: v.intersect([
        StackSetOperationStatusReasonSchema,
        v.pipe(v.any(), v.description('The status of the operation in details.')),
      ]),
      StatusDetails: v.intersect([
        StackSetOperationStatusDetailsSchema,
        v.pipe(v.any(), v.description('Detailed information about the StackSet operation.')),
      ]),
    }),
  ),
  v.description('The structure that contains information about a stack set operation.'),
)

export type StackSetOperation = v.InferOutput<typeof StackSetOperationSchema>

export const DescribeStackSetOperationOutputSchema = v.partial(
  v.object({
    StackSetOperation: v.intersect([
      StackSetOperationSchema,
      v.pipe(v.any(), v.description('The specified stack set operation.')),
    ]),
  }),
)

export type DescribeStackSetOperationOutput = v.InferOutput<
  typeof DescribeStackSetOperationOutputSchema
>

export const DeletionTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DeletionTime = v.InferOutput<typeof DeletionTimeSchema>

export const LastUpdatedTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastUpdatedTime = v.InferOutput<typeof LastUpdatedTimeSchema>

export const StackStatusSchema = v.picklist([
  'CREATE_IN_PROGRESS',
  'CREATE_FAILED',
  'CREATE_COMPLETE',
  'ROLLBACK_IN_PROGRESS',
  'ROLLBACK_FAILED',
  'ROLLBACK_COMPLETE',
  'DELETE_IN_PROGRESS',
  'DELETE_FAILED',
  'DELETE_COMPLETE',
  'UPDATE_IN_PROGRESS',
  'UPDATE_COMPLETE_CLEANUP_IN_PROGRESS',
  'UPDATE_COMPLETE',
  'UPDATE_FAILED',
  'UPDATE_ROLLBACK_IN_PROGRESS',
  'UPDATE_ROLLBACK_FAILED',
  'UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS',
  'UPDATE_ROLLBACK_COMPLETE',
  'REVIEW_IN_PROGRESS',
  'IMPORT_IN_PROGRESS',
  'IMPORT_COMPLETE',
  'IMPORT_ROLLBACK_IN_PROGRESS',
  'IMPORT_ROLLBACK_FAILED',
  'IMPORT_ROLLBACK_COMPLETE',
])

export type StackStatus = v.InferOutput<typeof StackStatusSchema>

export const StackStatusReasonSchema = v.string()

export type StackStatusReason = v.InferOutput<typeof StackStatusReasonSchema>

export const DisableRollbackSchema = v.boolean()

export type DisableRollback = v.InferOutput<typeof DisableRollbackSchema>

export const TimeoutMinutesSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type TimeoutMinutes = v.InferOutput<typeof TimeoutMinutesSchema>

export const OutputKeySchema = v.string()

export type OutputKey = v.InferOutput<typeof OutputKeySchema>

export const OutputValueSchema = v.string()

export type OutputValue = v.InferOutput<typeof OutputValueSchema>

export const ExportNameSchema = v.string()

export type ExportName = v.InferOutput<typeof ExportNameSchema>

export const OutputSchema = v.pipe(
  v.partial(
    v.object({
      OutputKey: v.intersect([
        OutputKeySchema,
        v.pipe(v.any(), v.description('The key associated with the output.')),
      ]),
      OutputValue: v.intersect([
        OutputValueSchema,
        v.pipe(v.any(), v.description('The value associated with the output.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('User defined description associated with the output.')),
      ]),
      ExportName: v.intersect([
        ExportNameSchema,
        v.pipe(v.any(), v.description('The name of the export associated with the output.')),
      ]),
    }),
  ),
  v.description('The Output data type.'),
)

export type Output = v.InferOutput<typeof OutputSchema>

export const OutputsSchema = v.array(OutputSchema)

export type Outputs = v.InferOutput<typeof OutputsSchema>

export const EnableTerminationProtectionSchema = v.boolean()

export type EnableTerminationProtection = v.InferOutput<typeof EnableTerminationProtectionSchema>

export const StackDriftInformationSchema = v.pipe(
  v.object({
    StackDriftStatus: v.intersect([
      StackDriftStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Status of the stack's actual configuration compared to its expected template configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
        ),
      ),
    ]),
    LastCheckTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Most recent time when a drift detection operation was initiated on the stack, or any of its individual resources that support drift detection.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "Contains information about whether the stack's actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted.",
  ),
)

export type StackDriftInformation = v.InferOutput<typeof StackDriftInformationSchema>

export const RetainExceptOnCreateSchema = v.boolean()

export type RetainExceptOnCreate = v.InferOutput<typeof RetainExceptOnCreateSchema>

export const StackSchema = v.pipe(
  v.object({
    StackId: v.optional(
      v.intersect([
        StackIdSchema,
        v.pipe(v.any(), v.description('Unique identifier of the stack.')),
      ]),
    ),
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(v.any(), v.description('The name associated with the stack.')),
    ]),
    ChangeSetId: v.optional(
      v.intersect([
        ChangeSetIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the change set.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A user-defined description associated with the stack.')),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        ParametersSchema,
        v.pipe(v.any(), v.description('A list of <code>Parameter</code> structures.')),
      ]),
    ),
    CreationTime: v.intersect([
      CreationTimeSchema,
      v.pipe(v.any(), v.description('The time at which the stack was created.')),
    ]),
    DeletionTime: v.optional(
      v.intersect([
        DeletionTimeSchema,
        v.pipe(v.any(), v.description('The time the stack was deleted.')),
      ]),
    ),
    LastUpdatedTime: v.optional(
      v.intersect([
        LastUpdatedTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the stack was last updated. This field will only be returned if the stack has been updated at least once.',
          ),
        ),
      ]),
    ),
    RollbackConfiguration: v.optional(
      v.intersect([
        RollbackConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
          ),
        ),
      ]),
    ),
    StackStatus: v.intersect([
      StackStatusSchema,
      v.pipe(v.any(), v.description('Current status of the stack.')),
    ]),
    StackStatusReason: v.optional(
      v.intersect([
        StackStatusReasonSchema,
        v.pipe(v.any(), v.description('Success/failure message associated with the stack status.')),
      ]),
    ),
    DisableRollback: v.optional(
      v.intersect([
        DisableRollbackSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Boolean to enable or disable rollback on stack creation failures:</p> <ul> <li> <p> <code>true</code>: disable rollback.</p> </li> <li> <p> <code>false</code>: enable rollback.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    NotificationARNs: v.optional(
      v.intersect([
        NotificationARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon SNS topic Amazon Resource Names (ARNs) to which stack related events are published.',
          ),
        ),
      ]),
    ),
    TimeoutInMinutes: v.optional(
      v.intersect([
        TimeoutMinutesSchema,
        v.pipe(
          v.any(),
          v.description('The amount of time within which stack creation should complete.'),
        ),
      ]),
    ),
    Capabilities: v.optional(
      v.intersect([
        CapabilitiesSchema,
        v.pipe(v.any(), v.description('The capabilities allowed in the stack.')),
      ]),
    ),
    Outputs: v.optional(
      v.intersect([OutputsSchema, v.pipe(v.any(), v.description('A list of output structures.'))]),
    ),
    RoleARN: v.optional(
      v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that's associated with the stack. During a stack operation, CloudFormation uses this role's credentials to make calls on your behalf.",
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>Tag</code>s that specify information about the stack.'),
        ),
      ]),
    ),
    EnableTerminationProtection: v.optional(
      v.intersect([
        EnableTerminationProtectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether termination protection is enabled for the stack.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    ParentId: v.optional(
      v.intersect([
        StackIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the direct parent of this stack. For the first level of nested stacks, the root stack is also the parent stack.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    RootId: v.optional(
      v.intersect([
        StackIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the top-level stack to which the nested stack ultimately belongs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    DriftInformation: v.optional(
      v.intersect([
        StackDriftInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
          ),
        ),
      ]),
    ),
    RetainExceptOnCreate: v.optional(
      v.intersect([
        RetainExceptOnCreateSchema,
        v.pipe(
          v.any(),
          v.description(
            'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The Stack data type.'),
)

export type Stack = v.InferOutput<typeof StackSchema>

export const StacksSchema = v.array(StackSchema)

export type Stacks = v.InferOutput<typeof StacksSchema>

export const DescribeStacksOutputSchema = v.pipe(
  v.partial(
    v.object({
      Stacks: v.intersect([
        StacksSchema,
        v.pipe(v.any(), v.description('A list of stack structures.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the output exceeds 1 MB in size, a string that identifies the next page of stacks. If no additional page exists, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for a <a>DescribeStacks</a> action.'),
)

export type DescribeStacksOutput = v.InferOutput<typeof DescribeStacksOutputSchema>

export const RegistryTypeSchema = v.picklist(['RESOURCE', 'MODULE', 'HOOK'])

export type RegistryType = v.InferOutput<typeof RegistryTypeSchema>

export const TypeVersionIdSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TypeVersionId = v.InferOutput<typeof TypeVersionIdSchema>

export const IsDefaultVersionSchema = v.boolean()

export type IsDefaultVersion = v.InferOutput<typeof IsDefaultVersionSchema>

export const TypeTestsStatusSchema = v.picklist(['PASSED', 'FAILED', 'IN_PROGRESS', 'NOT_TESTED'])

export type TypeTestsStatus = v.InferOutput<typeof TypeTestsStatusSchema>

export const TypeTestsStatusDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type TypeTestsStatusDescription = v.InferOutput<typeof TypeTestsStatusDescriptionSchema>

export const TypeSchemaSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16777216))

export type TypeSchema = v.InferOutput<typeof TypeSchemaSchema>

export const ProvisioningTypeSchema = v.picklist([
  'NON_PROVISIONABLE',
  'IMMUTABLE',
  'FULLY_MUTABLE',
])

export type ProvisioningType = v.InferOutput<typeof ProvisioningTypeSchema>

export const DeprecatedStatusSchema = v.picklist(['LIVE', 'DEPRECATED'])

export type DeprecatedStatus = v.InferOutput<typeof DeprecatedStatusSchema>

export const LoggingConfigSchema = v.pipe(
  v.object({
    LogRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
        ),
      ),
    ]),
    LogGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
        ),
      ),
    ]),
  }),
  v.description('Contains logging configuration information for an extension.'),
)

export type LoggingConfig = v.InferOutput<typeof LoggingConfigSchema>

export const SupportedMajorVersionSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(65535),
)

export type SupportedMajorVersion = v.InferOutput<typeof SupportedMajorVersionSchema>

export const SupportedMajorVersionsSchema = v.array(SupportedMajorVersionSchema)

export type SupportedMajorVersions = v.InferOutput<typeof SupportedMajorVersionsSchema>

export const RequiredActivatedTypeSchema = v.pipe(
  v.partial(
    v.object({
      TypeNameAlias: v.intersect([
        TypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'An alias assigned to the public extension, in this account and Region. If you specify an alias for the extension, CloudFormation treats the alias as the extension type name within this account and Region. You must use the alias to refer to the extension in your templates, API calls, and CloudFormation console.',
          ),
        ),
      ]),
      OriginalTypeName: v.intersect([
        TypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
      PublisherId: v.intersect([
        PublisherIdSchema,
        v.pipe(v.any(), v.description('The publisher ID of the extension publisher.')),
      ]),
      SupportedMajorVersions: v.intersect([
        SupportedMajorVersionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the major versions of the extension type that the macro supports.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>For extensions that are modules, a public third-party extension that must be activated in your account in order for the module itself to be activated.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html#module-enabling">Activating public modules for use in your account</a> in the <i>CloudFormation User Guide</i>.</p>',
  ),
)

export type RequiredActivatedType = v.InferOutput<typeof RequiredActivatedTypeSchema>

export const RequiredActivatedTypesSchema = v.array(RequiredActivatedTypeSchema)

export type RequiredActivatedTypes = v.InferOutput<typeof RequiredActivatedTypesSchema>

export const VisibilitySchema = v.picklist(['PUBLIC', 'PRIVATE'])

export type Visibility = v.InferOutput<typeof VisibilitySchema>

export const OptionalSecureUrlSchema = v.pipe(v.string(), v.maxCodePoints(4096))

export type OptionalSecureUrl = v.InferOutput<typeof OptionalSecureUrlSchema>

export const ConfigurationSchemaSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(60000),
)

export type ConfigurationSchema = v.InferOutput<typeof ConfigurationSchemaSchema>

export const PublicVersionNumberSchema = v.pipe(
  v.string(),
  v.regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/),
  v.minCodePoints(5),
)

export type PublicVersionNumber = v.InferOutput<typeof PublicVersionNumberSchema>

export const IsActivatedSchema = v.boolean()

export type IsActivated = v.InferOutput<typeof IsActivatedSchema>

export const AutoUpdateSchema = v.boolean()

export type AutoUpdate = v.InferOutput<typeof AutoUpdateSchema>

export const DescribeTypeOutputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      TypeArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the extension.')),
    ]),
    Type: v.intersect([
      RegistryTypeSchema,
      v.pipe(v.any(), v.description('The kind of extension.')),
    ]),
    TypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the extension.</p> <p>If the extension is a public third-party type you have activated with a type name alias, CloudFormation returns the type name alias. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p>',
        ),
      ),
    ]),
    DefaultVersionId: v.intersect([
      TypeVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the default version of the extension. The default version is used when the extension version isn\'t specified.</p> <p>This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon Web Services and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>To set the default version of an extension, use <a>SetTypeDefaultVersion</a>.</p>',
        ),
      ),
    ]),
    IsDefaultVersion: v.intersect([
      IsDefaultVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether the specified extension version is set as the default version.</p> <p>This applies only to private extensions you have registered in your account, and extensions published by Amazon Web Services. For public third-party extensions, whether they are activated in your account, CloudFormation returns <code>null</code>.</p>',
        ),
      ),
    ]),
    TypeTestsStatus: v.intersect([
      TypeTestsStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The contract test status of the registered extension version. To return the extension test status of a specific extension version, you must specify <code>VersionId</code>.</p> <p>This applies only to registered private extension versions. CloudFormation doesn\'t return this information for public extensions, whether they are activated in your account.</p> <ul> <li> <p> <code>PASSED</code>: The extension has passed all its contract tests.</p> <p>An extension must have a test status of <code>PASSED</code> before it can be published. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-publish.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation Command Line Interface User Guide</i>.</p> </li> <li> <p> <code>FAILED</code>: The extension has failed one or more contract tests.</p> </li> <li> <p> <code>IN_PROGRESS</code>: Contract tests are currently being performed on the extension.</p> </li> <li> <p> <code>NOT_TESTED</code>: Contract tests haven\'t been performed on the extension.</p> </li> </ul>',
        ),
      ),
    ]),
    TypeTestsStatusDescription: v.intersect([
      TypeTestsStatusDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The description of the test status. To return the extension test status of a specific extension version, you must specify <code>VersionId</code>.</p> <p>This applies only to registered private extension versions. CloudFormation doesn't return this information for public extensions, whether they are activated in your account.</p>",
        ),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the extension.')),
    ]),
    Schema: v.intersect([
      TypeSchemaSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The schema that defines the extension.</p> <p>For more information about extension schemas, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-schema.html">Resource Provider Schema</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
        ),
      ),
    ]),
    ProvisioningType: v.intersect([
      ProvisioningTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>For resource type extensions, the provisioning behavior of the resource type. CloudFormation determines the provisioning type during registration, based on the types of handlers in the schema handler package submitted.</p> <p>Valid values include:</p> <ul> <li> <p> <code>FULLY_MUTABLE</code>: The resource type includes an update handler to process updates to the type during stack update operations.</p> </li> <li> <p> <code>IMMUTABLE</code>: The resource type doesn't include an update handler, so the type can't be updated and must instead be replaced during stack update operations.</p> </li> <li> <p> <code>NON_PROVISIONABLE</code>: The resource type doesn't include all the following handlers, and therefore can't actually be provisioned.</p> <ul> <li> <p>create</p> </li> <li> <p>read</p> </li> <li> <p>delete</p> </li> </ul> </li> </ul>",
        ),
      ),
    ]),
    DeprecatedStatus: v.intersect([
      DeprecatedStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The deprecation status of the extension version.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension is activated or registered and can be used in CloudFormation operations, dependent on its provisioning behavior and visibility scope.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension has been deactivated or deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul> <p>For public third-party extensions, CloudFormation returns <code>null</code>.</p>',
        ),
      ),
    ]),
    LoggingConfig: v.intersect([
      LoggingConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains logging configuration information for private extensions. This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon Web Services and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.',
        ),
      ),
    ]),
    RequiredActivatedTypes: v.intersect([
      RequiredActivatedTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          'For extensions that are modules, the public third-party extensions that must be activated in your account in order for the module itself to be activated.',
        ),
      ),
    ]),
    ExecutionRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the IAM execution role used to register the extension. This applies only to private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>If the registered extension calls any Amazon Web Services APIs, you must create an <i> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM execution role</a> </i> that includes the necessary permissions to call those Amazon Web Services APIs, and provision that execution role in your account. CloudFormation then assumes that execution role to provide your extension with the appropriate credentials.</p>',
        ),
      ),
    ]),
    Visibility: v.intersect([
      VisibilitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The scope at which the extension is visible and usable in CloudFormation operations.</p> <p>Valid values include:</p> <ul> <li> <p> <code>PRIVATE</code>: The extension is only visible and usable within the account in which it is registered. CloudFormation marks any extensions you register as <code>PRIVATE</code>.</p> </li> <li> <p> <code>PUBLIC</code>: The extension is publicly visible and usable within any Amazon Web Services account.</p> </li> </ul>',
        ),
      ),
    ]),
    SourceUrl: v.intersect([
      OptionalSecureUrlSchema,
      v.pipe(v.any(), v.description('The URL of the source code for the extension.')),
    ]),
    DocumentationUrl: v.intersect([
      OptionalSecureUrlSchema,
      v.pipe(
        v.any(),
        v.description('The URL of a page providing detailed documentation for this extension.'),
      ),
    ]),
    LastUpdated: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When the specified extension version was registered. This applies only to:</p> <ul> <li> <p>Private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> </li> <li> <p>Public extensions you have activated in your account with auto-update specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p> </li> </ul>',
        ),
      ),
    ]),
    TimeCreated: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'When the specified private extension version was registered or activated in your account.',
        ),
      ),
    ]),
    ConfigurationSchema: v.intersect([
      ConfigurationSchemaSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A JSON string that represent the current configuration data for the extension in this account and Region.</p> <p>To set the configuration data for an extension, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
        ),
      ),
    ]),
    PublisherId: v.intersect([
      PublisherIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The publisher ID of the extension publisher.</p> <p>This applies only to public third-party extensions. For private registered extensions, and extensions provided by Amazon Web Services, CloudFormation returns <code>null</code>.</p>',
        ),
      ),
    ]),
    OriginalTypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For public extensions that have been activated for this account and Region, the type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
        ),
      ),
    ]),
    OriginalTypeArn: v.intersect([
      TypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'For public extensions that have been activated for this account and Region, the Amazon Resource Name (ARN) of the public extension.',
        ),
      ),
    ]),
    PublicVersionNumber: v.intersect([
      PublicVersionNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The version number of a public third-party extension.</p> <p>This applies only if you specify a public extension you have activated in your account, or specify a public extension without specifying a version. For all other extensions, CloudFormation returns <code>null</code>.</p>',
        ),
      ),
    ]),
    LatestPublicVersion: v.intersect([
      PublicVersionNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The latest version of a public extension <i>that is available</i> for use.</p> <p>This only applies if you specify a public extension, and you don't specify a version. For all other requests, CloudFormation returns <code>null</code>.</p>",
        ),
      ),
    ]),
    IsActivated: v.intersect([
      IsActivatedSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether the extension is activated in the account and Region.</p> <p>This only applies to public third-party extensions. For all other extensions, CloudFormation returns <code>null</code>.</p>',
        ),
      ),
    ]),
    AutoUpdate: v.intersect([
      AutoUpdateSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether CloudFormation automatically updates the extension in this account and Region when a new <i>minor</i> version is published by the extension publisher. Major versions released by the publisher must be manually updated. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable">Activating public extensions for use in your account</a> in the <i>CloudFormation User Guide</i>.',
        ),
      ),
    ]),
  }),
)

export type DescribeTypeOutput = v.InferOutput<typeof DescribeTypeOutputSchema>

export const RegistrationStatusSchema = v.picklist(['COMPLETE', 'IN_PROGRESS', 'FAILED'])

export type RegistrationStatus = v.InferOutput<typeof RegistrationStatusSchema>

export const DescribeTypeRegistrationOutputSchema = v.partial(
  v.object({
    ProgressStatus: v.intersect([
      RegistrationStatusSchema,
      v.pipe(v.any(), v.description('The current status of the extension registration request.')),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the extension registration request.')),
    ]),
    TypeArn: v.intersect([
      TypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the extension being registered.</p> <p>For registration requests with a <code>ProgressStatus</code> of other than <code>COMPLETE</code>, this will be <code>null</code>.</p>',
        ),
      ),
    ]),
    TypeVersionArn: v.intersect([
      TypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of this specific version of the extension being registered.</p> <p>For registration requests with a <code>ProgressStatus</code> of other than <code>COMPLETE</code>, this will be <code>null</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeTypeRegistrationOutput = v.InferOutput<
  typeof DescribeTypeRegistrationOutputSchema
>

export const DetectStackDriftOutputSchema = v.object({
  StackDriftDetectionId: v.intersect([
    StackDriftDetectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of drift results CloudFormation retains for any given stack, and for how long, may vary.</p>',
      ),
    ),
  ]),
})

export type DetectStackDriftOutput = v.InferOutput<typeof DetectStackDriftOutputSchema>

export const DetectStackResourceDriftOutputSchema = v.object({
  StackResourceDrift: v.intersect([
    StackResourceDriftSchema,
    v.pipe(
      v.any(),
      v.description(
        "Information about whether the resource's actual configuration has drifted from its expected template configuration, including actual and expected property values and any differences detected.",
      ),
    ),
  ]),
})

export type DetectStackResourceDriftOutput = v.InferOutput<
  typeof DetectStackResourceDriftOutputSchema
>

export const DetectStackSetDriftOutputSchema = v.partial(
  v.object({
    OperationId: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the drift detection stack set operation.</p> <p>You can use this operation ID with <a>DescribeStackSetOperation</a> to monitor the progress of the drift detection operation.</p>',
        ),
      ),
    ]),
  }),
)

export type DetectStackSetDriftOutput = v.InferOutput<typeof DetectStackSetDriftOutputSchema>

export const UrlSchema = v.string()

export type Url = v.InferOutput<typeof UrlSchema>

export const EstimateTemplateCostOutputSchema = v.pipe(
  v.partial(
    v.object({
      Url: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for a <a>EstimateTemplateCost</a> action.'),
)

export type EstimateTemplateCostOutput = v.InferOutput<typeof EstimateTemplateCostOutputSchema>

export const ExecuteChangeSetOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output for the <a>ExecuteChangeSet</a> action.'),
)

export type ExecuteChangeSetOutput = v.InferOutput<typeof ExecuteChangeSetOutputSchema>

export const StackPolicyBodySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))

export type StackPolicyBody = v.InferOutput<typeof StackPolicyBodySchema>

export const GetStackPolicyOutputSchema = v.pipe(
  v.partial(
    v.object({
      StackPolicyBody: v.intersect([
        StackPolicyBodySchema,
        v.pipe(
          v.any(),
          v.description(
            'Structure containing the stack policy body. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent Updates to Stack Resources</a> in the CloudFormation User Guide.)',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for the <a>GetStackPolicy</a> action.'),
)

export type GetStackPolicyOutput = v.InferOutput<typeof GetStackPolicyOutputSchema>

export const TemplateStageSchema = v.picklist(['Original', 'Processed'])

export type TemplateStage = v.InferOutput<typeof TemplateStageSchema>

export const StageListSchema = v.array(TemplateStageSchema)

export type StageList = v.InferOutput<typeof StageListSchema>

export const GetTemplateOutputSchema = v.pipe(
  v.partial(
    v.object({
      TemplateBody: v.intersect([
        TemplateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Structure containing the template body. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>CloudFormation returns the same template that was used when the stack was created.</p>',
          ),
        ),
      ]),
      StagesAvailable: v.intersect([
        StageListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stage of the template that you can retrieve. For stacks, the <code>Original</code> and <code>Processed</code> templates are always available. For change sets, the <code>Original</code> template is always available. After CloudFormation finishes creating the change set, the <code>Processed</code> template becomes available.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for <a>GetTemplate</a> action.'),
)

export type GetTemplateOutput = v.InferOutput<typeof GetTemplateOutputSchema>

export const ParameterTypeSchema = v.string()

export type ParameterType = v.InferOutput<typeof ParameterTypeSchema>

export const NoEchoSchema = v.boolean()

export type NoEcho = v.InferOutput<typeof NoEchoSchema>

export const AllowedValueSchema = v.string()

export type AllowedValue = v.InferOutput<typeof AllowedValueSchema>

export const AllowedValuesSchema = v.array(AllowedValueSchema)

export type AllowedValues = v.InferOutput<typeof AllowedValuesSchema>

export const ParameterConstraintsSchema = v.pipe(
  v.partial(
    v.object({
      AllowedValues: v.intersect([
        AllowedValuesSchema,
        v.pipe(v.any(), v.description('A list of values that are permitted for a parameter.')),
      ]),
    }),
  ),
  v.description(
    'A set of criteria that CloudFormation uses to validate parameter values. Although other constraints might be defined in the stack template, CloudFormation returns only the <code>AllowedValues</code> property.',
  ),
)

export type ParameterConstraints = v.InferOutput<typeof ParameterConstraintsSchema>

export const ParameterDeclarationSchema = v.pipe(
  v.partial(
    v.object({
      ParameterKey: v.intersect([
        ParameterKeySchema,
        v.pipe(v.any(), v.description("The name that's associated with the parameter.")),
      ]),
      DefaultValue: v.intersect([
        ParameterValueSchema,
        v.pipe(v.any(), v.description('The default value of the parameter.')),
      ]),
      ParameterType: v.intersect([
        ParameterTypeSchema,
        v.pipe(v.any(), v.description('The type of parameter.')),
      ]),
      NoEcho: v.intersect([
        NoEchoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Flag that indicates whether the parameter value is shown as plain text in logs and in the Amazon Web Services Management Console.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description("The description that's associate with the parameter.")),
      ]),
      ParameterConstraints: v.intersect([
        ParameterConstraintsSchema,
        v.pipe(
          v.any(),
          v.description('The criteria that CloudFormation uses to validate parameter values.'),
        ),
      ]),
    }),
  ),
  v.description('The ParameterDeclaration data type.'),
)

export type ParameterDeclaration = v.InferOutput<typeof ParameterDeclarationSchema>

export const ParameterDeclarationsSchema = v.array(ParameterDeclarationSchema)

export type ParameterDeclarations = v.InferOutput<typeof ParameterDeclarationsSchema>

export const CapabilitiesReasonSchema = v.string()

export type CapabilitiesReason = v.InferOutput<typeof CapabilitiesReasonSchema>

export const ResourceTypesSchema = v.array(ResourceTypeSchema)

export type ResourceTypes = v.InferOutput<typeof ResourceTypesSchema>

export const VersionSchema = v.string()

export type Version = v.InferOutput<typeof VersionSchema>

export const TransformNameSchema = v.string()

export type TransformName = v.InferOutput<typeof TransformNameSchema>

export const TransformsListSchema = v.array(TransformNameSchema)

export type TransformsList = v.InferOutput<typeof TransformsListSchema>

export const LogicalResourceIdsSchema = v.pipe(
  v.array(LogicalResourceIdSchema),
  v.minLength(1),
  v.maxLength(200),
)

export type LogicalResourceIds = v.InferOutput<typeof LogicalResourceIdsSchema>

export const ResourceIdentifierPropertyKeySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ResourceIdentifierPropertyKey = v.InferOutput<
  typeof ResourceIdentifierPropertyKeySchema
>

export const ResourceIdentifiersSchema = v.array(ResourceIdentifierPropertyKeySchema)

export type ResourceIdentifiers = v.InferOutput<typeof ResourceIdentifiersSchema>

export const ResourceIdentifierSummarySchema = v.pipe(
  v.partial(
    v.object({
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The template resource type of the target resources, such as <code>AWS::S3::Bucket</code>.',
          ),
        ),
      ]),
      LogicalResourceIds: v.intersect([
        LogicalResourceIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The logical IDs of the target resources of the specified <code>ResourceType</code>, as defined in the import template.',
          ),
        ),
      ]),
      ResourceIdentifiers: v.intersect([
        ResourceIdentifiersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource properties you can provide during the import to identify your target resources. For example, <code>BucketName</code> is a possible identifier property for <code>AWS::S3::Bucket</code> resources.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the target resources of a specific type in your import template (for example, all <code>AWS::S3::Bucket</code> resources) and the properties you can provide during the import to identify resources of that type.',
  ),
)

export type ResourceIdentifierSummary = v.InferOutput<typeof ResourceIdentifierSummarySchema>

export const ResourceIdentifierSummariesSchema = v.array(ResourceIdentifierSummarySchema)

export type ResourceIdentifierSummaries = v.InferOutput<typeof ResourceIdentifierSummariesSchema>

export const WarningsSchema = v.pipe(
  v.partial(
    v.object({
      UnrecognizedResourceTypes: v.intersect([
        ResourceTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of all of the unrecognized resource types. This is only returned if the <code>TemplateSummaryConfig</code> parameter has the <code>TreatUnrecognizedResourceTypesAsWarning</code> configuration set to <code>True</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains any warnings returned by the <code>GetTemplateSummary</code> API action.',
  ),
)

export type Warnings = v.InferOutput<typeof WarningsSchema>

export const GetTemplateSummaryOutputSchema = v.pipe(
  v.partial(
    v.object({
      Parameters: v.intersect([
        ParameterDeclarationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of parameter declarations that describe various properties for each parameter.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The value that's defined in the <code>Description</code> property of the template.",
          ),
        ),
      ]),
      Capabilities: v.intersect([
        CapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The capabilities found within the template. If your template contains IAM resources, you must specify the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> value for this parameter when you use the <a>CreateStack</a> or <a>UpdateStack</a> actions with your template; otherwise, those actions return an <code>InsufficientCapabilities</code> error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p>',
          ),
        ),
      ]),
      CapabilitiesReason: v.intersect([
        CapabilitiesReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of resources that generated the values in the <code>Capabilities</code> response element.',
          ),
        ),
      ]),
      ResourceTypes: v.intersect([
        ResourceTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of all the template resource types that are defined in the template, such as <code>AWS::EC2::Instance</code>, <code>AWS::Dynamo::Table</code>, and <code>Custom::MyCustomInstance</code>.',
          ),
        ),
      ]),
      Version: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services template format version, which identifies the capabilities of the template.',
          ),
        ),
      ]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            "The value that's defined for the <code>Metadata</code> property of the template.",
          ),
        ),
      ]),
      DeclaredTransforms: v.intersect([
        TransformsListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the transforms that are declared in the template.'),
        ),
      ]),
      ResourceIdentifierSummaries: v.intersect([
        ResourceIdentifierSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of resource identifier summaries that describe the target resources of an import operation and the properties you can provide during the import to identify the target resources. For example, <code>BucketName</code> is a possible identifier property for an <code>AWS::S3::Bucket</code> resource.',
          ),
        ),
      ]),
      Warnings: v.intersect([
        WarningsSchema,
        v.pipe(v.any(), v.description('An object containing any warnings returned.')),
      ]),
    }),
  ),
  v.description('The output for the <a>GetTemplateSummary</a> action.'),
)

export type GetTemplateSummaryOutput = v.InferOutput<typeof GetTemplateSummaryOutputSchema>

export const TreatUnrecognizedResourceTypesAsWarningsSchema = v.boolean()

export type TreatUnrecognizedResourceTypesAsWarnings = v.InferOutput<
  typeof TreatUnrecognizedResourceTypesAsWarningsSchema
>

export const ImportStacksToStackSetOutputSchema = v.partial(
  v.object({
    OperationId: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(v.any(), v.description('The unique identifier for the stack set operation.')),
    ]),
  }),
)

export type ImportStacksToStackSetOutput = v.InferOutput<typeof ImportStacksToStackSetOutputSchema>

export const StackNotFoundExceptionSchema = v.any()

export type StackNotFoundException = v.InferOutput<typeof StackNotFoundExceptionSchema>

export const ChangeSetSummarySchema = v.pipe(
  v.partial(
    v.object({
      StackId: v.intersect([
        StackIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the stack with which the change set is associated.'),
        ),
      ]),
      StackName: v.intersect([
        StackNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the stack with which the change set is associated.'),
        ),
      ]),
      ChangeSetId: v.intersect([
        ChangeSetIdSchema,
        v.pipe(v.any(), v.description('The ID of the change set.')),
      ]),
      ChangeSetName: v.intersect([
        ChangeSetNameSchema,
        v.pipe(v.any(), v.description('The name of the change set.')),
      ]),
      ExecutionStatus: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the change set execution status is <code>AVAILABLE</code>, you can execute the change set. If you can't execute the change set, the status indicates why. For example, a change set might be in an <code>UNAVAILABLE</code> state because CloudFormation is still creating it or in an <code>OBSOLETE</code> state because the stack was already updated.",
          ),
        ),
      ]),
      Status: v.intersect([
        ChangeSetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of the change set, such as <code>CREATE_IN_PROGRESS</code>, <code>CREATE_COMPLETE</code>, or <code>FAILED</code>.',
          ),
        ),
      ]),
      StatusReason: v.intersect([
        ChangeSetStatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            "A description of the change set's status. For example, if your change set is in the <code>FAILED</code> state, CloudFormation shows the error message.",
          ),
        ),
      ]),
      CreationTime: v.intersect([
        CreationTimeSchema,
        v.pipe(v.any(), v.description('The start time when the change set was created, in UTC.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Descriptive information about the change set.')),
      ]),
      IncludeNestedStacks: v.intersect([
        IncludeNestedStacksSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the current setting of <code>IncludeNestedStacks</code> for the change set.',
          ),
        ),
      ]),
      ParentChangeSetId: v.intersect([
        ChangeSetIdSchema,
        v.pipe(v.any(), v.description('The parent change set ID.')),
      ]),
      RootChangeSetId: v.intersect([
        ChangeSetIdSchema,
        v.pipe(v.any(), v.description('The root change set ID.')),
      ]),
    }),
  ),
  v.description(
    "The <code>ChangeSetSummary</code> structure describes a change set, its status, and the stack with which it's associated.",
  ),
)

export type ChangeSetSummary = v.InferOutput<typeof ChangeSetSummarySchema>

export const ChangeSetSummariesSchema = v.array(ChangeSetSummarySchema)

export type ChangeSetSummaries = v.InferOutput<typeof ChangeSetSummariesSchema>

export const ListChangeSetsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Summaries: v.intersect([
        ChangeSetSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>ChangeSetSummary</code> structures that provides the ID and status of each change set for the specified stack.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the output exceeds 1 MB, a string that identifies the next page of change sets. If there is no additional page, this value is <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for the <a>ListChangeSets</a> action.'),
)

export type ListChangeSetsOutput = v.InferOutput<typeof ListChangeSetsOutputSchema>

export const ExportValueSchema = v.string()

export type ExportValue = v.InferOutput<typeof ExportValueSchema>

export const ExportSchema = v.pipe(
  v.partial(
    v.object({
      ExportingStackId: v.intersect([
        StackIdSchema,
        v.pipe(
          v.any(),
          v.description('The stack that contains the exported output name and value.'),
        ),
      ]),
      Name: v.intersect([
        ExportNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of exported output value. Use this name and the <code>Fn::ImportValue</code> function to import the associated value into other stacks. The name is defined in the <code>Export</code> field in the associated stack's <code>Outputs</code> section.",
          ),
        ),
      ]),
      Value: v.intersect([
        ExportValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "The value of the exported output, such as a resource physical ID. This value is defined in the <code>Export</code> field in the associated stack's <code>Outputs</code> section.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>Export</code> structure describes the exported output values for a stack.',
  ),
)

export type Export = v.InferOutput<typeof ExportSchema>

export const ExportsSchema = v.array(ExportSchema)

export type Exports = v.InferOutput<typeof ExportsSchema>

export const ListExportsOutputSchema = v.partial(
  v.object({
    Exports: v.intersect([
      ExportsSchema,
      v.pipe(v.any(), v.description('The output for the <a>ListExports</a> action.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the output exceeds 100 exported output values, a string that identifies the next page of exports. If there is no additional page, this value is null.',
        ),
      ),
    ]),
  }),
)

export type ListExportsOutput = v.InferOutput<typeof ListExportsOutputSchema>

export const ImportsSchema = v.array(StackNameSchema)

export type Imports = v.InferOutput<typeof ImportsSchema>

export const ListImportsOutputSchema = v.partial(
  v.object({
    Imports: v.intersect([
      ImportsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of stack names that are importing the specified exported output value.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that identifies the next page of exports. If there is no additional page, this value is null.',
        ),
      ),
    ]),
  }),
)

export type ListImportsOutput = v.InferOutput<typeof ListImportsOutputSchema>

export const StackInstanceResourceDriftsSummarySchema = v.pipe(
  v.object({
    StackId: v.intersect([
      StackIdSchema,
      v.pipe(v.any(), v.description('The ID of the stack instance.')),
    ]),
    LogicalResourceId: v.intersect([
      LogicalResourceIdSchema,
      v.pipe(v.any(), v.description('The logical name of the resource specified in the template.')),
    ]),
    PhysicalResourceId: v.optional(
      v.intersect([
        PhysicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
          ),
        ),
      ]),
    ),
    PhysicalResourceIdContext: v.optional(
      v.intersect([
        PhysicalResourceIdContextSchema,
        v.pipe(
          v.any(),
          v.description(
            "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a unique resource that contains the targeted resource.",
          ),
        ),
      ]),
    ),
    ResourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
        ),
      ),
    ]),
    PropertyDifferences: v.optional(
      v.intersect([
        PropertyDifferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Status of the actual configuration of the resource compared to its expected configuration. These will be present only for resources whose <code>StackInstanceResourceDriftStatus</code> is <code>MODIFIED</code>. ',
          ),
        ),
      ]),
    ),
    StackResourceDriftStatus: v.intersect([
      StackResourceDriftStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The drift status of the resource in a stack instance.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
        ),
      ),
    ]),
    Timestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Time at which the stack instance drift detection operation was initiated.'),
      ),
    ]),
  }),
  v.description(
    'The structure containing summary information about resource drifts for a stack instance.',
  ),
)

export type StackInstanceResourceDriftsSummary = v.InferOutput<
  typeof StackInstanceResourceDriftsSummarySchema
>

export const StackInstanceResourceDriftsSummariesSchema = v.array(
  StackInstanceResourceDriftsSummarySchema,
)

export type StackInstanceResourceDriftsSummaries = v.InferOutput<
  typeof StackInstanceResourceDriftsSummariesSchema
>

export const ListStackInstanceResourceDriftsOutputSchema = v.partial(
  v.object({
    Summaries: v.intersect([
      StackInstanceResourceDriftsSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>StackInstanceResourceDriftSummary</code> structures that contain information about the specified stack instances.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        ),
      ),
    ]),
  }),
)

export type ListStackInstanceResourceDriftsOutput = v.InferOutput<
  typeof ListStackInstanceResourceDriftsOutputSchema
>

export const StackInstanceSummarySchema = v.pipe(
  v.partial(
    v.object({
      StackSetId: v.intersect([
        StackSetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or unique ID of the stack set that the stack instance is associated with.',
          ),
        ),
      ]),
      Region: v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon Web Services Region that the stack instance is associated with.',
          ),
        ),
      ]),
      Account: v.intersect([
        AccountSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Self-managed permissions] The name of the Amazon Web Services account that the stack instance is associated with.',
          ),
        ),
      ]),
      StackId: v.intersect([
        StackIdSchema,
        v.pipe(v.any(), v.description('The ID of the stack instance.')),
      ]),
      Status: v.intersect([
        StackInstanceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the stack instance, in terms of its synchronization with its associated stack set.</p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because:</p> <ul> <li> <p>The associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation.</p> </li> <li> <p>The stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> </ul> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
          ),
        ),
      ]),
      StatusReason: v.intersect([
        ReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The explanation for the specific status code assigned to this stack instance.',
          ),
        ),
      ]),
      StackInstanceStatus: v.intersect([
        StackInstanceComprehensiveStatusSchema,
        v.pipe(v.any(), v.description('The detailed status of the stack instance.')),
      ]),
      OrganizationalUnitId: v.intersect([
        OrganizationalUnitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
          ),
        ),
      ]),
      DriftStatus: v.intersect([
        StackDriftStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Status of the stack instance's actual configuration compared to the expected template and parameter configuration of the stack set to which it belongs.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from the expected template and parameter configuration of the stack set to which it belongs. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack instance differs from its expected stack set configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack instance's actual configuration matches its expected stack set configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
          ),
        ),
      ]),
      LastDriftCheckTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "Most recent time when CloudFormation performed a drift detection operation on the stack instance. This value will be <code>NULL</code> for any stack instance on which drift detection hasn't yet been performed.",
          ),
        ),
      ]),
      LastOperationId: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last unique ID of a StackSet operation performed on a stack instance.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The structure that contains summary information about a stack instance.'),
)

export type StackInstanceSummary = v.InferOutput<typeof StackInstanceSummarySchema>

export const StackInstanceSummariesSchema = v.array(StackInstanceSummarySchema)

export type StackInstanceSummaries = v.InferOutput<typeof StackInstanceSummariesSchema>

export const ListStackInstancesOutputSchema = v.partial(
  v.object({
    Summaries: v.intersect([
      StackInstanceSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>StackInstanceSummary</code> structures that contain information about the specified stack instances.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        ),
      ),
    ]),
  }),
)

export type ListStackInstancesOutput = v.InferOutput<typeof ListStackInstancesOutputSchema>

export const StackInstanceFilterNameSchema = v.picklist([
  'DETAILED_STATUS',
  'LAST_OPERATION_ID',
  'DRIFT_STATUS',
])

export type StackInstanceFilterName = v.InferOutput<typeof StackInstanceFilterNameSchema>

export const StackInstanceFilterValuesSchema = v.pipe(
  v.string(),
  v.regex(/^\S{1,128}$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type StackInstanceFilterValues = v.InferOutput<typeof StackInstanceFilterValuesSchema>

export const StackInstanceFilterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StackInstanceFilterNameSchema,
        v.pipe(v.any(), v.description('The type of filter to apply.')),
      ]),
      Values: v.intersect([
        StackInstanceFilterValuesSchema,
        v.pipe(v.any(), v.description('The status to filter by.')),
      ]),
    }),
  ),
  v.description('The filter to apply to stack instances'),
)

export type StackInstanceFilter = v.InferOutput<typeof StackInstanceFilterSchema>

export const StackResourceDriftInformationSummarySchema = v.pipe(
  v.object({
    StackResourceDriftStatus: v.intersect([
      StackResourceDriftStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Status of the resource\'s actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected configuration in that it has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: The resource differs from its expected configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn\'t checked if the resource differs from its expected configuration.</p> <p>Any resources that don\'t currently support drift detection have a status of <code>NOT_CHECKED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>. If you performed an <a>ContinueUpdateRollback</a> operation on a stack, any resources included in <code>ResourcesToSkip</code> will also have a status of <code>NOT_CHECKED</code>. For more information about skipping resources during rollback operations, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html">Continue Rolling Back an Update</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource\'s actual configuration matches its expected configuration.</p> </li> </ul>',
        ),
      ),
    ]),
    LastCheckTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'When CloudFormation last checked if the resource had drifted from its expected configuration.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "Summarizes information about whether the resource's actual configuration differs, or has <i>drifted</i>, from its expected configuration.",
  ),
)

export type StackResourceDriftInformationSummary = v.InferOutput<
  typeof StackResourceDriftInformationSummarySchema
>

export const StackResourceSummarySchema = v.pipe(
  v.object({
    LogicalResourceId: v.intersect([
      LogicalResourceIdSchema,
      v.pipe(v.any(), v.description('The logical name of the resource specified in the template.')),
    ]),
    PhysicalResourceId: v.optional(
      v.intersect([
        PhysicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or unique identifier that corresponds to a physical instance ID of the resource.',
          ),
        ),
      ]),
    ),
    ResourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Type of resource. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.)',
        ),
      ),
    ]),
    LastUpdatedTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Time the status was updated.')),
    ]),
    ResourceStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('Current status of the resource.')),
    ]),
    ResourceStatusReason: v.optional(
      v.intersect([
        ResourceStatusReasonSchema,
        v.pipe(v.any(), v.description('Success/failure message associated with the resource.')),
      ]),
    ),
    DriftInformation: v.optional(
      v.intersect([
        StackResourceDriftInformationSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
          ),
        ),
      ]),
    ),
    ModuleInfo: v.optional(
      v.intersect([
        ModuleInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains high-level information about the specified stack resource.'),
)

export type StackResourceSummary = v.InferOutput<typeof StackResourceSummarySchema>

export const StackResourceSummariesSchema = v.array(StackResourceSummarySchema)

export type StackResourceSummaries = v.InferOutput<typeof StackResourceSummariesSchema>

export const ListStackResourcesOutputSchema = v.pipe(
  v.partial(
    v.object({
      StackResourceSummaries: v.intersect([
        StackResourceSummariesSchema,
        v.pipe(v.any(), v.description('A list of <code>StackResourceSummary</code> structures.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the output exceeds 1 MB, a string that identifies the next page of stack resources. If no additional page exists, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for a <a>ListStackResources</a> action.'),
)

export type ListStackResourcesOutput = v.InferOutput<typeof ListStackResourcesOutputSchema>

export const StackSetOperationResultStatusSchema = v.picklist([
  'PENDING',
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
  'CANCELLED',
])

export type StackSetOperationResultStatus = v.InferOutput<
  typeof StackSetOperationResultStatusSchema
>

export const AccountGateStatusSchema = v.picklist(['SUCCEEDED', 'FAILED', 'SKIPPED'])

export type AccountGateStatus = v.InferOutput<typeof AccountGateStatusSchema>

export const AccountGateStatusReasonSchema = v.string()

export type AccountGateStatusReason = v.InferOutput<typeof AccountGateStatusReasonSchema>

export const AccountGateResultSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        AccountGateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the account gate function.</p> <ul> <li> <p> <code>SUCCEEDED</code>: The account gate function has determined that the account and Region passes any requirements for a stack set operation to occur. CloudFormation proceeds with the stack operation in that account and Region.</p> </li> <li> <p> <code>FAILED</code>: The account gate function has determined that the account and Region doesn't meet the requirements for a stack set operation to occur. CloudFormation cancels the stack set operation in that account and Region, and sets the stack set operation result status for that account and Region to <code>FAILED</code>.</p> </li> <li> <p> <code>SKIPPED</code>: CloudFormation has skipped calling the account gate function for this account and Region, for one of the following reasons:</p> <ul> <li> <p>An account gate function hasn't been specified for the account and Region. CloudFormation proceeds with the stack set operation in this account and Region.</p> </li> <li> <p>The <code>AWSCloudFormationStackSetExecutionRole</code> of the stack set administration account lacks permissions to invoke the function. CloudFormation proceeds with the stack set operation in this account and Region.</p> </li> <li> <p>Either no action is necessary, or no action is possible, on the stack. CloudFormation skips the stack set operation in this account and Region.</p> </li> </ul> </li> </ul>",
          ),
        ),
      ]),
      StatusReason: v.intersect([
        AccountGateStatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason for the account gate status assigned to this account and Region for the stack set operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Structure that contains the results of the account gate function which CloudFormation invokes, if present, before proceeding with a stack set operation in an account and Region.</p> <p>For each account and Region, CloudFormation lets you specify a Lambda function that encapsulates any requirements that must be met before CloudFormation can proceed with a stack set operation in that account and Region. CloudFormation invokes the function each time a stack set operation is requested for that account and Region; if the function returns <code>FAILED</code>, CloudFormation cancels the operation in that account and Region, and sets the stack set operation result status for that account and Region to <code>FAILED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-account-gating.html">Configuring a target account gate</a>.</p>',
  ),
)

export type AccountGateResult = v.InferOutput<typeof AccountGateResultSchema>

export const StackSetOperationResultSummarySchema = v.pipe(
  v.partial(
    v.object({
      Account: v.intersect([
        AccountSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Self-managed permissions] The name of the Amazon Web Services account for this operation result.',
          ),
        ),
      ]),
      Region: v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon Web Services Region for this operation result.'),
        ),
      ]),
      Status: v.intersect([
        StackSetOperationResultStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The result status of the stack set operation for the given account in the given Region.</p> <ul> <li> <p> <code>CANCELLED</code>: The operation in the specified account and Region has been canceled. This is either because a user has stopped the stack set operation, or because the failure tolerance of the stack set operation has been exceeded.</p> </li> <li> <p> <code>FAILED</code>: The operation in the specified account and Region failed.</p> <p>If the stack set operation fails in enough accounts within a Region, the failure tolerance for the stack set operation as a whole might be exceeded.</p> </li> <li> <p> <code>RUNNING</code>: The operation in the specified account and Region is currently in progress.</p> </li> <li> <p> <code>PENDING</code>: The operation in the specified account and Region has yet to start.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation in the specified account and Region completed successfully.</p> </li> </ul>',
          ),
        ),
      ]),
      StatusReason: v.intersect([
        ReasonSchema,
        v.pipe(v.any(), v.description('The reason for the assigned result status.')),
      ]),
      AccountGateResult: v.intersect([
        AccountGateResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'The results of the account gate function CloudFormation invokes, if present, before proceeding with stack set operations in an account.',
          ),
        ),
      ]),
      OrganizationalUnitId: v.intersect([
        OrganizationalUnitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The structure that contains information about a specified operation's results for a given account in a given Region.",
  ),
)

export type StackSetOperationResultSummary = v.InferOutput<
  typeof StackSetOperationResultSummarySchema
>

export const StackSetOperationResultSummariesSchema = v.array(StackSetOperationResultSummarySchema)

export type StackSetOperationResultSummaries = v.InferOutput<
  typeof StackSetOperationResultSummariesSchema
>

export const ListStackSetOperationResultsOutputSchema = v.partial(
  v.object({
    Summaries: v.intersect([
      StackSetOperationResultSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>StackSetOperationResultSummary</code> structures that contain information about the specified operation results, for accounts and Amazon Web Services Regions that are included in the operation.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the request doesn't return all results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, <code>NextToken</code> is set to <code>null</code>.",
        ),
      ),
    ]),
  }),
)

export type ListStackSetOperationResultsOutput = v.InferOutput<
  typeof ListStackSetOperationResultsOutputSchema
>

export const OperationResultFilterNameSchema = v.literal('OPERATION_RESULT_STATUS')

export type OperationResultFilterName = v.InferOutput<typeof OperationResultFilterNameSchema>

export const OperationResultFilterValuesSchema = v.pipe(
  v.string(),
  v.regex(/^\S{6,9}$/),
  v.minCodePoints(6),
  v.maxCodePoints(9),
)

export type OperationResultFilterValues = v.InferOutput<typeof OperationResultFilterValuesSchema>

export const OperationResultFilterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        OperationResultFilterNameSchema,
        v.pipe(v.any(), v.description('The type of filter to apply.')),
      ]),
      Values: v.intersect([
        OperationResultFilterValuesSchema,
        v.pipe(v.any(), v.description('The value to filter by.')),
      ]),
    }),
  ),
  v.description('The status that operation results are filtered by.'),
)

export type OperationResultFilter = v.InferOutput<typeof OperationResultFilterSchema>

export const StackSetOperationSummarySchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(v.any(), v.description('The unique ID of the stack set operation.')),
      ]),
      Action: v.intersect([
        StackSetOperationActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of operation: <code>CREATE</code>, <code>UPDATE</code>, or <code>DELETE</code>. Create and delete operations affect only the specified stack instances that are associated with the specified stack set. Update operations affect both the stack set itself and <i>all</i> associated stack set instances.',
          ),
        ),
      ]),
      Status: v.intersect([
        StackSetOperationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The overall status of the operation.</p> <ul> <li> <p> <code>FAILED</code>: The operation exceeded the specified failure tolerance. The failure tolerance value that you\'ve set for an operation is applied for each Region during stack create and update operations. If the number of failed stacks within a Region exceeds the failure tolerance, the status of the operation in the Region is set to <code>FAILED</code>. This in turn sets the status of the operation as a whole to <code>FAILED</code>, and CloudFormation cancels the operation in any remaining Regions.</p> </li> <li> <p> <code>QUEUED</code>: [Service-managed permissions] For automatic deployments that require a sequence of operations, the operation is queued to be performed. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-status-codes">stack set operation status codes</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>RUNNING</code>: The operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the operation.</p> </li> <li> <p> <code>STOPPING</code>: The operation is in the process of stopping, at user request.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation completed creating or updating all the specified stacks without exceeding the failure tolerance for the operation.</p> </li> </ul>',
          ),
        ),
      ]),
      CreationTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the operation was initiated. Note that the creation times for the stack set operation might differ from the creation time of the individual stacks themselves. This is because CloudFormation needs to perform preparatory work for the operation, such as dispatching the work to the requested Regions, before actually creating the first stacks.',
          ),
        ),
      ]),
      EndTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time at which the stack set operation ended, across all accounts and Regions specified. Note that this doesn't necessarily mean that the stack set operation was successful, or even attempted, in each account or Region.",
          ),
        ),
      ]),
      StatusReason: v.intersect([
        StackSetOperationStatusReasonSchema,
        v.pipe(v.any(), v.description('The status of the operation in details.')),
      ]),
      StatusDetails: v.intersect([
        StackSetOperationStatusDetailsSchema,
        v.pipe(v.any(), v.description('Detailed information about the stack set operation.')),
      ]),
      OperationPreferences: v.intersect([
        StackSetOperationPreferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The structures that contain summary information about the specified operation.'),
)

export type StackSetOperationSummary = v.InferOutput<typeof StackSetOperationSummarySchema>

export const StackSetOperationSummariesSchema = v.array(StackSetOperationSummarySchema)

export type StackSetOperationSummaries = v.InferOutput<typeof StackSetOperationSummariesSchema>

export const ListStackSetOperationsOutputSchema = v.partial(
  v.object({
    Summaries: v.intersect([
      StackSetOperationSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>StackSetOperationSummary</code> structures that contain summary information about operations for the specified stack set.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the request doesn't return all results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, <code>NextToken</code> is set to <code>null</code>.",
        ),
      ),
    ]),
  }),
)

export type ListStackSetOperationsOutput = v.InferOutput<typeof ListStackSetOperationsOutputSchema>

export const StackSetSummarySchema = v.pipe(
  v.partial(
    v.object({
      StackSetName: v.intersect([
        StackSetNameSchema,
        v.pipe(v.any(), v.description('The name of the stack set.')),
      ]),
      StackSetId: v.intersect([
        StackSetIdSchema,
        v.pipe(v.any(), v.description('The ID of the stack set.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the stack set that you specify when the stack set is created or updated.',
          ),
        ),
      ]),
      Status: v.intersect([
        StackSetStatusSchema,
        v.pipe(v.any(), v.description('The status of the stack set.')),
      ]),
      AutoDeployment: v.intersect([
        AutoDeploymentSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organizational unit (OU).',
          ),
        ),
      ]),
      PermissionModel: v.intersect([
        PermissionModelsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes how the IAM roles required for stack set operations are created.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      DriftStatus: v.intersect([
        StackDriftStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Status of the stack set's actual configuration compared to its expected template and parameter configuration. A stack set is considered to have drifted if one or more of its stack instances have drifted from their expected template and parameter configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: One or more of the stack instances belonging to the stack set stack differs from the expected template and parameter configuration. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked the stack set for drift.</p> </li> <li> <p> <code>IN_SYNC</code>: All the stack instances belonging to the stack set stack match from the expected template and parameter configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
          ),
        ),
      ]),
      LastDriftCheckTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "Most recent time when CloudFormation performed a drift detection operation on the stack set. This value will be <code>NULL</code> for any stack set on which drift detection hasn't yet been performed.",
          ),
        ),
      ]),
      ManagedExecution: v.intersect([
        ManagedExecutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The structures that contain summary information about the specified stack set.'),
)

export type StackSetSummary = v.InferOutput<typeof StackSetSummarySchema>

export const StackSetSummariesSchema = v.array(StackSetSummarySchema)

export type StackSetSummaries = v.InferOutput<typeof StackSetSummariesSchema>

export const ListStackSetsOutputSchema = v.partial(
  v.object({
    Summaries: v.intersect([
      StackSetSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of <code>StackSetSummary</code> structures that contain information about the user's stack sets.",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the request doesn't return all of the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        ),
      ),
    ]),
  }),
)

export type ListStackSetsOutput = v.InferOutput<typeof ListStackSetsOutputSchema>

export const TemplateDescriptionSchema = v.string()

export type TemplateDescription = v.InferOutput<typeof TemplateDescriptionSchema>

export const StackDriftInformationSummarySchema = v.pipe(
  v.object({
    StackDriftStatus: v.intersect([
      StackDriftStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Status of the stack's actual configuration compared to its expected template configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
        ),
      ),
    ]),
    LastCheckTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Most recent time when a drift detection operation was initiated on the stack, or any of its individual resources that support drift detection.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "Contains information about whether the stack's actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted.",
  ),
)

export type StackDriftInformationSummary = v.InferOutput<typeof StackDriftInformationSummarySchema>

export const StackSummarySchema = v.pipe(
  v.object({
    StackId: v.optional(
      v.intersect([StackIdSchema, v.pipe(v.any(), v.description('Unique stack identifier.'))]),
    ),
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(v.any(), v.description('The name associated with the stack.')),
    ]),
    TemplateDescription: v.optional(
      v.intersect([
        TemplateDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The template description of the template used to create the stack.'),
        ),
      ]),
    ),
    CreationTime: v.intersect([
      CreationTimeSchema,
      v.pipe(v.any(), v.description('The time the stack was created.')),
    ]),
    LastUpdatedTime: v.optional(
      v.intersect([
        LastUpdatedTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the stack was last updated. This field will only be returned if the stack has been updated at least once.',
          ),
        ),
      ]),
    ),
    DeletionTime: v.optional(
      v.intersect([
        DeletionTimeSchema,
        v.pipe(v.any(), v.description('The time the stack was deleted.')),
      ]),
    ),
    StackStatus: v.intersect([
      StackStatusSchema,
      v.pipe(v.any(), v.description('The current status of the stack.')),
    ]),
    StackStatusReason: v.optional(
      v.intersect([
        StackStatusReasonSchema,
        v.pipe(v.any(), v.description('Success/Failure message associated with the stack status.')),
      ]),
    ),
    ParentId: v.optional(
      v.intersect([
        StackIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the direct parent of this stack. For the first level of nested stacks, the root stack is also the parent stack.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    RootId: v.optional(
      v.intersect([
        StackIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the top-level stack to which the nested stack ultimately belongs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    DriftInformation: v.optional(
      v.intersect([
        StackDriftInformationSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Summarizes information about whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The StackSummary Data Type'),
)

export type StackSummary = v.InferOutput<typeof StackSummarySchema>

export const StackSummariesSchema = v.array(StackSummarySchema)

export type StackSummaries = v.InferOutput<typeof StackSummariesSchema>

export const ListStacksOutputSchema = v.pipe(
  v.partial(
    v.object({
      StackSummaries: v.intersect([
        StackSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>StackSummary</code> structures containing information about the specified stacks.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the output exceeds 1 MB in size, a string that identifies the next page of stacks. If no additional page exists, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for <a>ListStacks</a> action.'),
)

export type ListStacksOutput = v.InferOutput<typeof ListStacksOutputSchema>

export const RegistrationTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type RegistrationToken = v.InferOutput<typeof RegistrationTokenSchema>

export const RegistrationTokenListSchema = v.array(RegistrationTokenSchema)

export type RegistrationTokenList = v.InferOutput<typeof RegistrationTokenListSchema>

export const ListTypeRegistrationsOutputSchema = v.partial(
  v.object({
    RegistrationTokenList: v.intersect([
      RegistrationTokenListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of extension registration tokens.</p> <p>Use <a>DescribeTypeRegistration</a> to return detailed information about a type registration request.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        ),
      ),
    ]),
  }),
)

export type ListTypeRegistrationsOutput = v.InferOutput<typeof ListTypeRegistrationsOutputSchema>

export const TypeVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        RegistryTypeSchema,
        v.pipe(v.any(), v.description('The kind of extension.')),
      ]),
      TypeName: v.intersect([
        TypeNameSchema,
        v.pipe(v.any(), v.description('The name of the extension.')),
      ]),
      VersionId: v.intersect([
        TypeVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it's registered.",
          ),
        ),
      ]),
      IsDefaultVersion: v.intersect([
        IsDefaultVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether the specified extension version is set as the default version.</p> <p>This applies only to private extensions you have registered in your account, and extensions published by Amazon. For public third-party extensions, CloudFormation returns <code>null</code>.</p>',
          ),
        ),
      ]),
      Arn: v.intersect([
        TypeArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the extension version.')),
      ]),
      TimeCreated: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the version was registered.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the extension version.')),
      ]),
      PublicVersionNumber: v.intersect([
        PublicVersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For public extensions that have been activated for this account and Region, the version of the public extension to be used for CloudFormation operations in this account and Region. For any extensions other than activated third-arty extensions, CloudFormation returns <code>null</code>.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains summary information about a specific version of a CloudFormation extension.',
  ),
)

export type TypeVersionSummary = v.InferOutput<typeof TypeVersionSummarySchema>

export const TypeVersionSummariesSchema = v.array(TypeVersionSummarySchema)

export type TypeVersionSummaries = v.InferOutput<typeof TypeVersionSummariesSchema>

export const ListTypeVersionsOutputSchema = v.partial(
  v.object({
    TypeVersionSummaries: v.intersect([
      TypeVersionSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of <code>TypeVersionSummary</code> structures that contain information about the specified extension's versions.",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the request doesn't return all of the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        ),
      ),
    ]),
  }),
)

export type ListTypeVersionsOutput = v.InferOutput<typeof ListTypeVersionsOutputSchema>

export const PublisherNameSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type PublisherName = v.InferOutput<typeof PublisherNameSchema>

export const TypeSummarySchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        RegistryTypeSchema,
        v.pipe(v.any(), v.description('The kind of extension.')),
      ]),
      TypeName: v.intersect([
        TypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the extension.</p> <p>If you specified a <code>TypeNameAlias</code> when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate this extension</a> in your account and Region, CloudFormation considers that alias as the type name.</p>',
          ),
        ),
      ]),
      DefaultVersionId: v.intersect([
        TypeVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the default version of the extension. The default version is used when the extension version isn\'t specified.</p> <p>This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>To set the default version of an extension, use <a>SetTypeDefaultVersion</a>.</p>',
          ),
        ),
      ]),
      TypeArn: v.intersect([
        TypeArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the extension.')),
      ]),
      LastUpdated: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When the specified extension version was registered. This applies only to:</p> <ul> <li> <p>Private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> </li> <li> <p>Public extensions you have activated in your account with auto-update specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p> </li> </ul> <p>For all other extension types, CloudFormation returns <code>null</code>.</p>',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the extension.')),
      ]),
      PublisherId: v.intersect([
        PublisherIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the extension publisher, if the extension is published by a third party. Extensions published by Amazon don't return a publisher ID.",
          ),
        ),
      ]),
      OriginalTypeName: v.intersect([
        TypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For public extensions that have been activated for this account and Region, the type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
      PublicVersionNumber: v.intersect([
        PublicVersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For public extensions that have been activated for this account and Region, the version of the public extension to be used for CloudFormation operations in this account and Region.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
      LatestPublicVersion: v.intersect([
        PublicVersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For public extensions that have been activated for this account and Region, the latest version of the public extension <i>that is available</i>. For any extensions other than activated third-arty extensions, CloudFormation returns <code>null</code>.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
          ),
        ),
      ]),
      PublisherIdentity: v.intersect([
        IdentityProviderSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The service used to verify the publisher identity.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Registering your account to publish CloudFormation extensions</a> in the <i> CFN-CLI User Guide for Extension Development</i>.</p>',
          ),
        ),
      ]),
      PublisherName: v.intersect([
        PublisherNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The publisher name, as defined in the public profile for that publisher in the service used to verify the publisher identity.',
          ),
        ),
      ]),
      IsActivated: v.intersect([
        IsActivatedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether the extension is activated for this account and Region.</p> <p>This applies only to third-party public extensions. Extensions published by Amazon are activated by default.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains summary information about the specified CloudFormation extension.'),
)

export type TypeSummary = v.InferOutput<typeof TypeSummarySchema>

export const TypeSummariesSchema = v.array(TypeSummarySchema)

export type TypeSummaries = v.InferOutput<typeof TypeSummariesSchema>

export const ListTypesOutputSchema = v.partial(
  v.object({
    TypeSummaries: v.intersect([
      TypeSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>TypeSummary</code> structures that contain information about the specified extensions.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
        ),
      ),
    ]),
  }),
)

export type ListTypesOutput = v.InferOutput<typeof ListTypesOutputSchema>

export const CategorySchema = v.picklist(['REGISTERED', 'ACTIVATED', 'THIRD_PARTY', 'AWS_TYPES'])

export type Category = v.InferOutput<typeof CategorySchema>

export const TypeNamePrefixSchema = v.pipe(
  v.string(),
  v.regex(/([A-Za-z0-9]{2,64}::){0,2}([A-Za-z0-9]{2,64}:?){0,1}/),
  v.minCodePoints(1),
  v.maxCodePoints(204),
)

export type TypeNamePrefix = v.InferOutput<typeof TypeNamePrefixSchema>

export const PublishTypeOutputSchema = v.partial(
  v.object({
    PublicTypeArn: v.intersect([
      TypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) assigned to the public extension upon publication.',
        ),
      ),
    ]),
  }),
)

export type PublishTypeOutput = v.InferOutput<typeof PublishTypeOutputSchema>

export const RecordHandlerProgressOutputSchema = v.partial(v.object({}))

export type RecordHandlerProgressOutput = v.InferOutput<typeof RecordHandlerProgressOutputSchema>

export const InvalidStateTransitionExceptionSchema = v.any()

export type InvalidStateTransitionException = v.InferOutput<
  typeof InvalidStateTransitionExceptionSchema
>

export const OperationStatusCheckFailedExceptionSchema = v.any()

export type OperationStatusCheckFailedException = v.InferOutput<
  typeof OperationStatusCheckFailedExceptionSchema
>

export const RegisterPublisherOutputSchema = v.partial(
  v.object({
    PublisherId: v.intersect([
      PublisherIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID assigned this account by CloudFormation for publishing extensions.'),
      ),
    ]),
  }),
)

export type RegisterPublisherOutput = v.InferOutput<typeof RegisterPublisherOutputSchema>

export const RegisterTypeOutputSchema = v.partial(
  v.object({
    RegistrationToken: v.intersect([
      RegistrationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier for this registration request.</p> <p>Use this registration token when calling <a>DescribeTypeRegistration</a>, which returns information about the status and IDs of the extension registration.</p>',
        ),
      ),
    ]),
  }),
)

export type RegisterTypeOutput = v.InferOutput<typeof RegisterTypeOutputSchema>

export const RollbackStackOutputSchema = v.partial(
  v.object({
    StackId: v.intersect([
      StackIdSchema,
      v.pipe(v.any(), v.description('Unique identifier of the stack.')),
    ]),
  }),
)

export type RollbackStackOutput = v.InferOutput<typeof RollbackStackOutputSchema>

export const SetTypeConfigurationOutputSchema = v.partial(
  v.object({
    ConfigurationArn: v.intersect([
      TypeConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) for the configuration data, in this account and Region.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type SetTypeConfigurationOutput = v.InferOutput<typeof SetTypeConfigurationOutputSchema>

export const SetTypeDefaultVersionOutputSchema = v.partial(v.object({}))

export type SetTypeDefaultVersionOutput = v.InferOutput<typeof SetTypeDefaultVersionOutputSchema>

export const StopStackSetOperationOutputSchema = v.partial(v.object({}))

export type StopStackSetOperationOutput = v.InferOutput<typeof StopStackSetOperationOutputSchema>

export const TestTypeOutputSchema = v.partial(
  v.object({
    TypeVersionArn: v.intersect([
      TypeArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the extension.')),
    ]),
  }),
)

export type TestTypeOutput = v.InferOutput<typeof TestTypeOutputSchema>

export const UpdateStackOutputSchema = v.pipe(
  v.partial(
    v.object({
      StackId: v.intersect([
        StackIdSchema,
        v.pipe(v.any(), v.description('Unique identifier of the stack.')),
      ]),
    }),
  ),
  v.description('The output for an <a>UpdateStack</a> action.'),
)

export type UpdateStackOutput = v.InferOutput<typeof UpdateStackOutputSchema>

export const UpdateStackInstancesOutputSchema = v.partial(
  v.object({
    OperationId: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(v.any(), v.description('The unique identifier for this stack set operation.')),
    ]),
  }),
)

export type UpdateStackInstancesOutput = v.InferOutput<typeof UpdateStackInstancesOutputSchema>

export const UpdateStackSetOutputSchema = v.partial(
  v.object({
    OperationId: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(v.any(), v.description('The unique ID for this stack set operation.')),
    ]),
  }),
)

export type UpdateStackSetOutput = v.InferOutput<typeof UpdateStackSetOutputSchema>

export const UpdateTerminationProtectionOutputSchema = v.partial(
  v.object({
    StackId: v.intersect([
      StackIdSchema,
      v.pipe(v.any(), v.description('The unique ID of the stack.')),
    ]),
  }),
)

export type UpdateTerminationProtectionOutput = v.InferOutput<
  typeof UpdateTerminationProtectionOutputSchema
>

export const TemplateParameterSchema = v.pipe(
  v.partial(
    v.object({
      ParameterKey: v.intersect([
        ParameterKeySchema,
        v.pipe(v.any(), v.description('The name associated with the parameter.')),
      ]),
      DefaultValue: v.intersect([
        ParameterValueSchema,
        v.pipe(v.any(), v.description('The default value associated with the parameter.')),
      ]),
      NoEcho: v.intersect([
        NoEchoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Flag indicating whether the parameter should be displayed as plain text in logs and UIs.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('User defined description associated with the parameter.')),
      ]),
    }),
  ),
  v.description('The TemplateParameter data type.'),
)

export type TemplateParameter = v.InferOutput<typeof TemplateParameterSchema>

export const TemplateParametersSchema = v.array(TemplateParameterSchema)

export type TemplateParameters = v.InferOutput<typeof TemplateParametersSchema>

export const ValidateTemplateOutputSchema = v.pipe(
  v.partial(
    v.object({
      Parameters: v.intersect([
        TemplateParametersSchema,
        v.pipe(v.any(), v.description('A list of <code>TemplateParameter</code> structures.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description found within the template.')),
      ]),
      Capabilities: v.intersect([
        CapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The capabilities found within the template. If your template contains IAM resources, you must specify the CAPABILITY_IAM or CAPABILITY_NAMED_IAM value for this parameter when you use the <a>CreateStack</a> or <a>UpdateStack</a> actions with your template; otherwise, those actions return an InsufficientCapabilities error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p>',
          ),
        ),
      ]),
      CapabilitiesReason: v.intersect([
        CapabilitiesReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of resources that generated the values in the <code>Capabilities</code> response element.',
          ),
        ),
      ]),
      DeclaredTransforms: v.intersect([
        TransformsListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the transforms that are declared in the template.'),
        ),
      ]),
    }),
  ),
  v.description('The output for <a>ValidateTemplate</a> action.'),
)

export type ValidateTemplateOutput = v.InferOutput<typeof ValidateTemplateOutputSchema>

export const AcceptTermsAndConditionsSchema = v.boolean()

export type AcceptTermsAndConditions = v.InferOutput<typeof AcceptTermsAndConditionsSchema>

export const ActivateOrganizationsAccessInputSchema = v.partial(v.object({}))

export type ActivateOrganizationsAccessInput = v.InferOutput<
  typeof ActivateOrganizationsAccessInputSchema
>

export const ThirdPartyTypeArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\/.+\/[0-9a-zA-Z]{12,40}\/.+/,
  ),
  v.maxCodePoints(1024),
)

export type ThirdPartyTypeArn = v.InferOutput<typeof ThirdPartyTypeArnSchema>

export const VersionBumpSchema = v.picklist(['MAJOR', 'MINOR'])

export type VersionBump = v.InferOutput<typeof VersionBumpSchema>

export const MajorVersionSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100000))

export type MajorVersion = v.InferOutput<typeof MajorVersionSchema>

export const ActivateTypeInputSchema = v.partial(
  v.object({
    Type: v.intersect([
      ThirdPartyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The extension type.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        ),
      ),
    ]),
    PublicTypeArn: v.intersect([
      ThirdPartyTypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the public extension.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        ),
      ),
    ]),
    PublisherId: v.intersect([
      PublisherIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the extension publisher.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        ),
      ),
    ]),
    TypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the extension.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
        ),
      ),
    ]),
    TypeNameAlias: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An alias to assign to the public extension, in this account and Region. If you specify an alias for the extension, CloudFormation treats the alias as the extension type name within this account and Region. You must use the alias to refer to the extension in your templates, API calls, and CloudFormation console.</p> <p>An extension alias must be unique within a given account and Region. You can activate the same public resource multiple times in the same account and Region, using different type name aliases.</p>',
        ),
      ),
    ]),
    AutoUpdate: v.intersect([
      AutoUpdateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether to automatically update the extension in this account and Region when a new <i>minor</i> version is published by the extension publisher. Major versions released by the publisher must be manually updated.</p> <p>The default is <code>true</code>.</p>',
        ),
      ),
    ]),
    LoggingConfig: v.intersect([
      LoggingConfigSchema,
      v.pipe(
        v.any(),
        v.description('Contains logging configuration information for an extension.'),
      ),
    ]),
    ExecutionRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IAM execution role to use to activate the extension.'),
      ),
    ]),
    VersionBump: v.intersect([
      VersionBumpSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Manually updates a previously-activated type to a new major or minor version, if available. You can also use this parameter to update the value of <code>AutoUpdate</code>.</p> <ul> <li> <p> <code>MAJOR</code>: CloudFormation updates the extension to the newest major version, if one is available.</p> </li> <li> <p> <code>MINOR</code>: CloudFormation updates the extension to the newest minor version, if one is available.</p> </li> </ul>',
        ),
      ),
    ]),
    MajorVersion: v.intersect([
      MajorVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The major version of this extension you want to activate, if multiple major versions are available. The default is the latest major version. CloudFormation uses the latest available <i>minor</i> version of the major version selected.</p> <p>You can specify <code>MajorVersion</code> or <code>VersionBump</code>, but not both.</p>',
        ),
      ),
    ]),
  }),
)

export type ActivateTypeInput = v.InferOutput<typeof ActivateTypeInputSchema>

export const TypeConfigurationIdentifiersSchema = v.pipe(
  v.array(TypeConfigurationIdentifierSchema),
  v.minLength(1),
)

export type TypeConfigurationIdentifiers = v.InferOutput<typeof TypeConfigurationIdentifiersSchema>

export const BatchDescribeTypeConfigurationsInputSchema = v.object({
  TypeConfigurationIdentifiers: v.intersect([
    TypeConfigurationIdentifiersSchema,
    v.pipe(
      v.any(),
      v.description('The list of identifiers for the desired extension configurations.'),
    ),
  ]),
})

export type BatchDescribeTypeConfigurationsInput = v.InferOutput<
  typeof BatchDescribeTypeConfigurationsInputSchema
>

export const BoxedMaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type BoxedMaxResults = v.InferOutput<typeof BoxedMaxResultsSchema>

export const CallAsSchema = v.picklist(['SELF', 'DELEGATED_ADMIN'])

export type CallAs = v.InferOutput<typeof CallAsSchema>

export const CancelUpdateStackInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<note> <p>If you don\'t pass a parameter to <code>StackName</code>, the API returns a response that describes all resources in the account.</p> <p>The IAM policy below can be added to IAM policies when you want to limit resource-level permissions and avoid returning a response when no parameter is sent in the request:</p> <p> <code>{ "Version": "2012-10-17", "Statement": [{ "Effect": "Deny", "Action": "cloudformation:DescribeStacks", "NotResource": "arn:aws:cloudformation:*:*:stack/*/*" }] }</code> </p> </note> <p>The name or the unique stack ID that\'s associated with the stack.</p>',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique identifier for this <code>CancelUpdateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to cancel an update on a stack with the same name. You might retry <code>CancelUpdateStack</code> requests to ensure that CloudFormation successfully received them.",
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for the <a>CancelUpdateStack</a> action.'),
)

export type CancelUpdateStackInput = v.InferOutput<typeof CancelUpdateStackInputSchema>

export const ChangeSetNameOrIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type ChangeSetNameOrId = v.InferOutput<typeof ChangeSetNameOrIdSchema>

export const ChangeSetTypeSchema = v.picklist(['CREATE', 'UPDATE', 'IMPORT'])

export type ChangeSetType = v.InferOutput<typeof ChangeSetTypeSchema>

export const ClientTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const ConnectionArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ConnectionArn = v.InferOutput<typeof ConnectionArnSchema>

export const StackNameOrIdSchema = v.pipe(
  v.string(),
  v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
  v.minCodePoints(1),
)

export type StackNameOrId = v.InferOutput<typeof StackNameOrIdSchema>

export const ResourcesToSkipSchema = v.array(ResourceToSkipSchema)

export type ResourcesToSkip = v.InferOutput<typeof ResourcesToSkipSchema>

export const ContinueUpdateRollbackInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameOrIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name or the unique ID of the stack that you want to continue rolling back.</p> <note> <p>Don't specify the name of a nested stack (a stack that was created by using the <code>AWS::CloudFormation::Stack</code> resource). Instead, use this operation on the parent stack (the stack that contains the <code>AWS::CloudFormation::Stack</code> resource).</p> </note>",
        ),
      ),
    ]),
    RoleARN: v.optional(
      v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to roll back the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least permission.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
          ),
        ),
      ]),
    ),
    ResourcesToSkip: v.optional(
      v.intersect([
        ResourcesToSkipSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of the logical IDs of the resources that CloudFormation skips during the continue update rollback operation. You can specify only resources that are in the <code>UPDATE_FAILED</code> state because a rollback failed. You can't specify resources that are in the <code>UPDATE_FAILED</code> state for other reasons, for example, because an update was canceled. To check why a resource update failed, use the <a>DescribeStackResources</a> action, and view the resource status reason.</p> <important> <p>Specify this property to skip rolling back resources that CloudFormation can't successfully roll back. We recommend that you <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> troubleshoot</a> resources before skipping them. CloudFormation sets the status of the specified resources to <code>UPDATE_COMPLETE</code> and continues to roll back the stack. After the rollback is complete, the state of the skipped resources will be inconsistent with the state of the resources in the stack template. Before performing another stack update, you must update the stack or resources to be consistent with each other. If you don't, subsequent stack updates might fail, and the stack will become unrecoverable.</p> </important> <p>Specify the minimum number of resources required to successfully roll back your stack. For example, a failed resource update might cause dependent resources to fail. In this case, it might not be necessary to skip the dependent resources.</p> <p>To skip resources that are part of nested stacks, use the following format: <code>NestedStackName.ResourceLogicalID</code>. If you want to specify the logical ID of a stack resource (<code>Type: AWS::CloudFormation::Stack</code>) in the <code>ResourcesToSkip</code> list, then its corresponding embedded stack must be in one of the following states: <code>DELETE_IN_PROGRESS</code>, <code>DELETE_COMPLETE</code>, or <code>DELETE_FAILED</code>.</p> <note> <p>Don't confuse a child stack's name with its corresponding logical ID defined in the parent stack. For an example of a continue update rollback operation with nested stacks, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html#nested-stacks\">Using ResourcesToSkip to recover a nested stacks hierarchy</a>.</p> </note>",
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique identifier for this <code>ContinueUpdateRollback</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to continue the rollback to a stack with the same name. You might retry <code>ContinueUpdateRollback</code> requests to ensure that CloudFormation successfully received them.",
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for the <a>ContinueUpdateRollback</a> action.'),
)

export type ContinueUpdateRollbackInput = v.InferOutput<typeof ContinueUpdateRollbackInputSchema>

export const TemplateURLSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type TemplateURL = v.InferOutput<typeof TemplateURLSchema>

export const UsePreviousTemplateSchema = v.boolean()

export type UsePreviousTemplate = v.InferOutput<typeof UsePreviousTemplateSchema>

export const ResourcesToImportSchema = v.pipe(v.array(ResourceToImportSchema), v.maxLength(200))

export type ResourcesToImport = v.InferOutput<typeof ResourcesToImportSchema>

export const CreateChangeSetInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameOrIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name or the unique ID of the stack for which you are creating a change set. CloudFormation generates the change set by comparing this stack's information with the information that you submit, such as a modified template or different parameter input values.",
        ),
      ),
    ]),
    TemplateBody: v.optional(
      v.intersect([
        TemplateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A structure that contains the body of the revised template, with a minimum length of 1 byte and a maximum length of 51,200 bytes. CloudFormation generates the change set by comparing this template with the template of the stack that you specified.</p> <p>Conditional: You must specify only <code>TemplateBody</code> or <code>TemplateURL</code>.</p>',
          ),
        ),
      ]),
    ),
    TemplateURL: v.optional(
      v.intersect([
        TemplateURLSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The location of the file that contains the revised template. The URL must point to a template (max size: 460,800 bytes) that's located in an Amazon S3 bucket or a Systems Manager document. CloudFormation generates the change set by comparing this template with the stack that you specified.</p> <p>Conditional: You must specify only <code>TemplateBody</code> or <code>TemplateURL</code>.</p>",
          ),
        ),
      ]),
    ),
    UsePreviousTemplate: v.optional(
      v.intersect([
        UsePreviousTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            "Whether to reuse the template that's associated with the stack to create the change set.",
          ),
        ),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        ParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>Parameter</code> structures that specify input parameters for the change set. For more information, see the <a>Parameter</a> data type.',
          ),
        ),
      ]),
    ),
    Capabilities: v.optional(
      v.intersect([
        CapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to create the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we suggest that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM resources in CloudFormation templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually creating the stack. If your stack template contains one or more macros, and you choose to create a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <note> <p>This capacity doesn\'t apply to creating change sets, and specifying it when creating change sets has no effect.</p> <p>If you want to create a stack from a stack template that contains macros <i>and</i> nested stacks, you must create or update the stack directly from the template using the <a>CreateStack</a> or <a>UpdateStack</a> action, and specifying this capability.</p> </note> <p>For more information about macros, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation macros to perform custom processing on templates</a>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ResourceTypes: v.optional(
      v.intersect([
        ResourceTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The template resource types that you have permissions to work with if you execute this change set, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>.</p> <p>If the list of resource types doesn\'t include a resource type that you\'re updating, the stack update fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for condition keys in IAM policies for CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling access with Identity and Access Management</a> in the CloudFormation User Guide.</p>',
          ),
        ),
      ]),
    ),
    RoleARN: v.optional(
      v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes when executing the change set. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least permission.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that is generated from your user credentials.</p>",
          ),
        ),
      ]),
    ),
    RollbackConfiguration: v.optional(
      v.intersect([
        RollbackConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
          ),
        ),
      ]),
    ),
    NotificationARNs: v.optional(
      v.intersect([
        NotificationARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARNs) of Amazon Simple Notification Service (Amazon SNS) topics that CloudFormation associates with the stack. To remove all associated notification topics, specify an empty list.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Key-value pairs to associate with this stack. CloudFormation also propagates these tags to resources in the stack. You can specify a maximum of 50 tags.',
          ),
        ),
      ]),
    ),
    ChangeSetName: v.intersect([
      ChangeSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the change set. The name must be unique among all change sets that are associated with the specified stack.</p> <p>A change set name can contain only alphanumeric, case sensitive characters, and hyphens. It must start with an alphabetical character and can't exceed 128 characters.</p>",
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique identifier for this <code>CreateChangeSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create another change set with the same name. You might retry <code>CreateChangeSet</code> requests to ensure that CloudFormation successfully received them.",
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description to help you identify this change set.')),
      ]),
    ),
    ChangeSetType: v.optional(
      v.intersect([
        ChangeSetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of change set operation. To create a change set for a new stack, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code>. To create a change set for an import operation, specify <code>IMPORT</code>.</p> <p>If you create a change set for a new stack, CloudFormation creates a stack with a unique stack ID, but no template or resources. The stack will be in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-describing-stacks.html#d0e11995">REVIEW_IN_PROGRESS</a> state until you execute the change set.</p> <p>By default, CloudFormation specifies <code>UPDATE</code>. You can\'t use the <code>UPDATE</code> type to create a change set for a new stack or the <code>CREATE</code> type to create a change set for an existing stack.</p>',
          ),
        ),
      ]),
    ),
    ResourcesToImport: v.optional(
      v.intersect([
        ResourcesToImportSchema,
        v.pipe(v.any(), v.description('The resources to import into your stack.')),
      ]),
    ),
    IncludeNestedStacks: v.optional(
      v.intersect([
        IncludeNestedStacksSchema,
        v.pipe(
          v.any(),
          v.description(
            'Creates a change set for the all nested stacks specified in the template. The default behavior of this action is set to <code>False</code>. To include nested sets in a change set, specify <code>True</code>.',
          ),
        ),
      ]),
    ),
    OnStackFailure: v.optional(
      v.intersect([
        OnStackFailureSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines what action will be taken if stack creation fails. If this parameter is specified, the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation must not be specified. This must be one of these values:</p> <ul> <li> <p> <code>DELETE</code> - Deletes the change set if the stack creation fails. This is only valid when the <code>ChangeSetType</code> parameter is set to <code>CREATE</code>. If the deletion of the stack fails, the status of the stack is <code>DELETE_FAILED</code>.</p> </li> <li> <p> <code>DO_NOTHING</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>true</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> <li> <p> <code>ROLLBACK</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>false</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> </ul> <p>For nested stacks, when the <code>OnStackFailure</code> parameter is set to <code>DELETE</code> for the change set for the parent stack, any failure in a child stack will cause the parent stack creation to fail and all stacks to be deleted.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for the <a>CreateChangeSet</a> action.'),
)

export type CreateChangeSetInput = v.InferOutput<typeof CreateChangeSetInputSchema>

export const OnFailureSchema = v.picklist(['DO_NOTHING', 'ROLLBACK', 'DELETE'])

export type OnFailure = v.InferOutput<typeof OnFailureSchema>

export const StackPolicyURLSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350))

export type StackPolicyURL = v.InferOutput<typeof StackPolicyURLSchema>

export const CreateStackInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name that's associated with the stack. The name must be unique in the Region in which you are creating the stack.</p> <note> <p>A stack name can contain only alphanumeric characters (case sensitive) and hyphens. It must start with an alphabetical character and can't be longer than 128 characters.</p> </note>",
        ),
      ),
    ]),
    TemplateBody: v.optional(
      v.intersect([
        TemplateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the <code>TemplateBody</code> or the <code>TemplateURL</code> parameter, but not both.</p>',
          ),
        ),
      ]),
    ),
    TemplateURL: v.optional(
      v.intersect([
        TemplateURLSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the <code>TemplateBody</code> or the <code>TemplateURL</code> parameter, but not both.</p>',
          ),
        ),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        ParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>Parameter</code> structures that specify input parameters for the stack. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
          ),
        ),
      ]),
    ),
    DisableRollback: v.optional(
      v.intersect([
        DisableRollbackSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> to disable rollback of the stack if stack creation failed. You can specify either <code>DisableRollback</code> or <code>OnFailure</code>, but not both.</p> <p>Default: <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    RollbackConfiguration: v.optional(
      v.intersect([
        RollbackConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
          ),
        ),
      ]),
    ),
    TimeoutInMinutes: v.optional(
      v.intersect([
        TimeoutMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time that can pass before the stack status becomes CREATE_FAILED; if <code>DisableRollback</code> is not set or is set to <code>false</code>, the stack will be rolled back.',
          ),
        ),
      ]),
    ),
    NotificationARNs: v.optional(
      v.intersect([
        NotificationARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Simple Notification Service (Amazon SNS) topic ARNs to publish stack related events. You can find your Amazon SNS topic ARNs using the Amazon SNS console or your Command Line Interface (CLI).',
          ),
        ),
      ]),
    ),
    Capabilities: v.optional(
      v.intersect([
        CapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to create the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually creating the stack. If your stack template contains one or more macros, and you choose to create a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <p>If you want to create a stack from a stack template that contains macros <i>and</i> nested stacks, you must create the stack directly from the template using this capability.</p> <important> <p>You should only create stacks directly from a stack template that contains macros if you know what processing the macro performs.</p> <p>Each macro relies on an underlying Lambda service function for processing stack templates. Be aware that the Lambda function owner can update the function operation without CloudFormation being notified.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation macros to perform custom processing on templates</a>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ResourceTypes: v.optional(
      v.intersect([
        ResourceTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The template resource types that you have permissions to work with for this create stack action, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>. Use the following syntax to describe template resource types: <code>AWS::*</code> (for all Amazon Web Services resources), <code>Custom::*</code> (for all custom resources), <code>Custom::<i>logical_ID</i> </code> (for a specific custom resource), <code>AWS::<i>service_name</i>::*</code> (for all resources of a particular Amazon Web Services service), and <code>AWS::<i>service_name</i>::<i>resource_logical_ID</i> </code> (for a specific Amazon Web Services resource).</p> <p>If the list of resource types doesn\'t include a resource that you\'re creating, the stack creation fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for CloudFormation-specific condition keys in IAM policies. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling Access with Identity and Access Management</a>.</p>',
          ),
        ),
      ]),
    ),
    RoleARN: v.optional(
      v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to create the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least privilege.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
          ),
        ),
      ]),
    ),
    OnFailure: v.optional(
      v.intersect([
        OnFailureSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines what action will be taken if stack creation fails. This must be one of: <code>DO_NOTHING</code>, <code>ROLLBACK</code>, or <code>DELETE</code>. You can specify either <code>OnFailure</code> or <code>DisableRollback</code>, but not both.</p> <p>Default: <code>ROLLBACK</code> </p>',
          ),
        ),
      ]),
    ),
    StackPolicyBody: v.optional(
      v.intersect([
        StackPolicyBodySchema,
        v.pipe(
          v.any(),
          v.description(
            'Structure containing the stack policy body. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent Updates to Stack Resources</a> in the <i>CloudFormation User Guide</i>. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
          ),
        ),
      ]),
    ),
    StackPolicyURL: v.optional(
      v.intersect([
        StackPolicyURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'Location of a file containing the stack policy. The URL must point to a policy (maximum size: 16 KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Key-value pairs to associate with this stack. CloudFormation also propagates these tags to the resources created in the stack. A maximum number of 50 tags can be specified.',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique identifier for this <code>CreateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create a stack with the same name. You might retry <code>CreateStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events initiated by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
          ),
        ),
      ]),
    ),
    EnableTerminationProtection: v.optional(
      v.intersect([
        EnableTerminationProtectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether to enable termination protection on the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>. Termination protection is deactivated on stacks by default.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack.</p>',
          ),
        ),
      ]),
    ),
    RetainExceptOnCreate: v.optional(
      v.intersect([
        RetainExceptOnCreateSchema,
        v.pipe(
          v.any(),
          v.description(
            'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for <a>CreateStack</a> action.'),
)

export type CreateStackInput = v.InferOutput<typeof CreateStackInputSchema>

export const CreateStackInstancesInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or unique ID of the stack set that you want to create stack instances from.',
      ),
    ),
  ]),
  Accounts: v.optional(
    v.intersect([
      AccountListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Self-managed permissions] The names of one or more Amazon Web Services accounts that you want to create stack instances in the specified Region(s) for.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        ),
      ),
    ]),
  ),
  DeploymentTargets: v.optional(
    v.intersect([
      DeploymentTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] The Organizations accounts for which to create stack instances in the specified Amazon Web Services Regions.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        ),
      ),
    ]),
  ),
  Regions: v.intersect([
    RegionListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The names of one or more Amazon Web Services Regions where you want to create stack instances using the specified Amazon Web Services accounts.',
      ),
    ),
  ]),
  ParameterOverrides: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of stack set parameters whose values you want to override in the selected stack instances.</p> <p>Any overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions. When specifying parameters and their values, be aware of how CloudFormation sets parameter values during stack instance operations:</p> <ul> <li> <p>To override the current value for a parameter, include the parameter and specify its value.</p> </li> <li> <p>To leave an overridden parameter set to its present value, include the parameter and specify <code>UsePreviousValue</code> as <code>true</code>. (You can't specify both a value and set <code>UsePreviousValue</code> to <code>true</code>.)</p> </li> <li> <p>To set an overridden parameter back to the value specified in the stack set, specify a parameter list but don't include the parameter in the list.</p> </li> <li> <p>To leave all parameters set to their present values, don't specify this property at all.</p> </li> </ul> <p>During stack set updates, any parameter values overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only override the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update the stack set template.</p>",
        ),
      ),
    ]),
  ),
  OperationPreferences: v.optional(
    v.intersect([
      StackSetOperationPreferencesSchema,
      v.pipe(
        v.any(),
        v.description('Preferences for how CloudFormation performs this stack set operation.'),
      ),
    ]),
  ),
  OperationId: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The unique identifier for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
        ),
      ),
    ]),
  ),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateStackInstancesInput = v.InferOutput<typeof CreateStackInstancesInputSchema>

export const CreateStackSetInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name to associate with the stack set. The name must be unique in the Region where you create your stack set.</p> <note> <p>A stack name can contain only alphanumeric characters (case-sensitive) and hyphens. It must start with an alphabetic character and can't be longer than 128 characters.</p> </note>",
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "A description of the stack set. You can use the description to identify the stack set's purpose or other important information.",
        ),
      ),
    ]),
  ),
  TemplateBody: v.optional(
    v.intersect([
      TemplateBodySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not both.</p>',
        ),
      ),
    ]),
  ),
  TemplateURL: v.optional(
    v.intersect([
      TemplateURLSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The location of the file that contains the template body. The URL must point to a template (maximum size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not both.</p>',
        ),
      ),
    ]),
  ),
  StackId: v.optional(
    v.intersect([
      StackIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The stack ID you are importing into a new stack set. Specify the Amazon Resource Name (ARN) of the stack.',
        ),
      ),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(v.any(), v.description('The input parameters for the stack set template.')),
    ]),
  ),
  Capabilities: v.optional(
    v.intersect([
      CapabilitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>In some cases, you must explicitly acknowledge that your stack set template contains certain capabilities in order for CloudFormation to create the stack set and related stack instances.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stack sets, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some templates reference macros. If your stack set template references one or more macros, you must create the stack set directly from the processed template, without first reviewing the resulting changes in a change set. To create the stack set directly, you must acknowledge this capability. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> <important> <p>Stack sets with service-managed permissions don\'t currently support the use of macros in templates. (This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.) Even if you specify this capability for a stack set with service-managed permissions, if you reference a macro in your template the stack set operation will fail.</p> </important> </li> </ul>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The key-value pairs to associate with this stack set and the stacks created from it. CloudFormation also propagates these tags to supported resources that are created in the stacks. A maximum number of 50 tags can be specified.</p> <p>If you specify tags as part of a <code>CreateStackSet</code> action, CloudFormation checks to see if you have the required IAM permission to tag resources. If you don't, the entire <code>CreateStackSet</code> action fails with an <code>access denied</code> error, and the stack set is not created.</p>",
        ),
      ),
    ]),
  ),
  AdministrationRoleARN: v.optional(
    v.intersect([
      RoleARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the IAM role to use to create this stack set.</p> <p>Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Prerequisites: Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  ExecutionRoleName: v.optional(
    v.intersect([
      ExecutionRoleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the IAM execution role to use to create the stack set. If you do not specify an execution role, CloudFormation uses the <code>AWSCloudFormationStackSetExecutionRole</code> role for the stack set operation.</p> <p>Specify an IAM role only if you are using customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
        ),
      ),
    ]),
  ),
  PermissionModel: v.optional(
    v.intersect([
      PermissionModelsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Describes how the IAM roles required for stack set operations are created. By default, <code>SELF-MANAGED</code> is specified.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  AutoDeployment: v.optional(
    v.intersect([
      AutoDeploymentSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes whether StackSets automatically deploys to Organizations accounts that are added to the target organization or organizational unit (OU). Specify only if <code>PermissionModel</code> is <code>SERVICE_MANAGED</code>.',
        ),
      ),
    ]),
  ),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>To create a stack set with service-managed permissions while signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>To create a stack set with service-managed permissions while signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated admin in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul> <p>Stack sets with service-managed permissions are created in the management account, including stack sets that are created by delegated administrators.</p>',
        ),
      ),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A unique identifier for this <code>CreateStackSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create another stack set with the same name. You might retry <code>CreateStackSet</code> requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p>",
        ),
      ),
    ]),
  ),
  ManagedExecution: v.optional(
    v.intersect([
      ManagedExecutionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        ),
      ),
    ]),
  ),
})

export type CreateStackSetInput = v.InferOutput<typeof CreateStackSetInputSchema>

export const DeactivateOrganizationsAccessInputSchema = v.partial(v.object({}))

export type DeactivateOrganizationsAccessInput = v.InferOutput<
  typeof DeactivateOrganizationsAccessInputSchema
>

export const DeactivateTypeInputSchema = v.partial(
  v.object({
    TypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type name of the extension, in this account and Region. If you specified a type name alias when enabling the extension, use the type name alias.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        ),
      ),
    ]),
    Type: v.intersect([
      ThirdPartyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The extension type.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        ),
      ),
    ]),
    Arn: v.intersect([
      PrivateTypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type DeactivateTypeInput = v.InferOutput<typeof DeactivateTypeInputSchema>

export const DeleteChangeSetInputSchema = v.pipe(
  v.object({
    ChangeSetName: v.intersect([
      ChangeSetNameOrIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or Amazon Resource Name (ARN) of the change set that you want to delete.',
        ),
      ),
    ]),
    StackName: v.optional(
      v.intersect([
        StackNameOrIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "If you specified the name of a change set to delete, specify the stack name or Amazon Resource Name (ARN) that's associated with it.",
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for the <a>DeleteChangeSet</a> action.'),
)

export type DeleteChangeSetInput = v.InferOutput<typeof DeleteChangeSetInputSchema>

export const RetainResourcesSchema = v.array(LogicalResourceIdSchema)

export type RetainResources = v.InferOutput<typeof RetainResourcesSchema>

export const DeleteStackInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(
        v.any(),
        v.description("The name or the unique stack ID that's associated with the stack."),
      ),
    ]),
    RetainResources: v.optional(
      v.intersect([
        RetainResourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>For stacks in the <code>DELETE_FAILED</code> state, a list of resource logical IDs that are associated with the resources you want to retain. During deletion, CloudFormation deletes the stack but doesn't delete the retained resources.</p> <p>Retaining resources is useful when you can't delete a resource, such as a non-empty S3 bucket, but you want to delete the stack.</p>",
          ),
        ),
      ]),
    ),
    RoleARN: v.optional(
      v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to delete the stack. CloudFormation uses the role's credentials to make calls on your behalf.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique identifier for this <code>DeleteStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to delete a stack with the same name. You might retry <code>DeleteStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events initiated by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for <a>DeleteStack</a> action.'),
)

export type DeleteStackInput = v.InferOutput<typeof DeleteStackInputSchema>

export const RetainStacksSchema = v.boolean()

export type RetainStacks = v.InferOutput<typeof RetainStacksSchema>

export const DeleteStackInstancesInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or unique ID of the stack set that you want to delete stack instances for.',
      ),
    ),
  ]),
  Accounts: v.optional(
    v.intersect([
      AccountListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Self-managed permissions] The names of the Amazon Web Services accounts that you want to delete stack instances for.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        ),
      ),
    ]),
  ),
  DeploymentTargets: v.optional(
    v.intersect([
      DeploymentTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] The Organizations accounts from which to delete stack instances.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        ),
      ),
    ]),
  ),
  Regions: v.intersect([
    RegionListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services Regions where you want to delete stack set instances.',
      ),
    ),
  ]),
  OperationPreferences: v.optional(
    v.intersect([
      StackSetOperationPreferencesSchema,
      v.pipe(
        v.any(),
        v.description('Preferences for how CloudFormation performs this stack set operation.'),
      ),
    ]),
  ),
  RetainStacks: v.intersect([
    RetainStacksSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Removes the stack instances from the specified stack set, but doesn\'t delete the stacks. You can\'t reassociate a retained stack or add an existing, saved stack to a new stack set.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      ),
    ),
  ]),
  OperationId: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The unique identifier for this stack set operation.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You can retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
        ),
      ),
    ]),
  ),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DeleteStackInstancesInput = v.InferOutput<typeof DeleteStackInstancesInputSchema>

export const DeleteStackSetInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "The name or unique ID of the stack set that you're deleting. You can obtain this value by running <a>ListStackSets</a>.",
      ),
    ),
  ]),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DeleteStackSetInput = v.InferOutput<typeof DeleteStackSetInputSchema>

export const DeregisterTypeInputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      PrivateTypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    Type: v.intersect([
      RegistryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    TypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    VersionId: v.intersect([
      TypeVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.',
        ),
      ),
    ]),
  }),
)

export type DeregisterTypeInput = v.InferOutput<typeof DeregisterTypeInputSchema>

export const DescribeAccountLimitsInputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that identifies the next page of limits that you want to retrieve.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for the <a>DescribeAccountLimits</a> action.'),
)

export type DescribeAccountLimitsInput = v.InferOutput<typeof DescribeAccountLimitsInputSchema>

export const DescribeChangeSetHooksInputSchema = v.object({
  ChangeSetName: v.intersect([
    ChangeSetNameOrIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or Amazon Resource Name (ARN) of the change set that you want to describe.',
      ),
    ),
  ]),
  StackName: v.optional(
    v.intersect([
      StackNameOrIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you specified the name of a change set, specify the stack name or stack ID (ARN) of the change set you want to describe.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string, provided by the <code>DescribeChangeSetHooks</code> response output, that identifies the next page of information that you want to retrieve.',
        ),
      ),
    ]),
  ),
  LogicalResourceId: v.optional(
    v.intersect([
      LogicalResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'If specified, lists only the hooks related to the specified <code>LogicalResourceId</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeChangeSetHooksInput = v.InferOutput<typeof DescribeChangeSetHooksInputSchema>

export const DescribeChangeSetInputSchema = v.pipe(
  v.object({
    ChangeSetName: v.intersect([
      ChangeSetNameOrIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or Amazon Resource Name (ARN) of the change set that you want to describe.',
        ),
      ),
    ]),
    StackName: v.optional(
      v.intersect([
        StackNameOrIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specified the name of a change set, specify the stack name or ID (ARN) of the change set you want to describe.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string (provided by the <a>DescribeChangeSet</a> response output) that identifies the next page of information that you want to retrieve.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for the <a>DescribeChangeSet</a> action.'),
)

export type DescribeChangeSetInput = v.InferOutput<typeof DescribeChangeSetInputSchema>

export const DescribeOrganizationsAccessInputSchema = v.partial(
  v.object({
    CallAs: v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type DescribeOrganizationsAccessInput = v.InferOutput<
  typeof DescribeOrganizationsAccessInputSchema
>

export const DescribePublisherInputSchema = v.partial(
  v.object({
    PublisherId: v.intersect([
      PublisherIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The ID of the extension publisher.</p> <p>If you don't supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p>",
        ),
      ),
    ]),
  }),
)

export type DescribePublisherInput = v.InferOutput<typeof DescribePublisherInputSchema>

export const DescribeStackDriftDetectionStatusInputSchema = v.object({
  StackDriftDetectionId: v.intersect([
    StackDriftDetectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of drift results CloudFormation retains for any given stack, and for how long, may vary.</p>',
      ),
    ),
  ]),
})

export type DescribeStackDriftDetectionStatusInput = v.InferOutput<
  typeof DescribeStackDriftDetectionStatusInputSchema
>

export const DescribeStackEventsInputSchema = v.pipe(
  v.partial(
    v.object({
      StackName: v.intersect([
        StackNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that identifies the next page of events that you want to retrieve.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for <a>DescribeStackEvents</a> action.'),
)

export type DescribeStackEventsInput = v.InferOutput<typeof DescribeStackEventsInputSchema>

export const DescribeStackInstanceInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or the unique stack ID of the stack set that you want to get stack instance information for.',
      ),
    ),
  ]),
  StackInstanceAccount: v.intersect([
    AccountSchema,
    v.pipe(
      v.any(),
      v.description(
        "The ID of an Amazon Web Services account that's associated with this stack instance.",
      ),
    ),
  ]),
  StackInstanceRegion: v.intersect([
    RegionSchema,
    v.pipe(
      v.any(),
      v.description("The name of a Region that's associated with this stack instance."),
    ),
  ]),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DescribeStackInstanceInput = v.InferOutput<typeof DescribeStackInstanceInputSchema>

export const StackResourceDriftStatusFiltersSchema = v.pipe(
  v.array(StackResourceDriftStatusSchema),
  v.minLength(1),
  v.maxLength(4),
)

export type StackResourceDriftStatusFilters = v.InferOutput<
  typeof StackResourceDriftStatusFiltersSchema
>

export const DescribeStackResourceDriftsInputSchema = v.object({
  StackName: v.intersect([
    StackNameOrIdSchema,
    v.pipe(v.any(), v.description('The name of the stack for which you want drift information.')),
  ]),
  StackResourceDriftStatusFilters: v.optional(
    v.intersect([
      StackResourceDriftStatusFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The resource drift status values to use as filters for the resource drift results returned.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('A string that identifies the next page of stack resource drift results.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      BoxedMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
  ),
})

export type DescribeStackResourceDriftsInput = v.InferOutput<
  typeof DescribeStackResourceDriftsInputSchema
>

export const DescribeStackResourceInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
        ),
      ),
    ]),
    LogicalResourceId: v.intersect([
      LogicalResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The logical name of the resource as specified in the template.</p> <p>Default: There is no default value.</p>',
        ),
      ),
    ]),
  }),
  v.description('The input for <a>DescribeStackResource</a> action.'),
)

export type DescribeStackResourceInput = v.InferOutput<typeof DescribeStackResourceInputSchema>

export const DescribeStackResourcesInputSchema = v.pipe(
  v.partial(
    v.object({
      StackName: v.intersect([
        StackNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name or the unique stack ID that is associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p> <p>Required: Conditional. If you don't specify <code>StackName</code>, you must specify <code>PhysicalResourceId</code>.</p>",
          ),
        ),
      ]),
      LogicalResourceId: v.intersect([
        LogicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The logical name of the resource as specified in the template.</p> <p>Default: There is no default value.</p>',
          ),
        ),
      ]),
      PhysicalResourceId: v.intersect([
        PhysicalResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.</p> <p>For example, for an Amazon Elastic Compute Cloud (EC2) instance, <code>PhysicalResourceId</code> corresponds to the <code>InstanceId</code>. You can pass the EC2 <code>InstanceId</code> to <code>DescribeStackResources</code> to find which stack the instance belongs to and what other resources are part of the stack.</p> <p>Required: Conditional. If you don't specify <code>PhysicalResourceId</code>, you must specify <code>StackName</code>.</p> <p>Default: There is no default value.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for <a>DescribeStackResources</a> action.'),
)

export type DescribeStackResourcesInput = v.InferOutput<typeof DescribeStackResourcesInputSchema>

export const DescribeStackSetInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description('The name or unique ID of the stack set whose description you want.'),
    ),
  ]),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DescribeStackSetInput = v.InferOutput<typeof DescribeStackSetInputSchema>

export const DescribeStackSetOperationInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description('The name or the unique stack ID of the stack set for the stack operation.'),
    ),
  ]),
  OperationId: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(v.any(), v.description('The unique ID of the stack set operation.')),
  ]),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DescribeStackSetOperationInput = v.InferOutput<
  typeof DescribeStackSetOperationInputSchema
>

export const DescribeStacksInputSchema = v.pipe(
  v.partial(
    v.object({
      StackName: v.intersect([
        StackNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p>If you don\'t pass a parameter to <code>StackName</code>, the API returns a response that describes all resources in the account. This requires <code>ListStacks</code> and <code>DescribeStacks</code> permissions.</p> <p>The IAM policy below can be added to IAM policies when you want to limit resource-level permissions and avoid returning a response when no parameter is sent in the request:</p> <p>{ "Version": "2012-10-17", "Statement": [{ "Effect": "Deny", "Action": "cloudformation:DescribeStacks", "NotResource": "arn:aws:cloudformation:*:*:stack/*/*" }] }</p> </note> <p>The name or the unique stack ID that\'s associated with the stack, which aren\'t always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack\'s name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that identifies the next page of stacks that you want to retrieve.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for <a>DescribeStacks</a> action.'),
)

export type DescribeStacksInput = v.InferOutput<typeof DescribeStacksInputSchema>

export const DescribeTypeInputSchema = v.partial(
  v.object({
    Type: v.intersect([
      RegistryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    TypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    Arn: v.intersect([
      TypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    VersionId: v.intersect([
      TypeVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>',
        ),
      ),
    ]),
    PublisherId: v.intersect([
      PublisherIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The publisher ID of the extension publisher.</p> <p>Extensions provided by Amazon Web Services are not assigned a publisher ID.</p>',
        ),
      ),
    ]),
    PublicVersionNumber: v.intersect([
      PublicVersionNumberSchema,
      v.pipe(v.any(), v.description('The version number of a public third-party extension.')),
    ]),
  }),
)

export type DescribeTypeInput = v.InferOutput<typeof DescribeTypeInputSchema>

export const DescribeTypeRegistrationInputSchema = v.object({
  RegistrationToken: v.intersect([
    RegistrationTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier for this registration request.</p> <p>This registration token is generated by CloudFormation when you initiate a registration request using <a>RegisterType</a>.</p>',
      ),
    ),
  ]),
})

export type DescribeTypeRegistrationInput = v.InferOutput<
  typeof DescribeTypeRegistrationInputSchema
>

export const DetectStackDriftInputSchema = v.object({
  StackName: v.intersect([
    StackNameOrIdSchema,
    v.pipe(v.any(), v.description('The name of the stack for which you want to detect drift.')),
  ]),
  LogicalResourceIds: v.optional(
    v.intersect([
      LogicalResourceIdsSchema,
      v.pipe(
        v.any(),
        v.description('The logical names of any resources you want to use as filters.'),
      ),
    ]),
  ),
})

export type DetectStackDriftInput = v.InferOutput<typeof DetectStackDriftInputSchema>

export const DetectStackResourceDriftInputSchema = v.object({
  StackName: v.intersect([
    StackNameOrIdSchema,
    v.pipe(v.any(), v.description('The name of the stack to which the resource belongs.')),
  ]),
  LogicalResourceId: v.intersect([
    LogicalResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The logical name of the resource for which to return drift information.'),
    ),
  ]),
})

export type DetectStackResourceDriftInput = v.InferOutput<
  typeof DetectStackResourceDriftInputSchema
>

export const StackSetNameOrIdSchema = v.pipe(
  v.string(),
  v.regex(
    /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
  ),
)

export type StackSetNameOrId = v.InferOutput<typeof StackSetNameOrIdSchema>

export const DetectStackSetDriftInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameOrIdSchema,
    v.pipe(
      v.any(),
      v.description('The name of the stack set on which to perform the drift detection operation.'),
    ),
  ]),
  OperationPreferences: v.optional(
    v.intersect([
      StackSetOperationPreferencesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
      ),
    ]),
  ),
  OperationId: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(v.any(), v.description(' <i>The ID of the stack set operation.</i> ')),
    ]),
  ),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DetectStackSetDriftInput = v.InferOutput<typeof DetectStackSetDriftInputSchema>

export const EstimateTemplateCostInputSchema = v.pipe(
  v.partial(
    v.object({
      TemplateBody: v.intersect([
        TemplateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>Conditional: You must pass <code>TemplateBody</code> or <code>TemplateURL</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
          ),
        ),
      ]),
      TemplateURL: v.intersect([
        TemplateURLSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Location of file containing the template body. The URL must point to a template that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
          ),
        ),
      ]),
      Parameters: v.intersect([
        ParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>Parameter</code> structures that specify input parameters.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for an <a>EstimateTemplateCost</a> action.'),
)

export type EstimateTemplateCostInput = v.InferOutput<typeof EstimateTemplateCostInputSchema>

export const ExecuteChangeSetInputSchema = v.pipe(
  v.object({
    ChangeSetName: v.intersect([
      ChangeSetNameOrIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or Amazon Resource Name (ARN) of the change set that you want use to update the specified stack.',
        ),
      ),
    ]),
    StackName: v.optional(
      v.intersect([
        StackNameOrIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "If you specified the name of a change set, specify the stack name or Amazon Resource Name (ARN) that's associated with the change set you want to execute.",
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique identifier for this <code>ExecuteChangeSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to execute a change set to update a stack with the same name. You might retry <code>ExecuteChangeSet</code> requests to ensure that CloudFormation successfully received them.",
          ),
        ),
      ]),
    ),
    DisableRollback: v.optional(
      v.intersect([
        DisableRollbackSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Preserves the state of previously provisioned resources when an operation fails. This parameter can\'t be specified when the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation was specified.</p> <ul> <li> <p> <code>True</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>DO_NOTHING</code> for the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation.</p> </li> <li> <p> <code>False</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>ROLLBACK</code> for the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation.</p> </li> </ul> <p>Default: <code>True</code> </p>',
          ),
        ),
      ]),
    ),
    RetainExceptOnCreate: v.optional(
      v.intersect([
        RetainExceptOnCreateSchema,
        v.pipe(
          v.any(),
          v.description(
            'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for the <a>ExecuteChangeSet</a> action.'),
)

export type ExecuteChangeSetInput = v.InferOutput<typeof ExecuteChangeSetInputSchema>

export const GetStackPolicyInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name or unique stack ID that's associated with the stack whose policy you want to get.",
        ),
      ),
    ]),
  }),
  v.description('The input for the <a>GetStackPolicy</a> action.'),
)

export type GetStackPolicyInput = v.InferOutput<typeof GetStackPolicyInputSchema>

export const GetTemplateInputSchema = v.pipe(
  v.partial(
    v.object({
      StackName: v.intersect([
        StackNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
          ),
        ),
      ]),
      ChangeSetName: v.intersect([
        ChangeSetNameOrIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name or Amazon Resource Name (ARN) of a change set for which CloudFormation returns the associated template. If you specify a name, you must also specify the <code>StackName</code>.',
          ),
        ),
      ]),
      TemplateStage: v.intersect([
        TemplateStageSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>For templates that include transforms, the stage of the template that CloudFormation returns. To get the user-submitted template, specify <code>Original</code>. To get the template after CloudFormation has processed all transforms, specify <code>Processed</code>.</p> <p>If the template doesn't include transforms, <code>Original</code> and <code>Processed</code> return the same template. By default, CloudFormation specifies <code>Processed</code>.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for a <a>GetTemplate</a> action.'),
)

export type GetTemplateInput = v.InferOutput<typeof GetTemplateInputSchema>

export const TemplateSummaryConfigSchema = v.pipe(
  v.partial(
    v.object({
      TreatUnrecognizedResourceTypesAsWarnings: v.intersect([
        TreatUnrecognizedResourceTypesAsWarningsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Options for the <code>GetTemplateSummary</code> API action.'),
)

export type TemplateSummaryConfig = v.InferOutput<typeof TemplateSummaryConfigSchema>

export const GetTemplateSummaryInputSchema = v.pipe(
  v.partial(
    v.object({
      TemplateBody: v.intersect([
        TemplateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information about templates, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
          ),
        ),
      ]),
      TemplateURL: v.intersect([
        TemplateURLSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information about templates, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
          ),
        ),
      ]),
      StackName: v.intersect([
        StackNameOrIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name or the stack ID that's associated with the stack, which aren't always interchangeable. For running stacks, you can specify either the stack's name or its unique stack ID. For deleted stack, you must specify the unique stack ID.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>",
          ),
        ),
      ]),
      StackSetName: v.intersect([
        StackSetNameOrIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name or unique ID of the stack set from which the stack was created.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
          ),
        ),
      ]),
      CallAs: v.intersect([
        CallAsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
          ),
        ),
      ]),
      TemplateSummaryConfig: v.intersect([
        TemplateSummaryConfigSchema,
        v.pipe(
          v.any(),
          v.description('Specifies options for the <code>GetTemplateSummary</code> API action.'),
        ),
      ]),
    }),
  ),
  v.description('The input for the <a>GetTemplateSummary</a> action.'),
)

export type GetTemplateSummaryInput = v.InferOutput<typeof GetTemplateSummaryInputSchema>

export const HandlerErrorCodeSchema = v.picklist([
  'NotUpdatable',
  'InvalidRequest',
  'AccessDenied',
  'InvalidCredentials',
  'AlreadyExists',
  'NotFound',
  'ResourceConflict',
  'Throttling',
  'ServiceLimitExceeded',
  'NotStabilized',
  'GeneralServiceException',
  'ServiceInternalError',
  'NetworkFailure',
  'InternalFailure',
  'InvalidTypeConfiguration',
  'HandlerInternalFailure',
  'NonCompliant',
  'Unknown',
  'UnsupportedTarget',
])

export type HandlerErrorCode = v.InferOutput<typeof HandlerErrorCodeSchema>

export const StackIdListSchema = v.array(StackIdSchema)

export type StackIdList = v.InferOutput<typeof StackIdListSchema>

export const StackIdsUrlSchema = v.pipe(
  v.string(),
  v.regex(/(s3:\/\/|http(s?):\/\/).+/),
  v.minCodePoints(1),
  v.maxCodePoints(5120),
)

export type StackIdsUrl = v.InferOutput<typeof StackIdsUrlSchema>

export const ImportStacksToStackSetInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameOrIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the stack set. The name must be unique in the Region where you create your stack set.',
      ),
    ),
  ]),
  StackIds: v.optional(
    v.intersect([
      StackIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IDs of the stacks you are importing into a stack set. You import up to 10 stacks per stack set at a time.</p> <p>Specify either <code>StackIds</code> or <code>StackIdsUrl</code>.</p>',
        ),
      ),
    ]),
  ),
  StackIdsUrl: v.optional(
    v.intersect([
      StackIdsUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon S3 URL which contains list of stack ids to be inputted.</p> <p>Specify either <code>StackIds</code> or <code>StackIdsUrl</code>.</p>',
        ),
      ),
    ]),
  ),
  OrganizationalUnitIds: v.optional(
    v.intersect([
      OrganizationalUnitIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          "The list of OU ID's to which the stacks being imported has to be mapped as deployment target.",
        ),
      ),
    ]),
  ),
  OperationPreferences: v.optional(
    v.intersect([
      StackSetOperationPreferencesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
      ),
    ]),
  ),
  OperationId: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description('A unique, user defined, identifier for the stack set operation.'),
      ),
    ]),
  ),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>For service managed stack sets, specify <code>DELEGATED_ADMIN</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type ImportStacksToStackSetInput = v.InferOutput<typeof ImportStacksToStackSetInputSchema>

export const ListChangeSetsInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameOrIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or the Amazon Resource Name (ARN) of the stack for which you want to list change sets.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string (provided by the <a>ListChangeSets</a> response output) that identifies the next page of change sets that you want to retrieve.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for the <a>ListChangeSets</a> action.'),
)

export type ListChangeSetsInput = v.InferOutput<typeof ListChangeSetsInputSchema>

export const ListExportsInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string (provided by the <a>ListExports</a> response output) that identifies the next page of exported output values that you asked to retrieve.',
        ),
      ),
    ]),
  }),
)

export type ListExportsInput = v.InferOutput<typeof ListExportsInputSchema>

export const ListImportsInputSchema = v.object({
  ExportName: v.intersect([
    ExportNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the exported output value. CloudFormation returns the stack names that are importing this value.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string (provided by the <a>ListImports</a> response output) that identifies the next page of stacks that are importing the specified exported output value.',
        ),
      ),
    ]),
  ),
})

export type ListImportsInput = v.InferOutput<typeof ListImportsInputSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListStackInstanceResourceDriftsInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameOrIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or unique ID of the stack set that you want to list drifted resources for.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
  ),
  StackInstanceResourceDriftStatuses: v.optional(
    v.intersect([
      StackResourceDriftStatusFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The resource drift status of the stack instance. </p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  StackInstanceAccount: v.intersect([
    AccountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the Amazon Web Services account that you want to list resource drifts for.',
      ),
    ),
  ]),
  StackInstanceRegion: v.intersect([
    RegionSchema,
    v.pipe(
      v.any(),
      v.description('The name of the Region where you want to list resource drifts.'),
    ),
  ]),
  OperationId: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(v.any(), v.description('The unique ID of the drift operation.')),
  ]),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type ListStackInstanceResourceDriftsInput = v.InferOutput<
  typeof ListStackInstanceResourceDriftsInputSchema
>

export const StackInstanceFiltersSchema = v.pipe(v.array(StackInstanceFilterSchema), v.maxLength(3))

export type StackInstanceFilters = v.InferOutput<typeof StackInstanceFiltersSchema>

export const ListStackInstancesInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or unique ID of the stack set that you want to list stack instances for.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous request didn't return all the remaining results, the response's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      StackInstanceFiltersSchema,
      v.pipe(v.any(), v.description('The filter to apply to stack instances')),
    ]),
  ),
  StackInstanceAccount: v.optional(
    v.intersect([
      AccountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon Web Services account that you want to list stack instances for.',
        ),
      ),
    ]),
  ),
  StackInstanceRegion: v.optional(
    v.intersect([
      RegionSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Region where you want to list stack instances.'),
      ),
    ]),
  ),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type ListStackInstancesInput = v.InferOutput<typeof ListStackInstancesInputSchema>

export const ListStackResourcesInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name or the unique stack ID that is associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that identifies the next page of stack resources that you want to retrieve.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for the <a>ListStackResource</a> action.'),
)

export type ListStackResourcesInput = v.InferOutput<typeof ListStackResourcesInputSchema>

export const OperationResultFiltersSchema = v.pipe(
  v.array(OperationResultFilterSchema),
  v.maxLength(1),
)

export type OperationResultFilters = v.InferOutput<typeof OperationResultFiltersSchema>

export const ListStackSetOperationResultsInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or unique ID of the stack set that you want to get operation results for.',
      ),
    ),
  ]),
  OperationId: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(v.any(), v.description('The ID of the stack set operation.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSetOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
  ),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      OperationResultFiltersSchema,
      v.pipe(v.any(), v.description('The filter to apply to operation results.')),
    ]),
  ),
})

export type ListStackSetOperationResultsInput = v.InferOutput<
  typeof ListStackSetOperationResultsInputSchema
>

export const ListStackSetOperationsInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or unique ID of the stack set that you want to get operation summaries for.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSetOperations</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
  ),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type ListStackSetOperationsInput = v.InferOutput<typeof ListStackSetOperationsInputSchema>

export const ListStackSetsInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSets</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
    Status: v.intersect([
      StackSetStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the stack sets that you want to get summary information about.',
        ),
      ),
    ]),
    CallAs: v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type ListStackSetsInput = v.InferOutput<typeof ListStackSetsInputSchema>

export const StackStatusFilterSchema = v.array(StackStatusSchema)

export type StackStatusFilter = v.InferOutput<typeof StackStatusFilterSchema>

export const ListStacksInputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that identifies the next page of stacks that you want to retrieve.',
          ),
        ),
      ]),
      StackStatusFilter: v.intersect([
        StackStatusFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Stack status to use as a filter. Specify one or more stack status codes to list only stacks with the specified status codes. For a complete list of stack status codes, see the <code>StackStatus</code> parameter of the <a>Stack</a> data type.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for <a>ListStacks</a> action.'),
)

export type ListStacksInput = v.InferOutput<typeof ListStacksInputSchema>

export const ListTypeRegistrationsInputSchema = v.partial(
  v.object({
    Type: v.intersect([
      RegistryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    TypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    TypeArn: v.intersect([
      TypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    RegistrationStatusFilter: v.intersect([
      RegistrationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The current status of the extension registration request.</p> <p>The default is <code>IN_PROGRESS</code>.</p>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        ),
      ),
    ]),
  }),
)

export type ListTypeRegistrationsInput = v.InferOutput<typeof ListTypeRegistrationsInputSchema>

export const ListTypeVersionsInputSchema = v.partial(
  v.object({
    Type: v.intersect([
      RegistryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The kind of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    TypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    Arn: v.intersect([
      TypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        ),
      ),
    ]),
    DeprecatedStatus: v.intersect([
      DeprecatedStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The deprecation status of the extension versions that you want to get summary information about.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension version is registered and can be used in CloudFormation operations, dependent on its provisioning behavior and visibility scope.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension version has been deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul> <p>The default is <code>LIVE</code>.</p>',
        ),
      ),
    ]),
    PublisherId: v.intersect([
      PublisherIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The publisher ID of the extension publisher.</p> <p>Extensions published by Amazon aren't assigned a publisher ID.</p>",
        ),
      ),
    ]),
  }),
)

export type ListTypeVersionsInput = v.InferOutput<typeof ListTypeVersionsInputSchema>

export const TypeFiltersSchema = v.pipe(
  v.partial(
    v.object({
      Category: v.intersect([
        CategorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
          ),
        ),
      ]),
      PublisherId: v.intersect([
        PublisherIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
          ),
        ),
      ]),
      TypeNamePrefix: v.intersect([
        TypeNamePrefixSchema,
        v.pipe(v.any(), v.description('A prefix to use as a filter for results.')),
      ]),
    }),
  ),
  v.description('Filter criteria to use in determining which extensions to return.'),
)

export type TypeFilters = v.InferOutput<typeof TypeFiltersSchema>

export const ListTypesInputSchema = v.partial(
  v.object({
    Visibility: v.intersect([
      VisibilitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The scope at which the extensions are visible and usable in CloudFormation operations.</p> <p>Valid values include:</p> <ul> <li> <p> <code>PRIVATE</code>: Extensions that are visible and usable within this account and Region. This includes:</p> <ul> <li> <p>Private extensions you have registered in this account and Region.</p> </li> <li> <p>Public extensions that you have activated in this account and Region.</p> </li> </ul> </li> <li> <p> <code>PUBLIC</code>: Extensions that are publicly visible and available to be activated within any Amazon Web Services account. This includes extensions from Amazon Web Services, in addition to third-party publishers.</p> </li> </ul> <p>The default is <code>PRIVATE</code>.</p>',
        ),
      ),
    ]),
    ProvisioningType: v.intersect([
      ProvisioningTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>For resource types, the provisioning behavior of the resource type. CloudFormation determines the provisioning type during registration, based on the types of handlers in the schema handler package submitted.</p> <p>Valid values include:</p> <ul> <li> <p> <code>FULLY_MUTABLE</code>: The resource type includes an update handler to process updates to the type during stack update operations.</p> </li> <li> <p> <code>IMMUTABLE</code>: The resource type doesn't include an update handler, so the type can't be updated and must instead be replaced during stack update operations.</p> </li> <li> <p> <code>NON_PROVISIONABLE</code>: The resource type doesn't include create, read, and delete handlers, and therefore can't actually be provisioned.</p> </li> </ul> <p>The default is <code>FULLY_MUTABLE</code>.</p>",
        ),
      ),
    ]),
    DeprecatedStatus: v.intersect([
      DeprecatedStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The deprecation status of the extension that you want to get summary information about.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension is registered for use in CloudFormation operations.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension has been deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul>',
        ),
      ),
    ]),
    Type: v.intersect([
      RegistryTypeSchema,
      v.pipe(v.any(), v.description('The type of extension.')),
    ]),
    Filters: v.intersect([
      TypeFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filter criteria to use in determining which extensions to return.</p> <p>Filters must be compatible with <code>Visibility</code> to return valid results. For example, specifying <code>AWS_TYPES</code> for <code>Category</code> and <code>PRIVATE</code> for <code>Visibility</code> returns an empty list of types, but specifying <code>PUBLIC</code> for <code>Visibility</code> returns the desired list.</p>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
        ),
      ),
    ]),
  }),
)

export type ListTypesInput = v.InferOutput<typeof ListTypesInputSchema>

export const OperationStatusSchema = v.picklist(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED'])

export type OperationStatus = v.InferOutput<typeof OperationStatusSchema>

export const PublishTypeInputSchema = v.partial(
  v.object({
    Type: v.intersect([
      ThirdPartyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        ),
      ),
    ]),
    Arn: v.intersect([
      PrivateTypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        ),
      ),
    ]),
    TypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        ),
      ),
    ]),
    PublicVersionNumber: v.intersect([
      PublicVersionNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The version number to assign to this version of the extension.</p> <p>Use the following format, and adhere to semantic versioning when assigning a version number to your extension:</p> <p> <code>MAJOR.MINOR.PATCH</code> </p> <p>For more information, see <a href="https://semver.org/">Semantic Versioning 2.0.0</a>.</p> <p>If you don\'t specify a version number, CloudFormation increments the version number by one minor version release.</p> <p>You cannot specify a version number the first time you publish a type. CloudFormation automatically sets the first version number to be <code>1.0.0</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type PublishTypeInput = v.InferOutput<typeof PublishTypeInputSchema>

export const StatusMessageSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const ResourceModelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))

export type ResourceModel = v.InferOutput<typeof ResourceModelSchema>

export const RecordHandlerProgressInputSchema = v.object({
  BearerToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
      ),
    ),
  ]),
  OperationStatus: v.intersect([
    OperationStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
      ),
    ),
  ]),
  CurrentOperationStatus: v.optional(
    v.intersect([
      OperationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        ),
      ),
    ]),
  ),
  StatusMessage: v.optional(
    v.intersect([
      StatusMessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        ),
      ),
    ]),
  ),
  ErrorCode: v.optional(
    v.intersect([
      HandlerErrorCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        ),
      ),
    ]),
  ),
  ResourceModel: v.optional(
    v.intersect([
      ResourceModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        ),
      ),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
        ),
      ),
    ]),
  ),
})

export type RecordHandlerProgressInput = v.InferOutput<typeof RecordHandlerProgressInputSchema>

export const RegisterPublisherInputSchema = v.partial(
  v.object({
    AcceptTermsAndConditions: v.intersect([
      AcceptTermsAndConditionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether you accept the <a href="https://cloudformation-registry-documents.s3.amazonaws.com/Terms_and_Conditions_for_AWS_CloudFormation_Registry_Publishers.pdf">Terms and Conditions</a> for publishing extensions in the CloudFormation registry. You must accept the terms and conditions in order to register to publish public extensions to the CloudFormation registry.</p> <p>The default is <code>false</code>.</p>',
        ),
      ),
    ]),
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you are using a Bitbucket or GitHub account for identity verification, the Amazon Resource Name (ARN) for your connection to that account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
        ),
      ),
    ]),
  }),
)

export type RegisterPublisherInput = v.InferOutput<typeof RegisterPublisherInputSchema>

export const S3UrlSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type S3Url = v.InferOutput<typeof S3UrlSchema>

export const RequestTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type RequestToken = v.InferOutput<typeof RequestTokenSchema>

export const RegisterTypeInputSchema = v.object({
  Type: v.optional(
    v.intersect([RegistryTypeSchema, v.pipe(v.any(), v.description('The kind of extension.'))]),
  ),
  TypeName: v.intersect([
    TypeNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the extension being registered.</p> <p>We suggest that extension names adhere to the following patterns:</p> <ul> <li> <p>For resource types, <i>company_or_organization</i>::<i>service</i>::<i>type</i>.</p> </li> <li> <p>For modules, <i>company_or_organization</i>::<i>service</i>::<i>type</i>::MODULE.</p> </li> <li> <p>For hooks, <i>MyCompany</i>::<i>Testing</i>::<i>MyTestHook</i>.</p> </li> </ul> <note> <p>The following organization namespaces are reserved and can't be used in your extension names:</p> <ul> <li> <p> <code>Alexa</code> </p> </li> <li> <p> <code>AMZN</code> </p> </li> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>AWS</code> </p> </li> <li> <p> <code>Custom</code> </p> </li> <li> <p> <code>Dev</code> </p> </li> </ul> </note>",
      ),
    ),
  ]),
  SchemaHandlerPackage: v.intersect([
    S3UrlSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A URL to the S3 bucket containing the extension project package that contains the necessary files for the extension you want to register.</p> <p>For information about generating a schema handler package for the extension you want to register, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-cli-submit.html">submit</a> in the <i>CloudFormation CLI User Guide</i>.</p> <note> <p>The user registering the extension must be able to access the package in the S3 bucket. That\'s, the user needs to have <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html">GetObject</a> permissions for the schema handler package. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazons3.html">Actions, Resources, and Condition Keys for Amazon S3</a> in the <i>Identity and Access Management User Guide</i>.</p> </note>',
      ),
    ),
  ]),
  LoggingConfig: v.optional(
    v.intersect([
      LoggingConfigSchema,
      v.pipe(
        v.any(),
        v.description('Specifies logging configuration information for an extension.'),
      ),
    ]),
  ),
  ExecutionRoleArn: v.optional(
    v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the IAM role for CloudFormation to assume when invoking the extension.</p> <p>For CloudFormation to assume the specified execution role, the role must contain a trust relationship with the CloudFormation service principle (<code>resources.cloudformation.amazonaws.com</code>). For more information about adding trust relationships, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-managingrole-editing-console.html#roles-managingrole_edit-trust-policy">Modifying a role trust policy</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>If your extension calls Amazon Web Services APIs in any of its handlers, you must create an <i> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM execution role</a> </i> that includes the necessary permissions to call those Amazon Web Services APIs, and provision that execution role in your account. When CloudFormation needs to invoke the resource type handler, CloudFormation assumes this execution role to create a temporary session token, which it then passes to the resource type handler, thereby supplying your resource type with the appropriate credentials.</p>',
        ),
      ),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      RequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that acts as an idempotency key for this registration request. Specifying a client request token prevents CloudFormation from generating more than one version of an extension from the same registration request, even if the request is submitted multiple times.',
        ),
      ),
    ]),
  ),
})

export type RegisterTypeInput = v.InferOutput<typeof RegisterTypeInputSchema>

export const ResourceSignalStatusSchema = v.picklist(['SUCCESS', 'FAILURE'])

export type ResourceSignalStatus = v.InferOutput<typeof ResourceSignalStatusSchema>

export const ResourceSignalUniqueIdSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceSignalUniqueId = v.InferOutput<typeof ResourceSignalUniqueIdSchema>

export const RollbackStackInputSchema = v.object({
  StackName: v.intersect([
    StackNameOrIdSchema,
    v.pipe(v.any(), v.description("The name that's associated with the stack.")),
  ]),
  RoleARN: v.optional(
    v.intersect([
      RoleARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an Identity and Access Management role that CloudFormation assumes to rollback the stack.',
        ),
      ),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description('A unique identifier for this <code>RollbackStack</code> request.'),
      ),
    ]),
  ),
  RetainExceptOnCreate: v.optional(
    v.intersect([
      RetainExceptOnCreateSchema,
      v.pipe(
        v.any(),
        v.description(
          'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
        ),
      ),
    ]),
  ),
})

export type RollbackStackInput = v.InferOutput<typeof RollbackStackInputSchema>

export const S3BucketSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const SetStackPolicyInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(
        v.any(),
        v.description('The name or unique stack ID that you want to associate a policy with.'),
      ),
    ]),
    StackPolicyBody: v.optional(
      v.intersect([
        StackPolicyBodySchema,
        v.pipe(
          v.any(),
          v.description(
            'Structure containing the stack policy body. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent updates to stack resources</a> in the CloudFormation User Guide. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
          ),
        ),
      ]),
    ),
    StackPolicyURL: v.optional(
      v.intersect([
        StackPolicyURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'Location of a file containing the stack policy. The URL must point to a policy (maximum size: 16 KB) located in an Amazon S3 bucket in the same Amazon Web Services Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for the <a>SetStackPolicy</a> action.'),
)

export type SetStackPolicyInput = v.InferOutput<typeof SetStackPolicyInputSchema>

export const SetTypeConfigurationInputSchema = v.object({
  TypeArn: v.optional(
    v.intersect([
      TypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p> <p>Do not include the extension versions suffix at the end of the ARN. You can set the configuration for an extension, but not for a specific extension version.</p>',
        ),
      ),
    ]),
  ),
  Configuration: v.intersect([
    TypeConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The configuration data for the extension, in this account and Region.</p> <p>The configuration data must be formatted as JSON, and validate against the schema returned in the <code>ConfigurationSchema</code> response element of <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-model.html#resource-type-howto-configuration">Defining account-level configuration data for an extension</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
      ),
    ),
  ]),
  ConfigurationAlias: v.optional(
    v.intersect([
      TypeConfigurationAliasSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An alias by which to refer to this extension configuration data.</p> <p>Conditional: Specifying a configuration alias is required when setting a configuration for a resource type extension.</p>',
        ),
      ),
    ]),
  ),
  TypeName: v.optional(
    v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the extension.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
        ),
      ),
    ]),
  ),
  Type: v.optional(
    v.intersect([
      ThirdPartyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of extension.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type SetTypeConfigurationInput = v.InferOutput<typeof SetTypeConfigurationInputSchema>

export const SetTypeDefaultVersionInputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      PrivateTypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    Type: v.intersect([
      RegistryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    TypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
        ),
      ),
    ]),
    VersionId: v.intersect([
      TypeVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.',
        ),
      ),
    ]),
  }),
)

export type SetTypeDefaultVersionInput = v.InferOutput<typeof SetTypeDefaultVersionInputSchema>

export const SignalResourceInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameOrIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The stack name or unique stack ID that includes the resource that you want to signal.',
        ),
      ),
    ]),
    LogicalResourceId: v.intersect([
      LogicalResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The logical ID of the resource that you want to signal. The logical ID is the name of the resource that given in the template.',
        ),
      ),
    ]),
    UniqueId: v.intersect([
      ResourceSignalUniqueIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique ID of the signal. When you signal Amazon EC2 instances or Auto Scaling groups, specify the instance ID that you are signaling as the unique ID. If you send multiple signals to a single resource (such as signaling a wait condition), each signal requires a different unique ID.',
        ),
      ),
    ]),
    Status: v.intersect([
      ResourceSignalStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the signal, which is either success or failure. A failure signal causes CloudFormation to immediately fail the stack creation or update.',
        ),
      ),
    ]),
  }),
  v.description('The input for the <a>SignalResource</a> action.'),
)

export type SignalResourceInput = v.InferOutput<typeof SignalResourceInputSchema>

export const StackPolicyDuringUpdateBodySchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(16384),
)

export type StackPolicyDuringUpdateBody = v.InferOutput<typeof StackPolicyDuringUpdateBodySchema>

export const StackPolicyDuringUpdateURLSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1350),
)

export type StackPolicyDuringUpdateURL = v.InferOutput<typeof StackPolicyDuringUpdateURLSchema>

export const StopStackSetOperationInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or unique ID of the stack set that you want to stop the operation for.',
      ),
    ),
  ]),
  OperationId: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(v.any(), v.description('The ID of the stack operation.')),
  ]),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type StopStackSetOperationInput = v.InferOutput<typeof StopStackSetOperationInputSchema>

export const TestTypeInputSchema = v.partial(
  v.object({
    Arn: v.intersect([
      TypeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        ),
      ),
    ]),
    Type: v.intersect([
      ThirdPartyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of the extension to test.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        ),
      ),
    ]),
    TypeName: v.intersect([
      TypeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the extension to test.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
        ),
      ),
    ]),
    VersionId: v.intersect([
      TypeVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The version of the extension to test.</p> <p>You can specify the version id with either <code>Arn</code>, or with <code>TypeName</code> and <code>Type</code>.</p> <p>If you don't specify a version, CloudFormation uses the default version of the extension in this account and Region for testing.</p>",
        ),
      ),
    ]),
    LogDeliveryBucket: v.intersect([
      S3BucketSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The S3 bucket to which CloudFormation delivers the contract test execution logs.</p> <p>CloudFormation delivers the logs by the time contract testing has completed and the extension has been assigned a test type status of <code>PASSED</code> or <code>FAILED</code>.</p> <p>The user calling <code>TestType</code> must be able to access items in the specified S3 bucket. Specifically, the user needs the following permissions:</p> <ul> <li> <p> <code>GetObject</code> </p> </li> <li> <p> <code>PutObject</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazons3.html">Actions, Resources, and Condition Keys for Amazon S3</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
        ),
      ),
    ]),
  }),
)

export type TestTypeInput = v.InferOutput<typeof TestTypeInputSchema>

export const UpdateStackInputSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StackNameSchema,
      v.pipe(v.any(), v.description('The name or unique stack ID of the stack to update.')),
    ]),
    TemplateBody: v.optional(
      v.intersect([
        TemplateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
          ),
        ),
      ]),
    ),
    TemplateURL: v.optional(
      v.intersect([
        TemplateURLSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Location of file containing the template body. The URL must point to a template that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
          ),
        ),
      ]),
    ),
    UsePreviousTemplate: v.optional(
      v.intersect([
        UsePreviousTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Reuse the existing template that is associated with the stack that you are updating.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
          ),
        ),
      ]),
    ),
    StackPolicyDuringUpdateBody: v.optional(
      v.intersect([
        StackPolicyDuringUpdateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Structure containing the temporary overriding stack policy body. You can specify either the <code>StackPolicyDuringUpdateBody</code> or the <code>StackPolicyDuringUpdateURL</code> parameter, but not both.</p> <p>If you want to update protected resources, specify a temporary overriding stack policy during this update. If you don't specify a stack policy, the current policy that is associated with the stack will be used.</p>",
          ),
        ),
      ]),
    ),
    StackPolicyDuringUpdateURL: v.optional(
      v.intersect([
        StackPolicyDuringUpdateURLSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Location of a file containing the temporary overriding stack policy. The URL must point to a policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyDuringUpdateBody</code> or the <code>StackPolicyDuringUpdateURL</code> parameter, but not both.</p> <p>If you want to update protected resources, specify a temporary overriding stack policy during this update. If you don't specify a stack policy, the current policy that is associated with the stack will be used.</p>",
          ),
        ),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        ParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>Parameter</code> structures that specify input parameters for the stack. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
          ),
        ),
      ]),
    ),
    Capabilities: v.optional(
      v.intersect([
        CapabilitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to update the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we suggest that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually updating the stack. If your stack template contains one or more macros, and you choose to update a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <p>If you want to update a stack from a stack template that contains macros <i>and</i> nested stacks, you must update the stack directly from the template using this capability.</p> <important> <p>You should only update stacks directly from a stack template that contains macros if you know what processing the macro performs.</p> <p>Each macro relies on an underlying Lambda service function for processing stack templates. Be aware that the Lambda function owner can update the function operation without CloudFormation being notified.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ResourceTypes: v.optional(
      v.intersect([
        ResourceTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The template resource types that you have permissions to work with for this update stack action, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>.</p> <p>If the list of resource types doesn\'t include a resource that you\'re updating, the stack update fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for CloudFormation-specific condition keys in IAM policies. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling Access with Identity and Access Management</a>.</p>',
          ),
        ),
      ]),
    ),
    RoleARN: v.optional(
      v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to update the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least privilege.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that is generated from your user credentials.</p>",
          ),
        ),
      ]),
    ),
    RollbackConfiguration: v.optional(
      v.intersect([
        RollbackConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
          ),
        ),
      ]),
    ),
    StackPolicyBody: v.optional(
      v.intersect([
        StackPolicyBodySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Structure containing a new stack policy body. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.</p> <p>You might update the stack policy, for example, in order to protect a new resource that you created during a stack update. If you don't specify a stack policy, the current policy that is associated with the stack is unchanged.</p>",
          ),
        ),
      ]),
    ),
    StackPolicyURL: v.optional(
      v.intersect([
        StackPolicyURLSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Location of a file containing the updated stack policy. The URL must point to a policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.</p> <p>You might update the stack policy, for example, in order to protect a new resource that you created during a stack update. If you don't specify a stack policy, the current policy that is associated with the stack is unchanged.</p>",
          ),
        ),
      ]),
    ),
    NotificationARNs: v.optional(
      v.intersect([
        NotificationARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Simple Notification Service topic Amazon Resource Names (ARNs) that CloudFormation associates with the stack. Specify an empty list to remove all notification topics.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Key-value pairs to associate with this stack. CloudFormation also propagates these tags to supported resources in the stack. You can specify a maximum number of 50 tags.</p> <p>If you don't specify this parameter, CloudFormation doesn't modify the stack's tags. If you specify an empty value, CloudFormation removes all associated tags.</p>",
          ),
        ),
      ]),
    ),
    DisableRollback: v.optional(
      v.intersect([
        DisableRollbackSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Preserve the state of previously provisioned resources when an operation fails.</p> <p>Default: <code>False</code> </p>',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique identifier for this <code>UpdateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to update a stack with the same name. You might retry <code>UpdateStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events triggered by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
          ),
        ),
      ]),
    ),
    RetainExceptOnCreate: v.optional(
      v.intersect([
        RetainExceptOnCreateSchema,
        v.pipe(
          v.any(),
          v.description(
            'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for an <a>UpdateStack</a> action.'),
)

export type UpdateStackInput = v.InferOutput<typeof UpdateStackInputSchema>

export const UpdateStackInstancesInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameOrIdSchema,
    v.pipe(
      v.any(),
      v.description('The name or unique ID of the stack set associated with the stack instances.'),
    ),
  ]),
  Accounts: v.optional(
    v.intersect([
      AccountListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Self-managed permissions] The names of one or more Amazon Web Services accounts for which you want to update parameter values for stack instances. The overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
        ),
      ),
    ]),
  ),
  DeploymentTargets: v.optional(
    v.intersect([
      DeploymentTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>[Service-managed permissions] The Organizations accounts for which you want to update parameter values for stack instances. If your update targets OUs, the overridden parameter values only apply to the accounts that are currently in the target OUs and their child OUs. Accounts added to the target OUs and their child OUs in the future won't use the overridden values.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>",
        ),
      ),
    ]),
  ),
  Regions: v.intersect([
    RegionListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The names of one or more Amazon Web Services Regions in which you want to update parameter values for stack instances. The overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions.',
      ),
    ),
  ]),
  ParameterOverrides: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of input parameters whose values you want to update for the specified stack instances.</p> <p>Any overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions. When specifying parameters and their values, be aware of how CloudFormation sets parameter values during stack instance update operations:</p> <ul> <li> <p>To override the current value for a parameter, include the parameter and specify its value.</p> </li> <li> <p>To leave an overridden parameter set to its present value, include the parameter and specify <code>UsePreviousValue</code> as <code>true</code>. (You can't specify both a value and set <code>UsePreviousValue</code> to <code>true</code>.)</p> </li> <li> <p>To set an overridden parameter back to the value specified in the stack set, specify a parameter list but don't include the parameter in the list.</p> </li> <li> <p>To leave all parameters set to their present values, don't specify this property at all.</p> </li> </ul> <p>During stack set updates, any parameter values overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only override the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <code>UpdateStackSet</code> to update the stack set template. If you add a parameter to a template, before you can override the parameter value specified in the stack set you must first use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update all stack instances with the updated template and parameter value specified in the stack set. Once a stack instance has been updated with the new parameter, you can then override the parameter value using <code>UpdateStackInstances</code>.</p>",
        ),
      ),
    ]),
  ),
  OperationPreferences: v.optional(
    v.intersect([
      StackSetOperationPreferencesSchema,
      v.pipe(
        v.any(),
        v.description('Preferences for how CloudFormation performs this stack set operation.'),
      ),
    ]),
  ),
  OperationId: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The unique identifier for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p>",
        ),
      ),
    ]),
  ),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type UpdateStackInstancesInput = v.InferOutput<typeof UpdateStackInstancesInputSchema>

export const UpdateStackSetInputSchema = v.object({
  StackSetName: v.intersect([
    StackSetNameSchema,
    v.pipe(
      v.any(),
      v.description('The name or unique ID of the stack set that you want to update.'),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A brief description of updates that you are making.')),
    ]),
  ),
  TemplateBody: v.optional(
    v.intersect([
      TemplateBodySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>',
        ),
      ),
    ]),
  ),
  TemplateURL: v.optional(
    v.intersect([
      TemplateURLSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The location of the file that contains the template body. The URL must point to a template (maximum size: 460,800 bytes) that is located in an Amazon S3 bucket or a Systems Manager document. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>',
        ),
      ),
    ]),
  ),
  UsePreviousTemplate: v.optional(
    v.intersect([
      UsePreviousTemplateSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Use the existing template that's associated with the stack set that you're updating.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>",
        ),
      ),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(v.any(), v.description('A list of input parameters for the stack set template.')),
    ]),
  ),
  Capabilities: v.optional(
    v.intersect([
      CapabilitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to update the stack set and its associated stack instances.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks sets, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html"> AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html"> AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some templates reference macros. If your stack set template references one or more macros, you must update the stack set directly from the processed template, without first reviewing the resulting changes in a change set. To update the stack set directly, you must acknowledge this capability. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> <important> <p>Stack sets with service-managed permissions do not currently support the use of macros in templates. (This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.) Even if you specify this capability for a stack set with service-managed permissions, if you reference a macro in your template the stack set operation will fail.</p> </important> </li> </ul>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The key-value pairs to associate with this stack set and the stacks created from it. CloudFormation also propagates these tags to supported resources that are created in the stacks. You can specify a maximum number of 50 tags.</p> <p>If you specify tags for this parameter, those tags replace any list of tags that are currently associated with this stack set. This means:</p> <ul> <li> <p>If you don't specify this parameter, CloudFormation doesn't modify the stack's tags.</p> </li> <li> <p>If you specify <i>any</i> tags using this parameter, you must specify <i>all</i> the tags that you want associated with this stack set, even tags you've specified before (for example, when creating the stack set or during a previous update of the stack set.). Any tags that you don't include in the updated list of tags are removed from the stack set, and therefore from the stacks and resources as well.</p> </li> <li> <p>If you specify an empty value, CloudFormation removes all currently associated tags.</p> </li> </ul> <p>If you specify new tags as part of an <code>UpdateStackSet</code> action, CloudFormation checks to see if you have the required IAM permission to tag resources. If you omit tags that are currently associated with the stack set from the list of tags you specify, CloudFormation assumes that you want to remove those tags from the stack set, and checks to see if you have permission to untag resources. If you don't have the necessary permission(s), the entire <code>UpdateStackSet</code> action fails with an <code>access denied</code> error, and the stack set is not updated.</p>",
        ),
      ),
    ]),
  ),
  OperationPreferences: v.optional(
    v.intersect([
      StackSetOperationPreferencesSchema,
      v.pipe(
        v.any(),
        v.description('Preferences for how CloudFormation performs this stack set operation.'),
      ),
    ]),
  ),
  AdministrationRoleARN: v.optional(
    v.intersect([
      RoleARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the IAM role to use to update this stack set.</p> <p>Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p> <p>If you specified a customized administrator role when you created the stack set, you must specify a customized administrator role, even if it is the same customized administrator role used with this stack set previously.</p>',
        ),
      ),
    ]),
  ),
  ExecutionRoleName: v.optional(
    v.intersect([
      ExecutionRoleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the IAM execution role to use to update the stack set. If you do not specify an execution role, CloudFormation uses the <code>AWSCloudFormationStackSetExecutionRole</code> role for the stack set operation.</p> <p>Specify an IAM role only if you are using customized execution roles to control which stack resources users and groups can include in their stack sets.</p> <p>If you specify a customized execution role, CloudFormation uses that role to update the stack. If you do not specify a customized execution role, CloudFormation performs the update using the role previously associated with the stack set, so long as you have permissions to perform operations on the stack set.</p>',
        ),
      ),
    ]),
  ),
  DeploymentTargets: v.optional(
    v.intersect([
      DeploymentTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>[Service-managed permissions] The Organizations accounts in which to update associated stack instances.</p> <p>To update all the stack instances associated with this stack set, do not specify <code>DeploymentTargets</code> or <code>Regions</code>.</p> <p>If the stack set update includes changes to the template (that is, if <code>TemplateBody</code> or <code>TemplateURL</code> is specified), or the <code>Parameters</code>, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Amazon Web Services Regions. If the stack set update doesn't include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Regions, while leaving all other stack instances with their existing stack instance status.</p>",
        ),
      ),
    ]),
  ),
  PermissionModel: v.optional(
    v.intersect([
      PermissionModelsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Describes how the IAM roles required for stack set operations are created. You cannot modify <code>PermissionModel</code> if there are stack instances associated with your stack set.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  AutoDeployment: v.optional(
    v.intersect([
      AutoDeploymentSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).</p> <p>If you specify <code>AutoDeployment</code>, don't specify <code>DeploymentTargets</code> or <code>Regions</code>.</p>",
        ),
      ),
    ]),
  ),
  OperationId: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The unique ID for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, CloudFormation generates one automatically.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
        ),
      ),
    ]),
  ),
  Accounts: v.optional(
    v.intersect([
      AccountListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>[Self-managed permissions] The accounts in which to update associated stack instances. If you specify accounts, you must also specify the Amazon Web Services Regions in which to update stack set instances.</p> <p>To update <i>all</i> the stack instances associated with this stack set, don't specify the <code>Accounts</code> or <code>Regions</code> properties.</p> <p>If the stack set update includes changes to the template (that is, if the <code>TemplateBody</code> or <code>TemplateURL</code> properties are specified), or the <code>Parameters</code> property, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Amazon Web Services Regions. If the stack set update does not include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Amazon Web Services Regions, while leaving all other stack instances with their existing stack instance status.</p>",
        ),
      ),
    ]),
  ),
  Regions: v.optional(
    v.intersect([
      RegionListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Web Services Regions in which to update associated stack instances. If you specify Regions, you must also specify accounts in which to update stack set instances.</p> <p>To update <i>all</i> the stack instances associated with this stack set, do not specify the <code>Accounts</code> or <code>Regions</code> properties.</p> <p>If the stack set update includes changes to the template (that is, if the <code>TemplateBody</code> or <code>TemplateURL</code> properties are specified), or the <code>Parameters</code> property, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Regions. If the stack set update does not include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Regions, while leaving all other stack instances with their existing stack instance status.</p>',
        ),
      ),
    ]),
  ),
  CallAs: v.optional(
    v.intersect([
      CallAsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  ManagedExecution: v.optional(
    v.intersect([
      ManagedExecutionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        ),
      ),
    ]),
  ),
})

export type UpdateStackSetInput = v.InferOutput<typeof UpdateStackSetInputSchema>

export const UpdateTerminationProtectionInputSchema = v.object({
  EnableTerminationProtection: v.intersect([
    EnableTerminationProtectionSchema,
    v.pipe(
      v.any(),
      v.description('Whether to enable termination protection on the specified stack.'),
    ),
  ]),
  StackName: v.intersect([
    StackNameOrIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name or unique ID of the stack for which you want to set termination protection.',
      ),
    ),
  ]),
})

export type UpdateTerminationProtectionInput = v.InferOutput<
  typeof UpdateTerminationProtectionInputSchema
>

export const ValidateTemplateInputSchema = v.pipe(
  v.partial(
    v.object({
      TemplateBody: v.intersect([
        TemplateBodySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
          ),
        ),
      ]),
      TemplateURL: v.intersect([
        TemplateURLSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that is located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for <a>ValidateTemplate</a> action.'),
)

export type ValidateTemplateInput = v.InferOutput<typeof ValidateTemplateInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionActivateOrganizationsAccessHandler = defineHandler({
  query: v.object({
    Action: v.literal('ActivateOrganizationsAccess'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionActivateOrganizationsAccessHandler = defineHandler({
  query: v.object({
    Action: v.literal('ActivateOrganizationsAccess'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionActivateTypeHandler = defineHandler({
  query: v.object({
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    PublicTypeArn: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\/.+\/[0-9a-zA-Z]{12,40}\/.+/,
        ),
        v.maxCodePoints(1024),
      ),
    ),
    PublisherId: v.optional(
      v.pipe(v.string(), v.regex(/[0-9a-zA-Z]{12,40}/), v.minCodePoints(1), v.maxCodePoints(40)),
    ),
    TypeName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    TypeNameAlias: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    AutoUpdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    LoggingConfig: v.optional(
      v.pipe(
        v.object({
          LogRoleArn: v.intersect([
            RoleArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
              ),
            ),
          ]),
          LogGroupName: v.intersect([
            LogGroupNameSchema,
            v.pipe(
              v.any(),
              v.description(
                "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
              ),
            ),
          ]),
        }),
        v.description('Contains logging configuration information for an extension.'),
      ),
    ),
    ExecutionRoleArn: v.optional(
      v.pipe(
        v.string(),
        v.regex(/arn:.+:iam::[0-9]{12}:role\/.+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    ),
    VersionBump: v.optional(v.picklist(['MAJOR', 'MINOR'])),
    MajorVersion: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100000),
      ),
    ),
    Action: v.literal('ActivateType'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionActivateTypeHandler = defineHandler({
  query: v.object({ Action: v.literal('ActivateType'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionBatchDescribeTypeConfigurationsHandler = defineHandler({
  query: v.object({
    TypeConfigurationIdentifiers: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TypeConfigurationIdentifierSchema),
      v.minLength(1),
    ),
    Action: v.literal('BatchDescribeTypeConfigurations'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionBatchDescribeTypeConfigurationsHandler = defineHandler({
  query: v.object({
    Action: v.literal('BatchDescribeTypeConfigurations'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCancelUpdateStackHandler = defineHandler({
  query: v.object({
    StackName: v.string(),
    ClientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    Action: v.literal('CancelUpdateStack'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCancelUpdateStackHandler = defineHandler({
  query: v.object({ Action: v.literal('CancelUpdateStack'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionContinueUpdateRollbackHandler = defineHandler({
  query: v.object({
    StackName: v.pipe(
      v.string(),
      v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
      v.minCodePoints(1),
    ),
    RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
    ResourcesToSkip: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceToSkipSchema),
      ),
    ),
    ClientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    Action: v.literal('ContinueUpdateRollback'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionContinueUpdateRollbackHandler = defineHandler({
  query: v.object({
    Action: v.literal('ContinueUpdateRollback'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateChangeSetHandler = defineHandler({
  query: v.object({
    StackName: v.pipe(
      v.string(),
      v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
      v.minCodePoints(1),
    ),
    TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    UsePreviousTemplate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Parameters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ParameterKey: v.intersect([
                  ParameterKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    ),
                  ),
                ]),
                ParameterValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(v.any(), v.description('The input value associated with the parameter.')),
                ]),
                UsePreviousValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    ),
                  ),
                ]),
                ResolvedValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Parameter data type.'),
          ),
        ),
      ),
    ),
    Capabilities: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CapabilitySchema),
      ),
    ),
    ResourceTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceTypeSchema),
      ),
    ),
    RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
    RollbackConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            RollbackTriggers: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(RollbackTriggerSchema),
                v.maxLength(5),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
                ),
              ),
            ]),
            MonitoringTimeInMinutes: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 180 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(180),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
        ),
      ),
    ),
    NotificationARNs: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(NotificationARNSchema),
        v.maxLength(5),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    ChangeSetName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z][-a-zA-Z0-9]*/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    ClientToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
    Description: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    ChangeSetType: v.optional(v.picklist(['CREATE', 'UPDATE', 'IMPORT'])),
    ResourcesToImport: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceToImportSchema),
        v.maxLength(200),
      ),
    ),
    IncludeNestedStacks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    OnStackFailure: v.optional(v.picklist(['DO_NOTHING', 'ROLLBACK', 'DELETE'])),
    Action: v.literal('CreateChangeSet'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateChangeSetHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateChangeSet'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateStackHandler = defineHandler({
  query: v.object({
    StackName: v.string(),
    TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Parameters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ParameterKey: v.intersect([
                  ParameterKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    ),
                  ),
                ]),
                ParameterValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(v.any(), v.description('The input value associated with the parameter.')),
                ]),
                UsePreviousValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    ),
                  ),
                ]),
                ResolvedValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Parameter data type.'),
          ),
        ),
      ),
    ),
    DisableRollback: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    RollbackConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            RollbackTriggers: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(RollbackTriggerSchema),
                v.maxLength(5),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
                ),
              ),
            ]),
            MonitoringTimeInMinutes: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 180 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(180),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
        ),
      ),
    ),
    TimeoutInMinutes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    NotificationARNs: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(NotificationARNSchema),
        v.maxLength(5),
      ),
    ),
    Capabilities: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CapabilitySchema),
      ),
    ),
    ResourceTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceTypeSchema),
      ),
    ),
    RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
    OnFailure: v.optional(v.picklist(['DO_NOTHING', 'ROLLBACK', 'DELETE'])),
    StackPolicyBody: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
    StackPolicyURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350))),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    ClientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    EnableTerminationProtection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    RetainExceptOnCreate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('CreateStack'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateStackHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateStack'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateStackInstancesHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    Accounts: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AccountSchema),
      ),
    ),
    DeploymentTargets: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Accounts: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AccountSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
                ),
              ),
            ]),
            AccountsUrl: v.intersect([
              AccountsUrlSchema,
              v.pipe(
                v.any(),
                v.description('Returns the value of the <code>AccountsUrl</code> property.'),
              ),
            ]),
            OrganizationalUnitIds: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(OrganizationalUnitIdSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
                ),
              ),
            ]),
            AccountFilterType: v.intersect([
              AccountFilterTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
        ),
      ),
    ),
    Regions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(RegionSchema),
    ),
    ParameterOverrides: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ParameterKey: v.intersect([
                  ParameterKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    ),
                  ),
                ]),
                ParameterValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(v.any(), v.description('The input value associated with the parameter.')),
                ]),
                UsePreviousValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    ),
                  ),
                ]),
                ResolvedValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Parameter data type.'),
          ),
        ),
      ),
    ),
    OperationPreferences: v.optional(
      v.pipe(
        v.partial(
          v.object({
            RegionConcurrencyType: v.intersect([
              RegionConcurrencyTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                ),
              ),
            ]),
            RegionOrder: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(RegionSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The order of the Regions where you want to perform the stack operation.',
                ),
              ),
            ]),
            FailureToleranceCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            FailureTolerancePercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            MaxConcurrentCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
            MaxConcurrentPercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
      ),
    ),
    OperationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('CreateStackInstances'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateStackInstancesHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateStackInstances'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateStackSetHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    Description: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    StackId: v.optional(v.string()),
    Parameters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ParameterKey: v.intersect([
                  ParameterKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    ),
                  ),
                ]),
                ParameterValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(v.any(), v.description('The input value associated with the parameter.')),
                ]),
                UsePreviousValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    ),
                  ),
                ]),
                ResolvedValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Parameter data type.'),
          ),
        ),
      ),
    ),
    Capabilities: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CapabilitySchema),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    AdministrationRoleARN: v.optional(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
    ),
    ExecutionRoleName: v.optional(
      v.pipe(v.string(), v.regex(/[a-zA-Z_0-9+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ),
    PermissionModel: v.optional(v.picklist(['SERVICE_MANAGED', 'SELF_MANAGED'])),
    AutoDeployment: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
                ),
              ),
            ]),
            RetainStacksOnAccountRemoval: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
        ),
      ),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    ClientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    ManagedExecution: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Active: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        ),
      ),
    ),
    Action: v.literal('CreateStackSet'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateStackSetHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateStackSet'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeactivateOrganizationsAccessHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeactivateOrganizationsAccess'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeactivateOrganizationsAccessHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeactivateOrganizationsAccess'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeactivateTypeHandler = defineHandler({
  query: v.object({
    TypeName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    Arn: v.optional(
      v.pipe(
        v.string(),
        v.regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/),
        v.maxCodePoints(1024),
      ),
    ),
    Action: v.literal('DeactivateType'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeactivateTypeHandler = defineHandler({
  query: v.object({ Action: v.literal('DeactivateType'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteChangeSetHandler = defineHandler({
  query: v.object({
    ChangeSetName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
      v.minCodePoints(1),
      v.maxCodePoints(1600),
    ),
    StackName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
        v.minCodePoints(1),
      ),
    ),
    Action: v.literal('DeleteChangeSet'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteChangeSetHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteChangeSet'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteStackHandler = defineHandler({
  query: v.object({
    StackName: v.string(),
    RetainResources: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LogicalResourceIdSchema),
      ),
    ),
    RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
    ClientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    Action: v.literal('DeleteStack'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteStackHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteStack'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteStackInstancesHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    Accounts: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AccountSchema),
      ),
    ),
    DeploymentTargets: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Accounts: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AccountSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
                ),
              ),
            ]),
            AccountsUrl: v.intersect([
              AccountsUrlSchema,
              v.pipe(
                v.any(),
                v.description('Returns the value of the <code>AccountsUrl</code> property.'),
              ),
            ]),
            OrganizationalUnitIds: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(OrganizationalUnitIdSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
                ),
              ),
            ]),
            AccountFilterType: v.intersect([
              AccountFilterTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
        ),
      ),
    ),
    Regions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(RegionSchema),
    ),
    OperationPreferences: v.optional(
      v.pipe(
        v.partial(
          v.object({
            RegionConcurrencyType: v.intersect([
              RegionConcurrencyTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                ),
              ),
            ]),
            RegionOrder: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(RegionSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The order of the Regions where you want to perform the stack operation.',
                ),
              ),
            ]),
            FailureToleranceCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            FailureTolerancePercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            MaxConcurrentCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
            MaxConcurrentPercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
      ),
    ),
    RetainStacks: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    OperationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('DeleteStackInstances'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteStackInstancesHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteStackInstances'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteStackSetHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('DeleteStackSet'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteStackSetHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteStackSet'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeregisterTypeHandler = defineHandler({
  query: v.object({
    Arn: v.optional(
      v.pipe(
        v.string(),
        v.regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/),
        v.maxCodePoints(1024),
      ),
    ),
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    TypeName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    VersionId: v.optional(
      v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    Action: v.literal('DeregisterType'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeregisterTypeHandler = defineHandler({
  query: v.object({ Action: v.literal('DeregisterType'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeAccountLimitsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('DescribeAccountLimits'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeAccountLimitsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeAccountLimits'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeChangeSetHandler = defineHandler({
  query: v.object({
    ChangeSetName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
      v.minCodePoints(1),
      v.maxCodePoints(1600),
    ),
    StackName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
        v.minCodePoints(1),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('DescribeChangeSet'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeChangeSetHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeChangeSet'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeChangeSetHooksHandler = defineHandler({
  query: v.object({
    ChangeSetName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
      v.minCodePoints(1),
      v.maxCodePoints(1600),
    ),
    StackName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
        v.minCodePoints(1),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    LogicalResourceId: v.optional(v.string()),
    Action: v.literal('DescribeChangeSetHooks'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeChangeSetHooksHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeChangeSetHooks'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeOrganizationsAccessHandler = defineHandler({
  query: v.object({
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('DescribeOrganizationsAccess'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeOrganizationsAccessHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeOrganizationsAccess'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribePublisherHandler = defineHandler({
  query: v.object({
    PublisherId: v.optional(
      v.pipe(v.string(), v.regex(/[0-9a-zA-Z]{12,40}/), v.minCodePoints(1), v.maxCodePoints(40)),
    ),
    Action: v.literal('DescribePublisher'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribePublisherHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribePublisher'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeStackDriftDetectionStatusHandler = defineHandler({
  query: v.object({
    StackDriftDetectionId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
    Action: v.literal('DescribeStackDriftDetectionStatus'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeStackDriftDetectionStatusHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeStackDriftDetectionStatus'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeStackEventsHandler = defineHandler({
  query: v.object({
    StackName: v.optional(v.string()),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('DescribeStackEvents'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeStackEventsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeStackEvents'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeStackInstanceHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    StackInstanceAccount: v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
    StackInstanceRegion: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/)),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('DescribeStackInstance'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeStackInstanceHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeStackInstance'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeStackResourceHandler = defineHandler({
  query: v.object({
    StackName: v.string(),
    LogicalResourceId: v.string(),
    Action: v.literal('DescribeStackResource'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeStackResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeStackResource'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeStackResourceDriftsHandler = defineHandler({
  query: v.object({
    StackName: v.pipe(
      v.string(),
      v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
      v.minCodePoints(1),
    ),
    StackResourceDriftStatusFilters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StackResourceDriftStatusSchema),
        v.minLength(1),
        v.maxLength(4),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    Action: v.literal('DescribeStackResourceDrifts'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeStackResourceDriftsHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeStackResourceDrifts'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeStackResourcesHandler = defineHandler({
  query: v.object({
    StackName: v.optional(v.string()),
    LogicalResourceId: v.optional(v.string()),
    PhysicalResourceId: v.optional(v.string()),
    Action: v.literal('DescribeStackResources'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeStackResourcesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeStackResources'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeStackSetHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('DescribeStackSet'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeStackSetHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeStackSet'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeStackSetOperationHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    OperationId: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('DescribeStackSetOperation'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeStackSetOperationHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeStackSetOperation'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeStacksHandler = defineHandler({
  query: v.object({
    StackName: v.optional(v.string()),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('DescribeStacks'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeStacksHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeStacks'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeTypeHandler = defineHandler({
  query: v.object({
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    TypeName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    Arn: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
        ),
        v.maxCodePoints(1024),
      ),
    ),
    VersionId: v.optional(
      v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    PublisherId: v.optional(
      v.pipe(v.string(), v.regex(/[0-9a-zA-Z]{12,40}/), v.minCodePoints(1), v.maxCodePoints(40)),
    ),
    PublicVersionNumber: v.optional(
      v.pipe(v.string(), v.regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/), v.minCodePoints(5)),
    ),
    Action: v.literal('DescribeType'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeTypeHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeType'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeTypeRegistrationHandler = defineHandler({
  query: v.object({
    RegistrationToken: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('DescribeTypeRegistration'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeTypeRegistrationHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeTypeRegistration'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDetectStackDriftHandler = defineHandler({
  query: v.object({
    StackName: v.pipe(
      v.string(),
      v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
      v.minCodePoints(1),
    ),
    LogicalResourceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LogicalResourceIdSchema),
        v.minLength(1),
        v.maxLength(200),
      ),
    ),
    Action: v.literal('DetectStackDrift'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDetectStackDriftHandler = defineHandler({
  query: v.object({ Action: v.literal('DetectStackDrift'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDetectStackResourceDriftHandler = defineHandler({
  query: v.object({
    StackName: v.pipe(
      v.string(),
      v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
      v.minCodePoints(1),
    ),
    LogicalResourceId: v.string(),
    Action: v.literal('DetectStackResourceDrift'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDetectStackResourceDriftHandler = defineHandler({
  query: v.object({
    Action: v.literal('DetectStackResourceDrift'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDetectStackSetDriftHandler = defineHandler({
  query: v.object({
    StackSetName: v.pipe(
      v.string(),
      v.regex(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
    ),
    OperationPreferences: v.optional(
      v.pipe(
        v.partial(
          v.object({
            RegionConcurrencyType: v.intersect([
              RegionConcurrencyTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                ),
              ),
            ]),
            RegionOrder: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(RegionSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The order of the Regions where you want to perform the stack operation.',
                ),
              ),
            ]),
            FailureToleranceCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            FailureTolerancePercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            MaxConcurrentCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
            MaxConcurrentPercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
      ),
    ),
    OperationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('DetectStackSetDrift'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDetectStackSetDriftHandler = defineHandler({
  query: v.object({ Action: v.literal('DetectStackSetDrift'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionEstimateTemplateCostHandler = defineHandler({
  query: v.object({
    TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Parameters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ParameterKey: v.intersect([
                  ParameterKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    ),
                  ),
                ]),
                ParameterValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(v.any(), v.description('The input value associated with the parameter.')),
                ]),
                UsePreviousValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    ),
                  ),
                ]),
                ResolvedValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Parameter data type.'),
          ),
        ),
      ),
    ),
    Action: v.literal('EstimateTemplateCost'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionEstimateTemplateCostHandler = defineHandler({
  query: v.object({ Action: v.literal('EstimateTemplateCost'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionExecuteChangeSetHandler = defineHandler({
  query: v.object({
    ChangeSetName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
      v.minCodePoints(1),
      v.maxCodePoints(1600),
    ),
    StackName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
        v.minCodePoints(1),
      ),
    ),
    ClientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    DisableRollback: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    RetainExceptOnCreate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('ExecuteChangeSet'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionExecuteChangeSetHandler = defineHandler({
  query: v.object({ Action: v.literal('ExecuteChangeSet'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetStackPolicyHandler = defineHandler({
  query: v.object({
    StackName: v.string(),
    Action: v.literal('GetStackPolicy'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetStackPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('GetStackPolicy'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetTemplateHandler = defineHandler({
  query: v.object({
    StackName: v.optional(v.string()),
    ChangeSetName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
        v.minCodePoints(1),
        v.maxCodePoints(1600),
      ),
    ),
    TemplateStage: v.optional(v.picklist(['Original', 'Processed'])),
    Action: v.literal('GetTemplate'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetTemplateHandler = defineHandler({
  query: v.object({ Action: v.literal('GetTemplate'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetTemplateSummaryHandler = defineHandler({
  query: v.object({
    TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    StackName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
        v.minCodePoints(1),
      ),
    ),
    StackSetName: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
      ),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    TemplateSummaryConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            TreatUnrecognizedResourceTypesAsWarnings: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Options for the <code>GetTemplateSummary</code> API action.'),
      ),
    ),
    Action: v.literal('GetTemplateSummary'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetTemplateSummaryHandler = defineHandler({
  query: v.object({ Action: v.literal('GetTemplateSummary'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionImportStacksToStackSetHandler = defineHandler({
  query: v.object({
    StackSetName: v.pipe(
      v.string(),
      v.regex(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
    ),
    StackIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StackIdSchema),
      ),
    ),
    StackIdsUrl: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(s3:\/\/|http(s?):\/\/).+/),
        v.minCodePoints(1),
        v.maxCodePoints(5120),
      ),
    ),
    OrganizationalUnitIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(OrganizationalUnitIdSchema),
      ),
    ),
    OperationPreferences: v.optional(
      v.pipe(
        v.partial(
          v.object({
            RegionConcurrencyType: v.intersect([
              RegionConcurrencyTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                ),
              ),
            ]),
            RegionOrder: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(RegionSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The order of the Regions where you want to perform the stack operation.',
                ),
              ),
            ]),
            FailureToleranceCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            FailureTolerancePercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            MaxConcurrentCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
            MaxConcurrentPercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
      ),
    ),
    OperationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('ImportStacksToStackSet'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionImportStacksToStackSetHandler = defineHandler({
  query: v.object({
    Action: v.literal('ImportStacksToStackSet'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListChangeSetsHandler = defineHandler({
  query: v.object({
    StackName: v.pipe(
      v.string(),
      v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
      v.minCodePoints(1),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('ListChangeSets'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListChangeSetsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListChangeSets'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListExportsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('ListExports'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListExportsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListExports'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListImportsHandler = defineHandler({
  query: v.object({
    ExportName: v.string(),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('ListImports'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListImportsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListImports'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListStackInstanceResourceDriftsHandler = defineHandler({
  query: v.object({
    StackSetName: v.pipe(
      v.string(),
      v.regex(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    StackInstanceResourceDriftStatuses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StackResourceDriftStatusSchema),
        v.minLength(1),
        v.maxLength(4),
      ),
    ),
    StackInstanceAccount: v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
    StackInstanceRegion: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/)),
    OperationId: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('ListStackInstanceResourceDrifts'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListStackInstanceResourceDriftsHandler = defineHandler({
  query: v.object({
    Action: v.literal('ListStackInstanceResourceDrifts'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListStackInstancesHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StackInstanceFilterSchema),
        v.maxLength(3),
      ),
    ),
    StackInstanceAccount: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{12}$/))),
    StackInstanceRegion: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/))),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('ListStackInstances'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListStackInstancesHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListStackInstances'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListStackResourcesHandler = defineHandler({
  query: v.object({
    StackName: v.string(),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('ListStackResources'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListStackResourcesHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListStackResources'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListStackSetOperationResultsHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    OperationId: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(OperationResultFilterSchema),
        v.maxLength(1),
      ),
    ),
    Action: v.literal('ListStackSetOperationResults'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListStackSetOperationResultsHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListStackSetOperationResults'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListStackSetOperationsHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('ListStackSetOperations'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListStackSetOperationsHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListStackSetOperations'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListStackSetsHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    Status: v.optional(v.picklist(['ACTIVE', 'DELETED'])),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('ListStackSets'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListStackSetsHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListStackSets'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListStacksHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    StackStatusFilter: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StackStatusSchema),
      ),
    ),
    Action: v.literal('ListStacks'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListStacksHandler = defineHandler({
  query: v.object({
    NextToken: v.optional(v.string()),
    Action: v.literal('ListStacks'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListTypeRegistrationsHandler = defineHandler({
  query: v.object({
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    TypeName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    TypeArn: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
        ),
        v.maxCodePoints(1024),
      ),
    ),
    RegistrationStatusFilter: v.optional(v.picklist(['COMPLETE', 'IN_PROGRESS', 'FAILED'])),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('ListTypeRegistrations'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListTypeRegistrationsHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListTypeRegistrations'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListTypeVersionsHandler = defineHandler({
  query: v.object({
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    TypeName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    Arn: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
        ),
        v.maxCodePoints(1024),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    DeprecatedStatus: v.optional(v.picklist(['LIVE', 'DEPRECATED'])),
    PublisherId: v.optional(
      v.pipe(v.string(), v.regex(/[0-9a-zA-Z]{12,40}/), v.minCodePoints(1), v.maxCodePoints(40)),
    ),
    Action: v.literal('ListTypeVersions'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListTypeVersionsHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListTypeVersions'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListTypesHandler = defineHandler({
  query: v.object({
    Visibility: v.optional(v.picklist(['PUBLIC', 'PRIVATE'])),
    ProvisioningType: v.optional(v.picklist(['NON_PROVISIONABLE', 'IMMUTABLE', 'FULLY_MUTABLE'])),
    DeprecatedStatus: v.optional(v.picklist(['LIVE', 'DEPRECATED'])),
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    Filters: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Category: v.intersect([
              CategorySchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
                ),
              ),
            ]),
            PublisherId: v.intersect([
              PublisherIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
                ),
              ),
            ]),
            TypeNamePrefix: v.intersect([
              TypeNamePrefixSchema,
              v.pipe(v.any(), v.description('A prefix to use as a filter for results.')),
            ]),
          }),
        ),
        v.description('Filter criteria to use in determining which extensions to return.'),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('ListTypes'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListTypesHandler = defineHandler({
  query: v.object({
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('ListTypes'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPublishTypeHandler = defineHandler({
  query: v.object({
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    Arn: v.optional(
      v.pipe(
        v.string(),
        v.regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/),
        v.maxCodePoints(1024),
      ),
    ),
    TypeName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    PublicVersionNumber: v.optional(
      v.pipe(v.string(), v.regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/), v.minCodePoints(5)),
    ),
    Action: v.literal('PublishType'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPublishTypeHandler = defineHandler({
  query: v.object({ Action: v.literal('PublishType'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRecordHandlerProgressHandler = defineHandler({
  query: v.object({
    BearerToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    OperationStatus: v.picklist(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
    CurrentOperationStatus: v.optional(v.picklist(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED'])),
    StatusMessage: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
    ErrorCode: v.optional(
      v.picklist([
        'NotUpdatable',
        'InvalidRequest',
        'AccessDenied',
        'InvalidCredentials',
        'AlreadyExists',
        'NotFound',
        'ResourceConflict',
        'Throttling',
        'ServiceLimitExceeded',
        'NotStabilized',
        'GeneralServiceException',
        'ServiceInternalError',
        'NetworkFailure',
        'InternalFailure',
        'InvalidTypeConfiguration',
        'HandlerInternalFailure',
        'NonCompliant',
        'Unknown',
        'UnsupportedTarget',
      ]),
    ),
    ResourceModel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
    ClientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    Action: v.literal('RecordHandlerProgress'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRecordHandlerProgressHandler = defineHandler({
  query: v.object({ Action: v.literal('RecordHandlerProgress'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRegisterPublisherHandler = defineHandler({
  query: v.object({
    AcceptTermsAndConditions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ConnectionArn: v.optional(
      v.pipe(
        v.string(),
        v.regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    ),
    Action: v.literal('RegisterPublisher'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRegisterPublisherHandler = defineHandler({
  query: v.object({ Action: v.literal('RegisterPublisher'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRegisterTypeHandler = defineHandler({
  query: v.object({
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    TypeName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
      v.minCodePoints(10),
      v.maxCodePoints(204),
    ),
    SchemaHandlerPackage: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
    LoggingConfig: v.optional(
      v.pipe(
        v.object({
          LogRoleArn: v.intersect([
            RoleArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
              ),
            ),
          ]),
          LogGroupName: v.intersect([
            LogGroupNameSchema,
            v.pipe(
              v.any(),
              v.description(
                "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
              ),
            ),
          ]),
        }),
        v.description('Contains logging configuration information for an extension.'),
      ),
    ),
    ExecutionRoleArn: v.optional(
      v.pipe(
        v.string(),
        v.regex(/arn:.+:iam::[0-9]{12}:role\/.+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    ),
    ClientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    Action: v.literal('RegisterType'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRegisterTypeHandler = defineHandler({
  query: v.object({ Action: v.literal('RegisterType'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRollbackStackHandler = defineHandler({
  query: v.object({
    StackName: v.pipe(
      v.string(),
      v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
      v.minCodePoints(1),
    ),
    RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
    ClientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    RetainExceptOnCreate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('RollbackStack'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRollbackStackHandler = defineHandler({
  query: v.object({ Action: v.literal('RollbackStack'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetStackPolicyHandler = defineHandler({
  query: v.object({
    StackName: v.string(),
    StackPolicyBody: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
    StackPolicyURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350))),
    Action: v.literal('SetStackPolicy'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetStackPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('SetStackPolicy'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetTypeConfigurationHandler = defineHandler({
  query: v.object({
    TypeArn: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
        ),
        v.maxCodePoints(1024),
      ),
    ),
    Configuration: v.pipe(
      v.string(),
      v.regex(/[\s\S]+/),
      v.minCodePoints(1),
      v.maxCodePoints(204800),
    ),
    ConfigurationAlias: v.optional(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,256}$/), v.minCodePoints(1), v.maxCodePoints(256)),
    ),
    TypeName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    Action: v.literal('SetTypeConfiguration'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetTypeConfigurationHandler = defineHandler({
  query: v.object({ Action: v.literal('SetTypeConfiguration'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetTypeDefaultVersionHandler = defineHandler({
  query: v.object({
    Arn: v.optional(
      v.pipe(
        v.string(),
        v.regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/),
        v.maxCodePoints(1024),
      ),
    ),
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    TypeName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    VersionId: v.optional(
      v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    Action: v.literal('SetTypeDefaultVersion'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetTypeDefaultVersionHandler = defineHandler({
  query: v.object({ Action: v.literal('SetTypeDefaultVersion'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSignalResourceHandler = defineHandler({
  query: v.object({
    StackName: v.pipe(
      v.string(),
      v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
      v.minCodePoints(1),
    ),
    LogicalResourceId: v.string(),
    UniqueId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    Status: v.picklist(['SUCCESS', 'FAILURE']),
    Action: v.literal('SignalResource'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSignalResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('SignalResource'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionStopStackSetOperationHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    OperationId: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('StopStackSetOperation'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionStopStackSetOperationHandler = defineHandler({
  query: v.object({ Action: v.literal('StopStackSetOperation'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTestTypeHandler = defineHandler({
  query: v.object({
    Arn: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
        ),
        v.maxCodePoints(1024),
      ),
    ),
    Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
    TypeName: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
        v.minCodePoints(10),
        v.maxCodePoints(204),
      ),
    ),
    VersionId: v.optional(
      v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    LogDeliveryBucket: v.optional(
      v.pipe(v.string(), v.regex(/[\s\S]+/), v.minCodePoints(3), v.maxCodePoints(63)),
    ),
    Action: v.literal('TestType'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTestTypeHandler = defineHandler({
  query: v.object({ Action: v.literal('TestType'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateStackHandler = defineHandler({
  query: v.object({
    StackName: v.string(),
    TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    UsePreviousTemplate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    StackPolicyDuringUpdateBody: v.optional(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
    ),
    StackPolicyDuringUpdateURL: v.optional(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350)),
    ),
    Parameters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ParameterKey: v.intersect([
                  ParameterKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    ),
                  ),
                ]),
                ParameterValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(v.any(), v.description('The input value associated with the parameter.')),
                ]),
                UsePreviousValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    ),
                  ),
                ]),
                ResolvedValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Parameter data type.'),
          ),
        ),
      ),
    ),
    Capabilities: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CapabilitySchema),
      ),
    ),
    ResourceTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceTypeSchema),
      ),
    ),
    RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
    RollbackConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            RollbackTriggers: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(RollbackTriggerSchema),
                v.maxLength(5),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
                ),
              ),
            ]),
            MonitoringTimeInMinutes: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 180 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(180),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
        ),
      ),
    ),
    StackPolicyBody: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
    StackPolicyURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350))),
    NotificationARNs: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(NotificationARNSchema),
        v.maxLength(5),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    DisableRollback: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ClientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    RetainExceptOnCreate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('UpdateStack'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateStackHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateStack'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateStackInstancesHandler = defineHandler({
  query: v.object({
    StackSetName: v.pipe(
      v.string(),
      v.regex(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
    ),
    Accounts: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AccountSchema),
      ),
    ),
    DeploymentTargets: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Accounts: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AccountSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
                ),
              ),
            ]),
            AccountsUrl: v.intersect([
              AccountsUrlSchema,
              v.pipe(
                v.any(),
                v.description('Returns the value of the <code>AccountsUrl</code> property.'),
              ),
            ]),
            OrganizationalUnitIds: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(OrganizationalUnitIdSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
                ),
              ),
            ]),
            AccountFilterType: v.intersect([
              AccountFilterTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
        ),
      ),
    ),
    Regions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(RegionSchema),
    ),
    ParameterOverrides: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ParameterKey: v.intersect([
                  ParameterKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    ),
                  ),
                ]),
                ParameterValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(v.any(), v.description('The input value associated with the parameter.')),
                ]),
                UsePreviousValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    ),
                  ),
                ]),
                ResolvedValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Parameter data type.'),
          ),
        ),
      ),
    ),
    OperationPreferences: v.optional(
      v.pipe(
        v.partial(
          v.object({
            RegionConcurrencyType: v.intersect([
              RegionConcurrencyTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                ),
              ),
            ]),
            RegionOrder: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(RegionSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The order of the Regions where you want to perform the stack operation.',
                ),
              ),
            ]),
            FailureToleranceCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            FailureTolerancePercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            MaxConcurrentCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
            MaxConcurrentPercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
      ),
    ),
    OperationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    Action: v.literal('UpdateStackInstances'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateStackInstancesHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateStackInstances'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateStackSetHandler = defineHandler({
  query: v.object({
    StackSetName: v.string(),
    Description: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    UsePreviousTemplate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Parameters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ParameterKey: v.intersect([
                  ParameterKeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    ),
                  ),
                ]),
                ParameterValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(v.any(), v.description('The input value associated with the parameter.')),
                ]),
                UsePreviousValue: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    ),
                  ),
                ]),
                ResolvedValue: v.intersect([
                  ParameterValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The Parameter data type.'),
          ),
        ),
      ),
    ),
    Capabilities: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CapabilitySchema),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    OperationPreferences: v.optional(
      v.pipe(
        v.partial(
          v.object({
            RegionConcurrencyType: v.intersect([
              RegionConcurrencyTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                ),
              ),
            ]),
            RegionOrder: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(RegionSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The order of the Regions where you want to perform the stack operation.',
                ),
              ),
            ]),
            FailureToleranceCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            FailureTolerancePercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                ),
              ),
            ]),
            MaxConcurrentCount: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
            MaxConcurrentPercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
      ),
    ),
    AdministrationRoleARN: v.optional(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
    ),
    ExecutionRoleName: v.optional(
      v.pipe(v.string(), v.regex(/[a-zA-Z_0-9+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ),
    DeploymentTargets: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Accounts: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AccountSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
                ),
              ),
            ]),
            AccountsUrl: v.intersect([
              AccountsUrlSchema,
              v.pipe(
                v.any(),
                v.description('Returns the value of the <code>AccountsUrl</code> property.'),
              ),
            ]),
            OrganizationalUnitIds: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(OrganizationalUnitIdSchema),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
                ),
              ),
            ]),
            AccountFilterType: v.intersect([
              AccountFilterTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
        ),
      ),
    ),
    PermissionModel: v.optional(v.picklist(['SERVICE_MANAGED', 'SELF_MANAGED'])),
    AutoDeployment: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
                ),
              ),
            ]),
            RetainStacksOnAccountRemoval: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
        ),
      ),
    ),
    OperationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    Accounts: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AccountSchema),
      ),
    ),
    Regions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RegionSchema),
      ),
    ),
    CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
    ManagedExecution: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Active: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        ),
      ),
    ),
    Action: v.literal('UpdateStackSet'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateStackSetHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateStackSet'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateTerminationProtectionHandler = defineHandler({
  query: v.object({
    EnableTerminationProtection: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    StackName: v.pipe(
      v.string(),
      v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
      v.minCodePoints(1),
    ),
    Action: v.literal('UpdateTerminationProtection'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateTerminationProtectionHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateTerminationProtection'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionValidateTemplateHandler = defineHandler({
  query: v.object({
    TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    Action: v.literal('ValidateTemplate'),
    Version: v.literal('2010-05-15'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionValidateTemplateHandler = defineHandler({
  query: v.object({ Action: v.literal('ValidateTemplate'), Version: v.literal('2010-05-15') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
