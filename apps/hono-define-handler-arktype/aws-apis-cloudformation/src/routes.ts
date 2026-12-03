import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActivateOrganizationsAccessOutputSchema = type({})

export type ActivateOrganizationsAccessOutput = typeof ActivateOrganizationsAccessOutputSchema.infer

export const InvalidOperationExceptionSchema = type('unknown')

export type InvalidOperationException = typeof InvalidOperationExceptionSchema.infer

export const OperationNotFoundExceptionSchema = type('unknown')

export type OperationNotFoundException = typeof OperationNotFoundExceptionSchema.infer

export const PrivateTypeArnSchema = type('string')
  .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PrivateTypeArn = typeof PrivateTypeArnSchema.infer

export const ActivateTypeOutputSchema = type({
  'Arn?': type(PrivateTypeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the activated extension, in this account and Region.',
    ),
  ),
})

export type ActivateTypeOutput = typeof ActivateTypeOutputSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:.+:iam::[0-9]{12}:role\/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const LogGroupNameSchema = type('string')
  .and(/[\.\-_\/#A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogGroupName = typeof LogGroupNameSchema.infer

export const CFNRegistryExceptionSchema = type('unknown')

export type CFNRegistryException = typeof CFNRegistryExceptionSchema.infer

export const TypeNotFoundExceptionSchema = type('unknown')

export type TypeNotFoundException = typeof TypeNotFoundExceptionSchema.infer

export const ErrorCodeSchema = type('string').narrow(
  (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
)

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const TypeArnSchema = type('string')
  .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TypeArn = typeof TypeArnSchema.infer

export const TypeConfigurationAliasSchema = type('string')
  .and(/^[a-zA-Z0-9]{1,256}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TypeConfigurationAlias = typeof TypeConfigurationAliasSchema.infer

export const TypeConfigurationArnSchema = type('string')
  .and(
    /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\/.+/,
  )
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TypeConfigurationArn = typeof TypeConfigurationArnSchema.infer

export const ThirdPartyTypeSchema = type("'RESOURCE' | 'MODULE' | 'HOOK'")

export type ThirdPartyType = typeof ThirdPartyTypeSchema.infer

export const TypeNameSchema = type('string')
  .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters'))

export type TypeName = typeof TypeNameSchema.infer

export const TypeConfigurationIdentifierSchema = type({
  'TypeArn?': type(TypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p>',
    ),
  ),
  'TypeConfigurationAlias?': type(TypeConfigurationAliasSchema).and(
    type('unknown').describe(
      'The alias specified for this configuration, if one was specified when the configuration was set.',
    ),
  ),
  'TypeConfigurationArn?': type(TypeConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the configuration, in this account and Region.',
    ),
  ),
  'Type?': type(ThirdPartyTypeSchema).and(type('unknown').describe('The type of extension.')),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe('The name of the extension type to which this configuration applies.'),
  ),
}).describe('Identifying information for the configuration of a CloudFormation extension.')

export type TypeConfigurationIdentifier = typeof TypeConfigurationIdentifierSchema.infer

export const BatchDescribeTypeConfigurationsErrorSchema = type({
  'ErrorCode?': type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(ErrorMessageSchema).and(type('unknown').describe('The error message.')),
  'TypeConfigurationIdentifier?': type(TypeConfigurationIdentifierSchema).and(
    type('unknown').describe(
      'Identifying information for the configuration of a CloudFormation extension.',
    ),
  ),
}).describe(
  'Detailed information concerning an error generated during the setting of configuration data for a CloudFormation extension.',
)

export type BatchDescribeTypeConfigurationsError =
  typeof BatchDescribeTypeConfigurationsErrorSchema.infer

export const BatchDescribeTypeConfigurationsErrorsSchema = type(
  BatchDescribeTypeConfigurationsErrorSchema,
).array()

export type BatchDescribeTypeConfigurationsErrors =
  typeof BatchDescribeTypeConfigurationsErrorsSchema.infer

export const UnprocessedTypeConfigurationsSchema = type(TypeConfigurationIdentifierSchema).array()

export type UnprocessedTypeConfigurations = typeof UnprocessedTypeConfigurationsSchema.infer

export const TypeConfigurationSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'))

export type TypeConfiguration = typeof TypeConfigurationSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const IsDefaultConfigurationSchema = type('boolean')

export type IsDefaultConfiguration = typeof IsDefaultConfigurationSchema.infer

export const TypeConfigurationDetailsSchema = type({
  'Arn?': type(TypeConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the configuration data, in this account and Region.',
    ),
  ),
  'Alias?': type(TypeConfigurationAliasSchema).and(
    type('unknown').describe(
      'The alias specified for this configuration, if one was specified when the configuration was set.',
    ),
  ),
  'Configuration?': type(TypeConfigurationSchema).and(
    type('unknown').describe(
      "<p>A JSON string specifying the configuration data for the extension, in this account and Region.</p> <p>If a configuration hasn't been set for a specified extension, CloudFormation returns <code>{}</code>.</p>",
    ),
  ),
  'LastUpdated?': type(TimestampSchema).and(
    type('unknown').describe(
      "<p>When the configuration data was last updated for this extension.</p> <p>If a configuration hasn't been set for a specified extension, CloudFormation returns <code>null</code>.</p>",
    ),
  ),
  'TypeArn?': type(TypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p>',
    ),
  ),
  'TypeName?': type(TypeNameSchema).and(type('unknown').describe('The name of the extension.')),
  'IsDefaultConfiguration?': type(IsDefaultConfigurationSchema).and(
    type('unknown').describe(
      'Whether this configuration data is the default configuration for the extension.',
    ),
  ),
}).describe(
  '<p>Detailed information concerning the specification of a CloudFormation extension in a given account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
)

export type TypeConfigurationDetails = typeof TypeConfigurationDetailsSchema.infer

export const TypeConfigurationDetailsListSchema = type(TypeConfigurationDetailsSchema).array()

export type TypeConfigurationDetailsList = typeof TypeConfigurationDetailsListSchema.infer

export const BatchDescribeTypeConfigurationsOutputSchema = type({
  'Errors?': type(BatchDescribeTypeConfigurationsErrorsSchema).and(
    type('unknown').describe(
      'A list of information concerning any errors generated during the setting of the specified configurations.',
    ),
  ),
  'UnprocessedTypeConfigurations?': type(UnprocessedTypeConfigurationsSchema).and(
    type('unknown').describe(
      'A list of any of the specified extension configurations that CloudFormation could not process for any reason.',
    ),
  ),
  'TypeConfigurations?': type(TypeConfigurationDetailsListSchema).and(
    type('unknown').describe(
      'A list of any of the specified extension configurations from the CloudFormation registry.',
    ),
  ),
})

export type BatchDescribeTypeConfigurationsOutput =
  typeof BatchDescribeTypeConfigurationsOutputSchema.infer

export const TypeConfigurationNotFoundExceptionSchema = type('unknown')

export type TypeConfigurationNotFoundException =
  typeof TypeConfigurationNotFoundExceptionSchema.infer

export const TokenAlreadyExistsExceptionSchema = type('unknown')

export type TokenAlreadyExistsException = typeof TokenAlreadyExistsExceptionSchema.infer

export const ContinueUpdateRollbackOutputSchema = type({}).describe(
  'The output for a <a>ContinueUpdateRollback</a> operation.',
)

export type ContinueUpdateRollbackOutput = typeof ContinueUpdateRollbackOutputSchema.infer

export const ResourceToSkipSchema = type('string').and(
  /[a-zA-Z0-9]+|[a-zA-Z][-a-zA-Z0-9]*\.[a-zA-Z0-9]+/,
)

export type ResourceToSkip = typeof ResourceToSkipSchema.infer

export const ChangeSetIdSchema = type('string')
  .and(/arn:[-a-zA-Z0-9:\/]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type ChangeSetId = typeof ChangeSetIdSchema.infer

export const StackIdSchema = type('string')

export type StackId = typeof StackIdSchema.infer

export const CreateChangeSetOutputSchema = type({
  'Id?': type(ChangeSetIdSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the change set.'),
  ),
  'StackId?': type(StackIdSchema).and(type('unknown').describe('The unique ID of the stack.')),
}).describe('The output for the <a>CreateChangeSet</a> action.')

export type CreateChangeSetOutput = typeof CreateChangeSetOutputSchema.infer

export const ParameterKeySchema = type('string')

export type ParameterKey = typeof ParameterKeySchema.infer

export const ParameterValueSchema = type('string')

export type ParameterValue = typeof ParameterValueSchema.infer

export const UsePreviousValueSchema = type('boolean')

export type UsePreviousValue = typeof UsePreviousValueSchema.infer

export const ParameterSchema = type({
  'ParameterKey?': type(ParameterKeySchema).and(
    type('unknown').describe(
      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
    ),
  ),
  'ParameterValue?': type(ParameterValueSchema).and(
    type('unknown').describe('The input value associated with the parameter.'),
  ),
  'UsePreviousValue?': type(UsePreviousValueSchema).and(
    type('unknown').describe(
      'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
    ),
  ),
  'ResolvedValue?': type(ParameterValueSchema).and(
    type('unknown').describe(
      'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
    ),
  ),
}).describe('The Parameter data type.')

export type Parameter = typeof ParameterSchema.infer

export const CapabilitySchema = type(
  "'CAPABILITY_IAM' | 'CAPABILITY_NAMED_IAM' | 'CAPABILITY_AUTO_EXPAND'",
)

export type Capability = typeof CapabilitySchema.infer

export const ResourceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceType = typeof ResourceTypeSchema.infer

export const ArnSchema = type('string')

export type Arn = typeof ArnSchema.infer

export const TypeSchema = type('string')

export type Type = typeof TypeSchema.infer

export const RollbackTriggerSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the rollback trigger.</p> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>',
    ),
  ),
  Type: type(TypeSchema).and(
    type('unknown').describe(
      'The resource type of the rollback trigger. Specify either <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cw-alarm.html">AWS::CloudWatch::Alarm</a> or <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-cloudwatch-compositealarm.html">AWS::CloudWatch::CompositeAlarm</a> resource types.',
    ),
  ),
}).describe(
  'A rollback trigger CloudFormation monitors during creation and updating of stacks. If any of the alarms you specify goes to ALARM state during the stack operation or within the specified monitoring period afterwards, CloudFormation rolls back the entire stack operation.',
)

export type RollbackTrigger = typeof RollbackTriggerSchema.infer

export const RollbackTriggersSchema = type(type(RollbackTriggerSchema).array()).and(
  type('unknown[] <= 5'),
)

export type RollbackTriggers = typeof RollbackTriggersSchema.infer

export const MonitoringTimeInMinutesSchema = type('number.integer >= 0 & number.integer <= 180')

export type MonitoringTimeInMinutes = typeof MonitoringTimeInMinutesSchema.infer

export const NotificationARNSchema = type('string')

export type NotificationARN = typeof NotificationARNSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      ' <i>Required</i>. A string used to identify this tag. You can specify a maximum of 128 characters for a tag key. Tags owned by Amazon Web Services (Amazon Web Services) have the reserved prefix: <code>aws:</code>.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      ' <i>Required</i>. A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.',
    ),
  ),
}).describe(
  'The Tag type enables you to specify a key-value pair that can be used to store information about an CloudFormation stack.',
)

export type Tag = typeof TagSchema.infer

export const LogicalResourceIdSchema = type('string')

export type LogicalResourceId = typeof LogicalResourceIdSchema.infer

export const ResourceIdentifierPropertyValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceIdentifierPropertyValue = typeof ResourceIdentifierPropertyValueSchema.infer

export const ResourceIdentifierPropertiesSchema = type({
  '[string]': ResourceIdentifierPropertyValueSchema,
})

export type ResourceIdentifierProperties = typeof ResourceIdentifierPropertiesSchema.infer

export const ResourceToImportSchema = type({
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of resource to import into your stack, such as <code>AWS::S3::Bucket</code>. For a list of supported resource types, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/resource-import-supported-resources.html">Resources that support import operations</a> in the CloudFormation User Guide.',
    ),
  ),
  LogicalResourceId: type(LogicalResourceIdSchema).and(
    type('unknown').describe('The logical ID of the target resource as specified in the template.'),
  ),
  ResourceIdentifier: type(ResourceIdentifierPropertiesSchema).and(
    type('unknown').describe(
      'A key-value pair that identifies the target resource. The key is an identifier property (for example, <code>BucketName</code> for <code>AWS::S3::Bucket</code> resources) and the value is the actual property value (for example, <code>MyS3Bucket</code>).',
    ),
  ),
}).describe('Describes the target resource of an import operation.')

export type ResourceToImport = typeof ResourceToImportSchema.infer

export const AlreadyExistsExceptionSchema = type('unknown')

export type AlreadyExistsException = typeof AlreadyExistsExceptionSchema.infer

export const InsufficientCapabilitiesExceptionSchema = type('unknown')

export type InsufficientCapabilitiesException = typeof InsufficientCapabilitiesExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const CreateStackOutputSchema = type({
  'StackId?': type(StackIdSchema).and(type('unknown').describe('Unique identifier of the stack.')),
}).describe('The output for a <a>CreateStack</a> action.')

export type CreateStackOutput = typeof CreateStackOutputSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const CreateStackInstancesOutputSchema = type({
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The unique identifier for this stack set operation.'),
  ),
})

export type CreateStackInstancesOutput = typeof CreateStackInstancesOutputSchema.infer

export const AccountSchema = type('string').and(/^[0-9]{12}$/)

export type Account = typeof AccountSchema.infer

export const AccountListSchema = type(AccountSchema).array()

export type AccountList = typeof AccountListSchema.infer

export const AccountsUrlSchema = type('string')
  .and(/(s3:\/\/|http(s?):\/\/).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))

export type AccountsUrl = typeof AccountsUrlSchema.infer

export const OrganizationalUnitIdSchema = type('string').and(
  /^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$/,
)

export type OrganizationalUnitId = typeof OrganizationalUnitIdSchema.infer

export const OrganizationalUnitIdListSchema = type(OrganizationalUnitIdSchema).array()

export type OrganizationalUnitIdList = typeof OrganizationalUnitIdListSchema.infer

export const AccountFilterTypeSchema = type("'NONE' | 'INTERSECTION' | 'DIFFERENCE' | 'UNION'")

export type AccountFilterType = typeof AccountFilterTypeSchema.infer

export const RegionSchema = type('string').and(/^[a-zA-Z0-9-]{1,128}$/)

export type Region = typeof RegionSchema.infer

export const RegionConcurrencyTypeSchema = type("'SEQUENTIAL' | 'PARALLEL'")

export type RegionConcurrencyType = typeof RegionConcurrencyTypeSchema.infer

export const RegionListSchema = type(RegionSchema).array()

export type RegionList = typeof RegionListSchema.infer

export const FailureToleranceCountSchema = type('number.integer >= 0')

export type FailureToleranceCount = typeof FailureToleranceCountSchema.infer

export const FailureTolerancePercentageSchema = type('number.integer >= 0 & number.integer <= 100')

export type FailureTolerancePercentage = typeof FailureTolerancePercentageSchema.infer

export const MaxConcurrentCountSchema = type('number.integer >= 1')

export type MaxConcurrentCount = typeof MaxConcurrentCountSchema.infer

export const MaxConcurrentPercentageSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxConcurrentPercentage = typeof MaxConcurrentPercentageSchema.infer

export const StackSetNotFoundExceptionSchema = type('unknown')

export type StackSetNotFoundException = typeof StackSetNotFoundExceptionSchema.infer

export const OperationInProgressExceptionSchema = type('unknown')

export type OperationInProgressException = typeof OperationInProgressExceptionSchema.infer

export const OperationIdAlreadyExistsExceptionSchema = type('unknown')

export type OperationIdAlreadyExistsException = typeof OperationIdAlreadyExistsExceptionSchema.infer

export const StaleRequestExceptionSchema = type('unknown')

export type StaleRequestException = typeof StaleRequestExceptionSchema.infer

export const StackSetIdSchema = type('string')

export type StackSetId = typeof StackSetIdSchema.infer

export const CreateStackSetOutputSchema = type({
  'StackSetId?': type(StackSetIdSchema).and(
    type('unknown').describe("The ID of the stack set that you're creating."),
  ),
})

export type CreateStackSetOutput = typeof CreateStackSetOutputSchema.infer

export const AutoDeploymentNullableSchema = type('boolean')

export type AutoDeploymentNullable = typeof AutoDeploymentNullableSchema.infer

export const RetainStacksOnAccountRemovalNullableSchema = type('boolean')

export type RetainStacksOnAccountRemovalNullable =
  typeof RetainStacksOnAccountRemovalNullableSchema.infer

export const ManagedExecutionNullableSchema = type('boolean')

export type ManagedExecutionNullable = typeof ManagedExecutionNullableSchema.infer

export const NameAlreadyExistsExceptionSchema = type('unknown')

export type NameAlreadyExistsException = typeof NameAlreadyExistsExceptionSchema.infer

export const CreatedButModifiedExceptionSchema = type('unknown')

export type CreatedButModifiedException = typeof CreatedButModifiedExceptionSchema.infer

export const DeactivateOrganizationsAccessOutputSchema = type({})

export type DeactivateOrganizationsAccessOutput =
  typeof DeactivateOrganizationsAccessOutputSchema.infer

export const DeactivateTypeOutputSchema = type({})

export type DeactivateTypeOutput = typeof DeactivateTypeOutputSchema.infer

export const DeleteChangeSetOutputSchema = type({}).describe(
  'The output for the <a>DeleteChangeSet</a> action.',
)

export type DeleteChangeSetOutput = typeof DeleteChangeSetOutputSchema.infer

export const InvalidChangeSetStatusExceptionSchema = type('unknown')

export type InvalidChangeSetStatusException = typeof InvalidChangeSetStatusExceptionSchema.infer

export const DeleteStackInstancesOutputSchema = type({
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The unique identifier for this stack set operation.'),
  ),
})

export type DeleteStackInstancesOutput = typeof DeleteStackInstancesOutputSchema.infer

export const DeleteStackSetOutputSchema = type({})

export type DeleteStackSetOutput = typeof DeleteStackSetOutputSchema.infer

export const StackSetNotEmptyExceptionSchema = type('unknown')

export type StackSetNotEmptyException = typeof StackSetNotEmptyExceptionSchema.infer

export const DeregisterTypeOutputSchema = type({})

export type DeregisterTypeOutput = typeof DeregisterTypeOutputSchema.infer

export const LimitNameSchema = type('string')

export type LimitName = typeof LimitNameSchema.infer

export const LimitValueSchema = type('number.integer')

export type LimitValue = typeof LimitValueSchema.infer

export const AccountLimitSchema = type({
  'Name?': type(LimitNameSchema).and(
    type('unknown').describe(
      '<p>The name of the account limit.</p> <p>Values: <code>ConcurrentResourcesLimit</code> | <code>StackLimit</code> | <code>StackOutputsLimit</code> </p>',
    ),
  ),
  'Value?': type(LimitValueSchema).and(
    type('unknown').describe("The value that's associated with the account limit name."),
  ),
}).describe(
  '<p>The AccountLimit data type.</p> <p>CloudFormation has the following limits per account:</p> <ul> <li> <p>Number of concurrent resources</p> </li> <li> <p>Number of stacks</p> </li> <li> <p>Number of stack outputs</p> </li> </ul> <p>For more information about these account limits, and other CloudFormation limits, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html">CloudFormation quotas</a> in the <i>CloudFormation User Guide</i>.</p>',
)

export type AccountLimit = typeof AccountLimitSchema.infer

export const AccountLimitListSchema = type(AccountLimitSchema).array()

export type AccountLimitList = typeof AccountLimitListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const DescribeAccountLimitsOutputSchema = type({
  'AccountLimits?': type(AccountLimitListSchema).and(
    type('unknown').describe(
      'An account limit structure that contain a list of CloudFormation account limits and their values.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the output exceeds 1 MB in size, a string that identifies the next page of limits. If no additional page exists, this value is null.',
    ),
  ),
}).describe('The output for the <a>DescribeAccountLimits</a> action.')

export type DescribeAccountLimitsOutput = typeof DescribeAccountLimitsOutputSchema.infer

export const ChangeSetNameSchema = type('string')
  .and(/[a-zA-Z][-a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ChangeSetName = typeof ChangeSetNameSchema.infer

export const StackNameSchema = type('string')

export type StackName = typeof StackNameSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Description = typeof DescriptionSchema.infer

export const ParametersSchema = type(ParameterSchema).array()

export type Parameters = typeof ParametersSchema.infer

export const CreationTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreationTime = typeof CreationTimeSchema.infer

export const ExecutionStatusSchema = type(
  "'UNAVAILABLE' | 'AVAILABLE' | 'EXECUTE_IN_PROGRESS' | 'EXECUTE_COMPLETE' | 'EXECUTE_FAILED' | 'OBSOLETE'",
)

export type ExecutionStatus = typeof ExecutionStatusSchema.infer

export const ChangeSetStatusSchema = type(
  "'CREATE_PENDING' | 'CREATE_IN_PROGRESS' | 'CREATE_COMPLETE' | 'DELETE_PENDING' | 'DELETE_IN_PROGRESS' | 'DELETE_COMPLETE' | 'DELETE_FAILED' | 'FAILED'",
)

export type ChangeSetStatus = typeof ChangeSetStatusSchema.infer

export const ChangeSetStatusReasonSchema = type('string')

export type ChangeSetStatusReason = typeof ChangeSetStatusReasonSchema.infer

export const NotificationARNsSchema = type(type(NotificationARNSchema).array()).and(
  type('unknown[] <= 5'),
)

export type NotificationARNs = typeof NotificationARNsSchema.infer

export const RollbackConfigurationSchema = type({
  'RollbackTriggers?': type(RollbackTriggersSchema).and(
    type('unknown').describe(
      "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
    ),
  ),
  'MonitoringTimeInMinutes?': type(MonitoringTimeInMinutesSchema).and(
    type('unknown').describe(
      '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
    ),
  ),
}).describe(
  '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
)

export type RollbackConfiguration = typeof RollbackConfigurationSchema.infer

export const CapabilitiesSchema = type(CapabilitySchema).array()

export type Capabilities = typeof CapabilitiesSchema.infer

export const TagsSchema = type(type(TagSchema).array()).and(type('unknown[] <= 50'))

export type Tags = typeof TagsSchema.infer

export const ChangeTypeSchema = type("'Resource'")

export type ChangeType = typeof ChangeTypeSchema.infer

export const HookInvocationCountSchema = type('number.integer >= 1 & number.integer <= 100')

export type HookInvocationCount = typeof HookInvocationCountSchema.infer

export const ChangeActionSchema = type("'Add' | 'Modify' | 'Remove' | 'Import' | 'Dynamic'")

export type ChangeAction = typeof ChangeActionSchema.infer

export const PhysicalResourceIdSchema = type('string')

export type PhysicalResourceId = typeof PhysicalResourceIdSchema.infer

export const ReplacementSchema = type("'True' | 'False' | 'Conditional'")

export type Replacement = typeof ReplacementSchema.infer

export const ResourceAttributeSchema = type(
  "'Properties' | 'Metadata' | 'CreationPolicy' | 'UpdatePolicy' | 'DeletionPolicy' | 'Tags'",
)

export type ResourceAttribute = typeof ResourceAttributeSchema.infer

export const ScopeSchema = type(ResourceAttributeSchema).array()

export type Scope = typeof ScopeSchema.infer

export const PropertyNameSchema = type('string')

export type PropertyName = typeof PropertyNameSchema.infer

export const RequiresRecreationSchema = type("'Never' | 'Conditionally' | 'Always'")

export type RequiresRecreation = typeof RequiresRecreationSchema.infer

export const ResourceTargetDefinitionSchema = type({
  'Attribute?': type(ResourceAttributeSchema).and(
    type('unknown').describe(
      "Indicates which resource attribute is triggering this update, such as a change in the resource attribute's <code>Metadata</code>, <code>Properties</code>, or <code>Tags</code>.",
    ),
  ),
  'Name?': type(PropertyNameSchema).and(
    type('unknown').describe(
      'If the <code>Attribute</code> value is <code>Properties</code>, the name of the property. For all other attributes, the value is null.',
    ),
  ),
  'RequiresRecreation?': type(RequiresRecreationSchema).and(
    type('unknown').describe(
      'If the <code>Attribute</code> value is <code>Properties</code>, indicates whether a change to this property causes the resource to be recreated. The value can be <code>Never</code>, <code>Always</code>, or <code>Conditionally</code>. To determine the conditions for a <code>Conditionally</code> recreation, see the update behavior for that <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">property</a> in the CloudFormation User Guide.',
    ),
  ),
}).describe(
  "The field that CloudFormation will change, such as the name of a resource's property, and whether the resource will be recreated.",
)

export type ResourceTargetDefinition = typeof ResourceTargetDefinitionSchema.infer

export const EvaluationTypeSchema = type("'Static' | 'Dynamic'")

export type EvaluationType = typeof EvaluationTypeSchema.infer

export const ChangeSourceSchema = type(
  "'ResourceReference' | 'ParameterReference' | 'ResourceAttribute' | 'DirectModification' | 'Automatic'",
)

export type ChangeSource = typeof ChangeSourceSchema.infer

export const CausingEntitySchema = type('string')

export type CausingEntity = typeof CausingEntitySchema.infer

export const ResourceChangeDetailSchema = type({
  'Target?': type(ResourceTargetDefinitionSchema).and(
    type('unknown').describe(
      'A <code>ResourceTargetDefinition</code> structure that describes the field that CloudFormation will change and whether the resource will be recreated.',
    ),
  ),
  'Evaluation?': type(EvaluationTypeSchema).and(
    type('unknown').describe(
      "<p>Indicates whether CloudFormation can determine the target value, and whether the target value will change before you execute a change set.</p> <p>For <code>Static</code> evaluations, CloudFormation can determine that the target value will change, and its value. For example, if you directly modify the <code>InstanceType</code> property of an EC2 instance, CloudFormation knows that this property value will change, and its value, so this is a <code>Static</code> evaluation.</p> <p>For <code>Dynamic</code> evaluations, can't determine the target value because it depends on the result of an intrinsic function, such as a <code>Ref</code> or <code>Fn::GetAtt</code> intrinsic function, when the stack is updated. For example, if your template includes a reference to a resource that's conditionally recreated, the value of the reference (the physical ID of the resource) might change, depending on if the resource is recreated. If the resource is recreated, it will have a new physical ID, so all references to that resource will also be updated.</p>",
    ),
  ),
  'ChangeSource?': type(ChangeSourceSchema).and(
    type('unknown').describe(
      '<p>The group to which the <code>CausingEntity</code> value belongs. There are five entity groups:</p> <ul> <li> <p> <code>ResourceReference</code> entities are <code>Ref</code> intrinsic functions that refer to resources in the template, such as <code>{ "Ref" : "MyEC2InstanceResource" }</code>.</p> </li> <li> <p> <code>ParameterReference</code> entities are <code>Ref</code> intrinsic functions that get template parameter values, such as <code>{ "Ref" : "MyPasswordParameter" }</code>.</p> </li> <li> <p> <code>ResourceAttribute</code> entities are <code>Fn::GetAtt</code> intrinsic functions that get resource attribute values, such as <code>{ "Fn::GetAtt" : [ "MyEC2InstanceResource", "PublicDnsName" ] }</code>.</p> </li> <li> <p> <code>DirectModification</code> entities are changes that are made directly to the template.</p> </li> <li> <p> <code>Automatic</code> entities are <code>AWS::CloudFormation::Stack</code> resource types, which are also known as nested stacks. If you made no changes to the <code>AWS::CloudFormation::Stack</code> resource, CloudFormation sets the <code>ChangeSource</code> to <code>Automatic</code> because the nested stack\'s template might have changed. Changes to a nested stack\'s template aren\'t visible to CloudFormation until you run an update on the parent stack.</p> </li> </ul>',
    ),
  ),
  'CausingEntity?': type(CausingEntitySchema).and(
    type('unknown').describe(
      "<p>The identity of the entity that triggered this change. This entity is a member of the group that's specified by the <code>ChangeSource</code> field. For example, if you modified the value of the <code>KeyPairName</code> parameter, the <code>CausingEntity</code> is the name of the parameter (<code>KeyPairName</code>).</p> <p>If the <code>ChangeSource</code> value is <code>DirectModification</code>, no value is given for <code>CausingEntity</code>.</p>",
    ),
  ),
}).describe(
  'For a resource with <code>Modify</code> as the action, the <code>ResourceChange</code> structure describes the changes CloudFormation will make to that resource.',
)

export type ResourceChangeDetail = typeof ResourceChangeDetailSchema.infer

export const ResourceChangeDetailsSchema = type(ResourceChangeDetailSchema).array()

export type ResourceChangeDetails = typeof ResourceChangeDetailsSchema.infer

export const TypeHierarchySchema = type('string')

export type TypeHierarchy = typeof TypeHierarchySchema.infer

export const LogicalIdHierarchySchema = type('string')

export type LogicalIdHierarchy = typeof LogicalIdHierarchySchema.infer

export const ModuleInfoSchema = type({
  'TypeHierarchy?': type(TypeHierarchySchema).and(
    type('unknown').describe(
      "<p>A concatenated list of the module type or types containing the resource. Module types are listed starting with the inner-most nested module, and separated by <code>/</code>.</p> <p>In the following example, the resource was created from a module of type <code>AWS::First::Example::MODULE</code>, that's nested inside a parent module of type <code>AWS::Second::Example::MODULE</code>.</p> <p> <code>AWS::First::Example::MODULE/AWS::Second::Example::MODULE</code> </p>",
    ),
  ),
  'LogicalIdHierarchy?': type(LogicalIdHierarchySchema).and(
    type('unknown').describe(
      '<p>A concatenated list of the logical IDs of the module or modules containing the resource. Modules are listed starting with the inner-most nested module, and separated by <code>/</code>.</p> <p>In the following example, the resource was created from a module, <code>moduleA</code>, that\'s nested inside a parent module, <code>moduleB</code>.</p> <p> <code>moduleA/moduleB</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html#module-ref-resources">Referencing resources in a module</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.</p> <p>For more information about modules, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html">Using modules to encapsulate and reuse resource configurations</a> in the <i>CloudFormation User Guide</i>.</p>',
)

export type ModuleInfo = typeof ModuleInfoSchema.infer

export const ResourceChangeSchema = type({
  'Action?': type(ChangeActionSchema).and(
    type('unknown').describe(
      "The action that CloudFormation takes on the resource, such as <code>Add</code> (adds a new resource), <code>Modify</code> (changes a resource), <code>Remove</code> (deletes a resource), <code>Import</code> (imports a resource), or <code>Dynamic</code> (exact action for the resource can't be determined).",
    ),
  ),
  'LogicalResourceId?': type(LogicalResourceIdSchema).and(
    type('unknown').describe(
      "The resource's logical ID, which is defined in the stack's template.",
    ),
  ),
  'PhysicalResourceId?': type(PhysicalResourceIdSchema).and(
    type('unknown').describe(
      "The resource's physical ID (resource name). Resources that you are adding don't have physical IDs because they haven't been created.",
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of CloudFormation resource, such as <code>AWS::S3::Bucket</code>.',
    ),
  ),
  'Replacement?': type(ReplacementSchema).and(
    type('unknown').describe(
      '<p>For the <code>Modify</code> action, indicates whether CloudFormation will replace the resource by creating a new one and deleting the old one. This value depends on the value of the <code>RequiresRecreation</code> property in the <code>ResourceTargetDefinition</code> structure. For example, if the <code>RequiresRecreation</code> field is <code>Always</code> and the <code>Evaluation</code> field is <code>Static</code>, <code>Replacement</code> is <code>True</code>. If the <code>RequiresRecreation</code> field is <code>Always</code> and the <code>Evaluation</code> field is <code>Dynamic</code>, <code>Replacement</code> is <code>Conditionally</code>.</p> <p>If you have multiple changes with different <code>RequiresRecreation</code> values, the <code>Replacement</code> value depends on the change with the most impact. A <code>RequiresRecreation</code> value of <code>Always</code> has the most impact, followed by <code>Conditionally</code>, and then <code>Never</code>.</p>',
    ),
  ),
  'Scope?': type(ScopeSchema).and(
    type('unknown').describe(
      "For the <code>Modify</code> action, indicates which resource attribute is triggering this update, such as a change in the resource attribute's <code>Metadata</code>, <code>Properties</code>, or <code>Tags</code>.",
    ),
  ),
  'Details?': type(ResourceChangeDetailsSchema).and(
    type('unknown').describe(
      'For the <code>Modify</code> action, a list of <code>ResourceChangeDetail</code> structures that describes the changes that CloudFormation will make to the resource.',
    ),
  ),
  'ChangeSetId?': type(ChangeSetIdSchema).and(
    type('unknown').describe('The change set ID of the nested change set.'),
  ),
  'ModuleInfo?': type(ModuleInfoSchema).and(
    type('unknown').describe(
      'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
    ),
  ),
}).describe(
  'The <code>ResourceChange</code> structure describes the resource and the action that CloudFormation will perform on it if you execute this change set.',
)

export type ResourceChange = typeof ResourceChangeSchema.infer

export const ChangeSchema = type({
  'Type?': type(ChangeTypeSchema).and(
    type('unknown').describe(
      'The type of entity that CloudFormation changes. Currently, the only entity type is <code>Resource</code>.',
    ),
  ),
  'HookInvocationCount?': type(HookInvocationCountSchema).and(
    type('unknown').describe(
      'Is either <code>null</code>, if no hooks invoke for the resource, or contains the number of hooks that will invoke for the resource.',
    ),
  ),
  'ResourceChange?': type(ResourceChangeSchema).and(
    type('unknown').describe(
      'A <code>ResourceChange</code> structure that describes the resource and action that CloudFormation will perform.',
    ),
  ),
}).describe(
  'The <code>Change</code> structure describes the changes CloudFormation will perform if you execute the change set.',
)

export type Change = typeof ChangeSchema.infer

export const ChangesSchema = type(ChangeSchema).array()

export type Changes = typeof ChangesSchema.infer

export const IncludeNestedStacksSchema = type('boolean')

export type IncludeNestedStacks = typeof IncludeNestedStacksSchema.infer

export const OnStackFailureSchema = type("'DO_NOTHING' | 'ROLLBACK' | 'DELETE'")

export type OnStackFailure = typeof OnStackFailureSchema.infer

export const DescribeChangeSetOutputSchema = type({
  'ChangeSetName?': type(ChangeSetNameSchema).and(
    type('unknown').describe('The name of the change set.'),
  ),
  'ChangeSetId?': type(ChangeSetIdSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the change set.'),
  ),
  'StackId?': type(StackIdSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the stack that's associated with the change set.",
    ),
  ),
  'StackName?': type(StackNameSchema).and(
    type('unknown').describe("The name of the stack that's associated with the change set."),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Information about the change set.'),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'A list of <code>Parameter</code> structures that describes the input parameters and their values used to create the change set. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
    ),
  ),
  'CreationTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The start time when the change set was created, in UTC.'),
  ),
  'ExecutionStatus?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      "If the change set execution status is <code>AVAILABLE</code>, you can execute the change set. If you can't execute the change set, the status indicates why. For example, a change set might be in an <code>UNAVAILABLE</code> state because CloudFormation is still creating it or in an <code>OBSOLETE</code> state because the stack was already updated.",
    ),
  ),
  'Status?': type(ChangeSetStatusSchema).and(
    type('unknown').describe(
      'The current status of the change set, such as <code>CREATE_IN_PROGRESS</code>, <code>CREATE_COMPLETE</code>, or <code>FAILED</code>.',
    ),
  ),
  'StatusReason?': type(ChangeSetStatusReasonSchema).and(
    type('unknown').describe(
      "A description of the change set's status. For example, if your attempt to create a change set failed, CloudFormation shows the error message.",
    ),
  ),
  'NotificationARNs?': type(NotificationARNsSchema).and(
    type('unknown').describe(
      'The ARNs of the Amazon Simple Notification Service (Amazon SNS) topics that will be associated with the stack if you execute the change set.',
    ),
  ),
  'RollbackConfiguration?': type(RollbackConfigurationSchema).and(
    type('unknown').describe(
      'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
    ),
  ),
  'Capabilities?': type(CapabilitiesSchema).and(
    type('unknown').describe(
      'If you execute the change set, the list of capabilities that were explicitly acknowledged when the change set was created.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'If you execute the change set, the tags that will be associated with the stack.',
    ),
  ),
  'Changes?': type(ChangesSchema).and(
    type('unknown').describe(
      'A list of <code>Change</code> structures that describes the resources CloudFormation changes if you execute the change set.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the output exceeds 1 MB, a string that identifies the next page of changes. If there is no additional page, this value is null.',
    ),
  ),
  'IncludeNestedStacks?': type(IncludeNestedStacksSchema).and(
    type('unknown').describe(
      'Verifies if <code>IncludeNestedStacks</code> is set to <code>True</code>.',
    ),
  ),
  'ParentChangeSetId?': type(ChangeSetIdSchema).and(
    type('unknown').describe(
      'Specifies the change set ID of the parent change set in the current nested change set hierarchy.',
    ),
  ),
  'RootChangeSetId?': type(ChangeSetIdSchema).and(
    type('unknown').describe(
      'Specifies the change set ID of the root change set in the current nested change set hierarchy.',
    ),
  ),
  'OnStackFailure?': type(OnStackFailureSchema).and(
    type('unknown').describe(
      '<p>Determines what action will be taken if stack creation fails. When this parameter is specified, the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation must not be specified. This must be one of these values:</p> <ul> <li> <p> <code>DELETE</code> - Deletes the change set if the stack creation fails. This is only valid when the <code>ChangeSetType</code> parameter is set to <code>CREATE</code>. If the deletion of the stack fails, the status of the stack is <code>DELETE_FAILED</code>.</p> </li> <li> <p> <code>DO_NOTHING</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>true</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> <li> <p> <code>ROLLBACK</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>false</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> </ul>',
    ),
  ),
}).describe('The output for the <a>DescribeChangeSet</a> action.')

export type DescribeChangeSetOutput = typeof DescribeChangeSetOutputSchema.infer

export const ChangeSetNotFoundExceptionSchema = type('unknown')

export type ChangeSetNotFoundException = typeof ChangeSetNotFoundExceptionSchema.infer

export const HookInvocationPointSchema = type("'PRE_PROVISION'")

export type HookInvocationPoint = typeof HookInvocationPointSchema.infer

export const HookFailureModeSchema = type("'FAIL' | 'WARN'")

export type HookFailureMode = typeof HookFailureModeSchema.infer

export const HookTypeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 196 || ctx.mustBe('at most 196 characters'))

export type HookTypeName = typeof HookTypeNameSchema.infer

export const HookTypeVersionIdSchema = type('string')
  .and(/[A-Za-z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type HookTypeVersionId = typeof HookTypeVersionIdSchema.infer

export const HookTypeConfigurationVersionIdSchema = type('string')
  .and(/[A-Za-z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type HookTypeConfigurationVersionId = typeof HookTypeConfigurationVersionIdSchema.infer

export const HookTargetTypeSchema = type("'RESOURCE'")

export type HookTargetType = typeof HookTargetTypeSchema.infer

export const HookTargetTypeNameSchema = type('string')
  .and(/^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type HookTargetTypeName = typeof HookTargetTypeNameSchema.infer

export const ChangeSetHookResourceTargetDetailsSchema = type({
  'LogicalResourceId?': type(LogicalResourceIdSchema).and(
    type('unknown').describe(
      "The resource's logical ID, which is defined in the stack's template.",
    ),
  ),
  'ResourceType?': type(HookTargetTypeNameSchema).and(
    type('unknown').describe(
      'The type of CloudFormation resource, such as <code>AWS::S3::Bucket</code>.',
    ),
  ),
  'ResourceAction?': type(ChangeActionSchema).and(
    type('unknown').describe('Specifies the action of the resource.'),
  ),
}).describe('Specifies <code>RESOURCE</code> type target details for activated hooks.')

export type ChangeSetHookResourceTargetDetails =
  typeof ChangeSetHookResourceTargetDetailsSchema.infer

export const ChangeSetHookTargetDetailsSchema = type({
  'TargetType?': type(HookTargetTypeSchema).and(type('unknown').describe('The name of the type.')),
  'ResourceTargetDetails?': type(ChangeSetHookResourceTargetDetailsSchema).and(
    type('unknown').describe('Required if <code>TargetType</code> is <code>RESOURCE</code>.'),
  ),
}).describe('Specifies target details for an activated hook.')

export type ChangeSetHookTargetDetails = typeof ChangeSetHookTargetDetailsSchema.infer

export const ChangeSetHookSchema = type({
  'InvocationPoint?': type(HookInvocationPointSchema).and(
    type('unknown').describe('Specifies the points in provisioning logic where a hook is invoked.'),
  ),
  'FailureMode?': type(HookFailureModeSchema).and(
    type('unknown').describe(
      '<p>Specify the hook failure mode for non-compliant resources in the followings ways.</p> <ul> <li> <p> <code>FAIL</code> Stops provisioning resources.</p> </li> <li> <p> <code>WARN</code> Allows provisioning to continue with a warning message.</p> </li> </ul>',
    ),
  ),
  'TypeName?': type(HookTypeNameSchema).and(
    type('unknown').describe(
      "<p>The unique name for your hook. Specifies a three-part namespace for your hook, with a recommended pattern of <code>Organization::Service::Hook</code>.</p> <note> <p>The following organization namespaces are reserved and can't be used in your hook type names:</p> <ul> <li> <p> <code>Alexa</code> </p> </li> <li> <p> <code>AMZN</code> </p> </li> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>ASK</code> </p> </li> <li> <p> <code>AWS</code> </p> </li> <li> <p> <code>Custom</code> </p> </li> <li> <p> <code>Dev</code> </p> </li> </ul> </note>",
    ),
  ),
  'TypeVersionId?': type(HookTypeVersionIdSchema).and(
    type('unknown').describe('The version ID of the type specified.'),
  ),
  'TypeConfigurationVersionId?': type(HookTypeConfigurationVersionIdSchema).and(
    type('unknown').describe('The version ID of the type configuration.'),
  ),
  'TargetDetails?': type(ChangeSetHookTargetDetailsSchema).and(
    type('unknown').describe('Specifies details about the target that the hook will run against.'),
  ),
}).describe('Specifies the resource, the hook, and the hook version to be invoked.')

export type ChangeSetHook = typeof ChangeSetHookSchema.infer

export const ChangeSetHooksSchema = type(ChangeSetHookSchema).array()

export type ChangeSetHooks = typeof ChangeSetHooksSchema.infer

export const ChangeSetHooksStatusSchema = type("'PLANNING' | 'PLANNED' | 'UNAVAILABLE'")

export type ChangeSetHooksStatus = typeof ChangeSetHooksStatusSchema.infer

export const DescribeChangeSetHooksOutputSchema = type({
  'ChangeSetId?': type(ChangeSetIdSchema).and(
    type('unknown').describe('The change set identifier (stack ID).'),
  ),
  'ChangeSetName?': type(ChangeSetNameSchema).and(type('unknown').describe('The change set name.')),
  'Hooks?': type(ChangeSetHooksSchema).and(type('unknown').describe('List of hook objects.')),
  'Status?': type(ChangeSetHooksStatusSchema).and(
    type('unknown').describe('Provides the status of the change set hook.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('Pagination token, <code>null</code> or empty if no more results.'),
  ),
  'StackId?': type(StackIdSchema).and(type('unknown').describe('The stack identifier (stack ID).')),
  'StackName?': type(StackNameSchema).and(type('unknown').describe('The stack name.')),
})

export type DescribeChangeSetHooksOutput = typeof DescribeChangeSetHooksOutputSchema.infer

export const OrganizationStatusSchema = type("'ENABLED' | 'DISABLED' | 'DISABLED_PERMANENTLY'")

export type OrganizationStatus = typeof OrganizationStatusSchema.infer

export const DescribeOrganizationsAccessOutputSchema = type({
  'Status?': type(OrganizationStatusSchema).and(
    type('unknown').describe('Presents the status of the <code>OrganizationAccess</code>.'),
  ),
})

export type DescribeOrganizationsAccessOutput = typeof DescribeOrganizationsAccessOutputSchema.infer

export const PublisherIdSchema = type('string')
  .and(/[0-9a-zA-Z]{12,40}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type PublisherId = typeof PublisherIdSchema.infer

export const PublisherStatusSchema = type("'VERIFIED' | 'UNVERIFIED'")

export type PublisherStatus = typeof PublisherStatusSchema.infer

export const IdentityProviderSchema = type("'AWS_Marketplace' | 'GitHub' | 'Bitbucket'")

export type IdentityProvider = typeof IdentityProviderSchema.infer

export const PublisherProfileSchema = type('string')
  .and(/(http:|https:)+[^\s]+[\w]/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PublisherProfile = typeof PublisherProfileSchema.infer

export const DescribePublisherOutputSchema = type({
  'PublisherId?': type(PublisherIdSchema).and(
    type('unknown').describe('The ID of the extension publisher.'),
  ),
  'PublisherStatus?': type(PublisherStatusSchema).and(
    type('unknown').describe(
      'Whether the publisher is verified. Currently, all registered publishers are verified.',
    ),
  ),
  'IdentityProvider?': type(IdentityProviderSchema).and(
    type('unknown').describe(
      'The type of account used as the identity provider when registering this publisher with CloudFormation.',
    ),
  ),
  'PublisherProfile?': type(PublisherProfileSchema).and(
    type('unknown').describe("The URL to the publisher's profile with the identity provider."),
  ),
})

export type DescribePublisherOutput = typeof DescribePublisherOutputSchema.infer

export const StackDriftDetectionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type StackDriftDetectionId = typeof StackDriftDetectionIdSchema.infer

export const StackDriftStatusSchema = type("'DRIFTED' | 'IN_SYNC' | 'UNKNOWN' | 'NOT_CHECKED'")

export type StackDriftStatus = typeof StackDriftStatusSchema.infer

export const StackDriftDetectionStatusSchema = type(
  "'DETECTION_IN_PROGRESS' | 'DETECTION_FAILED' | 'DETECTION_COMPLETE'",
)

export type StackDriftDetectionStatus = typeof StackDriftDetectionStatusSchema.infer

export const StackDriftDetectionStatusReasonSchema = type('string')

export type StackDriftDetectionStatusReason = typeof StackDriftDetectionStatusReasonSchema.infer

export const BoxedIntegerSchema = type('number.integer')

export type BoxedInteger = typeof BoxedIntegerSchema.infer

export const DescribeStackDriftDetectionStatusOutputSchema = type({
  StackId: type(StackIdSchema).and(type('unknown').describe('The ID of the stack.')),
  StackDriftDetectionId: type(StackDriftDetectionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of reports CloudFormation retains for any given stack, and for how long, may vary.</p>',
    ),
  ),
  'StackDriftStatus?': type(StackDriftStatusSchema).and(
    type('unknown').describe(
      "<p>Status of the stack's actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
    ),
  ),
  DetectionStatus: type(StackDriftDetectionStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the stack drift detection operation.</p> <ul> <li> <p> <code>DETECTION_COMPLETE</code>: The stack drift detection operation has successfully completed for all resources in the stack that support drift detection. (Resources that don't currently support stack detection remain unchecked.)</p> <p>If you specified logical resource IDs for CloudFormation to use as a filter for the stack drift detection operation, only the resources with those logical IDs are checked for drift.</p> </li> <li> <p> <code>DETECTION_FAILED</code>: The stack drift detection operation has failed for at least one resource in the stack. Results will be available for resources on which CloudFormation successfully completed drift detection.</p> </li> <li> <p> <code>DETECTION_IN_PROGRESS</code>: The stack drift detection operation is currently in progress.</p> </li> </ul>",
    ),
  ),
  'DetectionStatusReason?': type(StackDriftDetectionStatusReasonSchema).and(
    type('unknown').describe(
      'The reason the stack drift detection operation has its current status.',
    ),
  ),
  'DriftedStackResourceCount?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'Total number of stack resources that have drifted. This is NULL until the drift detection operation reaches a status of <code>DETECTION_COMPLETE</code>. This value will be 0 for stacks whose drift status is <code>IN_SYNC</code>.',
    ),
  ),
  Timestamp: type(TimestampSchema).and(
    type('unknown').describe('Time at which the stack drift detection operation was initiated.'),
  ),
})

export type DescribeStackDriftDetectionStatusOutput =
  typeof DescribeStackDriftDetectionStatusOutputSchema.infer

export const EventIdSchema = type('string')

export type EventId = typeof EventIdSchema.infer

export const ResourceStatusSchema = type.enumerated(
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
)

export type ResourceStatus = typeof ResourceStatusSchema.infer

export const ResourceStatusReasonSchema = type('string')

export type ResourceStatusReason = typeof ResourceStatusReasonSchema.infer

export const ResourcePropertiesSchema = type('string')

export type ResourceProperties = typeof ResourcePropertiesSchema.infer

export const HookTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type HookType = typeof HookTypeSchema.infer

export const HookStatusSchema = type(
  "'HOOK_IN_PROGRESS' | 'HOOK_COMPLETE_SUCCEEDED' | 'HOOK_COMPLETE_FAILED' | 'HOOK_FAILED'",
)

export type HookStatus = typeof HookStatusSchema.infer

export const HookStatusReasonSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HookStatusReason = typeof HookStatusReasonSchema.infer

export const StackEventSchema = type({
  StackId: type(StackIdSchema).and(
    type('unknown').describe('The unique ID name of the instance of the stack.'),
  ),
  EventId: type(EventIdSchema).and(type('unknown').describe('The unique ID of this event.')),
  StackName: type(StackNameSchema).and(
    type('unknown').describe('The name associated with a stack.'),
  ),
  'LogicalResourceId?': type(LogicalResourceIdSchema).and(
    type('unknown').describe('The logical name of the resource specified in the template.'),
  ),
  'PhysicalResourceId?': type(PhysicalResourceIdSchema).and(
    type('unknown').describe(
      'The name or unique identifier associated with the physical instance of the resource.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'Type of resource. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.)',
    ),
  ),
  Timestamp: type(TimestampSchema).and(type('unknown').describe('Time the status was updated.')),
  'ResourceStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('Current status of the resource.'),
  ),
  'ResourceStatusReason?': type(ResourceStatusReasonSchema).and(
    type('unknown').describe('Success/failure message associated with the resource.'),
  ),
  'ResourceProperties?': type(ResourcePropertiesSchema).and(
    type('unknown').describe('BLOB of the properties used to create the resource.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>The token passed to the operation that generated this event.</p> <p>All events triggered by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>',
    ),
  ),
  'HookType?': type(HookTypeSchema).and(type('unknown').describe('The name of the hook.')),
  'HookStatus?': type(HookStatusSchema).and(
    type('unknown').describe('Provides the status of the change set hook.'),
  ),
  'HookStatusReason?': type(HookStatusReasonSchema).and(
    type('unknown').describe('Provides the reason for the hook status.'),
  ),
  'HookInvocationPoint?': type(HookInvocationPointSchema).and(
    type('unknown').describe(
      'Invocation points are points in provisioning logic where hooks are initiated.',
    ),
  ),
  'HookFailureMode?': type(HookFailureModeSchema).and(
    type('unknown').describe(
      '<p>Specify the hook failure mode for non-compliant resources in the followings ways.</p> <ul> <li> <p> <code>FAIL</code> Stops provisioning resources.</p> </li> <li> <p> <code>WARN</code> Allows provisioning to continue with a warning message.</p> </li> </ul>',
    ),
  ),
}).describe('The StackEvent data type.')

export type StackEvent = typeof StackEventSchema.infer

export const StackEventsSchema = type(StackEventSchema).array()

export type StackEvents = typeof StackEventsSchema.infer

export const DescribeStackEventsOutputSchema = type({
  'StackEvents?': type(StackEventsSchema).and(
    type('unknown').describe('A list of <code>StackEvents</code> structures.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the output exceeds 1 MB in size, a string that identifies the next page of events. If no additional page exists, this value is null.',
    ),
  ),
}).describe('The output for a <a>DescribeStackEvents</a> action.')

export type DescribeStackEventsOutput = typeof DescribeStackEventsOutputSchema.infer

export const StackInstanceStatusSchema = type("'CURRENT' | 'OUTDATED' | 'INOPERABLE'")

export type StackInstanceStatus = typeof StackInstanceStatusSchema.infer

export const StackInstanceDetailedStatusSchema = type(
  "'PENDING' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED' | 'INOPERABLE' | 'SKIPPED_SUSPENDED_ACCOUNT'",
)

export type StackInstanceDetailedStatus = typeof StackInstanceDetailedStatusSchema.infer

export const StackInstanceComprehensiveStatusSchema = type({
  'DetailedStatus?': type(StackInstanceDetailedStatusSchema).and(
    type('unknown').describe(
      '<ul> <li> <p> <code>CANCELLED</code>: The operation in the specified account and Region has been canceled. This is either because a user has stopped the stack set operation, or because the failure tolerance of the stack set operation has been exceeded.</p> </li> <li> <p> <code>FAILED</code>: The operation in the specified account and Region failed. If the stack set operation fails in enough accounts within a Region, the failure tolerance for the stack set operation as a whole might be exceeded.</p> </li> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>PENDING</code>: The operation in the specified account and Region has yet to start.</p> </li> <li> <p> <code>RUNNING</code>: The operation in the specified account and Region is currently in progress.</p> </li> <li> <p> <code>SKIPPED_SUSPENDED_ACCOUNT</code>: The operation in the specified account and Region has been skipped because the account was suspended at the time of the operation.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation in the specified account and Region completed successfully.</p> </li> </ul>',
    ),
  ),
}).describe('The detailed status of the stack instance.')

export type StackInstanceComprehensiveStatus = typeof StackInstanceComprehensiveStatusSchema.infer

export const ReasonSchema = type('string')

export type Reason = typeof ReasonSchema.infer

export const StackInstanceSchema = type({
  'StackSetId?': type(StackSetIdSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack set that the stack instance is associated with.',
    ),
  ),
  'Region?': type(RegionSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services Region that the stack instance is associated with.',
    ),
  ),
  'Account?': type(AccountSchema).and(
    type('unknown').describe(
      '[Self-managed permissions] The name of the Amazon Web Services account that the stack instance is associated with.',
    ),
  ),
  'StackId?': type(StackIdSchema).and(type('unknown').describe('The ID of the stack instance.')),
  'ParameterOverrides?': type(ParametersSchema).and(
    type('unknown').describe(
      'A list of parameters from the stack set template whose values have been overridden in this stack instance.',
    ),
  ),
  'Status?': type(StackInstanceStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the stack instance, in terms of its synchronization with its associated stack set.</p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because:</p> <ul> <li> <p>The associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation.</p> </li> <li> <p>The stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> </ul> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
    ),
  ),
  'StackInstanceStatus?': type(StackInstanceComprehensiveStatusSchema).and(
    type('unknown').describe('The detailed status of the stack instance.'),
  ),
  'StatusReason?': type(ReasonSchema).and(
    type('unknown').describe(
      "The explanation for the specific status code that's assigned to this stack instance.",
    ),
  ),
  'OrganizationalUnitId?': type(OrganizationalUnitIdSchema).and(
    type('unknown').describe(
      '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
    ),
  ),
  'DriftStatus?': type(StackDriftStatusSchema).and(
    type('unknown').describe(
      "<p>Status of the stack instance's actual configuration compared to the expected template and parameter configuration of the stack set to which it belongs.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from the expected template and parameter configuration of the stack set to which it belongs. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack instance differs from its expected stack set configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack instance's actual configuration matches its expected stack set configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
    ),
  ),
  'LastDriftCheckTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "Most recent time when CloudFormation performed a drift detection operation on the stack instance. This value will be <code>NULL</code> for any stack instance on which drift detection hasn't yet been performed.",
    ),
  ),
  'LastOperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The last unique ID of a StackSet operation performed on a stack instance.',
    ),
  ),
}).describe(
  "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, in addition to the ID of the actual stack and the stack status.",
)

export type StackInstance = typeof StackInstanceSchema.infer

export const DescribeStackInstanceOutputSchema = type({
  'StackInstance?': type(StackInstanceSchema).and(
    type('unknown').describe('The stack instance that matches the specified request parameters.'),
  ),
})

export type DescribeStackInstanceOutput = typeof DescribeStackInstanceOutputSchema.infer

export const StackInstanceNotFoundExceptionSchema = type('unknown')

export type StackInstanceNotFoundException = typeof StackInstanceNotFoundExceptionSchema.infer

export const MetadataSchema = type('string')

export type Metadata = typeof MetadataSchema.infer

export const StackResourceDriftStatusSchema = type(
  "'IN_SYNC' | 'MODIFIED' | 'DELETED' | 'NOT_CHECKED'",
)

export type StackResourceDriftStatus = typeof StackResourceDriftStatusSchema.infer

export const StackResourceDriftInformationSchema = type({
  StackResourceDriftStatus: type(StackResourceDriftStatusSchema).and(
    type('unknown').describe(
      '<p>Status of the resource\'s actual configuration compared to its expected configuration</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected configuration in that it has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: The resource differs from its expected configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation has not checked if the resource differs from its expected configuration.</p> <p>Any resources that do not currently support drift detection have a status of <code>NOT_CHECKED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource\'s actual configuration matches its expected configuration.</p> </li> </ul>',
    ),
  ),
  'LastCheckTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'When CloudFormation last checked if the resource had drifted from its expected configuration.',
    ),
  ),
}).describe(
  "Contains information about whether the resource's actual configuration differs, or has <i>drifted</i>, from its expected configuration.",
)

export type StackResourceDriftInformation = typeof StackResourceDriftInformationSchema.infer

export const StackResourceDetailSchema = type({
  'StackName?': type(StackNameSchema).and(
    type('unknown').describe('The name associated with the stack.'),
  ),
  'StackId?': type(StackIdSchema).and(type('unknown').describe('Unique identifier of the stack.')),
  LogicalResourceId: type(LogicalResourceIdSchema).and(
    type('unknown').describe('The logical name of the resource specified in the template.'),
  ),
  'PhysicalResourceId?': type(PhysicalResourceIdSchema).and(
    type('unknown').describe(
      'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
    ),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
    ),
  ),
  LastUpdatedTimestamp: type(TimestampSchema).and(
    type('unknown').describe('Time the status was updated.'),
  ),
  ResourceStatus: type(ResourceStatusSchema).and(
    type('unknown').describe('Current status of the resource.'),
  ),
  'ResourceStatusReason?': type(ResourceStatusReasonSchema).and(
    type('unknown').describe('Success/failure message associated with the resource.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('User defined description associated with the resource.'),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe(
      'The content of the <code>Metadata</code> attribute declared for the resource. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-metadata.html">Metadata Attribute</a> in the CloudFormation User Guide.',
    ),
  ),
  'DriftInformation?': type(StackResourceDriftInformationSchema).and(
    type('unknown').describe(
      'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
    ),
  ),
  'ModuleInfo?': type(ModuleInfoSchema).and(
    type('unknown').describe(
      'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
    ),
  ),
}).describe('Contains detailed information about the specified stack resource.')

export type StackResourceDetail = typeof StackResourceDetailSchema.infer

export const DescribeStackResourceOutputSchema = type({
  'StackResourceDetail?': type(StackResourceDetailSchema).and(
    type('unknown').describe(
      'A <code>StackResourceDetail</code> structure containing the description of the specified resource in the specified stack.',
    ),
  ),
}).describe('The output for a <a>DescribeStackResource</a> action.')

export type DescribeStackResourceOutput = typeof DescribeStackResourceOutputSchema.infer

export const KeySchema = type('string')

export type Key = typeof KeySchema.infer

export const ValueSchema = type('string')

export type Value = typeof ValueSchema.infer

export const PhysicalResourceIdContextKeyValuePairSchema = type({
  Key: type(KeySchema).and(type('unknown').describe('The resource context key.')),
  Value: type(ValueSchema).and(type('unknown').describe('The resource context value.')),
}).describe(
  "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a resource that contains the targeted resource.",
)

export type PhysicalResourceIdContextKeyValuePair =
  typeof PhysicalResourceIdContextKeyValuePairSchema.infer

export const PhysicalResourceIdContextSchema = type(
  type(PhysicalResourceIdContextKeyValuePairSchema).array(),
).and(type('unknown[] <= 5'))

export type PhysicalResourceIdContext = typeof PhysicalResourceIdContextSchema.infer

export const PropertiesSchema = type('string')

export type Properties = typeof PropertiesSchema.infer

export const PropertyPathSchema = type('string')

export type PropertyPath = typeof PropertyPathSchema.infer

export const PropertyValueSchema = type('string')

export type PropertyValue = typeof PropertyValueSchema.infer

export const DifferenceTypeSchema = type("'ADD' | 'REMOVE' | 'NOT_EQUAL'")

export type DifferenceType = typeof DifferenceTypeSchema.infer

export const PropertyDifferenceSchema = type({
  PropertyPath: type(PropertyPathSchema).and(
    type('unknown').describe('The fully-qualified path to the resource property.'),
  ),
  ExpectedValue: type(PropertyValueSchema).and(
    type('unknown').describe(
      'The expected property value of the resource property, as defined in the stack template and any values specified as template parameters.',
    ),
  ),
  ActualValue: type(PropertyValueSchema).and(
    type('unknown').describe('The actual property value of the resource property.'),
  ),
  DifferenceType: type(DifferenceTypeSchema).and(
    type('unknown').describe(
      "<p>The type of property difference.</p> <ul> <li> <p> <code>ADD</code>: A value has been added to a resource property that's an array or list data type.</p> </li> <li> <p> <code>REMOVE</code>: The property has been removed from the current resource configuration.</p> </li> <li> <p> <code>NOT_EQUAL</code>: The current property value differs from its expected value (as defined in the stack template and any values specified as template parameters).</p> </li> </ul>",
    ),
  ),
}).describe(
  'Information about a resource property whose actual value differs from its expected value, as defined in the stack template and any values specified as template parameters. These will be present only for resources whose <code>StackResourceDriftStatus</code> is <code>MODIFIED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
)

export type PropertyDifference = typeof PropertyDifferenceSchema.infer

export const PropertyDifferencesSchema = type(PropertyDifferenceSchema).array()

export type PropertyDifferences = typeof PropertyDifferencesSchema.infer

export const StackResourceDriftSchema = type({
  StackId: type(StackIdSchema).and(type('unknown').describe('The ID of the stack.')),
  LogicalResourceId: type(LogicalResourceIdSchema).and(
    type('unknown').describe('The logical name of the resource specified in the template.'),
  ),
  'PhysicalResourceId?': type(PhysicalResourceIdSchema).and(
    type('unknown').describe(
      'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
    ),
  ),
  'PhysicalResourceIdContext?': type(PhysicalResourceIdContextSchema).and(
    type('unknown').describe(
      "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a unique resource that contains the targeted resource.",
    ),
  ),
  ResourceType: type(ResourceTypeSchema).and(type('unknown').describe('The type of the resource.')),
  'ExpectedProperties?': type(PropertiesSchema).and(
    type('unknown').describe(
      '<p>A JSON structure containing the expected property values of the stack resource, as defined in the stack template and any values specified as template parameters.</p> <p>For resources whose <code>StackResourceDriftStatus</code> is <code>DELETED</code>, this structure will not be present.</p>',
    ),
  ),
  'ActualProperties?': type(PropertiesSchema).and(
    type('unknown').describe(
      '<p>A JSON structure containing the actual property values of the stack resource.</p> <p>For resources whose <code>StackResourceDriftStatus</code> is <code>DELETED</code>, this structure will not be present.</p>',
    ),
  ),
  'PropertyDifferences?': type(PropertyDifferencesSchema).and(
    type('unknown').describe(
      'A collection of the resource properties whose actual values differ from their expected values. These will be present only for resources whose <code>StackResourceDriftStatus</code> is <code>MODIFIED</code>.',
    ),
  ),
  StackResourceDriftStatus: type(StackResourceDriftStatusSchema).and(
    type('unknown').describe(
      "<p>Status of the resource's actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration because the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected values (as defined in the stack template and any values specified as template parameters).</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation does not currently return this value.</p> </li> </ul>",
    ),
  ),
  Timestamp: type(TimestampSchema).and(
    type('unknown').describe(
      'Time at which CloudFormation performed drift detection on the stack resource.',
    ),
  ),
  'ModuleInfo?': type(ModuleInfoSchema).and(
    type('unknown').describe(
      'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
    ),
  ),
}).describe(
  '<p>Contains the drift information for a resource that has been checked for drift. This includes actual and expected property values for resources in which CloudFormation has detected drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Resources that don\'t currently support drift detection can\'t be checked. For a list of resources that support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p>',
)

export type StackResourceDrift = typeof StackResourceDriftSchema.infer

export const StackResourceDriftsSchema = type(StackResourceDriftSchema).array()

export type StackResourceDrifts = typeof StackResourceDriftsSchema.infer

export const DescribeStackResourceDriftsOutputSchema = type({
  StackResourceDrifts: type(StackResourceDriftsSchema).and(
    type('unknown').describe(
      "<p>Drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that do not currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>DescribeStackResourceDrifts</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
    ),
  ),
})

export type DescribeStackResourceDriftsOutput = typeof DescribeStackResourceDriftsOutputSchema.infer

export const StackResourceSchema = type({
  'StackName?': type(StackNameSchema).and(
    type('unknown').describe('The name associated with the stack.'),
  ),
  'StackId?': type(StackIdSchema).and(type('unknown').describe('Unique identifier of the stack.')),
  LogicalResourceId: type(LogicalResourceIdSchema).and(
    type('unknown').describe('The logical name of the resource specified in the template.'),
  ),
  'PhysicalResourceId?': type(PhysicalResourceIdSchema).and(
    type('unknown').describe(
      'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
    ),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
    ),
  ),
  Timestamp: type(TimestampSchema).and(type('unknown').describe('Time the status was updated.')),
  ResourceStatus: type(ResourceStatusSchema).and(
    type('unknown').describe('Current status of the resource.'),
  ),
  'ResourceStatusReason?': type(ResourceStatusReasonSchema).and(
    type('unknown').describe('Success/failure message associated with the resource.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('User defined description associated with the resource.'),
  ),
  'DriftInformation?': type(StackResourceDriftInformationSchema).and(
    type('unknown').describe(
      'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
    ),
  ),
  'ModuleInfo?': type(ModuleInfoSchema).and(
    type('unknown').describe(
      'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
    ),
  ),
}).describe('The StackResource data type.')

export type StackResource = typeof StackResourceSchema.infer

export const StackResourcesSchema = type(StackResourceSchema).array()

export type StackResources = typeof StackResourcesSchema.infer

export const DescribeStackResourcesOutputSchema = type({
  'StackResources?': type(StackResourcesSchema).and(
    type('unknown').describe('A list of <code>StackResource</code> structures.'),
  ),
}).describe('The output for a <a>DescribeStackResources</a> action.')

export type DescribeStackResourcesOutput = typeof DescribeStackResourcesOutputSchema.infer

export const StackSetNameSchema = type('string')

export type StackSetName = typeof StackSetNameSchema.infer

export const StackSetStatusSchema = type("'ACTIVE' | 'DELETED'")

export type StackSetStatus = typeof StackSetStatusSchema.infer

export const TemplateBodySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type TemplateBody = typeof TemplateBodySchema.infer

export const StackSetARNSchema = type('string')

export type StackSetARN = typeof StackSetARNSchema.infer

export const RoleARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleARN = typeof RoleARNSchema.infer

export const ExecutionRoleNameSchema = type('string')
  .and(/[a-zA-Z_0-9+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExecutionRoleName = typeof ExecutionRoleNameSchema.infer

export const StackSetDriftStatusSchema = type("'DRIFTED' | 'IN_SYNC' | 'NOT_CHECKED'")

export type StackSetDriftStatus = typeof StackSetDriftStatusSchema.infer

export const StackSetDriftDetectionStatusSchema = type(
  "'COMPLETED' | 'FAILED' | 'PARTIAL_SUCCESS' | 'IN_PROGRESS' | 'STOPPED'",
)

export type StackSetDriftDetectionStatus = typeof StackSetDriftDetectionStatusSchema.infer

export const TotalStackInstancesCountSchema = type('number.integer >= 0')

export type TotalStackInstancesCount = typeof TotalStackInstancesCountSchema.infer

export const DriftedStackInstancesCountSchema = type('number.integer >= 0')

export type DriftedStackInstancesCount = typeof DriftedStackInstancesCountSchema.infer

export const InSyncStackInstancesCountSchema = type('number.integer >= 0')

export type InSyncStackInstancesCount = typeof InSyncStackInstancesCountSchema.infer

export const InProgressStackInstancesCountSchema = type('number.integer >= 0')

export type InProgressStackInstancesCount = typeof InProgressStackInstancesCountSchema.infer

export const FailedStackInstancesCountSchema = type('number.integer >= 0')

export type FailedStackInstancesCount = typeof FailedStackInstancesCountSchema.infer

export const StackSetDriftDetectionDetailsSchema = type({
  'DriftStatus?': type(StackSetDriftStatusSchema).and(
    type('unknown').describe(
      "<p>Status of the stack set's actual configuration compared to its expected template and parameter configuration. A stack set is considered to have drifted if one or more of its stack instances have drifted from their expected template and parameter configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: One or more of the stack instances belonging to the stack set stack differs from the expected template and parameter configuration. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked the stack set for drift.</p> </li> <li> <p> <code>IN_SYNC</code>: All of the stack instances belonging to the stack set stack match from the expected template and parameter configuration.</p> </li> </ul>",
    ),
  ),
  'DriftDetectionStatus?': type(StackSetDriftDetectionStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the stack set drift detection operation.</p> <ul> <li> <p> <code>COMPLETED</code>: The drift detection operation completed without failing on any stack instances.</p> </li> <li> <p> <code>FAILED</code>: The drift detection operation exceeded the specified failure tolerance.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: The drift detection operation completed without exceeding the failure tolerance for the operation.</p> </li> <li> <p> <code>IN_PROGRESS</code>: The drift detection operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the drift detection operation.</p> </li> </ul>',
    ),
  ),
  'LastDriftCheckTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "Most recent time when CloudFormation performed a drift detection operation on the stack set. This value will be <code>NULL</code> for any stack set on which drift detection hasn't yet been performed.",
    ),
  ),
  'TotalStackInstancesCount?': type(TotalStackInstancesCountSchema).and(
    type('unknown').describe(
      '<p>The total number of stack instances belonging to this stack set.</p> <p>The total number of stack instances is equal to the total of:</p> <ul> <li> <p>Stack instances that match the stack set configuration.</p> </li> <li> <p>Stack instances that have drifted from the stack set configuration.</p> </li> <li> <p>Stack instances where the drift detection operation has failed.</p> </li> <li> <p>Stack instances currently being checked for drift.</p> </li> </ul>',
    ),
  ),
  'DriftedStackInstancesCount?': type(DriftedStackInstancesCountSchema).and(
    type('unknown').describe(
      "The number of stack instances that have drifted from the expected template and parameter configuration of the stack set. A stack instance is considered to have drifted if one or more of the resources in the associated stack don't match their expected configuration.",
    ),
  ),
  'InSyncStackInstancesCount?': type(InSyncStackInstancesCountSchema).and(
    type('unknown').describe(
      'The number of stack instances which match the expected template and parameter configuration of the stack set.',
    ),
  ),
  'InProgressStackInstancesCount?': type(InProgressStackInstancesCountSchema).and(
    type('unknown').describe(
      'The number of stack instances that are currently being checked for drift.',
    ),
  ),
  'FailedStackInstancesCount?': type(FailedStackInstancesCountSchema).and(
    type('unknown').describe(
      'The number of stack instances for which the drift detection operation failed.',
    ),
  ),
}).describe(
  '<p>Detailed information about the drift status of the stack set.</p> <p>For stack sets, contains information about the last <i>completed</i> drift operation performed on the stack set. Information about drift operations in-progress isn\'t included.</p> <p>For stack set operations, includes information about drift operations currently being performed on the stack set.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting unmanaged changes in stack sets</a> in the <i>CloudFormation User Guide</i>.</p>',
)

export type StackSetDriftDetectionDetails = typeof StackSetDriftDetectionDetailsSchema.infer

export const AutoDeploymentSchema = type({
  'Enabled?': type(AutoDeploymentNullableSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
    ),
  ),
  'RetainStacksOnAccountRemoval?': type(RetainStacksOnAccountRemovalNullableSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
    ),
  ),
}).describe(
  '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
)

export type AutoDeployment = typeof AutoDeploymentSchema.infer

export const PermissionModelsSchema = type("'SERVICE_MANAGED' | 'SELF_MANAGED'")

export type PermissionModels = typeof PermissionModelsSchema.infer

export const ManagedExecutionSchema = type({
  'Active?': type(ManagedExecutionNullableSchema).and(
    type('unknown').describe(
      "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
    ),
  ),
}).describe(
  'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
)

export type ManagedExecution = typeof ManagedExecutionSchema.infer

export const StackSetSchema = type({
  'StackSetName?': type(StackSetNameSchema).and(
    type('unknown').describe("The name that's associated with the stack set."),
  ),
  'StackSetId?': type(StackSetIdSchema).and(type('unknown').describe('The ID of the stack set.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the stack set that you specify when the stack set is created or updated.',
    ),
  ),
  'Status?': type(StackSetStatusSchema).and(
    type('unknown').describe('The status of the stack set.'),
  ),
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      'The structure that contains the body of the template that was used to create or update the stack set.',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe('A list of input parameters for a stack set.'),
  ),
  'Capabilities?': type(CapabilitiesSchema).and(
    type('unknown').describe(
      'The capabilities that are allowed in the stack set. Some stack set templates might include resources that can affect permissions in your Amazon Web Services account—for example, by creating new Identity and Access Management (IAM) users. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates.</a> ',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of tags that specify information about the stack set. A maximum number of 50 tags can be specified.',
    ),
  ),
  'StackSetARN?': type(StackSetARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the stack set.'),
  ),
  'AdministrationRoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role used to create or update the stack set.</p> <p>Use customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Prerequisites: Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'ExecutionRoleName?': type(ExecutionRoleNameSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM execution role used to create or update the stack set.</p> <p>Use customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
    ),
  ),
  'StackSetDriftDetectionDetails?': type(StackSetDriftDetectionDetailsSchema).and(
    type('unknown').describe(
      "<p>Detailed information about the drift status of the stack set.</p> <p>For stack sets, contains information about the last <i>completed</i> drift operation performed on the stack set. Information about drift operations currently in progress isn't included.</p>",
    ),
  ),
  'AutoDeployment?': type(AutoDeploymentSchema).and(
    type('unknown').describe(
      '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
    ),
  ),
  'PermissionModel?': type(PermissionModelsSchema).and(
    type('unknown').describe(
      '<p>Describes how the IAM roles required for stack set operations are created.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
    ),
  ),
  'OrganizationalUnitIds?': type(OrganizationalUnitIdListSchema).and(
    type('unknown').describe(
      '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
    ),
  ),
  'ManagedExecution?': type(ManagedExecutionSchema).and(
    type('unknown').describe(
      'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
    ),
  ),
  'Regions?': type(RegionListSchema).and(
    type('unknown').describe(
      'Returns a list of all Amazon Web Services Regions the given StackSet has stack instances deployed in. The Amazon Web Services Regions list output is in no particular order.',
    ),
  ),
}).describe(
  'A structure that contains information about a stack set. A stack set enables you to provision stacks into Amazon Web Services accounts and across Regions by using a single CloudFormation template. In the stack set, you specify the template to use, in addition to any parameters and capabilities that the template requires.',
)

export type StackSet = typeof StackSetSchema.infer

export const DescribeStackSetOutputSchema = type({
  'StackSet?': type(StackSetSchema).and(type('unknown').describe('The specified stack set.')),
})

export type DescribeStackSetOutput = typeof DescribeStackSetOutputSchema.infer

export const StackSetOperationActionSchema = type("'CREATE' | 'UPDATE' | 'DELETE' | 'DETECT_DRIFT'")

export type StackSetOperationAction = typeof StackSetOperationActionSchema.infer

export const StackSetOperationStatusSchema = type(
  "'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'STOPPING' | 'STOPPED' | 'QUEUED'",
)

export type StackSetOperationStatus = typeof StackSetOperationStatusSchema.infer

export const StackSetOperationPreferencesSchema = type({
  'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
    type('unknown').describe(
      'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
    ),
  ),
  'RegionOrder?': type(RegionListSchema).and(
    type('unknown').describe(
      'The order of the Regions where you want to perform the stack operation.',
    ),
  ),
  'FailureToleranceCount?': type(FailureToleranceCountSchema).and(
    type('unknown').describe(
      "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
    ),
  ),
  'FailureTolerancePercentage?': type(FailureTolerancePercentageSchema).and(
    type('unknown').describe(
      "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
    ),
  ),
  'MaxConcurrentCount?': type(MaxConcurrentCountSchema).and(
    type('unknown').describe(
      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
    ),
  ),
  'MaxConcurrentPercentage?': type(MaxConcurrentPercentageSchema).and(
    type('unknown').describe(
      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
    ),
  ),
}).describe(
  '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
)

export type StackSetOperationPreferences = typeof StackSetOperationPreferencesSchema.infer

export const RetainStacksNullableSchema = type('boolean')

export type RetainStacksNullable = typeof RetainStacksNullableSchema.infer

export const DeploymentTargetsSchema = type({
  'Accounts?': type(AccountListSchema).and(
    type('unknown').describe(
      'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
    ),
  ),
  'AccountsUrl?': type(AccountsUrlSchema).and(
    type('unknown').describe('Returns the value of the <code>AccountsUrl</code> property.'),
  ),
  'OrganizationalUnitIds?': type(OrganizationalUnitIdListSchema).and(
    type('unknown').describe(
      'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
    ),
  ),
  'AccountFilterType?': type(AccountFilterTypeSchema).and(
    type('unknown').describe(
      '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
    ),
  ),
}).describe(
  "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
)

export type DeploymentTargets = typeof DeploymentTargetsSchema.infer

export const StackSetOperationStatusReasonSchema = type('string')

export type StackSetOperationStatusReason = typeof StackSetOperationStatusReasonSchema.infer

export const StackSetOperationStatusDetailsSchema = type({
  'FailedStackInstancesCount?': type(FailedStackInstancesCountSchema).and(
    type('unknown').describe(
      'The number of stack instances for which the StackSet operation failed.',
    ),
  ),
}).describe('Detailed information about the StackSet operation.')

export type StackSetOperationStatusDetails = typeof StackSetOperationStatusDetailsSchema.infer

export const StackSetOperationSchema = type({
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The unique ID of a stack set operation.'),
  ),
  'StackSetId?': type(StackSetIdSchema).and(type('unknown').describe('The ID of the stack set.')),
  'Action?': type(StackSetOperationActionSchema).and(
    type('unknown').describe(
      'The type of stack set operation: <code>CREATE</code>, <code>UPDATE</code>, or <code>DELETE</code>. Create and delete operations affect only the specified stack set instances that are associated with the specified stack set. Update operations affect both the stack set itself, in addition to <i>all</i> associated stack set instances.',
    ),
  ),
  'Status?': type(StackSetOperationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the operation.</p> <ul> <li> <p> <code>FAILED</code>: The operation exceeded the specified failure tolerance. The failure tolerance value that you\'ve set for an operation is applied for each Region during stack create and update operations. If the number of failed stacks within a Region exceeds the failure tolerance, the status of the operation in the Region is set to <code>FAILED</code>. This in turn sets the status of the operation as a whole to <code>FAILED</code>, and CloudFormation cancels the operation in any remaining Regions.</p> </li> <li> <p> <code>QUEUED</code>: [Service-managed permissions] For automatic deployments that require a sequence of operations, the operation is queued to be performed. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-status-codes">stack set operation status codes</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>RUNNING</code>: The operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the operation.</p> </li> <li> <p> <code>STOPPING</code>: The operation is in the process of stopping, at user request.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation completed creating or updating all the specified stacks without exceeding the failure tolerance for the operation.</p> </li> </ul>',
    ),
  ),
  'OperationPreferences?': type(StackSetOperationPreferencesSchema).and(
    type('unknown').describe(
      'The preferences for how CloudFormation performs this stack set operation.',
    ),
  ),
  'RetainStacks?': type(RetainStacksNullableSchema).and(
    type('unknown').describe(
      "For stack set operations of action type <code>DELETE</code>, specifies whether to remove the stack instances from the specified stack set, but doesn't delete the stacks. You can't re-associate a retained stack, or add an existing, saved stack to a new stack set.",
    ),
  ),
  'AdministrationRoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role used to perform this stack set operation.</p> <p>Use customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Define Permissions for Multiple Administrators</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'ExecutionRoleName?': type(ExecutionRoleNameSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM execution role used to create or update the stack set.</p> <p>Use customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
    ),
  ),
  'CreationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the operation was initiated. Note that the creation times for the stack set operation might differ from the creation time of the individual stacks themselves. This is because CloudFormation needs to perform preparatory work for the operation, such as dispatching the work to the requested Regions, before actually creating the first stacks.',
    ),
  ),
  'EndTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time at which the stack set operation ended, across all accounts and Regions specified. Note that this doesn't necessarily mean that the stack set operation was successful, or even attempted, in each account or Region.",
    ),
  ),
  'DeploymentTargets?': type(DeploymentTargetsSchema).and(
    type('unknown').describe(
      '[Service-managed permissions] The Organizations accounts affected by the stack operation.',
    ),
  ),
  'StackSetDriftDetectionDetails?': type(StackSetDriftDetectionDetailsSchema).and(
    type('unknown').describe(
      '<p>Detailed information about the drift status of the stack set. This includes information about drift operations currently being performed on the stack set.</p> <p>This information will only be present for stack set operations whose <code>Action</code> type is <code>DETECT_DRIFT</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting Unmanaged Changes in Stack Sets</a> in the CloudFormation User Guide.</p>',
    ),
  ),
  'StatusReason?': type(StackSetOperationStatusReasonSchema).and(
    type('unknown').describe('The status of the operation in details.'),
  ),
  'StatusDetails?': type(StackSetOperationStatusDetailsSchema).and(
    type('unknown').describe('Detailed information about the StackSet operation.'),
  ),
}).describe('The structure that contains information about a stack set operation.')

export type StackSetOperation = typeof StackSetOperationSchema.infer

export const DescribeStackSetOperationOutputSchema = type({
  'StackSetOperation?': type(StackSetOperationSchema).and(
    type('unknown').describe('The specified stack set operation.'),
  ),
})

export type DescribeStackSetOperationOutput = typeof DescribeStackSetOperationOutputSchema.infer

export const DeletionTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DeletionTime = typeof DeletionTimeSchema.infer

export const LastUpdatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdatedTime = typeof LastUpdatedTimeSchema.infer

export const StackStatusSchema = type.enumerated(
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
)

export type StackStatus = typeof StackStatusSchema.infer

export const StackStatusReasonSchema = type('string')

export type StackStatusReason = typeof StackStatusReasonSchema.infer

export const DisableRollbackSchema = type('boolean')

export type DisableRollback = typeof DisableRollbackSchema.infer

export const TimeoutMinutesSchema = type('number.integer >= 1')

export type TimeoutMinutes = typeof TimeoutMinutesSchema.infer

export const OutputKeySchema = type('string')

export type OutputKey = typeof OutputKeySchema.infer

export const OutputValueSchema = type('string')

export type OutputValue = typeof OutputValueSchema.infer

export const ExportNameSchema = type('string')

export type ExportName = typeof ExportNameSchema.infer

export const OutputSchema = type({
  'OutputKey?': type(OutputKeySchema).and(
    type('unknown').describe('The key associated with the output.'),
  ),
  'OutputValue?': type(OutputValueSchema).and(
    type('unknown').describe('The value associated with the output.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('User defined description associated with the output.'),
  ),
  'ExportName?': type(ExportNameSchema).and(
    type('unknown').describe('The name of the export associated with the output.'),
  ),
}).describe('The Output data type.')

export type Output = typeof OutputSchema.infer

export const OutputsSchema = type(OutputSchema).array()

export type Outputs = typeof OutputsSchema.infer

export const EnableTerminationProtectionSchema = type('boolean')

export type EnableTerminationProtection = typeof EnableTerminationProtectionSchema.infer

export const StackDriftInformationSchema = type({
  StackDriftStatus: type(StackDriftStatusSchema).and(
    type('unknown').describe(
      "<p>Status of the stack's actual configuration compared to its expected template configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
    ),
  ),
  'LastCheckTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'Most recent time when a drift detection operation was initiated on the stack, or any of its individual resources that support drift detection.',
    ),
  ),
}).describe(
  "Contains information about whether the stack's actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted.",
)

export type StackDriftInformation = typeof StackDriftInformationSchema.infer

export const RetainExceptOnCreateSchema = type('boolean')

export type RetainExceptOnCreate = typeof RetainExceptOnCreateSchema.infer

export const StackSchema = type({
  'StackId?': type(StackIdSchema).and(type('unknown').describe('Unique identifier of the stack.')),
  StackName: type(StackNameSchema).and(
    type('unknown').describe('The name associated with the stack.'),
  ),
  'ChangeSetId?': type(ChangeSetIdSchema).and(
    type('unknown').describe('The unique ID of the change set.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A user-defined description associated with the stack.'),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe('A list of <code>Parameter</code> structures.'),
  ),
  CreationTime: type(CreationTimeSchema).and(
    type('unknown').describe('The time at which the stack was created.'),
  ),
  'DeletionTime?': type(DeletionTimeSchema).and(
    type('unknown').describe('The time the stack was deleted.'),
  ),
  'LastUpdatedTime?': type(LastUpdatedTimeSchema).and(
    type('unknown').describe(
      'The time the stack was last updated. This field will only be returned if the stack has been updated at least once.',
    ),
  ),
  'RollbackConfiguration?': type(RollbackConfigurationSchema).and(
    type('unknown').describe(
      'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
    ),
  ),
  StackStatus: type(StackStatusSchema).and(
    type('unknown').describe('Current status of the stack.'),
  ),
  'StackStatusReason?': type(StackStatusReasonSchema).and(
    type('unknown').describe('Success/failure message associated with the stack status.'),
  ),
  'DisableRollback?': type(DisableRollbackSchema).and(
    type('unknown').describe(
      '<p>Boolean to enable or disable rollback on stack creation failures:</p> <ul> <li> <p> <code>true</code>: disable rollback.</p> </li> <li> <p> <code>false</code>: enable rollback.</p> </li> </ul>',
    ),
  ),
  'NotificationARNs?': type(NotificationARNsSchema).and(
    type('unknown').describe(
      'Amazon SNS topic Amazon Resource Names (ARNs) to which stack related events are published.',
    ),
  ),
  'TimeoutInMinutes?': type(TimeoutMinutesSchema).and(
    type('unknown').describe('The amount of time within which stack creation should complete.'),
  ),
  'Capabilities?': type(CapabilitiesSchema).and(
    type('unknown').describe('The capabilities allowed in the stack.'),
  ),
  'Outputs?': type(OutputsSchema).and(type('unknown').describe('A list of output structures.')),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that's associated with the stack. During a stack operation, CloudFormation uses this role's credentials to make calls on your behalf.",
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <code>Tag</code>s that specify information about the stack.',
    ),
  ),
  'EnableTerminationProtection?': type(EnableTerminationProtectionSchema).and(
    type('unknown').describe(
      '<p>Whether termination protection is enabled for the stack.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'ParentId?': type(StackIdSchema).and(
    type('unknown').describe(
      '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the direct parent of this stack. For the first level of nested stacks, the root stack is also the parent stack.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'RootId?': type(StackIdSchema).and(
    type('unknown').describe(
      '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the top-level stack to which the nested stack ultimately belongs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'DriftInformation?': type(StackDriftInformationSchema).and(
    type('unknown').describe(
      'Information about whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
    ),
  ),
  'RetainExceptOnCreate?': type(RetainExceptOnCreateSchema).and(
    type('unknown').describe(
      'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
    ),
  ),
}).describe('The Stack data type.')

export type Stack = typeof StackSchema.infer

export const StacksSchema = type(StackSchema).array()

export type Stacks = typeof StacksSchema.infer

export const DescribeStacksOutputSchema = type({
  'Stacks?': type(StacksSchema).and(type('unknown').describe('A list of stack structures.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the output exceeds 1 MB in size, a string that identifies the next page of stacks. If no additional page exists, this value is null.',
    ),
  ),
}).describe('The output for a <a>DescribeStacks</a> action.')

export type DescribeStacksOutput = typeof DescribeStacksOutputSchema.infer

export const RegistryTypeSchema = type("'RESOURCE' | 'MODULE' | 'HOOK'")

export type RegistryType = typeof RegistryTypeSchema.infer

export const TypeVersionIdSchema = type('string')
  .and(/[A-Za-z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TypeVersionId = typeof TypeVersionIdSchema.infer

export const IsDefaultVersionSchema = type('boolean')

export type IsDefaultVersion = typeof IsDefaultVersionSchema.infer

export const TypeTestsStatusSchema = type("'PASSED' | 'FAILED' | 'IN_PROGRESS' | 'NOT_TESTED'")

export type TypeTestsStatus = typeof TypeTestsStatusSchema.infer

export const TypeTestsStatusDescriptionSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TypeTestsStatusDescription = typeof TypeTestsStatusDescriptionSchema.infer

export const TypeSchemaSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16777216 || ctx.mustBe('at most 16777216 characters'))

export type TypeSchema = typeof TypeSchemaSchema.infer

export const ProvisioningTypeSchema = type("'NON_PROVISIONABLE' | 'IMMUTABLE' | 'FULLY_MUTABLE'")

export type ProvisioningType = typeof ProvisioningTypeSchema.infer

export const DeprecatedStatusSchema = type("'LIVE' | 'DEPRECATED'")

export type DeprecatedStatus = typeof DeprecatedStatusSchema.infer

export const LoggingConfigSchema = type({
  LogRoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
    ),
  ),
  LogGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe(
      "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
    ),
  ),
}).describe('Contains logging configuration information for an extension.')

export type LoggingConfig = typeof LoggingConfigSchema.infer

export const SupportedMajorVersionSchema = type('number.integer >= 1 & number.integer <= 65535')

export type SupportedMajorVersion = typeof SupportedMajorVersionSchema.infer

export const SupportedMajorVersionsSchema = type(SupportedMajorVersionSchema).array()

export type SupportedMajorVersions = typeof SupportedMajorVersionsSchema.infer

export const RequiredActivatedTypeSchema = type({
  'TypeNameAlias?': type(TypeNameSchema).and(
    type('unknown').describe(
      'An alias assigned to the public extension, in this account and Region. If you specify an alias for the extension, CloudFormation treats the alias as the extension type name within this account and Region. You must use the alias to refer to the extension in your templates, API calls, and CloudFormation console.',
    ),
  ),
  'OriginalTypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'PublisherId?': type(PublisherIdSchema).and(
    type('unknown').describe('The publisher ID of the extension publisher.'),
  ),
  'SupportedMajorVersions?': type(SupportedMajorVersionsSchema).and(
    type('unknown').describe(
      'A list of the major versions of the extension type that the macro supports.',
    ),
  ),
}).describe(
  '<p>For extensions that are modules, a public third-party extension that must be activated in your account in order for the module itself to be activated.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html#module-enabling">Activating public modules for use in your account</a> in the <i>CloudFormation User Guide</i>.</p>',
)

export type RequiredActivatedType = typeof RequiredActivatedTypeSchema.infer

export const RequiredActivatedTypesSchema = type(RequiredActivatedTypeSchema).array()

export type RequiredActivatedTypes = typeof RequiredActivatedTypesSchema.infer

export const VisibilitySchema = type("'PUBLIC' | 'PRIVATE'")

export type Visibility = typeof VisibilitySchema.infer

export const OptionalSecureUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
)

export type OptionalSecureUrl = typeof OptionalSecureUrlSchema.infer

export const ConfigurationSchemaSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 60000 || ctx.mustBe('at most 60000 characters'))

export type ConfigurationSchema = typeof ConfigurationSchemaSchema.infer

export const PublicVersionNumberSchema = type('string')
  .and(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))

export type PublicVersionNumber = typeof PublicVersionNumberSchema.infer

export const IsActivatedSchema = type('boolean')

export type IsActivated = typeof IsActivatedSchema.infer

export const AutoUpdateSchema = type('boolean')

export type AutoUpdate = typeof AutoUpdateSchema.infer

export const DescribeTypeOutputSchema = type({
  'Arn?': type(TypeArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the extension.'),
  ),
  'Type?': type(RegistryTypeSchema).and(type('unknown').describe('The kind of extension.')),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension.</p> <p>If the extension is a public third-party type you have activated with a type name alias, CloudFormation returns the type name alias. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p>',
    ),
  ),
  'DefaultVersionId?': type(TypeVersionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the default version of the extension. The default version is used when the extension version isn\'t specified.</p> <p>This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon Web Services and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>To set the default version of an extension, use <a>SetTypeDefaultVersion</a>.</p>',
    ),
  ),
  'IsDefaultVersion?': type(IsDefaultVersionSchema).and(
    type('unknown').describe(
      '<p>Whether the specified extension version is set as the default version.</p> <p>This applies only to private extensions you have registered in your account, and extensions published by Amazon Web Services. For public third-party extensions, whether they are activated in your account, CloudFormation returns <code>null</code>.</p>',
    ),
  ),
  'TypeTestsStatus?': type(TypeTestsStatusSchema).and(
    type('unknown').describe(
      '<p>The contract test status of the registered extension version. To return the extension test status of a specific extension version, you must specify <code>VersionId</code>.</p> <p>This applies only to registered private extension versions. CloudFormation doesn\'t return this information for public extensions, whether they are activated in your account.</p> <ul> <li> <p> <code>PASSED</code>: The extension has passed all its contract tests.</p> <p>An extension must have a test status of <code>PASSED</code> before it can be published. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-publish.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation Command Line Interface User Guide</i>.</p> </li> <li> <p> <code>FAILED</code>: The extension has failed one or more contract tests.</p> </li> <li> <p> <code>IN_PROGRESS</code>: Contract tests are currently being performed on the extension.</p> </li> <li> <p> <code>NOT_TESTED</code>: Contract tests haven\'t been performed on the extension.</p> </li> </ul>',
    ),
  ),
  'TypeTestsStatusDescription?': type(TypeTestsStatusDescriptionSchema).and(
    type('unknown').describe(
      "<p>The description of the test status. To return the extension test status of a specific extension version, you must specify <code>VersionId</code>.</p> <p>This applies only to registered private extension versions. CloudFormation doesn't return this information for public extensions, whether they are activated in your account.</p>",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the extension.'),
  ),
  'Schema?': type(TypeSchemaSchema).and(
    type('unknown').describe(
      '<p>The schema that defines the extension.</p> <p>For more information about extension schemas, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-schema.html">Resource Provider Schema</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
    ),
  ),
  'ProvisioningType?': type(ProvisioningTypeSchema).and(
    type('unknown').describe(
      "<p>For resource type extensions, the provisioning behavior of the resource type. CloudFormation determines the provisioning type during registration, based on the types of handlers in the schema handler package submitted.</p> <p>Valid values include:</p> <ul> <li> <p> <code>FULLY_MUTABLE</code>: The resource type includes an update handler to process updates to the type during stack update operations.</p> </li> <li> <p> <code>IMMUTABLE</code>: The resource type doesn't include an update handler, so the type can't be updated and must instead be replaced during stack update operations.</p> </li> <li> <p> <code>NON_PROVISIONABLE</code>: The resource type doesn't include all the following handlers, and therefore can't actually be provisioned.</p> <ul> <li> <p>create</p> </li> <li> <p>read</p> </li> <li> <p>delete</p> </li> </ul> </li> </ul>",
    ),
  ),
  'DeprecatedStatus?': type(DeprecatedStatusSchema).and(
    type('unknown').describe(
      '<p>The deprecation status of the extension version.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension is activated or registered and can be used in CloudFormation operations, dependent on its provisioning behavior and visibility scope.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension has been deactivated or deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul> <p>For public third-party extensions, CloudFormation returns <code>null</code>.</p>',
    ),
  ),
  'LoggingConfig?': type(LoggingConfigSchema).and(
    type('unknown').describe(
      'Contains logging configuration information for private extensions. This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon Web Services and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.',
    ),
  ),
  'RequiredActivatedTypes?': type(RequiredActivatedTypesSchema).and(
    type('unknown').describe(
      'For extensions that are modules, the public third-party extensions that must be activated in your account in order for the module itself to be activated.',
    ),
  ),
  'ExecutionRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM execution role used to register the extension. This applies only to private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>If the registered extension calls any Amazon Web Services APIs, you must create an <i> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM execution role</a> </i> that includes the necessary permissions to call those Amazon Web Services APIs, and provision that execution role in your account. CloudFormation then assumes that execution role to provide your extension with the appropriate credentials.</p>',
    ),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      '<p>The scope at which the extension is visible and usable in CloudFormation operations.</p> <p>Valid values include:</p> <ul> <li> <p> <code>PRIVATE</code>: The extension is only visible and usable within the account in which it is registered. CloudFormation marks any extensions you register as <code>PRIVATE</code>.</p> </li> <li> <p> <code>PUBLIC</code>: The extension is publicly visible and usable within any Amazon Web Services account.</p> </li> </ul>',
    ),
  ),
  'SourceUrl?': type(OptionalSecureUrlSchema).and(
    type('unknown').describe('The URL of the source code for the extension.'),
  ),
  'DocumentationUrl?': type(OptionalSecureUrlSchema).and(
    type('unknown').describe(
      'The URL of a page providing detailed documentation for this extension.',
    ),
  ),
  'LastUpdated?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>When the specified extension version was registered. This applies only to:</p> <ul> <li> <p>Private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> </li> <li> <p>Public extensions you have activated in your account with auto-update specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p> </li> </ul>',
    ),
  ),
  'TimeCreated?': type(TimestampSchema).and(
    type('unknown').describe(
      'When the specified private extension version was registered or activated in your account.',
    ),
  ),
  'ConfigurationSchema?': type(ConfigurationSchemaSchema).and(
    type('unknown').describe(
      '<p>A JSON string that represent the current configuration data for the extension in this account and Region.</p> <p>To set the configuration data for an extension, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'PublisherId?': type(PublisherIdSchema).and(
    type('unknown').describe(
      '<p>The publisher ID of the extension publisher.</p> <p>This applies only to public third-party extensions. For private registered extensions, and extensions provided by Amazon Web Services, CloudFormation returns <code>null</code>.</p>',
    ),
  ),
  'OriginalTypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>For public extensions that have been activated for this account and Region, the type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'OriginalTypeArn?': type(TypeArnSchema).and(
    type('unknown').describe(
      'For public extensions that have been activated for this account and Region, the Amazon Resource Name (ARN) of the public extension.',
    ),
  ),
  'PublicVersionNumber?': type(PublicVersionNumberSchema).and(
    type('unknown').describe(
      '<p>The version number of a public third-party extension.</p> <p>This applies only if you specify a public extension you have activated in your account, or specify a public extension without specifying a version. For all other extensions, CloudFormation returns <code>null</code>.</p>',
    ),
  ),
  'LatestPublicVersion?': type(PublicVersionNumberSchema).and(
    type('unknown').describe(
      "<p>The latest version of a public extension <i>that is available</i> for use.</p> <p>This only applies if you specify a public extension, and you don't specify a version. For all other requests, CloudFormation returns <code>null</code>.</p>",
    ),
  ),
  'IsActivated?': type(IsActivatedSchema).and(
    type('unknown').describe(
      '<p>Whether the extension is activated in the account and Region.</p> <p>This only applies to public third-party extensions. For all other extensions, CloudFormation returns <code>null</code>.</p>',
    ),
  ),
  'AutoUpdate?': type(AutoUpdateSchema).and(
    type('unknown').describe(
      'Whether CloudFormation automatically updates the extension in this account and Region when a new <i>minor</i> version is published by the extension publisher. Major versions released by the publisher must be manually updated. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable">Activating public extensions for use in your account</a> in the <i>CloudFormation User Guide</i>.',
    ),
  ),
})

export type DescribeTypeOutput = typeof DescribeTypeOutputSchema.infer

export const RegistrationStatusSchema = type("'COMPLETE' | 'IN_PROGRESS' | 'FAILED'")

export type RegistrationStatus = typeof RegistrationStatusSchema.infer

export const DescribeTypeRegistrationOutputSchema = type({
  'ProgressStatus?': type(RegistrationStatusSchema).and(
    type('unknown').describe('The current status of the extension registration request.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the extension registration request.'),
  ),
  'TypeArn?': type(TypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the extension being registered.</p> <p>For registration requests with a <code>ProgressStatus</code> of other than <code>COMPLETE</code>, this will be <code>null</code>.</p>',
    ),
  ),
  'TypeVersionArn?': type(TypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of this specific version of the extension being registered.</p> <p>For registration requests with a <code>ProgressStatus</code> of other than <code>COMPLETE</code>, this will be <code>null</code>.</p>',
    ),
  ),
})

export type DescribeTypeRegistrationOutput = typeof DescribeTypeRegistrationOutputSchema.infer

export const DetectStackDriftOutputSchema = type({
  StackDriftDetectionId: type(StackDriftDetectionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of drift results CloudFormation retains for any given stack, and for how long, may vary.</p>',
    ),
  ),
})

export type DetectStackDriftOutput = typeof DetectStackDriftOutputSchema.infer

export const DetectStackResourceDriftOutputSchema = type({
  StackResourceDrift: type(StackResourceDriftSchema).and(
    type('unknown').describe(
      "Information about whether the resource's actual configuration has drifted from its expected template configuration, including actual and expected property values and any differences detected.",
    ),
  ),
})

export type DetectStackResourceDriftOutput = typeof DetectStackResourceDriftOutputSchema.infer

export const DetectStackSetDriftOutputSchema = type({
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>The ID of the drift detection stack set operation.</p> <p>You can use this operation ID with <a>DescribeStackSetOperation</a> to monitor the progress of the drift detection operation.</p>',
    ),
  ),
})

export type DetectStackSetDriftOutput = typeof DetectStackSetDriftOutputSchema.infer

export const UrlSchema = type('string')

export type Url = typeof UrlSchema.infer

export const EstimateTemplateCostOutputSchema = type({
  'Url?': type(UrlSchema).and(
    type('unknown').describe(
      'An Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
    ),
  ),
}).describe('The output for a <a>EstimateTemplateCost</a> action.')

export type EstimateTemplateCostOutput = typeof EstimateTemplateCostOutputSchema.infer

export const ExecuteChangeSetOutputSchema = type({}).describe(
  'The output for the <a>ExecuteChangeSet</a> action.',
)

export type ExecuteChangeSetOutput = typeof ExecuteChangeSetOutputSchema.infer

export const StackPolicyBodySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type StackPolicyBody = typeof StackPolicyBodySchema.infer

export const GetStackPolicyOutputSchema = type({
  'StackPolicyBody?': type(StackPolicyBodySchema).and(
    type('unknown').describe(
      'Structure containing the stack policy body. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent Updates to Stack Resources</a> in the CloudFormation User Guide.)',
    ),
  ),
}).describe('The output for the <a>GetStackPolicy</a> action.')

export type GetStackPolicyOutput = typeof GetStackPolicyOutputSchema.infer

export const TemplateStageSchema = type("'Original' | 'Processed'")

export type TemplateStage = typeof TemplateStageSchema.infer

export const StageListSchema = type(TemplateStageSchema).array()

export type StageList = typeof StageListSchema.infer

export const GetTemplateOutputSchema = type({
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      '<p>Structure containing the template body. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>CloudFormation returns the same template that was used when the stack was created.</p>',
    ),
  ),
  'StagesAvailable?': type(StageListSchema).and(
    type('unknown').describe(
      'The stage of the template that you can retrieve. For stacks, the <code>Original</code> and <code>Processed</code> templates are always available. For change sets, the <code>Original</code> template is always available. After CloudFormation finishes creating the change set, the <code>Processed</code> template becomes available.',
    ),
  ),
}).describe('The output for <a>GetTemplate</a> action.')

export type GetTemplateOutput = typeof GetTemplateOutputSchema.infer

export const ParameterTypeSchema = type('string')

export type ParameterType = typeof ParameterTypeSchema.infer

export const NoEchoSchema = type('boolean')

export type NoEcho = typeof NoEchoSchema.infer

export const AllowedValueSchema = type('string')

export type AllowedValue = typeof AllowedValueSchema.infer

export const AllowedValuesSchema = type(AllowedValueSchema).array()

export type AllowedValues = typeof AllowedValuesSchema.infer

export const ParameterConstraintsSchema = type({
  'AllowedValues?': type(AllowedValuesSchema).and(
    type('unknown').describe('A list of values that are permitted for a parameter.'),
  ),
}).describe(
  'A set of criteria that CloudFormation uses to validate parameter values. Although other constraints might be defined in the stack template, CloudFormation returns only the <code>AllowedValues</code> property.',
)

export type ParameterConstraints = typeof ParameterConstraintsSchema.infer

export const ParameterDeclarationSchema = type({
  'ParameterKey?': type(ParameterKeySchema).and(
    type('unknown').describe("The name that's associated with the parameter."),
  ),
  'DefaultValue?': type(ParameterValueSchema).and(
    type('unknown').describe('The default value of the parameter.'),
  ),
  'ParameterType?': type(ParameterTypeSchema).and(
    type('unknown').describe('The type of parameter.'),
  ),
  'NoEcho?': type(NoEchoSchema).and(
    type('unknown').describe(
      'Flag that indicates whether the parameter value is shown as plain text in logs and in the Amazon Web Services Management Console.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe("The description that's associate with the parameter."),
  ),
  'ParameterConstraints?': type(ParameterConstraintsSchema).and(
    type('unknown').describe('The criteria that CloudFormation uses to validate parameter values.'),
  ),
}).describe('The ParameterDeclaration data type.')

export type ParameterDeclaration = typeof ParameterDeclarationSchema.infer

export const ParameterDeclarationsSchema = type(ParameterDeclarationSchema).array()

export type ParameterDeclarations = typeof ParameterDeclarationsSchema.infer

export const CapabilitiesReasonSchema = type('string')

export type CapabilitiesReason = typeof CapabilitiesReasonSchema.infer

export const ResourceTypesSchema = type(ResourceTypeSchema).array()

export type ResourceTypes = typeof ResourceTypesSchema.infer

export const VersionSchema = type('string')

export type Version = typeof VersionSchema.infer

export const TransformNameSchema = type('string')

export type TransformName = typeof TransformNameSchema.infer

export const TransformsListSchema = type(TransformNameSchema).array()

export type TransformsList = typeof TransformsListSchema.infer

export const LogicalResourceIdsSchema = type(type(LogicalResourceIdSchema).array()).and(
  type('1 <= unknown[] <= 200'),
)

export type LogicalResourceIds = typeof LogicalResourceIdsSchema.infer

export const ResourceIdentifierPropertyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceIdentifierPropertyKey = typeof ResourceIdentifierPropertyKeySchema.infer

export const ResourceIdentifiersSchema = type(ResourceIdentifierPropertyKeySchema).array()

export type ResourceIdentifiers = typeof ResourceIdentifiersSchema.infer

export const ResourceIdentifierSummarySchema = type({
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The template resource type of the target resources, such as <code>AWS::S3::Bucket</code>.',
    ),
  ),
  'LogicalResourceIds?': type(LogicalResourceIdsSchema).and(
    type('unknown').describe(
      'The logical IDs of the target resources of the specified <code>ResourceType</code>, as defined in the import template.',
    ),
  ),
  'ResourceIdentifiers?': type(ResourceIdentifiersSchema).and(
    type('unknown').describe(
      'The resource properties you can provide during the import to identify your target resources. For example, <code>BucketName</code> is a possible identifier property for <code>AWS::S3::Bucket</code> resources.',
    ),
  ),
}).describe(
  'Describes the target resources of a specific type in your import template (for example, all <code>AWS::S3::Bucket</code> resources) and the properties you can provide during the import to identify resources of that type.',
)

export type ResourceIdentifierSummary = typeof ResourceIdentifierSummarySchema.infer

export const ResourceIdentifierSummariesSchema = type(ResourceIdentifierSummarySchema).array()

export type ResourceIdentifierSummaries = typeof ResourceIdentifierSummariesSchema.infer

export const WarningsSchema = type({
  'UnrecognizedResourceTypes?': type(ResourceTypesSchema).and(
    type('unknown').describe(
      'A list of all of the unrecognized resource types. This is only returned if the <code>TemplateSummaryConfig</code> parameter has the <code>TreatUnrecognizedResourceTypesAsWarning</code> configuration set to <code>True</code>.',
    ),
  ),
}).describe('Contains any warnings returned by the <code>GetTemplateSummary</code> API action.')

export type Warnings = typeof WarningsSchema.infer

export const GetTemplateSummaryOutputSchema = type({
  'Parameters?': type(ParameterDeclarationsSchema).and(
    type('unknown').describe(
      'A list of parameter declarations that describe various properties for each parameter.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      "The value that's defined in the <code>Description</code> property of the template.",
    ),
  ),
  'Capabilities?': type(CapabilitiesSchema).and(
    type('unknown').describe(
      '<p>The capabilities found within the template. If your template contains IAM resources, you must specify the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> value for this parameter when you use the <a>CreateStack</a> or <a>UpdateStack</a> actions with your template; otherwise, those actions return an <code>InsufficientCapabilities</code> error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p>',
    ),
  ),
  'CapabilitiesReason?': type(CapabilitiesReasonSchema).and(
    type('unknown').describe(
      'The list of resources that generated the values in the <code>Capabilities</code> response element.',
    ),
  ),
  'ResourceTypes?': type(ResourceTypesSchema).and(
    type('unknown').describe(
      'A list of all the template resource types that are defined in the template, such as <code>AWS::EC2::Instance</code>, <code>AWS::Dynamo::Table</code>, and <code>Custom::MyCustomInstance</code>.',
    ),
  ),
  'Version?': type(VersionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services template format version, which identifies the capabilities of the template.',
    ),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe(
      "The value that's defined for the <code>Metadata</code> property of the template.",
    ),
  ),
  'DeclaredTransforms?': type(TransformsListSchema).and(
    type('unknown').describe('A list of the transforms that are declared in the template.'),
  ),
  'ResourceIdentifierSummaries?': type(ResourceIdentifierSummariesSchema).and(
    type('unknown').describe(
      'A list of resource identifier summaries that describe the target resources of an import operation and the properties you can provide during the import to identify the target resources. For example, <code>BucketName</code> is a possible identifier property for an <code>AWS::S3::Bucket</code> resource.',
    ),
  ),
  'Warnings?': type(WarningsSchema).and(
    type('unknown').describe('An object containing any warnings returned.'),
  ),
}).describe('The output for the <a>GetTemplateSummary</a> action.')

export type GetTemplateSummaryOutput = typeof GetTemplateSummaryOutputSchema.infer

export const TreatUnrecognizedResourceTypesAsWarningsSchema = type('boolean')

export type TreatUnrecognizedResourceTypesAsWarnings =
  typeof TreatUnrecognizedResourceTypesAsWarningsSchema.infer

export const ImportStacksToStackSetOutputSchema = type({
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The unique identifier for the stack set operation.'),
  ),
})

export type ImportStacksToStackSetOutput = typeof ImportStacksToStackSetOutputSchema.infer

export const StackNotFoundExceptionSchema = type('unknown')

export type StackNotFoundException = typeof StackNotFoundExceptionSchema.infer

export const ChangeSetSummarySchema = type({
  'StackId?': type(StackIdSchema).and(
    type('unknown').describe('The ID of the stack with which the change set is associated.'),
  ),
  'StackName?': type(StackNameSchema).and(
    type('unknown').describe('The name of the stack with which the change set is associated.'),
  ),
  'ChangeSetId?': type(ChangeSetIdSchema).and(
    type('unknown').describe('The ID of the change set.'),
  ),
  'ChangeSetName?': type(ChangeSetNameSchema).and(
    type('unknown').describe('The name of the change set.'),
  ),
  'ExecutionStatus?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      "If the change set execution status is <code>AVAILABLE</code>, you can execute the change set. If you can't execute the change set, the status indicates why. For example, a change set might be in an <code>UNAVAILABLE</code> state because CloudFormation is still creating it or in an <code>OBSOLETE</code> state because the stack was already updated.",
    ),
  ),
  'Status?': type(ChangeSetStatusSchema).and(
    type('unknown').describe(
      'The state of the change set, such as <code>CREATE_IN_PROGRESS</code>, <code>CREATE_COMPLETE</code>, or <code>FAILED</code>.',
    ),
  ),
  'StatusReason?': type(ChangeSetStatusReasonSchema).and(
    type('unknown').describe(
      "A description of the change set's status. For example, if your change set is in the <code>FAILED</code> state, CloudFormation shows the error message.",
    ),
  ),
  'CreationTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The start time when the change set was created, in UTC.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Descriptive information about the change set.'),
  ),
  'IncludeNestedStacks?': type(IncludeNestedStacksSchema).and(
    type('unknown').describe(
      'Specifies the current setting of <code>IncludeNestedStacks</code> for the change set.',
    ),
  ),
  'ParentChangeSetId?': type(ChangeSetIdSchema).and(
    type('unknown').describe('The parent change set ID.'),
  ),
  'RootChangeSetId?': type(ChangeSetIdSchema).and(
    type('unknown').describe('The root change set ID.'),
  ),
}).describe(
  "The <code>ChangeSetSummary</code> structure describes a change set, its status, and the stack with which it's associated.",
)

export type ChangeSetSummary = typeof ChangeSetSummarySchema.infer

export const ChangeSetSummariesSchema = type(ChangeSetSummarySchema).array()

export type ChangeSetSummaries = typeof ChangeSetSummariesSchema.infer

export const ListChangeSetsOutputSchema = type({
  'Summaries?': type(ChangeSetSummariesSchema).and(
    type('unknown').describe(
      'A list of <code>ChangeSetSummary</code> structures that provides the ID and status of each change set for the specified stack.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the output exceeds 1 MB, a string that identifies the next page of change sets. If there is no additional page, this value is <code>null</code>.',
    ),
  ),
}).describe('The output for the <a>ListChangeSets</a> action.')

export type ListChangeSetsOutput = typeof ListChangeSetsOutputSchema.infer

export const ExportValueSchema = type('string')

export type ExportValue = typeof ExportValueSchema.infer

export const ExportSchema = type({
  'ExportingStackId?': type(StackIdSchema).and(
    type('unknown').describe('The stack that contains the exported output name and value.'),
  ),
  'Name?': type(ExportNameSchema).and(
    type('unknown').describe(
      "The name of exported output value. Use this name and the <code>Fn::ImportValue</code> function to import the associated value into other stacks. The name is defined in the <code>Export</code> field in the associated stack's <code>Outputs</code> section.",
    ),
  ),
  'Value?': type(ExportValueSchema).and(
    type('unknown').describe(
      "The value of the exported output, such as a resource physical ID. This value is defined in the <code>Export</code> field in the associated stack's <code>Outputs</code> section.",
    ),
  ),
}).describe('The <code>Export</code> structure describes the exported output values for a stack.')

export type Export = typeof ExportSchema.infer

export const ExportsSchema = type(ExportSchema).array()

export type Exports = typeof ExportsSchema.infer

export const ListExportsOutputSchema = type({
  'Exports?': type(ExportsSchema).and(
    type('unknown').describe('The output for the <a>ListExports</a> action.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the output exceeds 100 exported output values, a string that identifies the next page of exports. If there is no additional page, this value is null.',
    ),
  ),
})

export type ListExportsOutput = typeof ListExportsOutputSchema.infer

export const ImportsSchema = type(StackNameSchema).array()

export type Imports = typeof ImportsSchema.infer

export const ListImportsOutputSchema = type({
  'Imports?': type(ImportsSchema).and(
    type('unknown').describe(
      'A list of stack names that are importing the specified exported output value.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string that identifies the next page of exports. If there is no additional page, this value is null.',
    ),
  ),
})

export type ListImportsOutput = typeof ListImportsOutputSchema.infer

export const StackInstanceResourceDriftsSummarySchema = type({
  StackId: type(StackIdSchema).and(type('unknown').describe('The ID of the stack instance.')),
  LogicalResourceId: type(LogicalResourceIdSchema).and(
    type('unknown').describe('The logical name of the resource specified in the template.'),
  ),
  'PhysicalResourceId?': type(PhysicalResourceIdSchema).and(
    type('unknown').describe(
      'The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.',
    ),
  ),
  'PhysicalResourceIdContext?': type(PhysicalResourceIdContextSchema).and(
    type('unknown').describe(
      "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a unique resource that contains the targeted resource.",
    ),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      'Type of resource. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.',
    ),
  ),
  'PropertyDifferences?': type(PropertyDifferencesSchema).and(
    type('unknown').describe(
      'Status of the actual configuration of the resource compared to its expected configuration. These will be present only for resources whose <code>StackInstanceResourceDriftStatus</code> is <code>MODIFIED</code>. ',
    ),
  ),
  StackResourceDriftStatus: type(StackResourceDriftStatusSchema).and(
    type('unknown').describe(
      "<p>The drift status of the resource in a stack instance.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
    ),
  ),
  Timestamp: type(TimestampSchema).and(
    type('unknown').describe(
      'Time at which the stack instance drift detection operation was initiated.',
    ),
  ),
}).describe(
  'The structure containing summary information about resource drifts for a stack instance.',
)

export type StackInstanceResourceDriftsSummary =
  typeof StackInstanceResourceDriftsSummarySchema.infer

export const StackInstanceResourceDriftsSummariesSchema = type(
  StackInstanceResourceDriftsSummarySchema,
).array()

export type StackInstanceResourceDriftsSummaries =
  typeof StackInstanceResourceDriftsSummariesSchema.infer

export const ListStackInstanceResourceDriftsOutputSchema = type({
  'Summaries?': type(StackInstanceResourceDriftsSummariesSchema).and(
    type('unknown').describe(
      'A list of <code>StackInstanceResourceDriftSummary</code> structures that contain information about the specified stack instances.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
    ),
  ),
})

export type ListStackInstanceResourceDriftsOutput =
  typeof ListStackInstanceResourceDriftsOutputSchema.infer

export const StackInstanceSummarySchema = type({
  'StackSetId?': type(StackSetIdSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack set that the stack instance is associated with.',
    ),
  ),
  'Region?': type(RegionSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services Region that the stack instance is associated with.',
    ),
  ),
  'Account?': type(AccountSchema).and(
    type('unknown').describe(
      '[Self-managed permissions] The name of the Amazon Web Services account that the stack instance is associated with.',
    ),
  ),
  'StackId?': type(StackIdSchema).and(type('unknown').describe('The ID of the stack instance.')),
  'Status?': type(StackInstanceStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the stack instance, in terms of its synchronization with its associated stack set.</p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to <code>true</code>, to delete the stack instance, and then delete the stack manually.</p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because:</p> <ul> <li> <p>The associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation.</p> </li> <li> <p>The stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> </ul> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
    ),
  ),
  'StatusReason?': type(ReasonSchema).and(
    type('unknown').describe(
      'The explanation for the specific status code assigned to this stack instance.',
    ),
  ),
  'StackInstanceStatus?': type(StackInstanceComprehensiveStatusSchema).and(
    type('unknown').describe('The detailed status of the stack instance.'),
  ),
  'OrganizationalUnitId?': type(OrganizationalUnitIdSchema).and(
    type('unknown').describe(
      '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
    ),
  ),
  'DriftStatus?': type(StackDriftStatusSchema).and(
    type('unknown').describe(
      "<p>Status of the stack instance's actual configuration compared to the expected template and parameter configuration of the stack set to which it belongs.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from the expected template and parameter configuration of the stack set to which it belongs. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack instance differs from its expected stack set configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack instance's actual configuration matches its expected stack set configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
    ),
  ),
  'LastDriftCheckTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "Most recent time when CloudFormation performed a drift detection operation on the stack instance. This value will be <code>NULL</code> for any stack instance on which drift detection hasn't yet been performed.",
    ),
  ),
  'LastOperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The last unique ID of a StackSet operation performed on a stack instance.',
    ),
  ),
}).describe('The structure that contains summary information about a stack instance.')

export type StackInstanceSummary = typeof StackInstanceSummarySchema.infer

export const StackInstanceSummariesSchema = type(StackInstanceSummarySchema).array()

export type StackInstanceSummaries = typeof StackInstanceSummariesSchema.infer

export const ListStackInstancesOutputSchema = type({
  'Summaries?': type(StackInstanceSummariesSchema).and(
    type('unknown').describe(
      'A list of <code>StackInstanceSummary</code> structures that contain information about the specified stack instances.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
    ),
  ),
})

export type ListStackInstancesOutput = typeof ListStackInstancesOutputSchema.infer

export const StackInstanceFilterNameSchema = type(
  "'DETAILED_STATUS' | 'LAST_OPERATION_ID' | 'DRIFT_STATUS'",
)

export type StackInstanceFilterName = typeof StackInstanceFilterNameSchema.infer

export const StackInstanceFilterValuesSchema = type('string')
  .and(/^\S{1,128}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StackInstanceFilterValues = typeof StackInstanceFilterValuesSchema.infer

export const StackInstanceFilterSchema = type({
  'Name?': type(StackInstanceFilterNameSchema).and(
    type('unknown').describe('The type of filter to apply.'),
  ),
  'Values?': type(StackInstanceFilterValuesSchema).and(
    type('unknown').describe('The status to filter by.'),
  ),
}).describe('The filter to apply to stack instances')

export type StackInstanceFilter = typeof StackInstanceFilterSchema.infer

export const StackResourceDriftInformationSummarySchema = type({
  StackResourceDriftStatus: type(StackResourceDriftStatusSchema).and(
    type('unknown').describe(
      '<p>Status of the resource\'s actual configuration compared to its expected configuration.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected configuration in that it has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: The resource differs from its expected configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn\'t checked if the resource differs from its expected configuration.</p> <p>Any resources that don\'t currently support drift detection have a status of <code>NOT_CHECKED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>. If you performed an <a>ContinueUpdateRollback</a> operation on a stack, any resources included in <code>ResourcesToSkip</code> will also have a status of <code>NOT_CHECKED</code>. For more information about skipping resources during rollback operations, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html">Continue Rolling Back an Update</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource\'s actual configuration matches its expected configuration.</p> </li> </ul>',
    ),
  ),
  'LastCheckTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'When CloudFormation last checked if the resource had drifted from its expected configuration.',
    ),
  ),
}).describe(
  "Summarizes information about whether the resource's actual configuration differs, or has <i>drifted</i>, from its expected configuration.",
)

export type StackResourceDriftInformationSummary =
  typeof StackResourceDriftInformationSummarySchema.infer

export const StackResourceSummarySchema = type({
  LogicalResourceId: type(LogicalResourceIdSchema).and(
    type('unknown').describe('The logical name of the resource specified in the template.'),
  ),
  'PhysicalResourceId?': type(PhysicalResourceIdSchema).and(
    type('unknown').describe(
      'The name or unique identifier that corresponds to a physical instance ID of the resource.',
    ),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      'Type of resource. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a> in the CloudFormation User Guide.)',
    ),
  ),
  LastUpdatedTimestamp: type(TimestampSchema).and(
    type('unknown').describe('Time the status was updated.'),
  ),
  ResourceStatus: type(ResourceStatusSchema).and(
    type('unknown').describe('Current status of the resource.'),
  ),
  'ResourceStatusReason?': type(ResourceStatusReasonSchema).and(
    type('unknown').describe('Success/failure message associated with the resource.'),
  ),
  'DriftInformation?': type(StackResourceDriftInformationSummarySchema).and(
    type('unknown').describe(
      'Information about whether the resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
    ),
  ),
  'ModuleInfo?': type(ModuleInfoSchema).and(
    type('unknown').describe(
      'Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.',
    ),
  ),
}).describe('Contains high-level information about the specified stack resource.')

export type StackResourceSummary = typeof StackResourceSummarySchema.infer

export const StackResourceSummariesSchema = type(StackResourceSummarySchema).array()

export type StackResourceSummaries = typeof StackResourceSummariesSchema.infer

export const ListStackResourcesOutputSchema = type({
  'StackResourceSummaries?': type(StackResourceSummariesSchema).and(
    type('unknown').describe('A list of <code>StackResourceSummary</code> structures.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the output exceeds 1 MB, a string that identifies the next page of stack resources. If no additional page exists, this value is null.',
    ),
  ),
}).describe('The output for a <a>ListStackResources</a> action.')

export type ListStackResourcesOutput = typeof ListStackResourcesOutputSchema.infer

export const StackSetOperationResultStatusSchema = type(
  "'PENDING' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'",
)

export type StackSetOperationResultStatus = typeof StackSetOperationResultStatusSchema.infer

export const AccountGateStatusSchema = type("'SUCCEEDED' | 'FAILED' | 'SKIPPED'")

export type AccountGateStatus = typeof AccountGateStatusSchema.infer

export const AccountGateStatusReasonSchema = type('string')

export type AccountGateStatusReason = typeof AccountGateStatusReasonSchema.infer

export const AccountGateResultSchema = type({
  'Status?': type(AccountGateStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the account gate function.</p> <ul> <li> <p> <code>SUCCEEDED</code>: The account gate function has determined that the account and Region passes any requirements for a stack set operation to occur. CloudFormation proceeds with the stack operation in that account and Region.</p> </li> <li> <p> <code>FAILED</code>: The account gate function has determined that the account and Region doesn't meet the requirements for a stack set operation to occur. CloudFormation cancels the stack set operation in that account and Region, and sets the stack set operation result status for that account and Region to <code>FAILED</code>.</p> </li> <li> <p> <code>SKIPPED</code>: CloudFormation has skipped calling the account gate function for this account and Region, for one of the following reasons:</p> <ul> <li> <p>An account gate function hasn't been specified for the account and Region. CloudFormation proceeds with the stack set operation in this account and Region.</p> </li> <li> <p>The <code>AWSCloudFormationStackSetExecutionRole</code> of the stack set administration account lacks permissions to invoke the function. CloudFormation proceeds with the stack set operation in this account and Region.</p> </li> <li> <p>Either no action is necessary, or no action is possible, on the stack. CloudFormation skips the stack set operation in this account and Region.</p> </li> </ul> </li> </ul>",
    ),
  ),
  'StatusReason?': type(AccountGateStatusReasonSchema).and(
    type('unknown').describe(
      'The reason for the account gate status assigned to this account and Region for the stack set operation.',
    ),
  ),
}).describe(
  '<p>Structure that contains the results of the account gate function which CloudFormation invokes, if present, before proceeding with a stack set operation in an account and Region.</p> <p>For each account and Region, CloudFormation lets you specify a Lambda function that encapsulates any requirements that must be met before CloudFormation can proceed with a stack set operation in that account and Region. CloudFormation invokes the function each time a stack set operation is requested for that account and Region; if the function returns <code>FAILED</code>, CloudFormation cancels the operation in that account and Region, and sets the stack set operation result status for that account and Region to <code>FAILED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-account-gating.html">Configuring a target account gate</a>.</p>',
)

export type AccountGateResult = typeof AccountGateResultSchema.infer

export const StackSetOperationResultSummarySchema = type({
  'Account?': type(AccountSchema).and(
    type('unknown').describe(
      '[Self-managed permissions] The name of the Amazon Web Services account for this operation result.',
    ),
  ),
  'Region?': type(RegionSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services Region for this operation result.',
    ),
  ),
  'Status?': type(StackSetOperationResultStatusSchema).and(
    type('unknown').describe(
      '<p>The result status of the stack set operation for the given account in the given Region.</p> <ul> <li> <p> <code>CANCELLED</code>: The operation in the specified account and Region has been canceled. This is either because a user has stopped the stack set operation, or because the failure tolerance of the stack set operation has been exceeded.</p> </li> <li> <p> <code>FAILED</code>: The operation in the specified account and Region failed.</p> <p>If the stack set operation fails in enough accounts within a Region, the failure tolerance for the stack set operation as a whole might be exceeded.</p> </li> <li> <p> <code>RUNNING</code>: The operation in the specified account and Region is currently in progress.</p> </li> <li> <p> <code>PENDING</code>: The operation in the specified account and Region has yet to start.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation in the specified account and Region completed successfully.</p> </li> </ul>',
    ),
  ),
  'StatusReason?': type(ReasonSchema).and(
    type('unknown').describe('The reason for the assigned result status.'),
  ),
  'AccountGateResult?': type(AccountGateResultSchema).and(
    type('unknown').describe(
      'The results of the account gate function CloudFormation invokes, if present, before proceeding with stack set operations in an account.',
    ),
  ),
  'OrganizationalUnitId?': type(OrganizationalUnitIdSchema).and(
    type('unknown').describe(
      '[Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you specified for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeploymentTargets.html">DeploymentTargets</a>.',
    ),
  ),
}).describe(
  "The structure that contains information about a specified operation's results for a given account in a given Region.",
)

export type StackSetOperationResultSummary = typeof StackSetOperationResultSummarySchema.infer

export const StackSetOperationResultSummariesSchema = type(
  StackSetOperationResultSummarySchema,
).array()

export type StackSetOperationResultSummaries = typeof StackSetOperationResultSummariesSchema.infer

export const ListStackSetOperationResultsOutputSchema = type({
  'Summaries?': type(StackSetOperationResultSummariesSchema).and(
    type('unknown').describe(
      'A list of <code>StackSetOperationResultSummary</code> structures that contain information about the specified operation results, for accounts and Amazon Web Services Regions that are included in the operation.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the request doesn't return all results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, <code>NextToken</code> is set to <code>null</code>.",
    ),
  ),
})

export type ListStackSetOperationResultsOutput =
  typeof ListStackSetOperationResultsOutputSchema.infer

export const OperationResultFilterNameSchema = type("'OPERATION_RESULT_STATUS'")

export type OperationResultFilterName = typeof OperationResultFilterNameSchema.infer

export const OperationResultFilterValuesSchema = type('string')
  .and(/^\S{6,9}$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))

export type OperationResultFilterValues = typeof OperationResultFilterValuesSchema.infer

export const OperationResultFilterSchema = type({
  'Name?': type(OperationResultFilterNameSchema).and(
    type('unknown').describe('The type of filter to apply.'),
  ),
  'Values?': type(OperationResultFilterValuesSchema).and(
    type('unknown').describe('The value to filter by.'),
  ),
}).describe('The status that operation results are filtered by.')

export type OperationResultFilter = typeof OperationResultFilterSchema.infer

export const StackSetOperationSummarySchema = type({
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The unique ID of the stack set operation.'),
  ),
  'Action?': type(StackSetOperationActionSchema).and(
    type('unknown').describe(
      'The type of operation: <code>CREATE</code>, <code>UPDATE</code>, or <code>DELETE</code>. Create and delete operations affect only the specified stack instances that are associated with the specified stack set. Update operations affect both the stack set itself and <i>all</i> associated stack set instances.',
    ),
  ),
  'Status?': type(StackSetOperationStatusSchema).and(
    type('unknown').describe(
      '<p>The overall status of the operation.</p> <ul> <li> <p> <code>FAILED</code>: The operation exceeded the specified failure tolerance. The failure tolerance value that you\'ve set for an operation is applied for each Region during stack create and update operations. If the number of failed stacks within a Region exceeds the failure tolerance, the status of the operation in the Region is set to <code>FAILED</code>. This in turn sets the status of the operation as a whole to <code>FAILED</code>, and CloudFormation cancels the operation in any remaining Regions.</p> </li> <li> <p> <code>QUEUED</code>: [Service-managed permissions] For automatic deployments that require a sequence of operations, the operation is queued to be performed. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-status-codes">stack set operation status codes</a> in the CloudFormation User Guide.</p> </li> <li> <p> <code>RUNNING</code>: The operation is currently being performed.</p> </li> <li> <p> <code>STOPPED</code>: The user has canceled the operation.</p> </li> <li> <p> <code>STOPPING</code>: The operation is in the process of stopping, at user request.</p> </li> <li> <p> <code>SUCCEEDED</code>: The operation completed creating or updating all the specified stacks without exceeding the failure tolerance for the operation.</p> </li> </ul>',
    ),
  ),
  'CreationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the operation was initiated. Note that the creation times for the stack set operation might differ from the creation time of the individual stacks themselves. This is because CloudFormation needs to perform preparatory work for the operation, such as dispatching the work to the requested Regions, before actually creating the first stacks.',
    ),
  ),
  'EndTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time at which the stack set operation ended, across all accounts and Regions specified. Note that this doesn't necessarily mean that the stack set operation was successful, or even attempted, in each account or Region.",
    ),
  ),
  'StatusReason?': type(StackSetOperationStatusReasonSchema).and(
    type('unknown').describe('The status of the operation in details.'),
  ),
  'StatusDetails?': type(StackSetOperationStatusDetailsSchema).and(
    type('unknown').describe('Detailed information about the stack set operation.'),
  ),
  'OperationPreferences?': type(StackSetOperationPreferencesSchema).and(
    type('unknown').describe(
      '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
    ),
  ),
}).describe('The structures that contain summary information about the specified operation.')

export type StackSetOperationSummary = typeof StackSetOperationSummarySchema.infer

export const StackSetOperationSummariesSchema = type(StackSetOperationSummarySchema).array()

export type StackSetOperationSummaries = typeof StackSetOperationSummariesSchema.infer

export const ListStackSetOperationsOutputSchema = type({
  'Summaries?': type(StackSetOperationSummariesSchema).and(
    type('unknown').describe(
      'A list of <code>StackSetOperationSummary</code> structures that contain summary information about operations for the specified stack set.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the request doesn't return all results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, <code>NextToken</code> is set to <code>null</code>.",
    ),
  ),
})

export type ListStackSetOperationsOutput = typeof ListStackSetOperationsOutputSchema.infer

export const StackSetSummarySchema = type({
  'StackSetName?': type(StackSetNameSchema).and(
    type('unknown').describe('The name of the stack set.'),
  ),
  'StackSetId?': type(StackSetIdSchema).and(type('unknown').describe('The ID of the stack set.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the stack set that you specify when the stack set is created or updated.',
    ),
  ),
  'Status?': type(StackSetStatusSchema).and(
    type('unknown').describe('The status of the stack set.'),
  ),
  'AutoDeployment?': type(AutoDeploymentSchema).and(
    type('unknown').describe(
      '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organizational unit (OU).',
    ),
  ),
  'PermissionModel?': type(PermissionModelsSchema).and(
    type('unknown').describe(
      '<p>Describes how the IAM roles required for stack set operations are created.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
    ),
  ),
  'DriftStatus?': type(StackDriftStatusSchema).and(
    type('unknown').describe(
      "<p>Status of the stack set's actual configuration compared to its expected template and parameter configuration. A stack set is considered to have drifted if one or more of its stack instances have drifted from their expected template and parameter configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: One or more of the stack instances belonging to the stack set stack differs from the expected template and parameter configuration. A stack instance is considered to have drifted if one or more of the resources in the associated stack have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked the stack set for drift.</p> </li> <li> <p> <code>IN_SYNC</code>: All the stack instances belonging to the stack set stack match from the expected template and parameter configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
    ),
  ),
  'LastDriftCheckTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "Most recent time when CloudFormation performed a drift detection operation on the stack set. This value will be <code>NULL</code> for any stack set on which drift detection hasn't yet been performed.",
    ),
  ),
  'ManagedExecution?': type(ManagedExecutionSchema).and(
    type('unknown').describe(
      'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
    ),
  ),
}).describe('The structures that contain summary information about the specified stack set.')

export type StackSetSummary = typeof StackSetSummarySchema.infer

export const StackSetSummariesSchema = type(StackSetSummarySchema).array()

export type StackSetSummaries = typeof StackSetSummariesSchema.infer

export const ListStackSetsOutputSchema = type({
  'Summaries?': type(StackSetSummariesSchema).and(
    type('unknown').describe(
      "A list of <code>StackSetSummary</code> structures that contain information about the user's stack sets.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the request doesn't return all of the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
    ),
  ),
})

export type ListStackSetsOutput = typeof ListStackSetsOutputSchema.infer

export const TemplateDescriptionSchema = type('string')

export type TemplateDescription = typeof TemplateDescriptionSchema.infer

export const StackDriftInformationSummarySchema = type({
  StackDriftStatus: type(StackDriftStatusSchema).and(
    type('unknown').describe(
      "<p>Status of the stack's actual configuration compared to its expected template configuration.</p> <ul> <li> <p> <code>DRIFTED</code>: The stack differs from its expected template configuration. A stack is considered to have drifted if one or more of its resources have drifted.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation hasn't checked if the stack differs from its expected template configuration.</p> </li> <li> <p> <code>IN_SYNC</code>: The stack's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>UNKNOWN</code>: This value is reserved for future use.</p> </li> </ul>",
    ),
  ),
  'LastCheckTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'Most recent time when a drift detection operation was initiated on the stack, or any of its individual resources that support drift detection.',
    ),
  ),
}).describe(
  "Contains information about whether the stack's actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted.",
)

export type StackDriftInformationSummary = typeof StackDriftInformationSummarySchema.infer

export const StackSummarySchema = type({
  'StackId?': type(StackIdSchema).and(type('unknown').describe('Unique stack identifier.')),
  StackName: type(StackNameSchema).and(
    type('unknown').describe('The name associated with the stack.'),
  ),
  'TemplateDescription?': type(TemplateDescriptionSchema).and(
    type('unknown').describe('The template description of the template used to create the stack.'),
  ),
  CreationTime: type(CreationTimeSchema).and(
    type('unknown').describe('The time the stack was created.'),
  ),
  'LastUpdatedTime?': type(LastUpdatedTimeSchema).and(
    type('unknown').describe(
      'The time the stack was last updated. This field will only be returned if the stack has been updated at least once.',
    ),
  ),
  'DeletionTime?': type(DeletionTimeSchema).and(
    type('unknown').describe('The time the stack was deleted.'),
  ),
  StackStatus: type(StackStatusSchema).and(
    type('unknown').describe('The current status of the stack.'),
  ),
  'StackStatusReason?': type(StackStatusReasonSchema).and(
    type('unknown').describe('Success/Failure message associated with the stack status.'),
  ),
  'ParentId?': type(StackIdSchema).and(
    type('unknown').describe(
      '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the direct parent of this stack. For the first level of nested stacks, the root stack is also the parent stack.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'RootId?': type(StackIdSchema).and(
    type('unknown').describe(
      '<p>For nested stacks--stacks created as resources for another stack--the stack ID of the top-level stack to which the nested stack ultimately belongs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">Working with Nested Stacks</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'DriftInformation?': type(StackDriftInformationSummarySchema).and(
    type('unknown').describe(
      'Summarizes information about whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
    ),
  ),
}).describe('The StackSummary Data Type')

export type StackSummary = typeof StackSummarySchema.infer

export const StackSummariesSchema = type(StackSummarySchema).array()

export type StackSummaries = typeof StackSummariesSchema.infer

export const ListStacksOutputSchema = type({
  'StackSummaries?': type(StackSummariesSchema).and(
    type('unknown').describe(
      'A list of <code>StackSummary</code> structures containing information about the specified stacks.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the output exceeds 1 MB in size, a string that identifies the next page of stacks. If no additional page exists, this value is null.',
    ),
  ),
}).describe('The output for <a>ListStacks</a> action.')

export type ListStacksOutput = typeof ListStacksOutputSchema.infer

export const RegistrationTokenSchema = type('string')
  .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RegistrationToken = typeof RegistrationTokenSchema.infer

export const RegistrationTokenListSchema = type(RegistrationTokenSchema).array()

export type RegistrationTokenList = typeof RegistrationTokenListSchema.infer

export const ListTypeRegistrationsOutputSchema = type({
  'RegistrationTokenList?': type(RegistrationTokenListSchema).and(
    type('unknown').describe(
      '<p>A list of extension registration tokens.</p> <p>Use <a>DescribeTypeRegistration</a> to return detailed information about a type registration request.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
    ),
  ),
})

export type ListTypeRegistrationsOutput = typeof ListTypeRegistrationsOutputSchema.infer

export const TypeVersionSummarySchema = type({
  'Type?': type(RegistryTypeSchema).and(type('unknown').describe('The kind of extension.')),
  'TypeName?': type(TypeNameSchema).and(type('unknown').describe('The name of the extension.')),
  'VersionId?': type(TypeVersionIdSchema).and(
    type('unknown').describe(
      "The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it's registered.",
    ),
  ),
  'IsDefaultVersion?': type(IsDefaultVersionSchema).and(
    type('unknown').describe(
      '<p>Whether the specified extension version is set as the default version.</p> <p>This applies only to private extensions you have registered in your account, and extensions published by Amazon. For public third-party extensions, CloudFormation returns <code>null</code>.</p>',
    ),
  ),
  'Arn?': type(TypeArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the extension version.'),
  ),
  'TimeCreated?': type(TimestampSchema).and(
    type('unknown').describe('When the version was registered.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the extension version.'),
  ),
  'PublicVersionNumber?': type(PublicVersionNumberSchema).and(
    type('unknown').describe(
      '<p>For public extensions that have been activated for this account and Region, the version of the public extension to be used for CloudFormation operations in this account and Region. For any extensions other than activated third-arty extensions, CloudFormation returns <code>null</code>.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
}).describe('Contains summary information about a specific version of a CloudFormation extension.')

export type TypeVersionSummary = typeof TypeVersionSummarySchema.infer

export const TypeVersionSummariesSchema = type(TypeVersionSummarySchema).array()

export type TypeVersionSummaries = typeof TypeVersionSummariesSchema.infer

export const ListTypeVersionsOutputSchema = type({
  'TypeVersionSummaries?': type(TypeVersionSummariesSchema).and(
    type('unknown').describe(
      "A list of <code>TypeVersionSummary</code> structures that contain information about the specified extension's versions.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the request doesn't return all of the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
    ),
  ),
})

export type ListTypeVersionsOutput = typeof ListTypeVersionsOutputSchema.infer

export const PublisherNameSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type PublisherName = typeof PublisherNameSchema.infer

export const TypeSummarySchema = type({
  'Type?': type(RegistryTypeSchema).and(type('unknown').describe('The kind of extension.')),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension.</p> <p>If you specified a <code>TypeNameAlias</code> when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate this extension</a> in your account and Region, CloudFormation considers that alias as the type name.</p>',
    ),
  ),
  'DefaultVersionId?': type(TypeVersionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the default version of the extension. The default version is used when the extension version isn\'t specified.</p> <p>This applies only to private extensions you have registered in your account. For public extensions, both those provided by Amazon and published by third parties, CloudFormation returns <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>To set the default version of an extension, use <a>SetTypeDefaultVersion</a>.</p>',
    ),
  ),
  'TypeArn?': type(TypeArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the extension.'),
  ),
  'LastUpdated?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>When the specified extension version was registered. This applies only to:</p> <ul> <li> <p>Private extensions you have registered in your account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> </li> <li> <p>Public extensions you have activated in your account with auto-update specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">ActivateType</a>.</p> </li> </ul> <p>For all other extension types, CloudFormation returns <code>null</code>.</p>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the extension.'),
  ),
  'PublisherId?': type(PublisherIdSchema).and(
    type('unknown').describe(
      "The ID of the extension publisher, if the extension is published by a third party. Extensions published by Amazon don't return a publisher ID.",
    ),
  ),
  'OriginalTypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>For public extensions that have been activated for this account and Region, the type name of the public extension.</p> <p>If you specified a <code>TypeNameAlias</code> when enabling the extension in this account and Region, CloudFormation treats that alias as the extension\'s type name within the account and Region, not the type name of the public extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-alias">Specifying aliases to refer to extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'PublicVersionNumber?': type(PublicVersionNumberSchema).and(
    type('unknown').describe(
      '<p>For public extensions that have been activated for this account and Region, the version of the public extension to be used for CloudFormation operations in this account and Region.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'LatestPublicVersion?': type(PublicVersionNumberSchema).and(
    type('unknown').describe(
      '<p>For public extensions that have been activated for this account and Region, the latest version of the public extension <i>that is available</i>. For any extensions other than activated third-arty extensions, CloudFormation returns <code>null</code>.</p> <p>How you specified <code>AutoUpdate</code> when enabling the extension affects whether CloudFormation automatically updates the extension in this account and Region when a new version is released. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html#registry-public-enable-auto">Setting CloudFormation to automatically use new versions of extensions</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'PublisherIdentity?': type(IdentityProviderSchema).and(
    type('unknown').describe(
      '<p>The service used to verify the publisher identity.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Registering your account to publish CloudFormation extensions</a> in the <i> CFN-CLI User Guide for Extension Development</i>.</p>',
    ),
  ),
  'PublisherName?': type(PublisherNameSchema).and(
    type('unknown').describe(
      'The publisher name, as defined in the public profile for that publisher in the service used to verify the publisher identity.',
    ),
  ),
  'IsActivated?': type(IsActivatedSchema).and(
    type('unknown').describe(
      '<p>Whether the extension is activated for this account and Region.</p> <p>This applies only to third-party public extensions. Extensions published by Amazon are activated by default.</p>',
    ),
  ),
}).describe('Contains summary information about the specified CloudFormation extension.')

export type TypeSummary = typeof TypeSummarySchema.infer

export const TypeSummariesSchema = type(TypeSummarySchema).array()

export type TypeSummaries = typeof TypeSummariesSchema.infer

export const ListTypesOutputSchema = type({
  'TypeSummaries?': type(TypeSummariesSchema).and(
    type('unknown').describe(
      'A list of <code>TypeSummary</code> structures that contain information about the specified extensions.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the request doesn't return all the remaining results, <code>NextToken</code> is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If the request returns all results, <code>NextToken</code> is set to <code>null</code>.",
    ),
  ),
})

export type ListTypesOutput = typeof ListTypesOutputSchema.infer

export const CategorySchema = type("'REGISTERED' | 'ACTIVATED' | 'THIRD_PARTY' | 'AWS_TYPES'")

export type Category = typeof CategorySchema.infer

export const TypeNamePrefixSchema = type('string')
  .and(/([A-Za-z0-9]{2,64}::){0,2}([A-Za-z0-9]{2,64}:?){0,1}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters'))

export type TypeNamePrefix = typeof TypeNamePrefixSchema.infer

export const PublishTypeOutputSchema = type({
  'PublicTypeArn?': type(TypeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) assigned to the public extension upon publication.',
    ),
  ),
})

export type PublishTypeOutput = typeof PublishTypeOutputSchema.infer

export const RecordHandlerProgressOutputSchema = type({})

export type RecordHandlerProgressOutput = typeof RecordHandlerProgressOutputSchema.infer

export const InvalidStateTransitionExceptionSchema = type('unknown')

export type InvalidStateTransitionException = typeof InvalidStateTransitionExceptionSchema.infer

export const OperationStatusCheckFailedExceptionSchema = type('unknown')

export type OperationStatusCheckFailedException =
  typeof OperationStatusCheckFailedExceptionSchema.infer

export const RegisterPublisherOutputSchema = type({
  'PublisherId?': type(PublisherIdSchema).and(
    type('unknown').describe(
      'The ID assigned this account by CloudFormation for publishing extensions.',
    ),
  ),
})

export type RegisterPublisherOutput = typeof RegisterPublisherOutputSchema.infer

export const RegisterTypeOutputSchema = type({
  'RegistrationToken?': type(RegistrationTokenSchema).and(
    type('unknown').describe(
      '<p>The identifier for this registration request.</p> <p>Use this registration token when calling <a>DescribeTypeRegistration</a>, which returns information about the status and IDs of the extension registration.</p>',
    ),
  ),
})

export type RegisterTypeOutput = typeof RegisterTypeOutputSchema.infer

export const RollbackStackOutputSchema = type({
  'StackId?': type(StackIdSchema).and(type('unknown').describe('Unique identifier of the stack.')),
})

export type RollbackStackOutput = typeof RollbackStackOutputSchema.infer

export const SetTypeConfigurationOutputSchema = type({
  'ConfigurationArn?': type(TypeConfigurationArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the configuration data, in this account and Region.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
    ),
  ),
})

export type SetTypeConfigurationOutput = typeof SetTypeConfigurationOutputSchema.infer

export const SetTypeDefaultVersionOutputSchema = type({})

export type SetTypeDefaultVersionOutput = typeof SetTypeDefaultVersionOutputSchema.infer

export const StopStackSetOperationOutputSchema = type({})

export type StopStackSetOperationOutput = typeof StopStackSetOperationOutputSchema.infer

export const TestTypeOutputSchema = type({
  'TypeVersionArn?': type(TypeArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the extension.'),
  ),
})

export type TestTypeOutput = typeof TestTypeOutputSchema.infer

export const UpdateStackOutputSchema = type({
  'StackId?': type(StackIdSchema).and(type('unknown').describe('Unique identifier of the stack.')),
}).describe('The output for an <a>UpdateStack</a> action.')

export type UpdateStackOutput = typeof UpdateStackOutputSchema.infer

export const UpdateStackInstancesOutputSchema = type({
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The unique identifier for this stack set operation.'),
  ),
})

export type UpdateStackInstancesOutput = typeof UpdateStackInstancesOutputSchema.infer

export const UpdateStackSetOutputSchema = type({
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('The unique ID for this stack set operation.'),
  ),
})

export type UpdateStackSetOutput = typeof UpdateStackSetOutputSchema.infer

export const UpdateTerminationProtectionOutputSchema = type({
  'StackId?': type(StackIdSchema).and(type('unknown').describe('The unique ID of the stack.')),
})

export type UpdateTerminationProtectionOutput = typeof UpdateTerminationProtectionOutputSchema.infer

export const TemplateParameterSchema = type({
  'ParameterKey?': type(ParameterKeySchema).and(
    type('unknown').describe('The name associated with the parameter.'),
  ),
  'DefaultValue?': type(ParameterValueSchema).and(
    type('unknown').describe('The default value associated with the parameter.'),
  ),
  'NoEcho?': type(NoEchoSchema).and(
    type('unknown').describe(
      'Flag indicating whether the parameter should be displayed as plain text in logs and UIs.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('User defined description associated with the parameter.'),
  ),
}).describe('The TemplateParameter data type.')

export type TemplateParameter = typeof TemplateParameterSchema.infer

export const TemplateParametersSchema = type(TemplateParameterSchema).array()

export type TemplateParameters = typeof TemplateParametersSchema.infer

export const ValidateTemplateOutputSchema = type({
  'Parameters?': type(TemplateParametersSchema).and(
    type('unknown').describe('A list of <code>TemplateParameter</code> structures.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description found within the template.'),
  ),
  'Capabilities?': type(CapabilitiesSchema).and(
    type('unknown').describe(
      '<p>The capabilities found within the template. If your template contains IAM resources, you must specify the CAPABILITY_IAM or CAPABILITY_NAMED_IAM value for this parameter when you use the <a>CreateStack</a> or <a>UpdateStack</a> actions with your template; otherwise, those actions return an InsufficientCapabilities error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p>',
    ),
  ),
  'CapabilitiesReason?': type(CapabilitiesReasonSchema).and(
    type('unknown').describe(
      'The list of resources that generated the values in the <code>Capabilities</code> response element.',
    ),
  ),
  'DeclaredTransforms?': type(TransformsListSchema).and(
    type('unknown').describe('A list of the transforms that are declared in the template.'),
  ),
}).describe('The output for <a>ValidateTemplate</a> action.')

export type ValidateTemplateOutput = typeof ValidateTemplateOutputSchema.infer

export const AcceptTermsAndConditionsSchema = type('boolean')

export type AcceptTermsAndConditions = typeof AcceptTermsAndConditionsSchema.infer

export const ActivateOrganizationsAccessInputSchema = type({})

export type ActivateOrganizationsAccessInput = typeof ActivateOrganizationsAccessInputSchema.infer

export const ThirdPartyTypeArnSchema = type('string')
  .and(
    /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\/.+\/[0-9a-zA-Z]{12,40}\/.+/,
  )
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ThirdPartyTypeArn = typeof ThirdPartyTypeArnSchema.infer

export const VersionBumpSchema = type("'MAJOR' | 'MINOR'")

export type VersionBump = typeof VersionBumpSchema.infer

export const MajorVersionSchema = type('number.integer >= 1 & number.integer <= 100000')

export type MajorVersion = typeof MajorVersionSchema.infer

export const ActivateTypeInputSchema = type({
  'Type?': type(ThirdPartyTypeSchema).and(
    type('unknown').describe(
      '<p>The extension type.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
    ),
  ),
  'PublicTypeArn?': type(ThirdPartyTypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the public extension.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
    ),
  ),
  'PublisherId?': type(PublisherIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the extension publisher.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
    ),
  ),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension.</p> <p>Conditional: You must specify <code>PublicTypeArn</code>, or <code>TypeName</code>, <code>Type</code>, and <code>PublisherId</code>.</p>',
    ),
  ),
  'TypeNameAlias?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>An alias to assign to the public extension, in this account and Region. If you specify an alias for the extension, CloudFormation treats the alias as the extension type name within this account and Region. You must use the alias to refer to the extension in your templates, API calls, and CloudFormation console.</p> <p>An extension alias must be unique within a given account and Region. You can activate the same public resource multiple times in the same account and Region, using different type name aliases.</p>',
    ),
  ),
  'AutoUpdate?': type(AutoUpdateSchema).and(
    type('unknown').describe(
      '<p>Whether to automatically update the extension in this account and Region when a new <i>minor</i> version is published by the extension publisher. Major versions released by the publisher must be manually updated.</p> <p>The default is <code>true</code>.</p>',
    ),
  ),
  'LoggingConfig?': type(LoggingConfigSchema).and(
    type('unknown').describe('Contains logging configuration information for an extension.'),
  ),
  'ExecutionRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The name of the IAM execution role to use to activate the extension.',
    ),
  ),
  'VersionBump?': type(VersionBumpSchema).and(
    type('unknown').describe(
      '<p>Manually updates a previously-activated type to a new major or minor version, if available. You can also use this parameter to update the value of <code>AutoUpdate</code>.</p> <ul> <li> <p> <code>MAJOR</code>: CloudFormation updates the extension to the newest major version, if one is available.</p> </li> <li> <p> <code>MINOR</code>: CloudFormation updates the extension to the newest minor version, if one is available.</p> </li> </ul>',
    ),
  ),
  'MajorVersion?': type(MajorVersionSchema).and(
    type('unknown').describe(
      '<p>The major version of this extension you want to activate, if multiple major versions are available. The default is the latest major version. CloudFormation uses the latest available <i>minor</i> version of the major version selected.</p> <p>You can specify <code>MajorVersion</code> or <code>VersionBump</code>, but not both.</p>',
    ),
  ),
})

export type ActivateTypeInput = typeof ActivateTypeInputSchema.infer

export const TypeConfigurationIdentifiersSchema = type(
  type(TypeConfigurationIdentifierSchema).array(),
).and(type('unknown[] >= 1'))

export type TypeConfigurationIdentifiers = typeof TypeConfigurationIdentifiersSchema.infer

export const BatchDescribeTypeConfigurationsInputSchema = type({
  TypeConfigurationIdentifiers: type(TypeConfigurationIdentifiersSchema).and(
    type('unknown').describe('The list of identifiers for the desired extension configurations.'),
  ),
})

export type BatchDescribeTypeConfigurationsInput =
  typeof BatchDescribeTypeConfigurationsInputSchema.infer

export const BoxedMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type BoxedMaxResults = typeof BoxedMaxResultsSchema.infer

export const CallAsSchema = type("'SELF' | 'DELEGATED_ADMIN'")

export type CallAs = typeof CallAsSchema.infer

export const CancelUpdateStackInputSchema = type({
  StackName: type(StackNameSchema).and(
    type('unknown').describe(
      '<note> <p>If you don\'t pass a parameter to <code>StackName</code>, the API returns a response that describes all resources in the account.</p> <p>The IAM policy below can be added to IAM policies when you want to limit resource-level permissions and avoid returning a response when no parameter is sent in the request:</p> <p> <code>{ "Version": "2012-10-17", "Statement": [{ "Effect": "Deny", "Action": "cloudformation:DescribeStacks", "NotResource": "arn:aws:cloudformation:*:*:stack/*/*" }] }</code> </p> </note> <p>The name or the unique stack ID that\'s associated with the stack.</p>',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "A unique identifier for this <code>CancelUpdateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to cancel an update on a stack with the same name. You might retry <code>CancelUpdateStack</code> requests to ensure that CloudFormation successfully received them.",
    ),
  ),
}).describe('The input for the <a>CancelUpdateStack</a> action.')

export type CancelUpdateStackInput = typeof CancelUpdateStackInputSchema.infer

export const ChangeSetNameOrIdSchema = type('string')
  .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type ChangeSetNameOrId = typeof ChangeSetNameOrIdSchema.infer

export const ChangeSetTypeSchema = type("'CREATE' | 'UPDATE' | 'IMPORT'")

export type ChangeSetType = typeof ChangeSetTypeSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const ConnectionArnSchema = type('string')
  .and(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectionArn = typeof ConnectionArnSchema.infer

export const StackNameOrIdSchema = type('string')
  .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type StackNameOrId = typeof StackNameOrIdSchema.infer

export const ResourcesToSkipSchema = type(ResourceToSkipSchema).array()

export type ResourcesToSkip = typeof ResourcesToSkipSchema.infer

export const ContinueUpdateRollbackInputSchema = type({
  StackName: type(StackNameOrIdSchema).and(
    type('unknown').describe(
      "<p>The name or the unique ID of the stack that you want to continue rolling back.</p> <note> <p>Don't specify the name of a nested stack (a stack that was created by using the <code>AWS::CloudFormation::Stack</code> resource). Instead, use this operation on the parent stack (the stack that contains the <code>AWS::CloudFormation::Stack</code> resource).</p> </note>",
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to roll back the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least permission.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
    ),
  ),
  'ResourcesToSkip?': type(ResourcesToSkipSchema).and(
    type('unknown').describe(
      "<p>A list of the logical IDs of the resources that CloudFormation skips during the continue update rollback operation. You can specify only resources that are in the <code>UPDATE_FAILED</code> state because a rollback failed. You can't specify resources that are in the <code>UPDATE_FAILED</code> state for other reasons, for example, because an update was canceled. To check why a resource update failed, use the <a>DescribeStackResources</a> action, and view the resource status reason.</p> <important> <p>Specify this property to skip rolling back resources that CloudFormation can't successfully roll back. We recommend that you <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> troubleshoot</a> resources before skipping them. CloudFormation sets the status of the specified resources to <code>UPDATE_COMPLETE</code> and continues to roll back the stack. After the rollback is complete, the state of the skipped resources will be inconsistent with the state of the resources in the stack template. Before performing another stack update, you must update the stack or resources to be consistent with each other. If you don't, subsequent stack updates might fail, and the stack will become unrecoverable.</p> </important> <p>Specify the minimum number of resources required to successfully roll back your stack. For example, a failed resource update might cause dependent resources to fail. In this case, it might not be necessary to skip the dependent resources.</p> <p>To skip resources that are part of nested stacks, use the following format: <code>NestedStackName.ResourceLogicalID</code>. If you want to specify the logical ID of a stack resource (<code>Type: AWS::CloudFormation::Stack</code>) in the <code>ResourcesToSkip</code> list, then its corresponding embedded stack must be in one of the following states: <code>DELETE_IN_PROGRESS</code>, <code>DELETE_COMPLETE</code>, or <code>DELETE_FAILED</code>.</p> <note> <p>Don't confuse a child stack's name with its corresponding logical ID defined in the parent stack. For an example of a continue update rollback operation with nested stacks, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html#nested-stacks\">Using ResourcesToSkip to recover a nested stacks hierarchy</a>.</p> </note>",
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "A unique identifier for this <code>ContinueUpdateRollback</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to continue the rollback to a stack with the same name. You might retry <code>ContinueUpdateRollback</code> requests to ensure that CloudFormation successfully received them.",
    ),
  ),
}).describe('The input for the <a>ContinueUpdateRollback</a> action.')

export type ContinueUpdateRollbackInput = typeof ContinueUpdateRollbackInputSchema.infer

export const TemplateURLSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TemplateURL = typeof TemplateURLSchema.infer

export const UsePreviousTemplateSchema = type('boolean')

export type UsePreviousTemplate = typeof UsePreviousTemplateSchema.infer

export const ResourcesToImportSchema = type(type(ResourceToImportSchema).array()).and(
  type('unknown[] <= 200'),
)

export type ResourcesToImport = typeof ResourcesToImportSchema.infer

export const CreateChangeSetInputSchema = type({
  StackName: type(StackNameOrIdSchema).and(
    type('unknown').describe(
      "The name or the unique ID of the stack for which you are creating a change set. CloudFormation generates the change set by comparing this stack's information with the information that you submit, such as a modified template or different parameter input values.",
    ),
  ),
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      '<p>A structure that contains the body of the revised template, with a minimum length of 1 byte and a maximum length of 51,200 bytes. CloudFormation generates the change set by comparing this template with the template of the stack that you specified.</p> <p>Conditional: You must specify only <code>TemplateBody</code> or <code>TemplateURL</code>.</p>',
    ),
  ),
  'TemplateURL?': type(TemplateURLSchema).and(
    type('unknown').describe(
      "<p>The location of the file that contains the revised template. The URL must point to a template (max size: 460,800 bytes) that's located in an Amazon S3 bucket or a Systems Manager document. CloudFormation generates the change set by comparing this template with the stack that you specified.</p> <p>Conditional: You must specify only <code>TemplateBody</code> or <code>TemplateURL</code>.</p>",
    ),
  ),
  'UsePreviousTemplate?': type(UsePreviousTemplateSchema).and(
    type('unknown').describe(
      "Whether to reuse the template that's associated with the stack to create the change set.",
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'A list of <code>Parameter</code> structures that specify input parameters for the change set. For more information, see the <a>Parameter</a> data type.',
    ),
  ),
  'Capabilities?': type(CapabilitiesSchema).and(
    type('unknown').describe(
      '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to create the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we suggest that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM resources in CloudFormation templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually creating the stack. If your stack template contains one or more macros, and you choose to create a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <note> <p>This capacity doesn\'t apply to creating change sets, and specifying it when creating change sets has no effect.</p> <p>If you want to create a stack from a stack template that contains macros <i>and</i> nested stacks, you must create or update the stack directly from the template using the <a>CreateStack</a> or <a>UpdateStack</a> action, and specifying this capability.</p> </note> <p>For more information about macros, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation macros to perform custom processing on templates</a>.</p> </li> </ul>',
    ),
  ),
  'ResourceTypes?': type(ResourceTypesSchema).and(
    type('unknown').describe(
      '<p>The template resource types that you have permissions to work with if you execute this change set, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>.</p> <p>If the list of resource types doesn\'t include a resource type that you\'re updating, the stack update fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for condition keys in IAM policies for CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling access with Identity and Access Management</a> in the CloudFormation User Guide.</p>',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes when executing the change set. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least permission.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that is generated from your user credentials.</p>",
    ),
  ),
  'RollbackConfiguration?': type(RollbackConfigurationSchema).and(
    type('unknown').describe(
      'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
    ),
  ),
  'NotificationARNs?': type(NotificationARNsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of Amazon Simple Notification Service (Amazon SNS) topics that CloudFormation associates with the stack. To remove all associated notification topics, specify an empty list.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs to associate with this stack. CloudFormation also propagates these tags to resources in the stack. You can specify a maximum of 50 tags.',
    ),
  ),
  ChangeSetName: type(ChangeSetNameSchema).and(
    type('unknown').describe(
      "<p>The name of the change set. The name must be unique among all change sets that are associated with the specified stack.</p> <p>A change set name can contain only alphanumeric, case sensitive characters, and hyphens. It must start with an alphabetical character and can't exceed 128 characters.</p>",
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique identifier for this <code>CreateChangeSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create another change set with the same name. You might retry <code>CreateChangeSet</code> requests to ensure that CloudFormation successfully received them.",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description to help you identify this change set.'),
  ),
  'ChangeSetType?': type(ChangeSetTypeSchema).and(
    type('unknown').describe(
      '<p>The type of change set operation. To create a change set for a new stack, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code>. To create a change set for an import operation, specify <code>IMPORT</code>.</p> <p>If you create a change set for a new stack, CloudFormation creates a stack with a unique stack ID, but no template or resources. The stack will be in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-describing-stacks.html#d0e11995">REVIEW_IN_PROGRESS</a> state until you execute the change set.</p> <p>By default, CloudFormation specifies <code>UPDATE</code>. You can\'t use the <code>UPDATE</code> type to create a change set for a new stack or the <code>CREATE</code> type to create a change set for an existing stack.</p>',
    ),
  ),
  'ResourcesToImport?': type(ResourcesToImportSchema).and(
    type('unknown').describe('The resources to import into your stack.'),
  ),
  'IncludeNestedStacks?': type(IncludeNestedStacksSchema).and(
    type('unknown').describe(
      'Creates a change set for the all nested stacks specified in the template. The default behavior of this action is set to <code>False</code>. To include nested sets in a change set, specify <code>True</code>.',
    ),
  ),
  'OnStackFailure?': type(OnStackFailureSchema).and(
    type('unknown').describe(
      '<p>Determines what action will be taken if stack creation fails. If this parameter is specified, the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation must not be specified. This must be one of these values:</p> <ul> <li> <p> <code>DELETE</code> - Deletes the change set if the stack creation fails. This is only valid when the <code>ChangeSetType</code> parameter is set to <code>CREATE</code>. If the deletion of the stack fails, the status of the stack is <code>DELETE_FAILED</code>.</p> </li> <li> <p> <code>DO_NOTHING</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>true</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> <li> <p> <code>ROLLBACK</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>false</code> for the <code>DisableRollback</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ExecuteChangeSet.html">ExecuteChangeSet</a> API operation.</p> </li> </ul> <p>For nested stacks, when the <code>OnStackFailure</code> parameter is set to <code>DELETE</code> for the change set for the parent stack, any failure in a child stack will cause the parent stack creation to fail and all stacks to be deleted.</p>',
    ),
  ),
}).describe('The input for the <a>CreateChangeSet</a> action.')

export type CreateChangeSetInput = typeof CreateChangeSetInputSchema.infer

export const OnFailureSchema = type("'DO_NOTHING' | 'ROLLBACK' | 'DELETE'")

export type OnFailure = typeof OnFailureSchema.infer

export const StackPolicyURLSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters'))

export type StackPolicyURL = typeof StackPolicyURLSchema.infer

export const CreateStackInputSchema = type({
  StackName: type(StackNameSchema).and(
    type('unknown').describe(
      "<p>The name that's associated with the stack. The name must be unique in the Region in which you are creating the stack.</p> <note> <p>A stack name can contain only alphanumeric characters (case sensitive) and hyphens. It must start with an alphabetical character and can't be longer than 128 characters.</p> </note>",
    ),
  ),
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the <code>TemplateBody</code> or the <code>TemplateURL</code> parameter, but not both.</p>',
    ),
  ),
  'TemplateURL?': type(TemplateURLSchema).and(
    type('unknown').describe(
      '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the <code>TemplateBody</code> or the <code>TemplateURL</code> parameter, but not both.</p>',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'A list of <code>Parameter</code> structures that specify input parameters for the stack. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
    ),
  ),
  'DisableRollback?': type(DisableRollbackSchema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to disable rollback of the stack if stack creation failed. You can specify either <code>DisableRollback</code> or <code>OnFailure</code>, but not both.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'RollbackConfiguration?': type(RollbackConfigurationSchema).and(
    type('unknown').describe(
      'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
    ),
  ),
  'TimeoutInMinutes?': type(TimeoutMinutesSchema).and(
    type('unknown').describe(
      'The amount of time that can pass before the stack status becomes CREATE_FAILED; if <code>DisableRollback</code> is not set or is set to <code>false</code>, the stack will be rolled back.',
    ),
  ),
  'NotificationARNs?': type(NotificationARNsSchema).and(
    type('unknown').describe(
      'The Amazon Simple Notification Service (Amazon SNS) topic ARNs to publish stack related events. You can find your Amazon SNS topic ARNs using the Amazon SNS console or your Command Line Interface (CLI).',
    ),
  ),
  'Capabilities?': type(CapabilitiesSchema).and(
    type('unknown').describe(
      '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to create the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually creating the stack. If your stack template contains one or more macros, and you choose to create a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <p>If you want to create a stack from a stack template that contains macros <i>and</i> nested stacks, you must create the stack directly from the template using this capability.</p> <important> <p>You should only create stacks directly from a stack template that contains macros if you know what processing the macro performs.</p> <p>Each macro relies on an underlying Lambda service function for processing stack templates. Be aware that the Lambda function owner can update the function operation without CloudFormation being notified.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation macros to perform custom processing on templates</a>.</p> </li> </ul>',
    ),
  ),
  'ResourceTypes?': type(ResourceTypesSchema).and(
    type('unknown').describe(
      '<p>The template resource types that you have permissions to work with for this create stack action, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>. Use the following syntax to describe template resource types: <code>AWS::*</code> (for all Amazon Web Services resources), <code>Custom::*</code> (for all custom resources), <code>Custom::<i>logical_ID</i> </code> (for a specific custom resource), <code>AWS::<i>service_name</i>::*</code> (for all resources of a particular Amazon Web Services service), and <code>AWS::<i>service_name</i>::<i>resource_logical_ID</i> </code> (for a specific Amazon Web Services resource).</p> <p>If the list of resource types doesn\'t include a resource that you\'re creating, the stack creation fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for CloudFormation-specific condition keys in IAM policies. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling Access with Identity and Access Management</a>.</p>',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to create the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least privilege.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
    ),
  ),
  'OnFailure?': type(OnFailureSchema).and(
    type('unknown').describe(
      '<p>Determines what action will be taken if stack creation fails. This must be one of: <code>DO_NOTHING</code>, <code>ROLLBACK</code>, or <code>DELETE</code>. You can specify either <code>OnFailure</code> or <code>DisableRollback</code>, but not both.</p> <p>Default: <code>ROLLBACK</code> </p>',
    ),
  ),
  'StackPolicyBody?': type(StackPolicyBodySchema).and(
    type('unknown').describe(
      'Structure containing the stack policy body. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent Updates to Stack Resources</a> in the <i>CloudFormation User Guide</i>. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
    ),
  ),
  'StackPolicyURL?': type(StackPolicyURLSchema).and(
    type('unknown').describe(
      'Location of a file containing the stack policy. The URL must point to a policy (maximum size: 16 KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs to associate with this stack. CloudFormation also propagates these tags to the resources created in the stack. A maximum number of 50 tags can be specified.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "<p>A unique identifier for this <code>CreateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create a stack with the same name. You might retry <code>CreateStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events initiated by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
    ),
  ),
  'EnableTerminationProtection?': type(EnableTerminationProtectionSchema).and(
    type('unknown').describe(
      '<p>Whether to enable termination protection on the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>. Termination protection is deactivated on stacks by default.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack.</p>',
    ),
  ),
  'RetainExceptOnCreate?': type(RetainExceptOnCreateSchema).and(
    type('unknown').describe(
      'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
    ),
  ),
}).describe('The input for <a>CreateStack</a> action.')

export type CreateStackInput = typeof CreateStackInputSchema.infer

export const CreateStackInstancesInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack set that you want to create stack instances from.',
    ),
  ),
  'Accounts?': type(AccountListSchema).and(
    type('unknown').describe(
      '<p>[Self-managed permissions] The names of one or more Amazon Web Services accounts that you want to create stack instances in the specified Region(s) for.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
    ),
  ),
  'DeploymentTargets?': type(DeploymentTargetsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] The Organizations accounts for which to create stack instances in the specified Amazon Web Services Regions.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
    ),
  ),
  Regions: type(RegionListSchema).and(
    type('unknown').describe(
      'The names of one or more Amazon Web Services Regions where you want to create stack instances using the specified Amazon Web Services accounts.',
    ),
  ),
  'ParameterOverrides?': type(ParametersSchema).and(
    type('unknown').describe(
      "<p>A list of stack set parameters whose values you want to override in the selected stack instances.</p> <p>Any overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions. When specifying parameters and their values, be aware of how CloudFormation sets parameter values during stack instance operations:</p> <ul> <li> <p>To override the current value for a parameter, include the parameter and specify its value.</p> </li> <li> <p>To leave an overridden parameter set to its present value, include the parameter and specify <code>UsePreviousValue</code> as <code>true</code>. (You can't specify both a value and set <code>UsePreviousValue</code> to <code>true</code>.)</p> </li> <li> <p>To set an overridden parameter back to the value specified in the stack set, specify a parameter list but don't include the parameter in the list.</p> </li> <li> <p>To leave all parameters set to their present values, don't specify this property at all.</p> </li> </ul> <p>During stack set updates, any parameter values overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only override the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update the stack set template.</p>",
    ),
  ),
  'OperationPreferences?': type(StackSetOperationPreferencesSchema).and(
    type('unknown').describe(
      'Preferences for how CloudFormation performs this stack set operation.',
    ),
  ),
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "<p>The unique identifier for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
    ),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type CreateStackInstancesInput = typeof CreateStackInstancesInputSchema.infer

export const CreateStackSetInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe(
      "<p>The name to associate with the stack set. The name must be unique in the Region where you create your stack set.</p> <note> <p>A stack name can contain only alphanumeric characters (case-sensitive) and hyphens. It must start with an alphabetic character and can't be longer than 128 characters.</p> </note>",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      "A description of the stack set. You can use the description to identify the stack set's purpose or other important information.",
    ),
  ),
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      '<p>The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not both.</p>',
    ),
  ),
  'TemplateURL?': type(TemplateURLSchema).and(
    type('unknown').describe(
      '<p>The location of the file that contains the template body. The URL must point to a template (maximum size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not both.</p>',
    ),
  ),
  'StackId?': type(StackIdSchema).and(
    type('unknown').describe(
      'The stack ID you are importing into a new stack set. Specify the Amazon Resource Name (ARN) of the stack.',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe('The input parameters for the stack set template.'),
  ),
  'Capabilities?': type(CapabilitiesSchema).and(
    type('unknown').describe(
      '<p>In some cases, you must explicitly acknowledge that your stack set template contains certain capabilities in order for CloudFormation to create the stack set and related stack instances.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stack sets, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some templates reference macros. If your stack set template references one or more macros, you must create the stack set directly from the processed template, without first reviewing the resulting changes in a change set. To create the stack set directly, you must acknowledge this capability. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> <important> <p>Stack sets with service-managed permissions don\'t currently support the use of macros in templates. (This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.) Even if you specify this capability for a stack set with service-managed permissions, if you reference a macro in your template the stack set operation will fail.</p> </important> </li> </ul>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>The key-value pairs to associate with this stack set and the stacks created from it. CloudFormation also propagates these tags to supported resources that are created in the stacks. A maximum number of 50 tags can be specified.</p> <p>If you specify tags as part of a <code>CreateStackSet</code> action, CloudFormation checks to see if you have the required IAM permission to tag resources. If you don't, the entire <code>CreateStackSet</code> action fails with an <code>access denied</code> error, and the stack set is not created.</p>",
    ),
  ),
  'AdministrationRoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role to use to create this stack set.</p> <p>Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Prerequisites: Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  'ExecutionRoleName?': type(ExecutionRoleNameSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM execution role to use to create the stack set. If you do not specify an execution role, CloudFormation uses the <code>AWSCloudFormationStackSetExecutionRole</code> role for the stack set operation.</p> <p>Specify an IAM role only if you are using customized execution roles to control which stack resources users and groups can include in their stack sets.</p>',
    ),
  ),
  'PermissionModel?': type(PermissionModelsSchema).and(
    type('unknown').describe(
      '<p>Describes how the IAM roles required for stack set operations are created. By default, <code>SELF-MANAGED</code> is specified.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
    ),
  ),
  'AutoDeployment?': type(AutoDeploymentSchema).and(
    type('unknown').describe(
      'Describes whether StackSets automatically deploys to Organizations accounts that are added to the target organization or organizational unit (OU). Specify only if <code>PermissionModel</code> is <code>SERVICE_MANAGED</code>.',
    ),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>To create a stack set with service-managed permissions while signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>To create a stack set with service-managed permissions while signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated admin in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul> <p>Stack sets with service-managed permissions are created in the management account, including stack sets that are created by delegated administrators.</p>',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "<p>A unique identifier for this <code>CreateStackSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to create another stack set with the same name. You might retry <code>CreateStackSet</code> requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p>",
    ),
  ),
  'ManagedExecution?': type(ManagedExecutionSchema).and(
    type('unknown').describe(
      'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
    ),
  ),
})

export type CreateStackSetInput = typeof CreateStackSetInputSchema.infer

export const DeactivateOrganizationsAccessInputSchema = type({})

export type DeactivateOrganizationsAccessInput =
  typeof DeactivateOrganizationsAccessInputSchema.infer

export const DeactivateTypeInputSchema = type({
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The type name of the extension, in this account and Region. If you specified a type name alias when enabling the extension, use the type name alias.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
    ),
  ),
  'Type?': type(ThirdPartyTypeSchema).and(
    type('unknown').describe(
      '<p>The extension type.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
    ),
  ),
  'Arn?': type(PrivateTypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>Conditional: You must specify either <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
    ),
  ),
})

export type DeactivateTypeInput = typeof DeactivateTypeInputSchema.infer

export const DeleteChangeSetInputSchema = type({
  ChangeSetName: type(ChangeSetNameOrIdSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the change set that you want to delete.',
    ),
  ),
  'StackName?': type(StackNameOrIdSchema).and(
    type('unknown').describe(
      "If you specified the name of a change set to delete, specify the stack name or Amazon Resource Name (ARN) that's associated with it.",
    ),
  ),
}).describe('The input for the <a>DeleteChangeSet</a> action.')

export type DeleteChangeSetInput = typeof DeleteChangeSetInputSchema.infer

export const RetainResourcesSchema = type(LogicalResourceIdSchema).array()

export type RetainResources = typeof RetainResourcesSchema.infer

export const DeleteStackInputSchema = type({
  StackName: type(StackNameSchema).and(
    type('unknown').describe("The name or the unique stack ID that's associated with the stack."),
  ),
  'RetainResources?': type(RetainResourcesSchema).and(
    type('unknown').describe(
      "<p>For stacks in the <code>DELETE_FAILED</code> state, a list of resource logical IDs that are associated with the resources you want to retain. During deletion, CloudFormation deletes the stack but doesn't delete the retained resources.</p> <p>Retaining resources is useful when you can't delete a resource, such as a non-empty S3 bucket, but you want to delete the stack.</p>",
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to delete the stack. CloudFormation uses the role's credentials to make calls on your behalf.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that's generated from your user credentials.</p>",
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "<p>A unique identifier for this <code>DeleteStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to delete a stack with the same name. You might retry <code>DeleteStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events initiated by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
    ),
  ),
}).describe('The input for <a>DeleteStack</a> action.')

export type DeleteStackInput = typeof DeleteStackInputSchema.infer

export const RetainStacksSchema = type('boolean')

export type RetainStacks = typeof RetainStacksSchema.infer

export const DeleteStackInstancesInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack set that you want to delete stack instances for.',
    ),
  ),
  'Accounts?': type(AccountListSchema).and(
    type('unknown').describe(
      '<p>[Self-managed permissions] The names of the Amazon Web Services accounts that you want to delete stack instances for.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
    ),
  ),
  'DeploymentTargets?': type(DeploymentTargetsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] The Organizations accounts from which to delete stack instances.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
    ),
  ),
  Regions: type(RegionListSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Regions where you want to delete stack set instances.',
    ),
  ),
  'OperationPreferences?': type(StackSetOperationPreferencesSchema).and(
    type('unknown').describe(
      'Preferences for how CloudFormation performs this stack set operation.',
    ),
  ),
  RetainStacks: type(RetainStacksSchema).and(
    type('unknown').describe(
      '<p>Removes the stack instances from the specified stack set, but doesn\'t delete the stacks. You can\'t reassociate a retained stack or add an existing, saved stack to a new stack set.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
    ),
  ),
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "<p>The unique identifier for this stack set operation.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You can retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
    ),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type DeleteStackInstancesInput = typeof DeleteStackInstancesInputSchema.infer

export const DeleteStackSetInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe(
      "The name or unique ID of the stack set that you're deleting. You can obtain this value by running <a>ListStackSets</a>.",
    ),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type DeleteStackSetInput = typeof DeleteStackSetInputSchema.infer

export const DeregisterTypeInputSchema = type({
  'Arn?': type(PrivateTypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'Type?': type(RegistryTypeSchema).and(
    type('unknown').describe(
      '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'VersionId?': type(TypeVersionIdSchema).and(
    type('unknown').describe(
      'The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.',
    ),
  ),
})

export type DeregisterTypeInput = typeof DeregisterTypeInputSchema.infer

export const DescribeAccountLimitsInputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string that identifies the next page of limits that you want to retrieve.',
    ),
  ),
}).describe('The input for the <a>DescribeAccountLimits</a> action.')

export type DescribeAccountLimitsInput = typeof DescribeAccountLimitsInputSchema.infer

export const DescribeChangeSetHooksInputSchema = type({
  ChangeSetName: type(ChangeSetNameOrIdSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the change set that you want to describe.',
    ),
  ),
  'StackName?': type(StackNameOrIdSchema).and(
    type('unknown').describe(
      'If you specified the name of a change set, specify the stack name or stack ID (ARN) of the change set you want to describe.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string, provided by the <code>DescribeChangeSetHooks</code> response output, that identifies the next page of information that you want to retrieve.',
    ),
  ),
  'LogicalResourceId?': type(LogicalResourceIdSchema).and(
    type('unknown').describe(
      'If specified, lists only the hooks related to the specified <code>LogicalResourceId</code>.',
    ),
  ),
})

export type DescribeChangeSetHooksInput = typeof DescribeChangeSetHooksInputSchema.infer

export const DescribeChangeSetInputSchema = type({
  ChangeSetName: type(ChangeSetNameOrIdSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the change set that you want to describe.',
    ),
  ),
  'StackName?': type(StackNameOrIdSchema).and(
    type('unknown').describe(
      'If you specified the name of a change set, specify the stack name or ID (ARN) of the change set you want to describe.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string (provided by the <a>DescribeChangeSet</a> response output) that identifies the next page of information that you want to retrieve.',
    ),
  ),
}).describe('The input for the <a>DescribeChangeSet</a> action.')

export type DescribeChangeSetInput = typeof DescribeChangeSetInputSchema.infer

export const DescribeOrganizationsAccessInputSchema = type({
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type DescribeOrganizationsAccessInput = typeof DescribeOrganizationsAccessInputSchema.infer

export const DescribePublisherInputSchema = type({
  'PublisherId?': type(PublisherIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the extension publisher.</p> <p>If you don't supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p>",
    ),
  ),
})

export type DescribePublisherInput = typeof DescribePublisherInputSchema.infer

export const DescribeStackDriftDetectionStatusInputSchema = type({
  StackDriftDetectionId: type(StackDriftDetectionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the drift detection results of this operation.</p> <p>CloudFormation generates new results, with a new drift detection ID, each time this operation is run. However, the number of drift results CloudFormation retains for any given stack, and for how long, may vary.</p>',
    ),
  ),
})

export type DescribeStackDriftDetectionStatusInput =
  typeof DescribeStackDriftDetectionStatusInputSchema.infer

export const DescribeStackEventsInputSchema = type({
  'StackName?': type(StackNameSchema).and(
    type('unknown').describe(
      "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string that identifies the next page of events that you want to retrieve.',
    ),
  ),
}).describe('The input for <a>DescribeStackEvents</a> action.')

export type DescribeStackEventsInput = typeof DescribeStackEventsInputSchema.infer

export const DescribeStackInstanceInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe(
      'The name or the unique stack ID of the stack set that you want to get stack instance information for.',
    ),
  ),
  StackInstanceAccount: type(AccountSchema).and(
    type('unknown').describe(
      "The ID of an Amazon Web Services account that's associated with this stack instance.",
    ),
  ),
  StackInstanceRegion: type(RegionSchema).and(
    type('unknown').describe("The name of a Region that's associated with this stack instance."),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type DescribeStackInstanceInput = typeof DescribeStackInstanceInputSchema.infer

export const StackResourceDriftStatusFiltersSchema = type(
  type(StackResourceDriftStatusSchema).array(),
).and(type('1 <= unknown[] <= 4'))

export type StackResourceDriftStatusFilters = typeof StackResourceDriftStatusFiltersSchema.infer

export const DescribeStackResourceDriftsInputSchema = type({
  StackName: type(StackNameOrIdSchema).and(
    type('unknown').describe('The name of the stack for which you want drift information.'),
  ),
  'StackResourceDriftStatusFilters?': type(StackResourceDriftStatusFiltersSchema).and(
    type('unknown').describe(
      "<p>The resource drift status values to use as filters for the resource drift results returned.</p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string that identifies the next page of stack resource drift results.',
    ),
  ),
  'MaxResults?': type(BoxedMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
})

export type DescribeStackResourceDriftsInput = typeof DescribeStackResourceDriftsInputSchema.infer

export const DescribeStackResourceInputSchema = type({
  StackName: type(StackNameSchema).and(
    type('unknown').describe(
      "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
    ),
  ),
  LogicalResourceId: type(LogicalResourceIdSchema).and(
    type('unknown').describe(
      '<p>The logical name of the resource as specified in the template.</p> <p>Default: There is no default value.</p>',
    ),
  ),
}).describe('The input for <a>DescribeStackResource</a> action.')

export type DescribeStackResourceInput = typeof DescribeStackResourceInputSchema.infer

export const DescribeStackResourcesInputSchema = type({
  'StackName?': type(StackNameSchema).and(
    type('unknown').describe(
      "<p>The name or the unique stack ID that is associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p> <p>Required: Conditional. If you don't specify <code>StackName</code>, you must specify <code>PhysicalResourceId</code>.</p>",
    ),
  ),
  'LogicalResourceId?': type(LogicalResourceIdSchema).and(
    type('unknown').describe(
      '<p>The logical name of the resource as specified in the template.</p> <p>Default: There is no default value.</p>',
    ),
  ),
  'PhysicalResourceId?': type(PhysicalResourceIdSchema).and(
    type('unknown').describe(
      "<p>The name or unique identifier that corresponds to a physical instance ID of a resource supported by CloudFormation.</p> <p>For example, for an Amazon Elastic Compute Cloud (EC2) instance, <code>PhysicalResourceId</code> corresponds to the <code>InstanceId</code>. You can pass the EC2 <code>InstanceId</code> to <code>DescribeStackResources</code> to find which stack the instance belongs to and what other resources are part of the stack.</p> <p>Required: Conditional. If you don't specify <code>PhysicalResourceId</code>, you must specify <code>StackName</code>.</p> <p>Default: There is no default value.</p>",
    ),
  ),
}).describe('The input for <a>DescribeStackResources</a> action.')

export type DescribeStackResourcesInput = typeof DescribeStackResourcesInputSchema.infer

export const DescribeStackSetInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe('The name or unique ID of the stack set whose description you want.'),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type DescribeStackSetInput = typeof DescribeStackSetInputSchema.infer

export const DescribeStackSetOperationInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe(
      'The name or the unique stack ID of the stack set for the stack operation.',
    ),
  ),
  OperationId: type(ClientRequestTokenSchema).and(
    type('unknown').describe('The unique ID of the stack set operation.'),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type DescribeStackSetOperationInput = typeof DescribeStackSetOperationInputSchema.infer

export const DescribeStacksInputSchema = type({
  'StackName?': type(StackNameSchema).and(
    type('unknown').describe(
      '<note> <p>If you don\'t pass a parameter to <code>StackName</code>, the API returns a response that describes all resources in the account. This requires <code>ListStacks</code> and <code>DescribeStacks</code> permissions.</p> <p>The IAM policy below can be added to IAM policies when you want to limit resource-level permissions and avoid returning a response when no parameter is sent in the request:</p> <p>{ "Version": "2012-10-17", "Statement": [{ "Effect": "Deny", "Action": "cloudformation:DescribeStacks", "NotResource": "arn:aws:cloudformation:*:*:stack/*/*" }] }</p> </note> <p>The name or the unique stack ID that\'s associated with the stack, which aren\'t always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack\'s name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string that identifies the next page of stacks that you want to retrieve.',
    ),
  ),
}).describe('The input for <a>DescribeStacks</a> action.')

export type DescribeStacksInput = typeof DescribeStacksInputSchema.infer

export const DescribeTypeInputSchema = type({
  'Type?': type(RegistryTypeSchema).and(
    type('unknown').describe(
      '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'Arn?': type(TypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'VersionId?': type(TypeVersionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>',
    ),
  ),
  'PublisherId?': type(PublisherIdSchema).and(
    type('unknown').describe(
      '<p>The publisher ID of the extension publisher.</p> <p>Extensions provided by Amazon Web Services are not assigned a publisher ID.</p>',
    ),
  ),
  'PublicVersionNumber?': type(PublicVersionNumberSchema).and(
    type('unknown').describe('The version number of a public third-party extension.'),
  ),
})

export type DescribeTypeInput = typeof DescribeTypeInputSchema.infer

export const DescribeTypeRegistrationInputSchema = type({
  RegistrationToken: type(RegistrationTokenSchema).and(
    type('unknown').describe(
      '<p>The identifier for this registration request.</p> <p>This registration token is generated by CloudFormation when you initiate a registration request using <a>RegisterType</a>.</p>',
    ),
  ),
})

export type DescribeTypeRegistrationInput = typeof DescribeTypeRegistrationInputSchema.infer

export const DetectStackDriftInputSchema = type({
  StackName: type(StackNameOrIdSchema).and(
    type('unknown').describe('The name of the stack for which you want to detect drift.'),
  ),
  'LogicalResourceIds?': type(LogicalResourceIdsSchema).and(
    type('unknown').describe('The logical names of any resources you want to use as filters.'),
  ),
})

export type DetectStackDriftInput = typeof DetectStackDriftInputSchema.infer

export const DetectStackResourceDriftInputSchema = type({
  StackName: type(StackNameOrIdSchema).and(
    type('unknown').describe('The name of the stack to which the resource belongs.'),
  ),
  LogicalResourceId: type(LogicalResourceIdSchema).and(
    type('unknown').describe(
      'The logical name of the resource for which to return drift information.',
    ),
  ),
})

export type DetectStackResourceDriftInput = typeof DetectStackResourceDriftInputSchema.infer

export const StackSetNameOrIdSchema = type('string').and(
  /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
)

export type StackSetNameOrId = typeof StackSetNameOrIdSchema.infer

export const DetectStackSetDriftInputSchema = type({
  StackSetName: type(StackSetNameOrIdSchema).and(
    type('unknown').describe(
      'The name of the stack set on which to perform the drift detection operation.',
    ),
  ),
  'OperationPreferences?': type(StackSetOperationPreferencesSchema).and(
    type('unknown').describe(
      '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
    ),
  ),
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(' <i>The ID of the stack set operation.</i> '),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type DetectStackSetDriftInput = typeof DetectStackSetDriftInputSchema.infer

export const EstimateTemplateCostInputSchema = type({
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>Conditional: You must pass <code>TemplateBody</code> or <code>TemplateURL</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
    ),
  ),
  'TemplateURL?': type(TemplateURLSchema).and(
    type('unknown').describe(
      '<p>Location of file containing the template body. The URL must point to a template that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'A list of <code>Parameter</code> structures that specify input parameters.',
    ),
  ),
}).describe('The input for an <a>EstimateTemplateCost</a> action.')

export type EstimateTemplateCostInput = typeof EstimateTemplateCostInputSchema.infer

export const ExecuteChangeSetInputSchema = type({
  ChangeSetName: type(ChangeSetNameOrIdSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of the change set that you want use to update the specified stack.',
    ),
  ),
  'StackName?': type(StackNameOrIdSchema).and(
    type('unknown').describe(
      "If you specified the name of a change set, specify the stack name or Amazon Resource Name (ARN) that's associated with the change set you want to execute.",
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "A unique identifier for this <code>ExecuteChangeSet</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to execute a change set to update a stack with the same name. You might retry <code>ExecuteChangeSet</code> requests to ensure that CloudFormation successfully received them.",
    ),
  ),
  'DisableRollback?': type(DisableRollbackSchema).and(
    type('unknown').describe(
      '<p>Preserves the state of previously provisioned resources when an operation fails. This parameter can\'t be specified when the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation was specified.</p> <ul> <li> <p> <code>True</code> - if the stack creation fails, do nothing. This is equivalent to specifying <code>DO_NOTHING</code> for the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation.</p> </li> <li> <p> <code>False</code> - if the stack creation fails, roll back the stack. This is equivalent to specifying <code>ROLLBACK</code> for the <code>OnStackFailure</code> parameter to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html">CreateChangeSet</a> API operation.</p> </li> </ul> <p>Default: <code>True</code> </p>',
    ),
  ),
  'RetainExceptOnCreate?': type(RetainExceptOnCreateSchema).and(
    type('unknown').describe(
      'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
    ),
  ),
}).describe('The input for the <a>ExecuteChangeSet</a> action.')

export type ExecuteChangeSetInput = typeof ExecuteChangeSetInputSchema.infer

export const GetStackPolicyInputSchema = type({
  StackName: type(StackNameSchema).and(
    type('unknown').describe(
      "The name or unique stack ID that's associated with the stack whose policy you want to get.",
    ),
  ),
}).describe('The input for the <a>GetStackPolicy</a> action.')

export type GetStackPolicyInput = typeof GetStackPolicyInputSchema.infer

export const GetTemplateInputSchema = type({
  'StackName?': type(StackNameSchema).and(
    type('unknown').describe(
      "<p>The name or the unique stack ID that's associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
    ),
  ),
  'ChangeSetName?': type(ChangeSetNameOrIdSchema).and(
    type('unknown').describe(
      'The name or Amazon Resource Name (ARN) of a change set for which CloudFormation returns the associated template. If you specify a name, you must also specify the <code>StackName</code>.',
    ),
  ),
  'TemplateStage?': type(TemplateStageSchema).and(
    type('unknown').describe(
      "<p>For templates that include transforms, the stage of the template that CloudFormation returns. To get the user-submitted template, specify <code>Original</code>. To get the template after CloudFormation has processed all transforms, specify <code>Processed</code>.</p> <p>If the template doesn't include transforms, <code>Original</code> and <code>Processed</code> return the same template. By default, CloudFormation specifies <code>Processed</code>.</p>",
    ),
  ),
}).describe('The input for a <a>GetTemplate</a> action.')

export type GetTemplateInput = typeof GetTemplateInputSchema.infer

export const TemplateSummaryConfigSchema = type({
  'TreatUnrecognizedResourceTypesAsWarnings?': type(
    TreatUnrecognizedResourceTypesAsWarningsSchema,
  ).and(
    type('unknown').describe(
      'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
    ),
  ),
}).describe('Options for the <code>GetTemplateSummary</code> API action.')

export type TemplateSummaryConfig = typeof TemplateSummaryConfigSchema.infer

export const GetTemplateSummaryInputSchema = type({
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information about templates, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
    ),
  ),
  'TemplateURL?': type(TemplateURLSchema).and(
    type('unknown').describe(
      '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information about templates, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
    ),
  ),
  'StackName?': type(StackNameOrIdSchema).and(
    type('unknown').describe(
      "<p>The name or the stack ID that's associated with the stack, which aren't always interchangeable. For running stacks, you can specify either the stack's name or its unique stack ID. For deleted stack, you must specify the unique stack ID.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>",
    ),
  ),
  'StackSetName?': type(StackSetNameOrIdSchema).and(
    type('unknown').describe(
      '<p>The name or unique ID of the stack set from which the stack was created.</p> <p>Conditional: You must specify only one of the following parameters: <code>StackName</code>, <code>StackSetName</code>, <code>TemplateBody</code>, or <code>TemplateURL</code>.</p>',
    ),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
  'TemplateSummaryConfig?': type(TemplateSummaryConfigSchema).and(
    type('unknown').describe(
      'Specifies options for the <code>GetTemplateSummary</code> API action.',
    ),
  ),
}).describe('The input for the <a>GetTemplateSummary</a> action.')

export type GetTemplateSummaryInput = typeof GetTemplateSummaryInputSchema.infer

export const HandlerErrorCodeSchema = type.enumerated(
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
)

export type HandlerErrorCode = typeof HandlerErrorCodeSchema.infer

export const StackIdListSchema = type(StackIdSchema).array()

export type StackIdList = typeof StackIdListSchema.infer

export const StackIdsUrlSchema = type('string')
  .and(/(s3:\/\/|http(s?):\/\/).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))

export type StackIdsUrl = typeof StackIdsUrlSchema.infer

export const ImportStacksToStackSetInputSchema = type({
  StackSetName: type(StackSetNameOrIdSchema).and(
    type('unknown').describe(
      'The name of the stack set. The name must be unique in the Region where you create your stack set.',
    ),
  ),
  'StackIds?': type(StackIdListSchema).and(
    type('unknown').describe(
      '<p>The IDs of the stacks you are importing into a stack set. You import up to 10 stacks per stack set at a time.</p> <p>Specify either <code>StackIds</code> or <code>StackIdsUrl</code>.</p>',
    ),
  ),
  'StackIdsUrl?': type(StackIdsUrlSchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 URL which contains list of stack ids to be inputted.</p> <p>Specify either <code>StackIds</code> or <code>StackIdsUrl</code>.</p>',
    ),
  ),
  'OrganizationalUnitIds?': type(OrganizationalUnitIdListSchema).and(
    type('unknown').describe(
      "The list of OU ID's to which the stacks being imported has to be mapped as deployment target.",
    ),
  ),
  'OperationPreferences?': type(StackSetOperationPreferencesSchema).and(
    type('unknown').describe(
      '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
    ),
  ),
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('A unique, user defined, identifier for the stack set operation.'),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>For service managed stack sets, specify <code>DELEGATED_ADMIN</code>.</p> </li> </ul>',
    ),
  ),
})

export type ImportStacksToStackSetInput = typeof ImportStacksToStackSetInputSchema.infer

export const ListChangeSetsInputSchema = type({
  StackName: type(StackNameOrIdSchema).and(
    type('unknown').describe(
      'The name or the Amazon Resource Name (ARN) of the stack for which you want to list change sets.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string (provided by the <a>ListChangeSets</a> response output) that identifies the next page of change sets that you want to retrieve.',
    ),
  ),
}).describe('The input for the <a>ListChangeSets</a> action.')

export type ListChangeSetsInput = typeof ListChangeSetsInputSchema.infer

export const ListExportsInputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string (provided by the <a>ListExports</a> response output) that identifies the next page of exported output values that you asked to retrieve.',
    ),
  ),
})

export type ListExportsInput = typeof ListExportsInputSchema.infer

export const ListImportsInputSchema = type({
  ExportName: type(ExportNameSchema).and(
    type('unknown').describe(
      'The name of the exported output value. CloudFormation returns the stack names that are importing this value.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string (provided by the <a>ListImports</a> response output) that identifies the next page of stacks that are importing the specified exported output value.',
    ),
  ),
})

export type ListImportsInput = typeof ListImportsInputSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListStackInstanceResourceDriftsInputSchema = type({
  StackSetName: type(StackSetNameOrIdSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack set that you want to list drifted resources for.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
  'StackInstanceResourceDriftStatuses?': type(StackResourceDriftStatusFiltersSchema).and(
    type('unknown').describe(
      "<p>The resource drift status of the stack instance. </p> <ul> <li> <p> <code>DELETED</code>: The resource differs from its expected template configuration in that the resource has been deleted.</p> </li> <li> <p> <code>MODIFIED</code>: One or more resource properties differ from their expected template values.</p> </li> <li> <p> <code>IN_SYNC</code>: The resource's actual configuration matches its expected template configuration.</p> </li> <li> <p> <code>NOT_CHECKED</code>: CloudFormation doesn't currently return this value.</p> </li> </ul>",
    ),
  ),
  StackInstanceAccount: type(AccountSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services account that you want to list resource drifts for.',
    ),
  ),
  StackInstanceRegion: type(RegionSchema).and(
    type('unknown').describe('The name of the Region where you want to list resource drifts.'),
  ),
  OperationId: type(ClientRequestTokenSchema).and(
    type('unknown').describe('The unique ID of the drift operation.'),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type ListStackInstanceResourceDriftsInput =
  typeof ListStackInstanceResourceDriftsInputSchema.infer

export const StackInstanceFiltersSchema = type(type(StackInstanceFilterSchema).array()).and(
  type('unknown[] <= 3'),
)

export type StackInstanceFilters = typeof StackInstanceFiltersSchema.infer

export const ListStackInstancesInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack set that you want to list stack instances for.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the previous request didn't return all the remaining results, the response's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackInstances</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
  'Filters?': type(StackInstanceFiltersSchema).and(
    type('unknown').describe('The filter to apply to stack instances'),
  ),
  'StackInstanceAccount?': type(AccountSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services account that you want to list stack instances for.',
    ),
  ),
  'StackInstanceRegion?': type(RegionSchema).and(
    type('unknown').describe('The name of the Region where you want to list stack instances.'),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type ListStackInstancesInput = typeof ListStackInstancesInputSchema.infer

export const ListStackResourcesInputSchema = type({
  StackName: type(StackNameSchema).and(
    type('unknown').describe(
      "<p>The name or the unique stack ID that is associated with the stack, which aren't always interchangeable:</p> <ul> <li> <p>Running stacks: You can specify either the stack's name or its unique stack ID.</p> </li> <li> <p>Deleted stacks: You must specify the unique stack ID.</p> </li> </ul> <p>Default: There is no default value.</p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string that identifies the next page of stack resources that you want to retrieve.',
    ),
  ),
}).describe('The input for the <a>ListStackResource</a> action.')

export type ListStackResourcesInput = typeof ListStackResourcesInputSchema.infer

export const OperationResultFiltersSchema = type(type(OperationResultFilterSchema).array()).and(
  type('unknown[] <= 1'),
)

export type OperationResultFilters = typeof OperationResultFiltersSchema.infer

export const ListStackSetOperationResultsInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack set that you want to get operation results for.',
    ),
  ),
  OperationId: type(ClientRequestTokenSchema).and(
    type('unknown').describe('The ID of the stack set operation.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the previous request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSetOperationResults</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
  'Filters?': type(OperationResultFiltersSchema).and(
    type('unknown').describe('The filter to apply to operation results.'),
  ),
})

export type ListStackSetOperationResultsInput = typeof ListStackSetOperationResultsInputSchema.infer

export const ListStackSetOperationsInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack set that you want to get operation summaries for.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSetOperations</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type ListStackSetOperationsInput = typeof ListStackSetOperationsInputSchema.infer

export const ListStackSetsInputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListStackSets</code> again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
  'Status?': type(StackSetStatusSchema).and(
    type('unknown').describe(
      'The status of the stack sets that you want to get summary information about.',
    ),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type ListStackSetsInput = typeof ListStackSetsInputSchema.infer

export const StackStatusFilterSchema = type(StackStatusSchema).array()

export type StackStatusFilter = typeof StackStatusFilterSchema.infer

export const ListStacksInputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string that identifies the next page of stacks that you want to retrieve.',
    ),
  ),
  'StackStatusFilter?': type(StackStatusFilterSchema).and(
    type('unknown').describe(
      'Stack status to use as a filter. Specify one or more stack status codes to list only stacks with the specified status codes. For a complete list of stack status codes, see the <code>StackStatus</code> parameter of the <a>Stack</a> data type.',
    ),
  ),
}).describe('The input for <a>ListStacks</a> action.')

export type ListStacksInput = typeof ListStacksInputSchema.infer

export const ListTypeRegistrationsInputSchema = type({
  'Type?': type(RegistryTypeSchema).and(
    type('unknown').describe(
      '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'TypeArn?': type(TypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'RegistrationStatusFilter?': type(RegistrationStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the extension registration request.</p> <p>The default is <code>IN_PROGRESS</code>.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
    ),
  ),
})

export type ListTypeRegistrationsInput = typeof ListTypeRegistrationsInputSchema.infer

export const ListTypeVersionsInputSchema = type({
  'Type?': type(RegistryTypeSchema).and(
    type('unknown').describe(
      '<p>The kind of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'Arn?': type(TypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request didn't return all of the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
    ),
  ),
  'DeprecatedStatus?': type(DeprecatedStatusSchema).and(
    type('unknown').describe(
      '<p>The deprecation status of the extension versions that you want to get summary information about.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension version is registered and can be used in CloudFormation operations, dependent on its provisioning behavior and visibility scope.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension version has been deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul> <p>The default is <code>LIVE</code>.</p>',
    ),
  ),
  'PublisherId?': type(PublisherIdSchema).and(
    type('unknown').describe(
      "<p>The publisher ID of the extension publisher.</p> <p>Extensions published by Amazon aren't assigned a publisher ID.</p>",
    ),
  ),
})

export type ListTypeVersionsInput = typeof ListTypeVersionsInputSchema.infer

export const TypeFiltersSchema = type({
  'Category?': type(CategorySchema).and(
    type('unknown').describe(
      '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
    ),
  ),
  'PublisherId?': type(PublisherIdSchema).and(
    type('unknown').describe(
      "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
    ),
  ),
  'TypeNamePrefix?': type(TypeNamePrefixSchema).and(
    type('unknown').describe('A prefix to use as a filter for results.'),
  ),
}).describe('Filter criteria to use in determining which extensions to return.')

export type TypeFilters = typeof TypeFiltersSchema.infer

export const ListTypesInputSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      '<p>The scope at which the extensions are visible and usable in CloudFormation operations.</p> <p>Valid values include:</p> <ul> <li> <p> <code>PRIVATE</code>: Extensions that are visible and usable within this account and Region. This includes:</p> <ul> <li> <p>Private extensions you have registered in this account and Region.</p> </li> <li> <p>Public extensions that you have activated in this account and Region.</p> </li> </ul> </li> <li> <p> <code>PUBLIC</code>: Extensions that are publicly visible and available to be activated within any Amazon Web Services account. This includes extensions from Amazon Web Services, in addition to third-party publishers.</p> </li> </ul> <p>The default is <code>PRIVATE</code>.</p>',
    ),
  ),
  'ProvisioningType?': type(ProvisioningTypeSchema).and(
    type('unknown').describe(
      "<p>For resource types, the provisioning behavior of the resource type. CloudFormation determines the provisioning type during registration, based on the types of handlers in the schema handler package submitted.</p> <p>Valid values include:</p> <ul> <li> <p> <code>FULLY_MUTABLE</code>: The resource type includes an update handler to process updates to the type during stack update operations.</p> </li> <li> <p> <code>IMMUTABLE</code>: The resource type doesn't include an update handler, so the type can't be updated and must instead be replaced during stack update operations.</p> </li> <li> <p> <code>NON_PROVISIONABLE</code>: The resource type doesn't include create, read, and delete handlers, and therefore can't actually be provisioned.</p> </li> </ul> <p>The default is <code>FULLY_MUTABLE</code>.</p>",
    ),
  ),
  'DeprecatedStatus?': type(DeprecatedStatusSchema).and(
    type('unknown').describe(
      '<p>The deprecation status of the extension that you want to get summary information about.</p> <p>Valid values include:</p> <ul> <li> <p> <code>LIVE</code>: The extension is registered for use in CloudFormation operations.</p> </li> <li> <p> <code>DEPRECATED</code>: The extension has been deregistered and can no longer be used in CloudFormation operations.</p> </li> </ul>',
    ),
  ),
  'Type?': type(RegistryTypeSchema).and(type('unknown').describe('The type of extension.')),
  'Filters?': type(TypeFiltersSchema).and(
    type('unknown').describe(
      '<p>Filter criteria to use in determining which extensions to return.</p> <p>Filters must be compatible with <code>Visibility</code> to return valid results. For example, specifying <code>AWS_TYPES</code> for <code>Category</code> and <code>PRIVATE</code> for <code>Visibility</code> returns an empty list of types, but specifying <code>PUBLIC</code> for <code>Visibility</code> returns the desired list.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "If the previous paginated request didn't return all the remaining results, the response object's <code>NextToken</code> parameter value is set to a token. To retrieve the next set of results, call this action again and assign that token to the request object's <code>NextToken</code> parameter. If there are no remaining results, the previous response object's <code>NextToken</code> parameter is set to <code>null</code>.",
    ),
  ),
})

export type ListTypesInput = typeof ListTypesInputSchema.infer

export const OperationStatusSchema = type("'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'")

export type OperationStatus = typeof OperationStatusSchema.infer

export const PublishTypeInputSchema = type({
  'Type?': type(ThirdPartyTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
    ),
  ),
  'Arn?': type(PrivateTypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
    ),
  ),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
    ),
  ),
  'PublicVersionNumber?': type(PublicVersionNumberSchema).and(
    type('unknown').describe(
      '<p>The version number to assign to this version of the extension.</p> <p>Use the following format, and adhere to semantic versioning when assigning a version number to your extension:</p> <p> <code>MAJOR.MINOR.PATCH</code> </p> <p>For more information, see <a href="https://semver.org/">Semantic Versioning 2.0.0</a>.</p> <p>If you don\'t specify a version number, CloudFormation increments the version number by one minor version release.</p> <p>You cannot specify a version number the first time you publish a type. CloudFormation automatically sets the first version number to be <code>1.0.0</code>.</p>',
    ),
  ),
})

export type PublishTypeInput = typeof PublishTypeInputSchema.infer

export const StatusMessageSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type StatusMessage = typeof StatusMessageSchema.infer

export const ResourceModelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type ResourceModel = typeof ResourceModelSchema.infer

export const RecordHandlerProgressInputSchema = type({
  BearerToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
    ),
  ),
  OperationStatus: type(OperationStatusSchema).and(
    type('unknown').describe(
      'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
    ),
  ),
  'CurrentOperationStatus?': type(OperationStatusSchema).and(
    type('unknown').describe(
      'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
    ),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
    ),
  ),
  'ErrorCode?': type(HandlerErrorCodeSchema).and(
    type('unknown').describe(
      'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
    ),
  ),
  'ResourceModel?': type(ResourceModelSchema).and(
    type('unknown').describe(
      'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>.',
    ),
  ),
})

export type RecordHandlerProgressInput = typeof RecordHandlerProgressInputSchema.infer

export const RegisterPublisherInputSchema = type({
  'AcceptTermsAndConditions?': type(AcceptTermsAndConditionsSchema).and(
    type('unknown').describe(
      '<p>Whether you accept the <a href="https://cloudformation-registry-documents.s3.amazonaws.com/Terms_and_Conditions_for_AWS_CloudFormation_Registry_Publishers.pdf">Terms and Conditions</a> for publishing extensions in the CloudFormation registry. You must accept the terms and conditions in order to register to publish public extensions to the CloudFormation registry.</p> <p>The default is <code>false</code>.</p>',
    ),
  ),
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe(
      '<p>If you are using a Bitbucket or GitHub account for identity verification, the Amazon Resource Name (ARN) for your connection to that account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
    ),
  ),
})

export type RegisterPublisherInput = typeof RegisterPublisherInputSchema.infer

export const S3UrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type S3Url = typeof S3UrlSchema.infer

export const RequestTokenSchema = type('string')
  .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RequestToken = typeof RequestTokenSchema.infer

export const RegisterTypeInputSchema = type({
  'Type?': type(RegistryTypeSchema).and(type('unknown').describe('The kind of extension.')),
  TypeName: type(TypeNameSchema).and(
    type('unknown').describe(
      "<p>The name of the extension being registered.</p> <p>We suggest that extension names adhere to the following patterns:</p> <ul> <li> <p>For resource types, <i>company_or_organization</i>::<i>service</i>::<i>type</i>.</p> </li> <li> <p>For modules, <i>company_or_organization</i>::<i>service</i>::<i>type</i>::MODULE.</p> </li> <li> <p>For hooks, <i>MyCompany</i>::<i>Testing</i>::<i>MyTestHook</i>.</p> </li> </ul> <note> <p>The following organization namespaces are reserved and can't be used in your extension names:</p> <ul> <li> <p> <code>Alexa</code> </p> </li> <li> <p> <code>AMZN</code> </p> </li> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>AWS</code> </p> </li> <li> <p> <code>Custom</code> </p> </li> <li> <p> <code>Dev</code> </p> </li> </ul> </note>",
    ),
  ),
  SchemaHandlerPackage: type(S3UrlSchema).and(
    type('unknown').describe(
      '<p>A URL to the S3 bucket containing the extension project package that contains the necessary files for the extension you want to register.</p> <p>For information about generating a schema handler package for the extension you want to register, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-cli-submit.html">submit</a> in the <i>CloudFormation CLI User Guide</i>.</p> <note> <p>The user registering the extension must be able to access the package in the S3 bucket. That\'s, the user needs to have <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html">GetObject</a> permissions for the schema handler package. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_amazons3.html">Actions, Resources, and Condition Keys for Amazon S3</a> in the <i>Identity and Access Management User Guide</i>.</p> </note>',
    ),
  ),
  'LoggingConfig?': type(LoggingConfigSchema).and(
    type('unknown').describe('Specifies logging configuration information for an extension.'),
  ),
  'ExecutionRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role for CloudFormation to assume when invoking the extension.</p> <p>For CloudFormation to assume the specified execution role, the role must contain a trust relationship with the CloudFormation service principle (<code>resources.cloudformation.amazonaws.com</code>). For more information about adding trust relationships, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-managingrole-editing-console.html#roles-managingrole_edit-trust-policy">Modifying a role trust policy</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>If your extension calls Amazon Web Services APIs in any of its handlers, you must create an <i> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM execution role</a> </i> that includes the necessary permissions to call those Amazon Web Services APIs, and provision that execution role in your account. When CloudFormation needs to invoke the resource type handler, CloudFormation assumes this execution role to create a temporary session token, which it then passes to the resource type handler, thereby supplying your resource type with the appropriate credentials.</p>',
    ),
  ),
  'ClientRequestToken?': type(RequestTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that acts as an idempotency key for this registration request. Specifying a client request token prevents CloudFormation from generating more than one version of an extension from the same registration request, even if the request is submitted multiple times.',
    ),
  ),
})

export type RegisterTypeInput = typeof RegisterTypeInputSchema.infer

export const ResourceSignalStatusSchema = type("'SUCCESS' | 'FAILURE'")

export type ResourceSignalStatus = typeof ResourceSignalStatusSchema.infer

export const ResourceSignalUniqueIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceSignalUniqueId = typeof ResourceSignalUniqueIdSchema.infer

export const RollbackStackInputSchema = type({
  StackName: type(StackNameOrIdSchema).and(
    type('unknown').describe("The name that's associated with the stack."),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Identity and Access Management role that CloudFormation assumes to rollback the stack.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe('A unique identifier for this <code>RollbackStack</code> request.'),
  ),
  'RetainExceptOnCreate?': type(RetainExceptOnCreateSchema).and(
    type('unknown').describe(
      'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
    ),
  ),
})

export type RollbackStackInput = typeof RollbackStackInputSchema.infer

export const S3BucketSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const SetStackPolicyInputSchema = type({
  StackName: type(StackNameSchema).and(
    type('unknown').describe(
      'The name or unique stack ID that you want to associate a policy with.',
    ),
  ),
  'StackPolicyBody?': type(StackPolicyBodySchema).and(
    type('unknown').describe(
      'Structure containing the stack policy body. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html"> Prevent updates to stack resources</a> in the CloudFormation User Guide. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
    ),
  ),
  'StackPolicyURL?': type(StackPolicyURLSchema).and(
    type('unknown').describe(
      'Location of a file containing the stack policy. The URL must point to a policy (maximum size: 16 KB) located in an Amazon S3 bucket in the same Amazon Web Services Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.',
    ),
  ),
}).describe('The input for the <a>SetStackPolicy</a> action.')

export type SetStackPolicyInput = typeof SetStackPolicyInputSchema.infer

export const SetTypeConfigurationInputSchema = type({
  'TypeArn?': type(TypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the extension, in this account and Region.</p> <p>For public extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ActivateType.html">activate the type</a> in this account and Region. For private extensions, this will be the ARN assigned when you <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">register the type</a> in this account and Region.</p> <p>Do not include the extension versions suffix at the end of the ARN. You can set the configuration for an extension, but not for a specific extension version.</p>',
    ),
  ),
  Configuration: type(TypeConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration data for the extension, in this account and Region.</p> <p>The configuration data must be formatted as JSON, and validate against the schema returned in the <code>ConfigurationSchema</code> response element of <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-model.html#resource-type-howto-configuration">Defining account-level configuration data for an extension</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
    ),
  ),
  'ConfigurationAlias?': type(TypeConfigurationAliasSchema).and(
    type('unknown').describe(
      '<p>An alias by which to refer to this extension configuration data.</p> <p>Conditional: Specifying a configuration alias is required when setting a configuration for a resource type extension.</p>',
    ),
  ),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
    ),
  ),
  'Type?': type(ThirdPartyTypeSchema).and(
    type('unknown').describe(
      '<p>The type of extension.</p> <p>Conditional: You must specify <code>ConfigurationArn</code>, or <code>Type</code> and <code>TypeName</code>.</p>',
    ),
  ),
})

export type SetTypeConfigurationInput = typeof SetTypeConfigurationInputSchema.infer

export const SetTypeDefaultVersionInputSchema = type({
  'Arn?': type(PrivateTypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the extension for which you want version summary information.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'Type?': type(RegistryTypeSchema).and(
    type('unknown').describe(
      '<p>The kind of extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension.</p> <p>Conditional: You must specify either <code>TypeName</code> and <code>Type</code>, or <code>Arn</code>.</p>',
    ),
  ),
  'VersionId?': type(TypeVersionIdSchema).and(
    type('unknown').describe(
      'The ID of a specific version of the extension. The version ID is the value at the end of the Amazon Resource Name (ARN) assigned to the extension version when it is registered.',
    ),
  ),
})

export type SetTypeDefaultVersionInput = typeof SetTypeDefaultVersionInputSchema.infer

export const SignalResourceInputSchema = type({
  StackName: type(StackNameOrIdSchema).and(
    type('unknown').describe(
      'The stack name or unique stack ID that includes the resource that you want to signal.',
    ),
  ),
  LogicalResourceId: type(LogicalResourceIdSchema).and(
    type('unknown').describe(
      'The logical ID of the resource that you want to signal. The logical ID is the name of the resource that given in the template.',
    ),
  ),
  UniqueId: type(ResourceSignalUniqueIdSchema).and(
    type('unknown').describe(
      'A unique ID of the signal. When you signal Amazon EC2 instances or Auto Scaling groups, specify the instance ID that you are signaling as the unique ID. If you send multiple signals to a single resource (such as signaling a wait condition), each signal requires a different unique ID.',
    ),
  ),
  Status: type(ResourceSignalStatusSchema).and(
    type('unknown').describe(
      'The status of the signal, which is either success or failure. A failure signal causes CloudFormation to immediately fail the stack creation or update.',
    ),
  ),
}).describe('The input for the <a>SignalResource</a> action.')

export type SignalResourceInput = typeof SignalResourceInputSchema.infer

export const StackPolicyDuringUpdateBodySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type StackPolicyDuringUpdateBody = typeof StackPolicyDuringUpdateBodySchema.infer

export const StackPolicyDuringUpdateURLSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters'))

export type StackPolicyDuringUpdateURL = typeof StackPolicyDuringUpdateURLSchema.infer

export const StopStackSetOperationInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack set that you want to stop the operation for.',
    ),
  ),
  OperationId: type(ClientRequestTokenSchema).and(
    type('unknown').describe('The ID of the stack operation.'),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type StopStackSetOperationInput = typeof StopStackSetOperationInputSchema.infer

export const TestTypeInputSchema = type({
  'Arn?': type(TypeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the extension.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
    ),
  ),
  'Type?': type(ThirdPartyTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the extension to test.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
    ),
  ),
  'TypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the extension to test.</p> <p>Conditional: You must specify <code>Arn</code>, or <code>TypeName</code> and <code>Type</code>.</p>',
    ),
  ),
  'VersionId?': type(TypeVersionIdSchema).and(
    type('unknown').describe(
      "<p>The version of the extension to test.</p> <p>You can specify the version id with either <code>Arn</code>, or with <code>TypeName</code> and <code>Type</code>.</p> <p>If you don't specify a version, CloudFormation uses the default version of the extension in this account and Region for testing.</p>",
    ),
  ),
  'LogDeliveryBucket?': type(S3BucketSchema).and(
    type('unknown').describe(
      '<p>The S3 bucket to which CloudFormation delivers the contract test execution logs.</p> <p>CloudFormation delivers the logs by the time contract testing has completed and the extension has been assigned a test type status of <code>PASSED</code> or <code>FAILED</code>.</p> <p>The user calling <code>TestType</code> must be able to access items in the specified S3 bucket. Specifically, the user needs the following permissions:</p> <ul> <li> <p> <code>GetObject</code> </p> </li> <li> <p> <code>PutObject</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazons3.html">Actions, Resources, and Condition Keys for Amazon S3</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
    ),
  ),
})

export type TestTypeInput = typeof TestTypeInputSchema.infer

export const UpdateStackInputSchema = type({
  StackName: type(StackNameSchema).and(
    type('unknown').describe('The name or unique stack ID of the stack to update.'),
  ),
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. (For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.)</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
    ),
  ),
  'TemplateURL?': type(TemplateURLSchema).and(
    type('unknown').describe(
      '<p>Location of file containing the template body. The URL must point to a template that\'s located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
    ),
  ),
  'UsePreviousTemplate?': type(UsePreviousTemplateSchema).and(
    type('unknown').describe(
      '<p>Reuse the existing template that is associated with the stack that you are updating.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code>, <code>TemplateURL</code>, or set the <code>UsePreviousTemplate</code> to <code>true</code>.</p>',
    ),
  ),
  'StackPolicyDuringUpdateBody?': type(StackPolicyDuringUpdateBodySchema).and(
    type('unknown').describe(
      "<p>Structure containing the temporary overriding stack policy body. You can specify either the <code>StackPolicyDuringUpdateBody</code> or the <code>StackPolicyDuringUpdateURL</code> parameter, but not both.</p> <p>If you want to update protected resources, specify a temporary overriding stack policy during this update. If you don't specify a stack policy, the current policy that is associated with the stack will be used.</p>",
    ),
  ),
  'StackPolicyDuringUpdateURL?': type(StackPolicyDuringUpdateURLSchema).and(
    type('unknown').describe(
      "<p>Location of a file containing the temporary overriding stack policy. The URL must point to a policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyDuringUpdateBody</code> or the <code>StackPolicyDuringUpdateURL</code> parameter, but not both.</p> <p>If you want to update protected resources, specify a temporary overriding stack policy during this update. If you don't specify a stack policy, the current policy that is associated with the stack will be used.</p>",
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'A list of <code>Parameter</code> structures that specify input parameters for the stack. For more information, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html">Parameter</a> data type.',
    ),
  ),
  'Capabilities?': type(CapabilitiesSchema).and(
    type('unknown').describe(
      '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to update the stack.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we suggest that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html">AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some template contain macros. Macros perform custom processing on templates; this can include simple actions like find-and-replace operations, all the way to extensive transformations of entire templates. Because of this, users typically create a change set from the processed template, so that they can review the changes resulting from the macros before actually updating the stack. If your stack template contains one or more macros, and you choose to update a stack directly from the processed template, without first reviewing the resulting changes in a change set, you must acknowledge this capability. This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.</p> <p>If you want to update a stack from a stack template that contains macros <i>and</i> nested stacks, you must update the stack directly from the template using this capability.</p> <important> <p>You should only update stacks directly from a stack template that contains macros if you know what processing the macro performs.</p> <p>Each macro relies on an underlying Lambda service function for processing stack templates. Be aware that the Lambda function owner can update the function operation without CloudFormation being notified.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> </li> </ul>',
    ),
  ),
  'ResourceTypes?': type(ResourceTypesSchema).and(
    type('unknown').describe(
      '<p>The template resource types that you have permissions to work with for this update stack action, such as <code>AWS::EC2::Instance</code>, <code>AWS::EC2::*</code>, or <code>Custom::MyCustomInstance</code>.</p> <p>If the list of resource types doesn\'t include a resource that you\'re updating, the stack update fails. By default, CloudFormation grants permissions to all resource types. Identity and Access Management (IAM) uses this parameter for CloudFormation-specific condition keys in IAM policies. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-template.html">Controlling Access with Identity and Access Management</a>.</p>',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFormation assumes to update the stack. CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always uses this role for all future operations on the stack. Provided that users have permission to operate on the stack, CloudFormation uses this role even if the users don't have permission to pass it. Ensure that the role grants least privilege.</p> <p>If you don't specify a value, CloudFormation uses the role that was previously associated with the stack. If no role is available, CloudFormation uses a temporary session that is generated from your user credentials.</p>",
    ),
  ),
  'RollbackConfiguration?': type(RollbackConfigurationSchema).and(
    type('unknown').describe(
      'The rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.',
    ),
  ),
  'StackPolicyBody?': type(StackPolicyBodySchema).and(
    type('unknown').describe(
      "<p>Structure containing a new stack policy body. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.</p> <p>You might update the stack policy, for example, in order to protect a new resource that you created during a stack update. If you don't specify a stack policy, the current policy that is associated with the stack is unchanged.</p>",
    ),
  ),
  'StackPolicyURL?': type(StackPolicyURLSchema).and(
    type('unknown').describe(
      "<p>Location of a file containing the updated stack policy. The URL must point to a policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. You can specify either the <code>StackPolicyBody</code> or the <code>StackPolicyURL</code> parameter, but not both.</p> <p>You might update the stack policy, for example, in order to protect a new resource that you created during a stack update. If you don't specify a stack policy, the current policy that is associated with the stack is unchanged.</p>",
    ),
  ),
  'NotificationARNs?': type(NotificationARNsSchema).and(
    type('unknown').describe(
      'Amazon Simple Notification Service topic Amazon Resource Names (ARNs) that CloudFormation associates with the stack. Specify an empty list to remove all notification topics.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>Key-value pairs to associate with this stack. CloudFormation also propagates these tags to supported resources in the stack. You can specify a maximum number of 50 tags.</p> <p>If you don't specify this parameter, CloudFormation doesn't modify the stack's tags. If you specify an empty value, CloudFormation removes all associated tags.</p>",
    ),
  ),
  'DisableRollback?': type(DisableRollbackSchema).and(
    type('unknown').describe(
      '<p>Preserve the state of previously provisioned resources when an operation fails.</p> <p>Default: <code>False</code> </p>',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "<p>A unique identifier for this <code>UpdateStack</code> request. Specify this token if you plan to retry requests so that CloudFormation knows that you're not attempting to update a stack with the same name. You might retry <code>UpdateStack</code> requests to ensure that CloudFormation successfully received them.</p> <p>All events triggered by a given stack operation are assigned the same client request token, which you can use to track operations. For example, if you execute a <code>CreateStack</code> operation with the token <code>token1</code>, then all the <code>StackEvents</code> generated by that operation will have <code>ClientRequestToken</code> set as <code>token1</code>.</p> <p>In the console, stack operations display the client request token on the Events tab. Stack operations that are initiated from the console use the token format <i>Console-StackOperation-ID</i>, which helps you easily identify the stack operation . For example, if you create a stack using the console, each stack event would be assigned the same token in the following format: <code>Console-CreateStack-7f59c3cf-00d2-40c7-b2ff-e75db0987002</code>.</p>",
    ),
  ),
  'RetainExceptOnCreate?': type(RetainExceptOnCreateSchema).and(
    type('unknown').describe(
      'This deletion policy deletes newly created resources, but retains existing resources, when a stack operation is rolled back. This ensures new, empty, and unused resources are deleted, while critical resources and their data are retained. <code>RetainExceptOnCreate</code> can be specified for any resource that supports the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html"> DeletionPolicy</a> attribute.',
    ),
  ),
}).describe('The input for an <a>UpdateStack</a> action.')

export type UpdateStackInput = typeof UpdateStackInputSchema.infer

export const UpdateStackInstancesInputSchema = type({
  StackSetName: type(StackSetNameOrIdSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack set associated with the stack instances.',
    ),
  ),
  'Accounts?': type(AccountListSchema).and(
    type('unknown').describe(
      '<p>[Self-managed permissions] The names of one or more Amazon Web Services accounts for which you want to update parameter values for stack instances. The overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>',
    ),
  ),
  'DeploymentTargets?': type(DeploymentTargetsSchema).and(
    type('unknown').describe(
      "<p>[Service-managed permissions] The Organizations accounts for which you want to update parameter values for stack instances. If your update targets OUs, the overridden parameter values only apply to the accounts that are currently in the target OUs and their child OUs. Accounts added to the target OUs and their child OUs in the future won't use the overridden values.</p> <p>You can specify <code>Accounts</code> or <code>DeploymentTargets</code>, but not both.</p>",
    ),
  ),
  Regions: type(RegionListSchema).and(
    type('unknown').describe(
      'The names of one or more Amazon Web Services Regions in which you want to update parameter values for stack instances. The overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions.',
    ),
  ),
  'ParameterOverrides?': type(ParametersSchema).and(
    type('unknown').describe(
      "<p>A list of input parameters whose values you want to update for the specified stack instances.</p> <p>Any overridden parameter values will be applied to all stack instances in the specified accounts and Amazon Web Services Regions. When specifying parameters and their values, be aware of how CloudFormation sets parameter values during stack instance update operations:</p> <ul> <li> <p>To override the current value for a parameter, include the parameter and specify its value.</p> </li> <li> <p>To leave an overridden parameter set to its present value, include the parameter and specify <code>UsePreviousValue</code> as <code>true</code>. (You can't specify both a value and set <code>UsePreviousValue</code> to <code>true</code>.)</p> </li> <li> <p>To set an overridden parameter back to the value specified in the stack set, specify a parameter list but don't include the parameter in the list.</p> </li> <li> <p>To leave all parameters set to their present values, don't specify this property at all.</p> </li> </ul> <p>During stack set updates, any parameter values overridden for a stack instance aren't updated, but retain their overridden value.</p> <p>You can only override the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <code>UpdateStackSet</code> to update the stack set template. If you add a parameter to a template, before you can override the parameter value specified in the stack set you must first use <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html\">UpdateStackSet</a> to update all stack instances with the updated template and parameter value specified in the stack set. Once a stack instance has been updated with the new parameter, you can then override the parameter value using <code>UpdateStackInstances</code>.</p>",
    ),
  ),
  'OperationPreferences?': type(StackSetOperationPreferencesSchema).and(
    type('unknown').describe(
      'Preferences for how CloudFormation performs this stack set operation.',
    ),
  ),
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "<p>The unique identifier for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, the SDK generates one automatically.</p>",
    ),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
})

export type UpdateStackInstancesInput = typeof UpdateStackInstancesInputSchema.infer

export const UpdateStackSetInputSchema = type({
  StackSetName: type(StackSetNameSchema).and(
    type('unknown').describe('The name or unique ID of the stack set that you want to update.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A brief description of updates that you are making.'),
  ),
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      '<p>The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>',
    ),
  ),
  'TemplateURL?': type(TemplateURLSchema).and(
    type('unknown').describe(
      '<p>The location of the file that contains the template body. The URL must point to a template (maximum size: 460,800 bytes) that is located in an Amazon S3 bucket or a Systems Manager document. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>',
    ),
  ),
  'UsePreviousTemplate?': type(UsePreviousTemplateSchema).and(
    type('unknown').describe(
      "<p>Use the existing template that's associated with the stack set that you're updating.</p> <p>Conditional: You must specify only one of the following parameters: <code>TemplateBody</code> or <code>TemplateURL</code>—or set <code>UsePreviousTemplate</code> to true.</p>",
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe('A list of input parameters for the stack set template.'),
  ),
  'Capabilities?': type(CapabilitiesSchema).and(
    type('unknown').describe(
      '<p>In some cases, you must explicitly acknowledge that your stack template contains certain capabilities in order for CloudFormation to update the stack set and its associated stack instances.</p> <ul> <li> <p> <code>CAPABILITY_IAM</code> and <code>CAPABILITY_NAMED_IAM</code> </p> <p>Some stack templates might include resources that can affect permissions in your Amazon Web Services account; for example, by creating new Identity and Access Management (IAM) users. For those stacks sets, you must explicitly acknowledge this by specifying one of these capabilities.</p> <p>The following IAM resources require you to specify either the <code>CAPABILITY_IAM</code> or <code>CAPABILITY_NAMED_IAM</code> capability.</p> <ul> <li> <p>If you have IAM resources, you can specify either capability.</p> </li> <li> <p>If you have IAM resources with custom names, you <i>must</i> specify <code>CAPABILITY_NAMED_IAM</code>.</p> </li> <li> <p>If you don\'t specify either of these capabilities, CloudFormation returns an <code>InsufficientCapabilities</code> error.</p> </li> </ul> <p>If your stack template contains these resources, we recommend that you review all permissions associated with them and edit their permissions if necessary.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-accesskey.html"> AWS::IAM::AccessKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html"> AWS::IAM::Group</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html"> AWS::IAM::InstanceProfile</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-policy.html"> AWS::IAM::Policy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html"> AWS::IAM::Role</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-user.html"> AWS::IAM::User</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-addusertogroup.html"> AWS::IAM::UserToGroupAddition</a> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/using-iam-template.html#capabilities">Acknowledging IAM Resources in CloudFormation Templates</a>.</p> </li> <li> <p> <code>CAPABILITY_AUTO_EXPAND</code> </p> <p>Some templates reference macros. If your stack set template references one or more macros, you must update the stack set directly from the processed template, without first reviewing the resulting changes in a change set. To update the stack set directly, you must acknowledge this capability. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/template-macros.html">Using CloudFormation Macros to Perform Custom Processing on Templates</a>.</p> <important> <p>Stack sets with service-managed permissions do not currently support the use of macros in templates. (This includes the <a href="https://docs.aws.amazon.com/AWSCloudFormation/create-reusable-transform-function-snippets-and-add-to-your-template-with-aws-include-transform.html">AWS::Include</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/transform-aws-serverless.html">AWS::Serverless</a> transforms, which are macros hosted by CloudFormation.) Even if you specify this capability for a stack set with service-managed permissions, if you reference a macro in your template the stack set operation will fail.</p> </important> </li> </ul>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "<p>The key-value pairs to associate with this stack set and the stacks created from it. CloudFormation also propagates these tags to supported resources that are created in the stacks. You can specify a maximum number of 50 tags.</p> <p>If you specify tags for this parameter, those tags replace any list of tags that are currently associated with this stack set. This means:</p> <ul> <li> <p>If you don't specify this parameter, CloudFormation doesn't modify the stack's tags.</p> </li> <li> <p>If you specify <i>any</i> tags using this parameter, you must specify <i>all</i> the tags that you want associated with this stack set, even tags you've specified before (for example, when creating the stack set or during a previous update of the stack set.). Any tags that you don't include in the updated list of tags are removed from the stack set, and therefore from the stacks and resources as well.</p> </li> <li> <p>If you specify an empty value, CloudFormation removes all currently associated tags.</p> </li> </ul> <p>If you specify new tags as part of an <code>UpdateStackSet</code> action, CloudFormation checks to see if you have the required IAM permission to tag resources. If you omit tags that are currently associated with the stack set from the list of tags you specify, CloudFormation assumes that you want to remove those tags from the stack set, and checks to see if you have permission to untag resources. If you don't have the necessary permission(s), the entire <code>UpdateStackSet</code> action fails with an <code>access denied</code> error, and the stack set is not updated.</p>",
    ),
  ),
  'OperationPreferences?': type(StackSetOperationPreferencesSchema).and(
    type('unknown').describe(
      'Preferences for how CloudFormation performs this stack set operation.',
    ),
  ),
  'AdministrationRoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role to use to update this stack set.</p> <p>Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/stacksets-prereqs.html">Granting Permissions for Stack Set Operations</a> in the <i>CloudFormation User Guide</i>.</p> <p>If you specified a customized administrator role when you created the stack set, you must specify a customized administrator role, even if it is the same customized administrator role used with this stack set previously.</p>',
    ),
  ),
  'ExecutionRoleName?': type(ExecutionRoleNameSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM execution role to use to update the stack set. If you do not specify an execution role, CloudFormation uses the <code>AWSCloudFormationStackSetExecutionRole</code> role for the stack set operation.</p> <p>Specify an IAM role only if you are using customized execution roles to control which stack resources users and groups can include in their stack sets.</p> <p>If you specify a customized execution role, CloudFormation uses that role to update the stack. If you do not specify a customized execution role, CloudFormation performs the update using the role previously associated with the stack set, so long as you have permissions to perform operations on the stack set.</p>',
    ),
  ),
  'DeploymentTargets?': type(DeploymentTargetsSchema).and(
    type('unknown').describe(
      "<p>[Service-managed permissions] The Organizations accounts in which to update associated stack instances.</p> <p>To update all the stack instances associated with this stack set, do not specify <code>DeploymentTargets</code> or <code>Regions</code>.</p> <p>If the stack set update includes changes to the template (that is, if <code>TemplateBody</code> or <code>TemplateURL</code> is specified), or the <code>Parameters</code>, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Amazon Web Services Regions. If the stack set update doesn't include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Regions, while leaving all other stack instances with their existing stack instance status.</p>",
    ),
  ),
  'PermissionModel?': type(PermissionModelsSchema).and(
    type('unknown').describe(
      '<p>Describes how the IAM roles required for stack set operations are created. You cannot modify <code>PermissionModel</code> if there are stack instances associated with your stack set.</p> <ul> <li> <p>With <code>self-managed</code> permissions, you must create the administrator and execution roles required to deploy to target accounts. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-self-managed.html">Grant Self-Managed Stack Set Permissions</a>.</p> </li> <li> <p>With <code>service-managed</code> permissions, StackSets automatically creates the IAM roles required to deploy to accounts managed by Organizations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-prereqs-service-managed.html">Grant Service-Managed Stack Set Permissions</a>.</p> </li> </ul>',
    ),
  ),
  'AutoDeployment?': type(AutoDeploymentSchema).and(
    type('unknown').describe(
      "<p>[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).</p> <p>If you specify <code>AutoDeployment</code>, don't specify <code>DeploymentTargets</code> or <code>Regions</code>.</p>",
    ),
  ),
  'OperationId?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      "<p>The unique ID for this stack set operation.</p> <p>The operation ID also functions as an idempotency token, to ensure that CloudFormation performs the stack set operation only once, even if you retry the request multiple times. You might retry stack set operation requests to ensure that CloudFormation successfully received them.</p> <p>If you don't specify an operation ID, CloudFormation generates one automatically.</p> <p>Repeating this stack set operation with a new operation ID retries all stack instances whose status is <code>OUTDATED</code>.</p>",
    ),
  ),
  'Accounts?': type(AccountListSchema).and(
    type('unknown').describe(
      "<p>[Self-managed permissions] The accounts in which to update associated stack instances. If you specify accounts, you must also specify the Amazon Web Services Regions in which to update stack set instances.</p> <p>To update <i>all</i> the stack instances associated with this stack set, don't specify the <code>Accounts</code> or <code>Regions</code> properties.</p> <p>If the stack set update includes changes to the template (that is, if the <code>TemplateBody</code> or <code>TemplateURL</code> properties are specified), or the <code>Parameters</code> property, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Amazon Web Services Regions. If the stack set update does not include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Amazon Web Services Regions, while leaving all other stack instances with their existing stack instance status.</p>",
    ),
  ),
  'Regions?': type(RegionListSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services Regions in which to update associated stack instances. If you specify Regions, you must also specify accounts in which to update stack set instances.</p> <p>To update <i>all</i> the stack instances associated with this stack set, do not specify the <code>Accounts</code> or <code>Regions</code> properties.</p> <p>If the stack set update includes changes to the template (that is, if the <code>TemplateBody</code> or <code>TemplateURL</code> properties are specified), or the <code>Parameters</code> property, CloudFormation marks all stack instances with a status of <code>OUTDATED</code> prior to updating the stack instances in the specified accounts and Regions. If the stack set update does not include changes to the template or parameters, CloudFormation updates the stack instances in the specified accounts and Regions, while leaving all other stack instances with their existing stack instance status.</p>',
    ),
  ),
  'CallAs?': type(CallAsSchema).and(
    type('unknown').describe(
      '<p>[Service-managed permissions] Specifies whether you are acting as an account administrator in the organization\'s management account or as a delegated administrator in a member account.</p> <p>By default, <code>SELF</code> is specified. Use <code>SELF</code> for stack sets with self-managed permissions.</p> <ul> <li> <p>If you are signed in to the management account, specify <code>SELF</code>.</p> </li> <li> <p>If you are signed in to a delegated administrator account, specify <code>DELEGATED_ADMIN</code>.</p> <p>Your Amazon Web Services account must be registered as a delegated administrator in the management account. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html">Register a delegated administrator</a> in the <i>CloudFormation User Guide</i>.</p> </li> </ul>',
    ),
  ),
  'ManagedExecution?': type(ManagedExecutionSchema).and(
    type('unknown').describe(
      'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
    ),
  ),
})

export type UpdateStackSetInput = typeof UpdateStackSetInputSchema.infer

export const UpdateTerminationProtectionInputSchema = type({
  EnableTerminationProtection: type(EnableTerminationProtectionSchema).and(
    type('unknown').describe('Whether to enable termination protection on the specified stack.'),
  ),
  StackName: type(StackNameOrIdSchema).and(
    type('unknown').describe(
      'The name or unique ID of the stack for which you want to set termination protection.',
    ),
  ),
})

export type UpdateTerminationProtectionInput = typeof UpdateTerminationProtectionInputSchema.infer

export const ValidateTemplateInputSchema = type({
  'TemplateBody?': type(TemplateBodySchema).and(
    type('unknown').describe(
      '<p>Structure containing the template body with a minimum length of 1 byte and a maximum length of 51,200 bytes. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
    ),
  ),
  'TemplateURL?': type(TemplateURLSchema).and(
    type('unknown').describe(
      '<p>Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that is located in an Amazon S3 bucket or a Systems Manager document. For more information, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-anatomy.html">Template Anatomy</a> in the CloudFormation User Guide.</p> <p>Conditional: You must pass <code>TemplateURL</code> or <code>TemplateBody</code>. If both are passed, only <code>TemplateBody</code> is used.</p>',
    ),
  ),
}).describe('The input for <a>ValidateTemplate</a> action.')

export type ValidateTemplateInput = typeof ValidateTemplateInputSchema.infer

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

export const getActionActivateOrganizationsAccessHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ActivateOrganizationsAccess'", Version: "'2010-05-15'" })[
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
})

export const postActionActivateOrganizationsAccessHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ActivateOrganizationsAccess'", Version: "'2010-05-15'" })[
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
})

export const getActionActivateTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      'PublicTypeArn?': type('string')
        .and(
          /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\/.+\/[0-9a-zA-Z]{12,40}\/.+/,
        )
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'PublisherId?': type('string')
        .and(/[0-9a-zA-Z]{12,40}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'TypeNameAlias?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'AutoUpdate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'LoggingConfig?': type({
        LogRoleArn: type(RoleArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
          ),
        ),
        LogGroupName: type(LogGroupNameSchema).and(
          type('unknown').describe(
            "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
          ),
        ),
      }).describe('Contains logging configuration information for an extension.'),
      'ExecutionRoleArn?': type('string')
        .and(/arn:.+:iam::[0-9]{12}:role\/.+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'VersionBump?': "'MAJOR' | 'MINOR'",
      'MajorVersion?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100000'),
      Action: "'ActivateType'",
      Version: "'2010-05-15'",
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

export const postActionActivateTypeHandler = defineHandler({
  query: { '~standard': type({ Action: "'ActivateType'", Version: "'2010-05-15'" })['~standard'] },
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

export const getActionBatchDescribeTypeConfigurationsHandler = defineHandler({
  query: {
    '~standard': type({
      TypeConfigurationIdentifiers: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TypeConfigurationIdentifierSchema).array()).and(type('unknown[] >= 1')),
      ),
      Action: "'BatchDescribeTypeConfigurations'",
      Version: "'2010-05-15'",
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

export const postActionBatchDescribeTypeConfigurationsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'BatchDescribeTypeConfigurations'", Version: "'2010-05-15'" })[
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
})

export const getActionCancelUpdateStackHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: 'string',
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'CancelUpdateStack'",
      Version: "'2010-05-15'",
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

export const postActionCancelUpdateStackHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CancelUpdateStack'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionContinueUpdateRollbackHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'RoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'ResourcesToSkip?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceToSkipSchema).array(),
      ),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'ContinueUpdateRollback'",
      Version: "'2010-05-15'",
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

export const postActionContinueUpdateRollbackHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ContinueUpdateRollback'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionCreateChangeSetHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'TemplateBody?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'TemplateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'UsePreviousTemplate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ParameterKey?': type(ParameterKeySchema).and(
              type('unknown').describe(
                "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
              ),
            ),
            'ParameterValue?': type(ParameterValueSchema).and(
              type('unknown').describe('The input value associated with the parameter.'),
            ),
            'UsePreviousValue?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
              ),
            ),
            'ResolvedValue?': type(ParameterValueSchema).and(
              type('unknown').describe(
                'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
              ),
            ),
          }).describe('The Parameter data type.'),
        ).array(),
      ),
      'Capabilities?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CapabilitySchema).array(),
      ),
      'ResourceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceTypeSchema).array(),
      ),
      'RoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'RollbackConfiguration?': type({
        'RollbackTriggers?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(RollbackTriggerSchema).array()).and(type('unknown[] <= 5')),
          ),
        ).and(
          type('unknown').describe(
            "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
          ),
        ),
        'MonitoringTimeInMinutes?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 180'),
        ).and(
          type('unknown').describe(
            '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
          ),
        ),
      }).describe(
        '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
      ),
      'NotificationARNs?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NotificationARNSchema).array()).and(type('unknown[] <= 5')),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      ChangeSetName: type('string')
        .and(/[a-zA-Z][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'ClientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'ChangeSetType?': "'CREATE' | 'UPDATE' | 'IMPORT'",
      'ResourcesToImport?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ResourceToImportSchema).array()).and(type('unknown[] <= 200')),
      ),
      'IncludeNestedStacks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'OnStackFailure?': "'DO_NOTHING' | 'ROLLBACK' | 'DELETE'",
      Action: "'CreateChangeSet'",
      Version: "'2010-05-15'",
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

export const postActionCreateChangeSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateChangeSet'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionCreateStackHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: 'string',
      'TemplateBody?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'TemplateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ParameterKey?': type(ParameterKeySchema).and(
              type('unknown').describe(
                "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
              ),
            ),
            'ParameterValue?': type(ParameterValueSchema).and(
              type('unknown').describe('The input value associated with the parameter.'),
            ),
            'UsePreviousValue?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
              ),
            ),
            'ResolvedValue?': type(ParameterValueSchema).and(
              type('unknown').describe(
                'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
              ),
            ),
          }).describe('The Parameter data type.'),
        ).array(),
      ),
      'DisableRollback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'RollbackConfiguration?': type({
        'RollbackTriggers?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(RollbackTriggerSchema).array()).and(type('unknown[] <= 5')),
          ),
        ).and(
          type('unknown').describe(
            "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
          ),
        ),
        'MonitoringTimeInMinutes?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 180'),
        ).and(
          type('unknown').describe(
            '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
          ),
        ),
      }).describe(
        '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
      ),
      'TimeoutInMinutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'NotificationARNs?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NotificationARNSchema).array()).and(type('unknown[] <= 5')),
      ),
      'Capabilities?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CapabilitySchema).array(),
      ),
      'ResourceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceTypeSchema).array(),
      ),
      'RoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'OnFailure?': "'DO_NOTHING' | 'ROLLBACK' | 'DELETE'",
      'StackPolicyBody?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'StackPolicyURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'EnableTerminationProtection?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'RetainExceptOnCreate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'CreateStack'",
      Version: "'2010-05-15'",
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

export const postActionCreateStackHandler = defineHandler({
  query: { '~standard': type({ Action: "'CreateStack'", Version: "'2010-05-15'" })['~standard'] },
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

export const getActionCreateStackInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      'Accounts?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AccountSchema).array(),
      ),
      'DeploymentTargets?': type({
        'Accounts?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AccountSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
          ),
        ),
        'AccountsUrl?': type(AccountsUrlSchema).and(
          type('unknown').describe('Returns the value of the <code>AccountsUrl</code> property.'),
        ),
        'OrganizationalUnitIds?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(OrganizationalUnitIdSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
          ),
        ),
        'AccountFilterType?': type(AccountFilterTypeSchema).and(
          type('unknown').describe(
            '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
          ),
        ),
      }).describe(
        "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
      ),
      Regions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegionSchema).array(),
      ),
      'ParameterOverrides?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ParameterKey?': type(ParameterKeySchema).and(
              type('unknown').describe(
                "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
              ),
            ),
            'ParameterValue?': type(ParameterValueSchema).and(
              type('unknown').describe('The input value associated with the parameter.'),
            ),
            'UsePreviousValue?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
              ),
            ),
            'ResolvedValue?': type(ParameterValueSchema).and(
              type('unknown').describe(
                'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
              ),
            ),
          }).describe('The Parameter data type.'),
        ).array(),
      ),
      'OperationPreferences?': type({
        'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
          type('unknown').describe(
            'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
          ),
        ),
        'RegionOrder?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The order of the Regions where you want to perform the stack operation.',
          ),
        ),
        'FailureToleranceCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).and(
          type('unknown').describe(
            "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'FailureTolerancePercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'MaxConcurrentCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
        ).and(
          type('unknown').describe(
            '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
        'MaxConcurrentPercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
      }).describe(
        '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      ),
      'OperationId?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'CreateStackInstances'",
      Version: "'2010-05-15'",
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

export const postActionCreateStackInstancesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateStackInstances'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionCreateStackSetHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'TemplateBody?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'TemplateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'StackId?': 'string',
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ParameterKey?': type(ParameterKeySchema).and(
              type('unknown').describe(
                "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
              ),
            ),
            'ParameterValue?': type(ParameterValueSchema).and(
              type('unknown').describe('The input value associated with the parameter.'),
            ),
            'UsePreviousValue?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
              ),
            ),
            'ResolvedValue?': type(ParameterValueSchema).and(
              type('unknown').describe(
                'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
              ),
            ),
          }).describe('The Parameter data type.'),
        ).array(),
      ),
      'Capabilities?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CapabilitySchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      'AdministrationRoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'ExecutionRoleName?': type('string')
        .and(/[a-zA-Z_0-9+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'PermissionModel?': "'SERVICE_MANAGED' | 'SELF_MANAGED'",
      'AutoDeployment?': type({
        'Enabled?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
          ),
        ),
        'RetainStacksOnAccountRemoval?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
          ),
        ),
      }).describe(
        '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
      ),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'ManagedExecution?': type({
        'Active?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
          ),
        ),
      }).describe(
        'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
      ),
      Action: "'CreateStackSet'",
      Version: "'2010-05-15'",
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

export const postActionCreateStackSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateStackSet'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDeactivateOrganizationsAccessHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeactivateOrganizationsAccess'", Version: "'2010-05-15'" })[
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
})

export const postActionDeactivateOrganizationsAccessHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeactivateOrganizationsAccess'", Version: "'2010-05-15'" })[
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
})

export const getActionDeactivateTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'DeactivateType'",
      Version: "'2010-05-15'",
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

export const postActionDeactivateTypeHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeactivateType'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDeleteChangeSetHandler = defineHandler({
  query: {
    '~standard': type({
      ChangeSetName: type('string')
        .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'StackName?': type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      Action: "'DeleteChangeSet'",
      Version: "'2010-05-15'",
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

export const postActionDeleteChangeSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteChangeSet'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDeleteStackHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: 'string',
      'RetainResources?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(LogicalResourceIdSchema).array(),
      ),
      'RoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteStack'",
      Version: "'2010-05-15'",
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

export const postActionDeleteStackHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeleteStack'", Version: "'2010-05-15'" })['~standard'] },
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

export const getActionDeleteStackInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      'Accounts?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AccountSchema).array(),
      ),
      'DeploymentTargets?': type({
        'Accounts?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AccountSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
          ),
        ),
        'AccountsUrl?': type(AccountsUrlSchema).and(
          type('unknown').describe('Returns the value of the <code>AccountsUrl</code> property.'),
        ),
        'OrganizationalUnitIds?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(OrganizationalUnitIdSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
          ),
        ),
        'AccountFilterType?': type(AccountFilterTypeSchema).and(
          type('unknown').describe(
            '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
          ),
        ),
      }).describe(
        "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
      ),
      Regions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegionSchema).array(),
      ),
      'OperationPreferences?': type({
        'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
          type('unknown').describe(
            'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
          ),
        ),
        'RegionOrder?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The order of the Regions where you want to perform the stack operation.',
          ),
        ),
        'FailureToleranceCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).and(
          type('unknown').describe(
            "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'FailureTolerancePercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'MaxConcurrentCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
        ).and(
          type('unknown').describe(
            '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
        'MaxConcurrentPercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
      }).describe(
        '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      ),
      RetainStacks: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'OperationId?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'DeleteStackInstances'",
      Version: "'2010-05-15'",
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

export const postActionDeleteStackInstancesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteStackInstances'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDeleteStackSetHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'DeleteStackSet'",
      Version: "'2010-05-15'",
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

export const postActionDeleteStackSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteStackSet'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDeregisterTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'VersionId?': type('string')
        .and(/[A-Za-z0-9-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeregisterType'",
      Version: "'2010-05-15'",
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

export const postActionDeregisterTypeHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeregisterType'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDescribeAccountLimitsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'DescribeAccountLimits'",
      Version: "'2010-05-15'",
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

export const postActionDescribeAccountLimitsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'DescribeAccountLimits'",
      Version: "'2010-05-15'",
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

export const getActionDescribeChangeSetHandler = defineHandler({
  query: {
    '~standard': type({
      ChangeSetName: type('string')
        .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'StackName?': type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'DescribeChangeSet'",
      Version: "'2010-05-15'",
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

export const postActionDescribeChangeSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeChangeSet'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDescribeChangeSetHooksHandler = defineHandler({
  query: {
    '~standard': type({
      ChangeSetName: type('string')
        .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'StackName?': type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'LogicalResourceId?': 'string',
      Action: "'DescribeChangeSetHooks'",
      Version: "'2010-05-15'",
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

export const postActionDescribeChangeSetHooksHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeChangeSetHooks'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDescribeOrganizationsAccessHandler = defineHandler({
  query: {
    '~standard': type({
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'DescribeOrganizationsAccess'",
      Version: "'2010-05-15'",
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

export const postActionDescribeOrganizationsAccessHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeOrganizationsAccess'", Version: "'2010-05-15'" })[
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
})

export const getActionDescribePublisherHandler = defineHandler({
  query: {
    '~standard': type({
      'PublisherId?': type('string')
        .and(/[0-9a-zA-Z]{12,40}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: "'DescribePublisher'",
      Version: "'2010-05-15'",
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

export const postActionDescribePublisherHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribePublisher'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDescribeStackDriftDetectionStatusHandler = defineHandler({
  query: {
    '~standard': type({
      StackDriftDetectionId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      Action: "'DescribeStackDriftDetectionStatus'",
      Version: "'2010-05-15'",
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

export const postActionDescribeStackDriftDetectionStatusHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeStackDriftDetectionStatus'", Version: "'2010-05-15'" })[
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
})

export const getActionDescribeStackEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'StackName?': 'string',
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'DescribeStackEvents'",
      Version: "'2010-05-15'",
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

export const postActionDescribeStackEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'DescribeStackEvents'",
      Version: "'2010-05-15'",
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

export const getActionDescribeStackInstanceHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      StackInstanceAccount: type('string').and(/^[0-9]{12}$/),
      StackInstanceRegion: type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'DescribeStackInstance'",
      Version: "'2010-05-15'",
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

export const postActionDescribeStackInstanceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeStackInstance'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDescribeStackResourceHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: 'string',
      LogicalResourceId: 'string',
      Action: "'DescribeStackResource'",
      Version: "'2010-05-15'",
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

export const postActionDescribeStackResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeStackResource'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDescribeStackResourceDriftsHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'StackResourceDriftStatusFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StackResourceDriftStatusSchema).array()).and(type('1 <= unknown[] <= 4')),
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      Action: "'DescribeStackResourceDrifts'",
      Version: "'2010-05-15'",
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

export const postActionDescribeStackResourceDriftsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'DescribeStackResourceDrifts'",
      Version: "'2010-05-15'",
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

export const getActionDescribeStackResourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'StackName?': 'string',
      'LogicalResourceId?': 'string',
      'PhysicalResourceId?': 'string',
      Action: "'DescribeStackResources'",
      Version: "'2010-05-15'",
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

export const postActionDescribeStackResourcesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeStackResources'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDescribeStackSetHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'DescribeStackSet'",
      Version: "'2010-05-15'",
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

export const postActionDescribeStackSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeStackSet'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDescribeStackSetOperationHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      OperationId: type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'DescribeStackSetOperation'",
      Version: "'2010-05-15'",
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

export const postActionDescribeStackSetOperationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeStackSetOperation'", Version: "'2010-05-15'" })[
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
})

export const getActionDescribeStacksHandler = defineHandler({
  query: {
    '~standard': type({
      'StackName?': 'string',
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'DescribeStacks'",
      Version: "'2010-05-15'",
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

export const postActionDescribeStacksHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'DescribeStacks'",
      Version: "'2010-05-15'",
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

export const getActionDescribeTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'VersionId?': type('string')
        .and(/[A-Za-z0-9-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'PublisherId?': type('string')
        .and(/[0-9a-zA-Z]{12,40}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'PublicVersionNumber?': type('string')
        .and(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters')),
      Action: "'DescribeType'",
      Version: "'2010-05-15'",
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

export const postActionDescribeTypeHandler = defineHandler({
  query: { '~standard': type({ Action: "'DescribeType'", Version: "'2010-05-15'" })['~standard'] },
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

export const getActionDescribeTypeRegistrationHandler = defineHandler({
  query: {
    '~standard': type({
      RegistrationToken: type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DescribeTypeRegistration'",
      Version: "'2010-05-15'",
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

export const postActionDescribeTypeRegistrationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeTypeRegistration'", Version: "'2010-05-15'" })[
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
})

export const getActionDetectStackDriftHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'LogicalResourceIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LogicalResourceIdSchema).array()).and(type('1 <= unknown[] <= 200')),
      ),
      Action: "'DetectStackDrift'",
      Version: "'2010-05-15'",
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

export const postActionDetectStackDriftHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DetectStackDrift'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionDetectStackResourceDriftHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      LogicalResourceId: 'string',
      Action: "'DetectStackResourceDrift'",
      Version: "'2010-05-15'",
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

export const postActionDetectStackResourceDriftHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DetectStackResourceDrift'", Version: "'2010-05-15'" })[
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
})

export const getActionDetectStackSetDriftHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: type('string').and(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
      'OperationPreferences?': type({
        'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
          type('unknown').describe(
            'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
          ),
        ),
        'RegionOrder?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The order of the Regions where you want to perform the stack operation.',
          ),
        ),
        'FailureToleranceCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).and(
          type('unknown').describe(
            "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'FailureTolerancePercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'MaxConcurrentCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
        ).and(
          type('unknown').describe(
            '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
        'MaxConcurrentPercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
      }).describe(
        '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      ),
      'OperationId?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'DetectStackSetDrift'",
      Version: "'2010-05-15'",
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

export const postActionDetectStackSetDriftHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DetectStackSetDrift'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionEstimateTemplateCostHandler = defineHandler({
  query: {
    '~standard': type({
      'TemplateBody?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'TemplateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ParameterKey?': type(ParameterKeySchema).and(
              type('unknown').describe(
                "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
              ),
            ),
            'ParameterValue?': type(ParameterValueSchema).and(
              type('unknown').describe('The input value associated with the parameter.'),
            ),
            'UsePreviousValue?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
              ),
            ),
            'ResolvedValue?': type(ParameterValueSchema).and(
              type('unknown').describe(
                'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
              ),
            ),
          }).describe('The Parameter data type.'),
        ).array(),
      ),
      Action: "'EstimateTemplateCost'",
      Version: "'2010-05-15'",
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

export const postActionEstimateTemplateCostHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'EstimateTemplateCost'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionExecuteChangeSetHandler = defineHandler({
  query: {
    '~standard': type({
      ChangeSetName: type('string')
        .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'StackName?': type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'DisableRollback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'RetainExceptOnCreate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'ExecuteChangeSet'",
      Version: "'2010-05-15'",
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

export const postActionExecuteChangeSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ExecuteChangeSet'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionGetStackPolicyHandler = defineHandler({
  query: {
    '~standard': type({ StackName: 'string', Action: "'GetStackPolicy'", Version: "'2010-05-15'" })[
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
})

export const postActionGetStackPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetStackPolicy'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionGetTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      'StackName?': 'string',
      'ChangeSetName?': type('string')
        .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'TemplateStage?': "'Original' | 'Processed'",
      Action: "'GetTemplate'",
      Version: "'2010-05-15'",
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

export const postActionGetTemplateHandler = defineHandler({
  query: { '~standard': type({ Action: "'GetTemplate'", Version: "'2010-05-15'" })['~standard'] },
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

export const getActionGetTemplateSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'TemplateBody?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'TemplateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'StackName?': type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'StackSetName?': type('string').and(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      'TemplateSummaryConfig?': type({
        'TreatUnrecognizedResourceTypesAsWarnings?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
          ),
        ),
      }).describe('Options for the <code>GetTemplateSummary</code> API action.'),
      Action: "'GetTemplateSummary'",
      Version: "'2010-05-15'",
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

export const postActionGetTemplateSummaryHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetTemplateSummary'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionImportStacksToStackSetHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: type('string').and(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
      'StackIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StackIdSchema).array(),
      ),
      'StackIdsUrl?': type('string')
        .and(/(s3:\/\/|http(s?):\/\/).+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters')),
      'OrganizationalUnitIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(OrganizationalUnitIdSchema).array(),
      ),
      'OperationPreferences?': type({
        'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
          type('unknown').describe(
            'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
          ),
        ),
        'RegionOrder?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The order of the Regions where you want to perform the stack operation.',
          ),
        ),
        'FailureToleranceCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).and(
          type('unknown').describe(
            "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'FailureTolerancePercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'MaxConcurrentCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
        ).and(
          type('unknown').describe(
            '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
        'MaxConcurrentPercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
      }).describe(
        '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      ),
      'OperationId?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'ImportStacksToStackSet'",
      Version: "'2010-05-15'",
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

export const postActionImportStacksToStackSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ImportStacksToStackSet'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionListChangeSetsHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'ListChangeSets'",
      Version: "'2010-05-15'",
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

export const postActionListChangeSetsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'ListChangeSets'",
      Version: "'2010-05-15'",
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

export const getActionListExportsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'ListExports'",
      Version: "'2010-05-15'",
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

export const postActionListExportsHandler = defineHandler({
  query: {
    '~standard': type({ 'NextToken?': 'string', Action: "'ListExports'", Version: "'2010-05-15'" })[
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
})

export const getActionListImportsHandler = defineHandler({
  query: {
    '~standard': type({
      ExportName: 'string',
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'ListImports'",
      Version: "'2010-05-15'",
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

export const postActionListImportsHandler = defineHandler({
  query: {
    '~standard': type({ 'NextToken?': 'string', Action: "'ListImports'", Version: "'2010-05-15'" })[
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
})

export const getActionListStackInstanceResourceDriftsHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: type('string').and(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'StackInstanceResourceDriftStatuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StackResourceDriftStatusSchema).array()).and(type('1 <= unknown[] <= 4')),
      ),
      StackInstanceAccount: type('string').and(/^[0-9]{12}$/),
      StackInstanceRegion: type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
      OperationId: type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'ListStackInstanceResourceDrifts'",
      Version: "'2010-05-15'",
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

export const postActionListStackInstanceResourceDriftsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListStackInstanceResourceDrifts'", Version: "'2010-05-15'" })[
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
})

export const getActionListStackInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StackInstanceFilterSchema).array()).and(type('unknown[] <= 3')),
      ),
      'StackInstanceAccount?': type('string').and(/^[0-9]{12}$/),
      'StackInstanceRegion?': type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'ListStackInstances'",
      Version: "'2010-05-15'",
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

export const postActionListStackInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'ListStackInstances'",
      Version: "'2010-05-15'",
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

export const getActionListStackResourcesHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: 'string',
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'ListStackResources'",
      Version: "'2010-05-15'",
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

export const postActionListStackResourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': 'string',
      Action: "'ListStackResources'",
      Version: "'2010-05-15'",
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

export const getActionListStackSetOperationResultsHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      OperationId: type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(OperationResultFilterSchema).array()).and(type('unknown[] <= 1')),
      ),
      Action: "'ListStackSetOperationResults'",
      Version: "'2010-05-15'",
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

export const postActionListStackSetOperationResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'ListStackSetOperationResults'",
      Version: "'2010-05-15'",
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

export const getActionListStackSetOperationsHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'ListStackSetOperations'",
      Version: "'2010-05-15'",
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

export const postActionListStackSetOperationsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'ListStackSetOperations'",
      Version: "'2010-05-15'",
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

export const getActionListStackSetsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'Status?': "'ACTIVE' | 'DELETED'",
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'ListStackSets'",
      Version: "'2010-05-15'",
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

export const postActionListStackSetsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'ListStackSets'",
      Version: "'2010-05-15'",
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

export const getActionListStacksHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'StackStatusFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StackStatusSchema).array(),
      ),
      Action: "'ListStacks'",
      Version: "'2010-05-15'",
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

export const postActionListStacksHandler = defineHandler({
  query: {
    '~standard': type({ 'NextToken?': 'string', Action: "'ListStacks'", Version: "'2010-05-15'" })[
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
})

export const getActionListTypeRegistrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'TypeArn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'RegistrationStatusFilter?': "'COMPLETE' | 'IN_PROGRESS' | 'FAILED'",
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'ListTypeRegistrations'",
      Version: "'2010-05-15'",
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

export const postActionListTypeRegistrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'ListTypeRegistrations'",
      Version: "'2010-05-15'",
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

export const getActionListTypeVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'DeprecatedStatus?': "'LIVE' | 'DEPRECATED'",
      'PublisherId?': type('string')
        .and(/[0-9a-zA-Z]{12,40}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: "'ListTypeVersions'",
      Version: "'2010-05-15'",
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

export const postActionListTypeVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'ListTypeVersions'",
      Version: "'2010-05-15'",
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

export const getActionListTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'Visibility?': "'PUBLIC' | 'PRIVATE'",
      'ProvisioningType?': "'NON_PROVISIONABLE' | 'IMMUTABLE' | 'FULLY_MUTABLE'",
      'DeprecatedStatus?': "'LIVE' | 'DEPRECATED'",
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      'Filters?': type({
        'Category?': type(CategorySchema).and(
          type('unknown').describe(
            '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
          ),
        ),
        'PublisherId?': type(PublisherIdSchema).and(
          type('unknown').describe(
            "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
          ),
        ),
        'TypeNamePrefix?': type(TypeNamePrefixSchema).and(
          type('unknown').describe('A prefix to use as a filter for results.'),
        ),
      }).describe('Filter criteria to use in determining which extensions to return.'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'ListTypes'",
      Version: "'2010-05-15'",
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

export const postActionListTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': 'string',
      'NextToken?': 'string',
      Action: "'ListTypes'",
      Version: "'2010-05-15'",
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

export const getActionPublishTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'PublicVersionNumber?': type('string')
        .and(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters')),
      Action: "'PublishType'",
      Version: "'2010-05-15'",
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

export const postActionPublishTypeHandler = defineHandler({
  query: { '~standard': type({ Action: "'PublishType'", Version: "'2010-05-15'" })['~standard'] },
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

export const getActionRecordHandlerProgressHandler = defineHandler({
  query: {
    '~standard': type({
      BearerToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      OperationStatus: "'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'",
      'CurrentOperationStatus?': "'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'",
      'StatusMessage?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'ErrorCode?': type.enumerated(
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
      ),
      'ResourceModel?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'RecordHandlerProgress'",
      Version: "'2010-05-15'",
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

export const postActionRecordHandlerProgressHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RecordHandlerProgress'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionRegisterPublisherHandler = defineHandler({
  query: {
    '~standard': type({
      'AcceptTermsAndConditions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'ConnectionArn?': type('string')
        .and(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Action: "'RegisterPublisher'",
      Version: "'2010-05-15'",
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

export const postActionRegisterPublisherHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RegisterPublisher'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionRegisterTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      TypeName: type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      SchemaHandlerPackage: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'LoggingConfig?': type({
        LogRoleArn: type(RoleArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
          ),
        ),
        LogGroupName: type(LogGroupNameSchema).and(
          type('unknown').describe(
            "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
          ),
        ),
      }).describe('Contains logging configuration information for an extension.'),
      'ExecutionRoleArn?': type('string')
        .and(/arn:.+:iam::[0-9]{12}:role\/.+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'RegisterType'",
      Version: "'2010-05-15'",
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

export const postActionRegisterTypeHandler = defineHandler({
  query: { '~standard': type({ Action: "'RegisterType'", Version: "'2010-05-15'" })['~standard'] },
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

export const getActionRollbackStackHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'RoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'RetainExceptOnCreate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'RollbackStack'",
      Version: "'2010-05-15'",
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

export const postActionRollbackStackHandler = defineHandler({
  query: { '~standard': type({ Action: "'RollbackStack'", Version: "'2010-05-15'" })['~standard'] },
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

export const getActionSetStackPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: 'string',
      'StackPolicyBody?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'StackPolicyURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
      Action: "'SetStackPolicy'",
      Version: "'2010-05-15'",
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

export const postActionSetStackPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetStackPolicy'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionSetTypeConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      'TypeArn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Configuration: type('string')
        .and(/[\s\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'),
        ),
      'ConfigurationAlias?': type('string')
        .and(/^[a-zA-Z0-9]{1,256}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      Action: "'SetTypeConfiguration'",
      Version: "'2010-05-15'",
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

export const postActionSetTypeConfigurationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetTypeConfiguration'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionSetTypeDefaultVersionHandler = defineHandler({
  query: {
    '~standard': type({
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'VersionId?': type('string')
        .and(/[A-Za-z0-9-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'SetTypeDefaultVersion'",
      Version: "'2010-05-15'",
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

export const postActionSetTypeDefaultVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetTypeDefaultVersion'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionSignalResourceHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      LogicalResourceId: 'string',
      UniqueId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Status: "'SUCCESS' | 'FAILURE'",
      Action: "'SignalResource'",
      Version: "'2010-05-15'",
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

export const postActionSignalResourceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SignalResource'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionStopStackSetOperationHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      OperationId: type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'StopStackSetOperation'",
      Version: "'2010-05-15'",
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

export const postActionStopStackSetOperationHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'StopStackSetOperation'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionTestTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'VersionId?': type('string')
        .and(/[A-Za-z0-9-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'LogDeliveryBucket?': type('string')
        .and(/[\s\S]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      Action: "'TestType'",
      Version: "'2010-05-15'",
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

export const postActionTestTypeHandler = defineHandler({
  query: { '~standard': type({ Action: "'TestType'", Version: "'2010-05-15'" })['~standard'] },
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

export const getActionUpdateStackHandler = defineHandler({
  query: {
    '~standard': type({
      StackName: 'string',
      'TemplateBody?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'TemplateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'UsePreviousTemplate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'StackPolicyDuringUpdateBody?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'StackPolicyDuringUpdateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ParameterKey?': type(ParameterKeySchema).and(
              type('unknown').describe(
                "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
              ),
            ),
            'ParameterValue?': type(ParameterValueSchema).and(
              type('unknown').describe('The input value associated with the parameter.'),
            ),
            'UsePreviousValue?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
              ),
            ),
            'ResolvedValue?': type(ParameterValueSchema).and(
              type('unknown').describe(
                'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
              ),
            ),
          }).describe('The Parameter data type.'),
        ).array(),
      ),
      'Capabilities?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CapabilitySchema).array(),
      ),
      'ResourceTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceTypeSchema).array(),
      ),
      'RoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'RollbackConfiguration?': type({
        'RollbackTriggers?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(RollbackTriggerSchema).array()).and(type('unknown[] <= 5')),
          ),
        ).and(
          type('unknown').describe(
            "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
          ),
        ),
        'MonitoringTimeInMinutes?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 180'),
        ).and(
          type('unknown').describe(
            '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
          ),
        ),
      }).describe(
        '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
      ),
      'StackPolicyBody?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'StackPolicyURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
      'NotificationARNs?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NotificationARNSchema).array()).and(type('unknown[] <= 5')),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      'DisableRollback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'RetainExceptOnCreate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'UpdateStack'",
      Version: "'2010-05-15'",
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

export const postActionUpdateStackHandler = defineHandler({
  query: { '~standard': type({ Action: "'UpdateStack'", Version: "'2010-05-15'" })['~standard'] },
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

export const getActionUpdateStackInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: type('string').and(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
      'Accounts?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AccountSchema).array(),
      ),
      'DeploymentTargets?': type({
        'Accounts?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AccountSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
          ),
        ),
        'AccountsUrl?': type(AccountsUrlSchema).and(
          type('unknown').describe('Returns the value of the <code>AccountsUrl</code> property.'),
        ),
        'OrganizationalUnitIds?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(OrganizationalUnitIdSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
          ),
        ),
        'AccountFilterType?': type(AccountFilterTypeSchema).and(
          type('unknown').describe(
            '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
          ),
        ),
      }).describe(
        "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
      ),
      Regions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegionSchema).array(),
      ),
      'ParameterOverrides?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ParameterKey?': type(ParameterKeySchema).and(
              type('unknown').describe(
                "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
              ),
            ),
            'ParameterValue?': type(ParameterValueSchema).and(
              type('unknown').describe('The input value associated with the parameter.'),
            ),
            'UsePreviousValue?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
              ),
            ),
            'ResolvedValue?': type(ParameterValueSchema).and(
              type('unknown').describe(
                'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
              ),
            ),
          }).describe('The Parameter data type.'),
        ).array(),
      ),
      'OperationPreferences?': type({
        'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
          type('unknown').describe(
            'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
          ),
        ),
        'RegionOrder?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The order of the Regions where you want to perform the stack operation.',
          ),
        ),
        'FailureToleranceCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).and(
          type('unknown').describe(
            "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'FailureTolerancePercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'MaxConcurrentCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
        ).and(
          type('unknown').describe(
            '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
        'MaxConcurrentPercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
      }).describe(
        '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      ),
      'OperationId?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      Action: "'UpdateStackInstances'",
      Version: "'2010-05-15'",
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

export const postActionUpdateStackInstancesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateStackInstances'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionUpdateStackSetHandler = defineHandler({
  query: {
    '~standard': type({
      StackSetName: 'string',
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'TemplateBody?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'TemplateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'UsePreviousTemplate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ParameterKey?': type(ParameterKeySchema).and(
              type('unknown').describe(
                "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
              ),
            ),
            'ParameterValue?': type(ParameterValueSchema).and(
              type('unknown').describe('The input value associated with the parameter.'),
            ),
            'UsePreviousValue?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
              ),
            ),
            'ResolvedValue?': type(ParameterValueSchema).and(
              type('unknown').describe(
                'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
              ),
            ),
          }).describe('The Parameter data type.'),
        ).array(),
      ),
      'Capabilities?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CapabilitySchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      'OperationPreferences?': type({
        'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
          type('unknown').describe(
            'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
          ),
        ),
        'RegionOrder?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(RegionSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The order of the Regions where you want to perform the stack operation.',
          ),
        ),
        'FailureToleranceCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).and(
          type('unknown').describe(
            "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'FailureTolerancePercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
          ),
        ),
        'MaxConcurrentCount?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
        ).and(
          type('unknown').describe(
            '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
        'MaxConcurrentPercentage?': type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 100'),
        ).and(
          type('unknown').describe(
            '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
          ),
        ),
      }).describe(
        '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
      ),
      'AdministrationRoleARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'ExecutionRoleName?': type('string')
        .and(/[a-zA-Z_0-9+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'DeploymentTargets?': type({
        'Accounts?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AccountSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
          ),
        ),
        'AccountsUrl?': type(AccountsUrlSchema).and(
          type('unknown').describe('Returns the value of the <code>AccountsUrl</code> property.'),
        ),
        'OrganizationalUnitIds?': type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(OrganizationalUnitIdSchema).array(),
          ),
        ).and(
          type('unknown').describe(
            'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
          ),
        ),
        'AccountFilterType?': type(AccountFilterTypeSchema).and(
          type('unknown').describe(
            '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
          ),
        ),
      }).describe(
        "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
      ),
      'PermissionModel?': "'SERVICE_MANAGED' | 'SELF_MANAGED'",
      'AutoDeployment?': type({
        'Enabled?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
          ),
        ),
        'RetainStacksOnAccountRemoval?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
          ),
        ),
      }).describe(
        '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
      ),
      'OperationId?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Accounts?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AccountSchema).array(),
      ),
      'Regions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RegionSchema).array(),
      ),
      'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
      'ManagedExecution?': type({
        'Active?': type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).and(
          type('unknown').describe(
            "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
          ),
        ),
      }).describe(
        'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
      ),
      Action: "'UpdateStackSet'",
      Version: "'2010-05-15'",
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

export const postActionUpdateStackSetHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateStackSet'", Version: "'2010-05-15'" })['~standard'],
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

export const getActionUpdateTerminationProtectionHandler = defineHandler({
  query: {
    '~standard': type({
      EnableTerminationProtection: type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      Action: "'UpdateTerminationProtection'",
      Version: "'2010-05-15'",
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

export const postActionUpdateTerminationProtectionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateTerminationProtection'", Version: "'2010-05-15'" })[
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
})

export const getActionValidateTemplateHandler = defineHandler({
  query: {
    '~standard': type({
      'TemplateBody?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'TemplateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: "'ValidateTemplate'",
      Version: "'2010-05-15'",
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

export const postActionValidateTemplateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ValidateTemplate'", Version: "'2010-05-15'" })['~standard'],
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
