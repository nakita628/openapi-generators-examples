import { t } from 'elysia'

export const ActivateOrganizationsAccessOutputSchema = t.Object({})

export const InvalidOperationExceptionSchema = t.Unknown()

export const OperationNotFoundExceptionSchema = t.Unknown()

export const PrivateTypeArnSchema = t.String({
  pattern: 'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type/.+',
  maxLength: 1024,
})

export const ActivateTypeOutputSchema = t.Object({
  Arn: t.Optional(t.Intersect([PrivateTypeArnSchema, t.Unknown()])),
})

export const RoleArnSchema = t.String({
  pattern: 'arn:.+:iam::[0-9]{12}:role/.+',
  minLength: 1,
  maxLength: 256,
})

export const LogGroupNameSchema = t.String({
  pattern: '[\\.\\-_/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export const CFNRegistryExceptionSchema = t.Unknown()

export const TypeNotFoundExceptionSchema = t.Unknown()

export const ErrorCodeSchema = t.String({ minLength: 3, maxLength: 3 })

export const ErrorMessageSchema = t.String({ minLength: 1, maxLength: 255 })

export const TypeArnSchema = t.String({
  pattern: 'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type/.+',
  maxLength: 1024,
})

export const TypeConfigurationAliasSchema = t.String({
  pattern: '^[a-zA-Z0-9]{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export const TypeConfigurationArnSchema = t.String({
  pattern:
    'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration/.+',
  maxLength: 1024,
})

export const ThirdPartyTypeSchema = t.UnionEnum(['RESOURCE', 'MODULE', 'HOOK'], {
  default: undefined,
})

export const TypeNameSchema = t.String({
  pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
  minLength: 10,
  maxLength: 204,
})

export const TypeConfigurationIdentifierSchema = t.Object(
  {
    TypeArn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
    TypeConfigurationAlias: t.Optional(t.Intersect([TypeConfigurationAliasSchema, t.Unknown()])),
    TypeConfigurationArn: t.Optional(t.Intersect([TypeConfigurationArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ThirdPartyTypeSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
  },
  { description: 'Identifying information for the configuration of a CloudFormation extension.' },
)

export const BatchDescribeTypeConfigurationsErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    TypeConfigurationIdentifier: t.Optional(
      t.Intersect([TypeConfigurationIdentifierSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Detailed information concerning an error generated during the setting of configuration data for a CloudFormation extension.',
  },
)

export const BatchDescribeTypeConfigurationsErrorsSchema = t.Array(
  BatchDescribeTypeConfigurationsErrorSchema,
)

export const UnprocessedTypeConfigurationsSchema = t.Array(TypeConfigurationIdentifierSchema)

export const TypeConfigurationSchema = t.String({
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 204800,
})

export const TimestampSchema = t.Date()

export const IsDefaultConfigurationSchema = t.Boolean()

export const TypeConfigurationDetailsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([TypeConfigurationArnSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([TypeConfigurationAliasSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([TypeConfigurationSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TypeArn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    IsDefaultConfiguration: t.Optional(t.Intersect([IsDefaultConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Detailed information concerning the specification of a CloudFormation extension in a given account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export const TypeConfigurationDetailsListSchema = t.Array(TypeConfigurationDetailsSchema)

export const BatchDescribeTypeConfigurationsOutputSchema = t.Object({
  Errors: t.Optional(t.Intersect([BatchDescribeTypeConfigurationsErrorsSchema, t.Unknown()])),
  UnprocessedTypeConfigurations: t.Optional(
    t.Intersect([UnprocessedTypeConfigurationsSchema, t.Unknown()]),
  ),
  TypeConfigurations: t.Optional(t.Intersect([TypeConfigurationDetailsListSchema, t.Unknown()])),
})

export const TypeConfigurationNotFoundExceptionSchema = t.Unknown()

export const TokenAlreadyExistsExceptionSchema = t.Unknown()

export const ContinueUpdateRollbackOutputSchema = t.Object(
  {},
  { description: 'The output for a <a>ContinueUpdateRollback</a> operation.' },
)

export const ResourceToSkipSchema = t.String({
  pattern: '[a-zA-Z0-9]+|[a-zA-Z][-a-zA-Z0-9]*\\.[a-zA-Z0-9]+',
})

export const ChangeSetIdSchema = t.String({ pattern: 'arn:[-a-zA-Z0-9:/]*', minLength: 1 })

export const StackIdSchema = t.String()

export const CreateChangeSetOutputSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ChangeSetIdSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
  },
  { description: 'The output for the <a>CreateChangeSet</a> action.' },
)

export const ParameterKeySchema = t.String()

export const ParameterValueSchema = t.String()

export const UsePreviousValueSchema = t.Boolean()

export const ParameterSchema = t.Object(
  {
    ParameterKey: t.Optional(t.Intersect([ParameterKeySchema, t.Unknown()])),
    ParameterValue: t.Optional(t.Intersect([ParameterValueSchema, t.Unknown()])),
    UsePreviousValue: t.Optional(t.Intersect([UsePreviousValueSchema, t.Unknown()])),
    ResolvedValue: t.Optional(t.Intersect([ParameterValueSchema, t.Unknown()])),
  },
  { description: 'The Parameter data type.' },
)

export const CapabilitySchema = t.UnionEnum(
  ['CAPABILITY_IAM', 'CAPABILITY_NAMED_IAM', 'CAPABILITY_AUTO_EXPAND'],
  { default: undefined },
)

export const ResourceTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const ArnSchema = t.String()

export const TypeSchema = t.String()

export const RollbackTriggerSchema = t.Object(
  { Arn: t.Intersect([ArnSchema, t.Unknown()]), Type: t.Intersect([TypeSchema, t.Unknown()]) },
  {
    description:
      'A rollback trigger CloudFormation monitors during creation and updating of stacks. If any of the alarms you specify goes to ALARM state during the stack operation or within the specified monitoring period afterwards, CloudFormation rolls back the entire stack operation.',
  },
)

export const RollbackTriggersSchema = t.Array(RollbackTriggerSchema, { maxItems: 5 })

export const MonitoringTimeInMinutesSchema = t.Integer({ minimum: 0, maximum: 180 })

export const NotificationARNSchema = t.String()

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'The Tag type enables you to specify a key-value pair that can be used to store information about an CloudFormation stack.',
  },
)

export const LogicalResourceIdSchema = t.String()

export const ResourceIdentifierPropertyValueSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ResourceIdentifierPropertiesSchema = t.Record(
  t.String(),
  ResourceIdentifierPropertyValueSchema,
  { minProperties: 1, maxProperties: 256 },
)

export const ResourceToImportSchema = t.Object(
  {
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    LogicalResourceId: t.Intersect([LogicalResourceIdSchema, t.Unknown()]),
    ResourceIdentifier: t.Intersect([ResourceIdentifierPropertiesSchema, t.Unknown()]),
  },
  { description: 'Describes the target resource of an import operation.' },
)

export const AlreadyExistsExceptionSchema = t.Unknown()

export const InsufficientCapabilitiesExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const CreateStackOutputSchema = t.Object(
  { StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])) },
  { description: 'The output for a <a>CreateStack</a> action.' },
)

export const ClientRequestTokenSchema = t.String({
  pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export const CreateStackInstancesOutputSchema = t.Object({
  OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
})

export const AccountSchema = t.String({ pattern: '^[0-9]{12}$' })

export const AccountListSchema = t.Array(AccountSchema)

export const AccountsUrlSchema = t.String({
  pattern: '(s3://|http(s?)://).+',
  minLength: 1,
  maxLength: 5120,
})

export const OrganizationalUnitIdSchema = t.String({
  pattern: '^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$',
})

export const OrganizationalUnitIdListSchema = t.Array(OrganizationalUnitIdSchema)

export const AccountFilterTypeSchema = t.UnionEnum(
  ['NONE', 'INTERSECTION', 'DIFFERENCE', 'UNION'],
  { default: undefined },
)

export const RegionSchema = t.String({ pattern: '^[a-zA-Z0-9-]{1,128}$' })

export const RegionConcurrencyTypeSchema = t.UnionEnum(['SEQUENTIAL', 'PARALLEL'], {
  default: undefined,
})

export const RegionListSchema = t.Array(RegionSchema)

export const FailureToleranceCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const FailureTolerancePercentageSchema = t.Integer({ minimum: 0, maximum: 100 })

export const MaxConcurrentCountSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MaxConcurrentPercentageSchema = t.Integer({ minimum: 1, maximum: 100 })

export const StackSetNotFoundExceptionSchema = t.Unknown()

export const OperationInProgressExceptionSchema = t.Unknown()

export const OperationIdAlreadyExistsExceptionSchema = t.Unknown()

export const StaleRequestExceptionSchema = t.Unknown()

export const StackSetIdSchema = t.String()

export const CreateStackSetOutputSchema = t.Object({
  StackSetId: t.Optional(t.Intersect([StackSetIdSchema, t.Unknown()])),
})

export const AutoDeploymentNullableSchema = t.Boolean()

export const RetainStacksOnAccountRemovalNullableSchema = t.Boolean()

export const ManagedExecutionNullableSchema = t.Boolean()

export const NameAlreadyExistsExceptionSchema = t.Unknown()

export const CreatedButModifiedExceptionSchema = t.Unknown()

export const DeactivateOrganizationsAccessOutputSchema = t.Object({})

export const DeactivateTypeOutputSchema = t.Object({})

export const DeleteChangeSetOutputSchema = t.Object(
  {},
  { description: 'The output for the <a>DeleteChangeSet</a> action.' },
)

export const InvalidChangeSetStatusExceptionSchema = t.Unknown()

export const DeleteStackInstancesOutputSchema = t.Object({
  OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
})

export const DeleteStackSetOutputSchema = t.Object({})

export const StackSetNotEmptyExceptionSchema = t.Unknown()

export const DeregisterTypeOutputSchema = t.Object({})

export const LimitNameSchema = t.String()

export const LimitValueSchema = t.Integer({ maximum: 9007199254740991 })

export const AccountLimitSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([LimitNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([LimitValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The AccountLimit data type.</p> <p>CloudFormation has the following limits per account:</p> <ul> <li> <p>Number of concurrent resources</p> </li> <li> <p>Number of stacks</p> </li> <li> <p>Number of stack outputs</p> </li> </ul> <p>For more information about these account limits, and other CloudFormation limits, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html">CloudFormation quotas</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export const AccountLimitListSchema = t.Array(AccountLimitSchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 1024 })

export const DescribeAccountLimitsOutputSchema = t.Object(
  {
    AccountLimits: t.Optional(t.Intersect([AccountLimitListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output for the <a>DescribeAccountLimits</a> action.' },
)

export const ChangeSetNameSchema = t.String({
  pattern: '[a-zA-Z][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export const StackNameSchema = t.String()

export const DescriptionSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ParametersSchema = t.Array(ParameterSchema)

export const CreationTimeSchema = t.Date()

export const ExecutionStatusSchema = t.UnionEnum(
  [
    'UNAVAILABLE',
    'AVAILABLE',
    'EXECUTE_IN_PROGRESS',
    'EXECUTE_COMPLETE',
    'EXECUTE_FAILED',
    'OBSOLETE',
  ],
  { default: undefined },
)

export const ChangeSetStatusSchema = t.UnionEnum(
  [
    'CREATE_PENDING',
    'CREATE_IN_PROGRESS',
    'CREATE_COMPLETE',
    'DELETE_PENDING',
    'DELETE_IN_PROGRESS',
    'DELETE_COMPLETE',
    'DELETE_FAILED',
    'FAILED',
  ],
  { default: undefined },
)

export const ChangeSetStatusReasonSchema = t.String()

export const NotificationARNsSchema = t.Array(NotificationARNSchema, { maxItems: 5 })

export const RollbackConfigurationSchema = t.Object(
  {
    RollbackTriggers: t.Optional(t.Intersect([RollbackTriggersSchema, t.Unknown()])),
    MonitoringTimeInMinutes: t.Optional(t.Intersect([MonitoringTimeInMinutesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
  },
)

export const CapabilitiesSchema = t.Array(CapabilitySchema)

export const TagsSchema = t.Array(TagSchema, { maxItems: 50 })

export const ChangeTypeSchema = t.Literal('Resource')

export const HookInvocationCountSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ChangeActionSchema = t.UnionEnum(['Add', 'Modify', 'Remove', 'Import', 'Dynamic'], {
  default: undefined,
})

export const PhysicalResourceIdSchema = t.String()

export const ReplacementSchema = t.UnionEnum(['True', 'False', 'Conditional'], {
  default: undefined,
})

export const ResourceAttributeSchema = t.UnionEnum(
  ['Properties', 'Metadata', 'CreationPolicy', 'UpdatePolicy', 'DeletionPolicy', 'Tags'],
  { default: undefined },
)

export const ScopeSchema = t.Array(ResourceAttributeSchema)

export const PropertyNameSchema = t.String()

export const RequiresRecreationSchema = t.UnionEnum(['Never', 'Conditionally', 'Always'], {
  default: undefined,
})

export const ResourceTargetDefinitionSchema = t.Object(
  {
    Attribute: t.Optional(t.Intersect([ResourceAttributeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([PropertyNameSchema, t.Unknown()])),
    RequiresRecreation: t.Optional(t.Intersect([RequiresRecreationSchema, t.Unknown()])),
  },
  {
    description:
      "The field that CloudFormation will change, such as the name of a resource's property, and whether the resource will be recreated.",
  },
)

export const EvaluationTypeSchema = t.UnionEnum(['Static', 'Dynamic'], { default: undefined })

export const ChangeSourceSchema = t.UnionEnum(
  [
    'ResourceReference',
    'ParameterReference',
    'ResourceAttribute',
    'DirectModification',
    'Automatic',
  ],
  { default: undefined },
)

export const CausingEntitySchema = t.String()

export const ResourceChangeDetailSchema = t.Object(
  {
    Target: t.Optional(t.Intersect([ResourceTargetDefinitionSchema, t.Unknown()])),
    Evaluation: t.Optional(t.Intersect([EvaluationTypeSchema, t.Unknown()])),
    ChangeSource: t.Optional(t.Intersect([ChangeSourceSchema, t.Unknown()])),
    CausingEntity: t.Optional(t.Intersect([CausingEntitySchema, t.Unknown()])),
  },
  {
    description:
      'For a resource with <code>Modify</code> as the action, the <code>ResourceChange</code> structure describes the changes CloudFormation will make to that resource.',
  },
)

export const ResourceChangeDetailsSchema = t.Array(ResourceChangeDetailSchema)

export const TypeHierarchySchema = t.String()

export const LogicalIdHierarchySchema = t.String()

export const ModuleInfoSchema = t.Object(
  {
    TypeHierarchy: t.Optional(t.Intersect([TypeHierarchySchema, t.Unknown()])),
    LogicalIdHierarchy: t.Optional(t.Intersect([LogicalIdHierarchySchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about the module from which the resource was created, if the resource was created from a module included in the stack template.</p> <p>For more information about modules, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html">Using modules to encapsulate and reuse resource configurations</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export const ResourceChangeSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ChangeActionSchema, t.Unknown()])),
    LogicalResourceId: t.Optional(t.Intersect([LogicalResourceIdSchema, t.Unknown()])),
    PhysicalResourceId: t.Optional(t.Intersect([PhysicalResourceIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Replacement: t.Optional(t.Intersect([ReplacementSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([ResourceChangeDetailsSchema, t.Unknown()])),
    ChangeSetId: t.Optional(t.Intersect([ChangeSetIdSchema, t.Unknown()])),
    ModuleInfo: t.Optional(t.Intersect([ModuleInfoSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>ResourceChange</code> structure describes the resource and the action that CloudFormation will perform on it if you execute this change set.',
  },
)

export const ChangeSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ChangeTypeSchema, t.Unknown()])),
    HookInvocationCount: t.Optional(t.Intersect([HookInvocationCountSchema, t.Unknown()])),
    ResourceChange: t.Optional(t.Intersect([ResourceChangeSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>Change</code> structure describes the changes CloudFormation will perform if you execute the change set.',
  },
)

export const ChangesSchema = t.Array(ChangeSchema)

export const IncludeNestedStacksSchema = t.Boolean()

export const OnStackFailureSchema = t.UnionEnum(['DO_NOTHING', 'ROLLBACK', 'DELETE'], {
  default: undefined,
})

export const DescribeChangeSetOutputSchema = t.Object(
  {
    ChangeSetName: t.Optional(t.Intersect([ChangeSetNameSchema, t.Unknown()])),
    ChangeSetId: t.Optional(t.Intersect([ChangeSetIdSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    StackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    ExecutionStatus: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ChangeSetStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([ChangeSetStatusReasonSchema, t.Unknown()])),
    NotificationARNs: t.Optional(t.Intersect([NotificationARNsSchema, t.Unknown()])),
    RollbackConfiguration: t.Optional(t.Intersect([RollbackConfigurationSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilitiesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Changes: t.Optional(t.Intersect([ChangesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    IncludeNestedStacks: t.Optional(t.Intersect([IncludeNestedStacksSchema, t.Unknown()])),
    ParentChangeSetId: t.Optional(t.Intersect([ChangeSetIdSchema, t.Unknown()])),
    RootChangeSetId: t.Optional(t.Intersect([ChangeSetIdSchema, t.Unknown()])),
    OnStackFailure: t.Optional(t.Intersect([OnStackFailureSchema, t.Unknown()])),
  },
  { description: 'The output for the <a>DescribeChangeSet</a> action.' },
)

export const ChangeSetNotFoundExceptionSchema = t.Unknown()

export const HookInvocationPointSchema = t.Literal('PRE_PROVISION')

export const HookFailureModeSchema = t.UnionEnum(['FAIL', 'WARN'], { default: undefined })

export const HookTypeNameSchema = t.String({ minLength: 10, maxLength: 196 })

export const HookTypeVersionIdSchema = t.String({
  pattern: '[A-Za-z0-9-]+',
  minLength: 1,
  maxLength: 128,
})

export const HookTypeConfigurationVersionIdSchema = t.String({
  pattern: '[A-Za-z0-9-]+',
  minLength: 1,
  maxLength: 128,
})

export const HookTargetTypeSchema = t.Literal('RESOURCE')

export const HookTargetTypeNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$',
  minLength: 1,
  maxLength: 256,
})

export const ChangeSetHookResourceTargetDetailsSchema = t.Object(
  {
    LogicalResourceId: t.Optional(t.Intersect([LogicalResourceIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([HookTargetTypeNameSchema, t.Unknown()])),
    ResourceAction: t.Optional(t.Intersect([ChangeActionSchema, t.Unknown()])),
  },
  { description: 'Specifies <code>RESOURCE</code> type target details for activated hooks.' },
)

export const ChangeSetHookTargetDetailsSchema = t.Object(
  {
    TargetType: t.Optional(t.Intersect([HookTargetTypeSchema, t.Unknown()])),
    ResourceTargetDetails: t.Optional(
      t.Intersect([ChangeSetHookResourceTargetDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies target details for an activated hook.' },
)

export const ChangeSetHookSchema = t.Object(
  {
    InvocationPoint: t.Optional(t.Intersect([HookInvocationPointSchema, t.Unknown()])),
    FailureMode: t.Optional(t.Intersect([HookFailureModeSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([HookTypeNameSchema, t.Unknown()])),
    TypeVersionId: t.Optional(t.Intersect([HookTypeVersionIdSchema, t.Unknown()])),
    TypeConfigurationVersionId: t.Optional(
      t.Intersect([HookTypeConfigurationVersionIdSchema, t.Unknown()]),
    ),
    TargetDetails: t.Optional(t.Intersect([ChangeSetHookTargetDetailsSchema, t.Unknown()])),
  },
  { description: 'Specifies the resource, the hook, and the hook version to be invoked.' },
)

export const ChangeSetHooksSchema = t.Array(ChangeSetHookSchema)

export const ChangeSetHooksStatusSchema = t.UnionEnum(['PLANNING', 'PLANNED', 'UNAVAILABLE'], {
  default: undefined,
})

export const DescribeChangeSetHooksOutputSchema = t.Object({
  ChangeSetId: t.Optional(t.Intersect([ChangeSetIdSchema, t.Unknown()])),
  ChangeSetName: t.Optional(t.Intersect([ChangeSetNameSchema, t.Unknown()])),
  Hooks: t.Optional(t.Intersect([ChangeSetHooksSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ChangeSetHooksStatusSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
  StackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
})

export const OrganizationStatusSchema = t.UnionEnum(
  ['ENABLED', 'DISABLED', 'DISABLED_PERMANENTLY'],
  { default: undefined },
)

export const DescribeOrganizationsAccessOutputSchema = t.Object({
  Status: t.Optional(t.Intersect([OrganizationStatusSchema, t.Unknown()])),
})

export const PublisherIdSchema = t.String({
  pattern: '[0-9a-zA-Z]{12,40}',
  minLength: 1,
  maxLength: 40,
})

export const PublisherStatusSchema = t.UnionEnum(['VERIFIED', 'UNVERIFIED'], { default: undefined })

export const IdentityProviderSchema = t.UnionEnum(['AWS_Marketplace', 'GitHub', 'Bitbucket'], {
  default: undefined,
})

export const PublisherProfileSchema = t.String({
  pattern: '(http:|https:)+[^\\s]+[\\w]',
  maxLength: 1024,
})

export const DescribePublisherOutputSchema = t.Object({
  PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])),
  PublisherStatus: t.Optional(t.Intersect([PublisherStatusSchema, t.Unknown()])),
  IdentityProvider: t.Optional(t.Intersect([IdentityProviderSchema, t.Unknown()])),
  PublisherProfile: t.Optional(t.Intersect([PublisherProfileSchema, t.Unknown()])),
})

export const StackDriftDetectionIdSchema = t.String({ minLength: 1, maxLength: 36 })

export const StackDriftStatusSchema = t.UnionEnum(
  ['DRIFTED', 'IN_SYNC', 'UNKNOWN', 'NOT_CHECKED'],
  { default: undefined },
)

export const StackDriftDetectionStatusSchema = t.UnionEnum(
  ['DETECTION_IN_PROGRESS', 'DETECTION_FAILED', 'DETECTION_COMPLETE'],
  { default: undefined },
)

export const StackDriftDetectionStatusReasonSchema = t.String()

export const BoxedIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeStackDriftDetectionStatusOutputSchema = t.Object({
  StackId: t.Intersect([StackIdSchema, t.Unknown()]),
  StackDriftDetectionId: t.Intersect([StackDriftDetectionIdSchema, t.Unknown()]),
  StackDriftStatus: t.Optional(t.Intersect([StackDriftStatusSchema, t.Unknown()])),
  DetectionStatus: t.Intersect([StackDriftDetectionStatusSchema, t.Unknown()]),
  DetectionStatusReason: t.Optional(
    t.Intersect([StackDriftDetectionStatusReasonSchema, t.Unknown()]),
  ),
  DriftedStackResourceCount: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const EventIdSchema = t.String()

export const ResourceStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ResourceStatusReasonSchema = t.String()

export const ResourcePropertiesSchema = t.String()

export const HookTypeSchema = t.String({ minLength: 1, maxLength: 255 })

export const HookStatusSchema = t.UnionEnum(
  ['HOOK_IN_PROGRESS', 'HOOK_COMPLETE_SUCCEEDED', 'HOOK_COMPLETE_FAILED', 'HOOK_FAILED'],
  { default: undefined },
)

export const HookStatusReasonSchema = t.String({ minLength: 1, maxLength: 1024 })

export const StackEventSchema = t.Object(
  {
    StackId: t.Intersect([StackIdSchema, t.Unknown()]),
    EventId: t.Intersect([EventIdSchema, t.Unknown()]),
    StackName: t.Intersect([StackNameSchema, t.Unknown()]),
    LogicalResourceId: t.Optional(t.Intersect([LogicalResourceIdSchema, t.Unknown()])),
    PhysicalResourceId: t.Optional(t.Intersect([PhysicalResourceIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    ResourceStatus: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    ResourceStatusReason: t.Optional(t.Intersect([ResourceStatusReasonSchema, t.Unknown()])),
    ResourceProperties: t.Optional(t.Intersect([ResourcePropertiesSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    HookType: t.Optional(t.Intersect([HookTypeSchema, t.Unknown()])),
    HookStatus: t.Optional(t.Intersect([HookStatusSchema, t.Unknown()])),
    HookStatusReason: t.Optional(t.Intersect([HookStatusReasonSchema, t.Unknown()])),
    HookInvocationPoint: t.Optional(t.Intersect([HookInvocationPointSchema, t.Unknown()])),
    HookFailureMode: t.Optional(t.Intersect([HookFailureModeSchema, t.Unknown()])),
  },
  { description: 'The StackEvent data type.' },
)

export const StackEventsSchema = t.Array(StackEventSchema)

export const DescribeStackEventsOutputSchema = t.Object(
  {
    StackEvents: t.Optional(t.Intersect([StackEventsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output for a <a>DescribeStackEvents</a> action.' },
)

export const StackInstanceStatusSchema = t.UnionEnum(['CURRENT', 'OUTDATED', 'INOPERABLE'], {
  default: undefined,
})

export const StackInstanceDetailedStatusSchema = t.UnionEnum(
  [
    'PENDING',
    'RUNNING',
    'SUCCEEDED',
    'FAILED',
    'CANCELLED',
    'INOPERABLE',
    'SKIPPED_SUSPENDED_ACCOUNT',
  ],
  { default: undefined },
)

export const StackInstanceComprehensiveStatusSchema = t.Object(
  { DetailedStatus: t.Optional(t.Intersect([StackInstanceDetailedStatusSchema, t.Unknown()])) },
  { description: 'The detailed status of the stack instance.' },
)

export const ReasonSchema = t.String()

export const StackInstanceSchema = t.Object(
  {
    StackSetId: t.Optional(t.Intersect([StackSetIdSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    Account: t.Optional(t.Intersect([AccountSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    ParameterOverrides: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StackInstanceStatusSchema, t.Unknown()])),
    StackInstanceStatus: t.Optional(
      t.Intersect([StackInstanceComprehensiveStatusSchema, t.Unknown()]),
    ),
    StatusReason: t.Optional(t.Intersect([ReasonSchema, t.Unknown()])),
    OrganizationalUnitId: t.Optional(t.Intersect([OrganizationalUnitIdSchema, t.Unknown()])),
    DriftStatus: t.Optional(t.Intersect([StackDriftStatusSchema, t.Unknown()])),
    LastDriftCheckTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastOperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  {
    description:
      "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, in addition to the ID of the actual stack and the stack status.",
  },
)

export const DescribeStackInstanceOutputSchema = t.Object({
  StackInstance: t.Optional(t.Intersect([StackInstanceSchema, t.Unknown()])),
})

export const StackInstanceNotFoundExceptionSchema = t.Unknown()

export const MetadataSchema = t.String()

export const StackResourceDriftStatusSchema = t.UnionEnum(
  ['IN_SYNC', 'MODIFIED', 'DELETED', 'NOT_CHECKED'],
  { default: undefined },
)

export const StackResourceDriftInformationSchema = t.Object(
  {
    StackResourceDriftStatus: t.Intersect([StackResourceDriftStatusSchema, t.Unknown()]),
    LastCheckTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      "Contains information about whether the resource's actual configuration differs, or has <i>drifted</i>, from its expected configuration.",
  },
)

export const StackResourceDetailSchema = t.Object(
  {
    StackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    LogicalResourceId: t.Intersect([LogicalResourceIdSchema, t.Unknown()]),
    PhysicalResourceId: t.Optional(t.Intersect([PhysicalResourceIdSchema, t.Unknown()])),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    LastUpdatedTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    ResourceStatus: t.Intersect([ResourceStatusSchema, t.Unknown()]),
    ResourceStatusReason: t.Optional(t.Intersect([ResourceStatusReasonSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    DriftInformation: t.Optional(t.Intersect([StackResourceDriftInformationSchema, t.Unknown()])),
    ModuleInfo: t.Optional(t.Intersect([ModuleInfoSchema, t.Unknown()])),
  },
  { description: 'Contains detailed information about the specified stack resource.' },
)

export const DescribeStackResourceOutputSchema = t.Object(
  { StackResourceDetail: t.Optional(t.Intersect([StackResourceDetailSchema, t.Unknown()])) },
  { description: 'The output for a <a>DescribeStackResource</a> action.' },
)

export const KeySchema = t.String()

export const ValueSchema = t.String()

export const PhysicalResourceIdContextKeyValuePairSchema = t.Object(
  { Key: t.Intersect([KeySchema, t.Unknown()]), Value: t.Intersect([ValueSchema, t.Unknown()]) },
  {
    description:
      "Context information that enables CloudFormation to uniquely identify a resource. CloudFormation uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough to uniquely identify that resource. Each context key-value pair specifies a resource that contains the targeted resource.",
  },
)

export const PhysicalResourceIdContextSchema = t.Array(
  PhysicalResourceIdContextKeyValuePairSchema,
  { maxItems: 5 },
)

export const PropertiesSchema = t.String()

export const PropertyPathSchema = t.String()

export const PropertyValueSchema = t.String()

export const DifferenceTypeSchema = t.UnionEnum(['ADD', 'REMOVE', 'NOT_EQUAL'], {
  default: undefined,
})

export const PropertyDifferenceSchema = t.Object(
  {
    PropertyPath: t.Intersect([PropertyPathSchema, t.Unknown()]),
    ExpectedValue: t.Intersect([PropertyValueSchema, t.Unknown()]),
    ActualValue: t.Intersect([PropertyValueSchema, t.Unknown()]),
    DifferenceType: t.Intersect([DifferenceTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Information about a resource property whose actual value differs from its expected value, as defined in the stack template and any values specified as template parameters. These will be present only for resources whose <code>StackResourceDriftStatus</code> is <code>MODIFIED</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.',
  },
)

export const PropertyDifferencesSchema = t.Array(PropertyDifferenceSchema)

export const StackResourceDriftSchema = t.Object(
  {
    StackId: t.Intersect([StackIdSchema, t.Unknown()]),
    LogicalResourceId: t.Intersect([LogicalResourceIdSchema, t.Unknown()]),
    PhysicalResourceId: t.Optional(t.Intersect([PhysicalResourceIdSchema, t.Unknown()])),
    PhysicalResourceIdContext: t.Optional(
      t.Intersect([PhysicalResourceIdContextSchema, t.Unknown()]),
    ),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    ExpectedProperties: t.Optional(t.Intersect([PropertiesSchema, t.Unknown()])),
    ActualProperties: t.Optional(t.Intersect([PropertiesSchema, t.Unknown()])),
    PropertyDifferences: t.Optional(t.Intersect([PropertyDifferencesSchema, t.Unknown()])),
    StackResourceDriftStatus: t.Intersect([StackResourceDriftStatusSchema, t.Unknown()]),
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    ModuleInfo: t.Optional(t.Intersect([ModuleInfoSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the drift information for a resource that has been checked for drift. This includes actual and expected property values for resources in which CloudFormation has detected drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Resources that don\'t currently support drift detection can\'t be checked. For a list of resources that support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p>',
  },
)

export const StackResourceDriftsSchema = t.Array(StackResourceDriftSchema)

export const DescribeStackResourceDriftsOutputSchema = t.Object({
  StackResourceDrifts: t.Intersect([StackResourceDriftsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StackResourceSchema = t.Object(
  {
    StackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    LogicalResourceId: t.Intersect([LogicalResourceIdSchema, t.Unknown()]),
    PhysicalResourceId: t.Optional(t.Intersect([PhysicalResourceIdSchema, t.Unknown()])),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    ResourceStatus: t.Intersect([ResourceStatusSchema, t.Unknown()]),
    ResourceStatusReason: t.Optional(t.Intersect([ResourceStatusReasonSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DriftInformation: t.Optional(t.Intersect([StackResourceDriftInformationSchema, t.Unknown()])),
    ModuleInfo: t.Optional(t.Intersect([ModuleInfoSchema, t.Unknown()])),
  },
  { description: 'The StackResource data type.' },
)

export const StackResourcesSchema = t.Array(StackResourceSchema)

export const DescribeStackResourcesOutputSchema = t.Object(
  { StackResources: t.Optional(t.Intersect([StackResourcesSchema, t.Unknown()])) },
  { description: 'The output for a <a>DescribeStackResources</a> action.' },
)

export const StackSetNameSchema = t.String()

export const StackSetStatusSchema = t.UnionEnum(['ACTIVE', 'DELETED'], { default: undefined })

export const TemplateBodySchema = t.String({ minLength: 1 })

export const StackSetARNSchema = t.String()

export const RoleARNSchema = t.String({ minLength: 20, maxLength: 2048 })

export const ExecutionRoleNameSchema = t.String({
  pattern: '[a-zA-Z_0-9+=,.@-]+',
  minLength: 1,
  maxLength: 64,
})

export const StackSetDriftStatusSchema = t.UnionEnum(['DRIFTED', 'IN_SYNC', 'NOT_CHECKED'], {
  default: undefined,
})

export const StackSetDriftDetectionStatusSchema = t.UnionEnum(
  ['COMPLETED', 'FAILED', 'PARTIAL_SUCCESS', 'IN_PROGRESS', 'STOPPED'],
  { default: undefined },
)

export const TotalStackInstancesCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const DriftedStackInstancesCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const InSyncStackInstancesCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const InProgressStackInstancesCountSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const FailedStackInstancesCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const StackSetDriftDetectionDetailsSchema = t.Object(
  {
    DriftStatus: t.Optional(t.Intersect([StackSetDriftStatusSchema, t.Unknown()])),
    DriftDetectionStatus: t.Optional(
      t.Intersect([StackSetDriftDetectionStatusSchema, t.Unknown()]),
    ),
    LastDriftCheckTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TotalStackInstancesCount: t.Optional(
      t.Intersect([TotalStackInstancesCountSchema, t.Unknown()]),
    ),
    DriftedStackInstancesCount: t.Optional(
      t.Intersect([DriftedStackInstancesCountSchema, t.Unknown()]),
    ),
    InSyncStackInstancesCount: t.Optional(
      t.Intersect([InSyncStackInstancesCountSchema, t.Unknown()]),
    ),
    InProgressStackInstancesCount: t.Optional(
      t.Intersect([InProgressStackInstancesCountSchema, t.Unknown()]),
    ),
    FailedStackInstancesCount: t.Optional(
      t.Intersect([FailedStackInstancesCountSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Detailed information about the drift status of the stack set.</p> <p>For stack sets, contains information about the last <i>completed</i> drift operation performed on the stack set. Information about drift operations in-progress isn\'t included.</p> <p>For stack set operations, includes information about drift operations currently being performed on the stack set.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting unmanaged changes in stack sets</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export const AutoDeploymentSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([AutoDeploymentNullableSchema, t.Unknown()])),
    RetainStacksOnAccountRemoval: t.Optional(
      t.Intersect([RetainStacksOnAccountRemovalNullableSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
  },
)

export const PermissionModelsSchema = t.UnionEnum(['SERVICE_MANAGED', 'SELF_MANAGED'], {
  default: undefined,
})

export const ManagedExecutionSchema = t.Object(
  { Active: t.Optional(t.Intersect([ManagedExecutionNullableSchema, t.Unknown()])) },
  {
    description:
      'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
  },
)

export const StackSetSchema = t.Object(
  {
    StackSetName: t.Optional(t.Intersect([StackSetNameSchema, t.Unknown()])),
    StackSetId: t.Optional(t.Intersect([StackSetIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StackSetStatusSchema, t.Unknown()])),
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilitiesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    StackSetARN: t.Optional(t.Intersect([StackSetARNSchema, t.Unknown()])),
    AdministrationRoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    ExecutionRoleName: t.Optional(t.Intersect([ExecutionRoleNameSchema, t.Unknown()])),
    StackSetDriftDetectionDetails: t.Optional(
      t.Intersect([StackSetDriftDetectionDetailsSchema, t.Unknown()]),
    ),
    AutoDeployment: t.Optional(t.Intersect([AutoDeploymentSchema, t.Unknown()])),
    PermissionModel: t.Optional(t.Intersect([PermissionModelsSchema, t.Unknown()])),
    OrganizationalUnitIds: t.Optional(t.Intersect([OrganizationalUnitIdListSchema, t.Unknown()])),
    ManagedExecution: t.Optional(t.Intersect([ManagedExecutionSchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that contains information about a stack set. A stack set enables you to provision stacks into Amazon Web Services accounts and across Regions by using a single CloudFormation template. In the stack set, you specify the template to use, in addition to any parameters and capabilities that the template requires.',
  },
)

export const DescribeStackSetOutputSchema = t.Object({
  StackSet: t.Optional(t.Intersect([StackSetSchema, t.Unknown()])),
})

export const StackSetOperationActionSchema = t.UnionEnum(
  ['CREATE', 'UPDATE', 'DELETE', 'DETECT_DRIFT'],
  { default: undefined },
)

export const StackSetOperationStatusSchema = t.UnionEnum(
  ['RUNNING', 'SUCCEEDED', 'FAILED', 'STOPPING', 'STOPPED', 'QUEUED'],
  { default: undefined },
)

export const StackSetOperationPreferencesSchema = t.Object(
  {
    RegionConcurrencyType: t.Optional(t.Intersect([RegionConcurrencyTypeSchema, t.Unknown()])),
    RegionOrder: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])),
    FailureToleranceCount: t.Optional(t.Intersect([FailureToleranceCountSchema, t.Unknown()])),
    FailureTolerancePercentage: t.Optional(
      t.Intersect([FailureTolerancePercentageSchema, t.Unknown()]),
    ),
    MaxConcurrentCount: t.Optional(t.Intersect([MaxConcurrentCountSchema, t.Unknown()])),
    MaxConcurrentPercentage: t.Optional(t.Intersect([MaxConcurrentPercentageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
  },
)

export const RetainStacksNullableSchema = t.Boolean()

export const DeploymentTargetsSchema = t.Object(
  {
    Accounts: t.Optional(t.Intersect([AccountListSchema, t.Unknown()])),
    AccountsUrl: t.Optional(t.Intersect([AccountsUrlSchema, t.Unknown()])),
    OrganizationalUnitIds: t.Optional(t.Intersect([OrganizationalUnitIdListSchema, t.Unknown()])),
    AccountFilterType: t.Optional(t.Intersect([AccountFilterTypeSchema, t.Unknown()])),
  },
  {
    description:
      "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
  },
)

export const StackSetOperationStatusReasonSchema = t.String()

export const StackSetOperationStatusDetailsSchema = t.Object(
  {
    FailedStackInstancesCount: t.Optional(
      t.Intersect([FailedStackInstancesCountSchema, t.Unknown()]),
    ),
  },
  { description: 'Detailed information about the StackSet operation.' },
)

export const StackSetOperationSchema = t.Object(
  {
    OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    StackSetId: t.Optional(t.Intersect([StackSetIdSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([StackSetOperationActionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StackSetOperationStatusSchema, t.Unknown()])),
    OperationPreferences: t.Optional(
      t.Intersect([StackSetOperationPreferencesSchema, t.Unknown()]),
    ),
    RetainStacks: t.Optional(t.Intersect([RetainStacksNullableSchema, t.Unknown()])),
    AdministrationRoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    ExecutionRoleName: t.Optional(t.Intersect([ExecutionRoleNameSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeploymentTargets: t.Optional(t.Intersect([DeploymentTargetsSchema, t.Unknown()])),
    StackSetDriftDetectionDetails: t.Optional(
      t.Intersect([StackSetDriftDetectionDetailsSchema, t.Unknown()]),
    ),
    StatusReason: t.Optional(t.Intersect([StackSetOperationStatusReasonSchema, t.Unknown()])),
    StatusDetails: t.Optional(t.Intersect([StackSetOperationStatusDetailsSchema, t.Unknown()])),
  },
  { description: 'The structure that contains information about a stack set operation.' },
)

export const DescribeStackSetOperationOutputSchema = t.Object({
  StackSetOperation: t.Optional(t.Intersect([StackSetOperationSchema, t.Unknown()])),
})

export const DeletionTimeSchema = t.Date()

export const LastUpdatedTimeSchema = t.Date()

export const StackStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StackStatusReasonSchema = t.String()

export const DisableRollbackSchema = t.Boolean()

export const TimeoutMinutesSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const OutputKeySchema = t.String()

export const OutputValueSchema = t.String()

export const ExportNameSchema = t.String()

export const OutputSchema = t.Object(
  {
    OutputKey: t.Optional(t.Intersect([OutputKeySchema, t.Unknown()])),
    OutputValue: t.Optional(t.Intersect([OutputValueSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ExportName: t.Optional(t.Intersect([ExportNameSchema, t.Unknown()])),
  },
  { description: 'The Output data type.' },
)

export const OutputsSchema = t.Array(OutputSchema)

export const EnableTerminationProtectionSchema = t.Boolean()

export const StackDriftInformationSchema = t.Object(
  {
    StackDriftStatus: t.Intersect([StackDriftStatusSchema, t.Unknown()]),
    LastCheckTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      "Contains information about whether the stack's actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted.",
  },
)

export const RetainExceptOnCreateSchema = t.Boolean()

export const StackSchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    StackName: t.Intersect([StackNameSchema, t.Unknown()]),
    ChangeSetId: t.Optional(t.Intersect([ChangeSetIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
    DeletionTime: t.Optional(t.Intersect([DeletionTimeSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([LastUpdatedTimeSchema, t.Unknown()])),
    RollbackConfiguration: t.Optional(t.Intersect([RollbackConfigurationSchema, t.Unknown()])),
    StackStatus: t.Intersect([StackStatusSchema, t.Unknown()]),
    StackStatusReason: t.Optional(t.Intersect([StackStatusReasonSchema, t.Unknown()])),
    DisableRollback: t.Optional(t.Intersect([DisableRollbackSchema, t.Unknown()])),
    NotificationARNs: t.Optional(t.Intersect([NotificationARNsSchema, t.Unknown()])),
    TimeoutInMinutes: t.Optional(t.Intersect([TimeoutMinutesSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilitiesSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([OutputsSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    EnableTerminationProtection: t.Optional(
      t.Intersect([EnableTerminationProtectionSchema, t.Unknown()]),
    ),
    ParentId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    RootId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    DriftInformation: t.Optional(t.Intersect([StackDriftInformationSchema, t.Unknown()])),
    RetainExceptOnCreate: t.Optional(t.Intersect([RetainExceptOnCreateSchema, t.Unknown()])),
  },
  { description: 'The Stack data type.' },
)

export const StacksSchema = t.Array(StackSchema)

export const DescribeStacksOutputSchema = t.Object(
  {
    Stacks: t.Optional(t.Intersect([StacksSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output for a <a>DescribeStacks</a> action.' },
)

export const RegistryTypeSchema = t.UnionEnum(['RESOURCE', 'MODULE', 'HOOK'], {
  default: undefined,
})

export const TypeVersionIdSchema = t.String({
  pattern: '[A-Za-z0-9-]+',
  minLength: 1,
  maxLength: 128,
})

export const IsDefaultVersionSchema = t.Boolean()

export const TypeTestsStatusSchema = t.UnionEnum(
  ['PASSED', 'FAILED', 'IN_PROGRESS', 'NOT_TESTED'],
  { default: undefined },
)

export const TypeTestsStatusDescriptionSchema = t.String({
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 1024,
})

export const TypeSchemaSchema = t.String({ minLength: 1, maxLength: 16777216 })

export const ProvisioningTypeSchema = t.UnionEnum(
  ['NON_PROVISIONABLE', 'IMMUTABLE', 'FULLY_MUTABLE'],
  { default: undefined },
)

export const DeprecatedStatusSchema = t.UnionEnum(['LIVE', 'DEPRECATED'], { default: undefined })

export const LoggingConfigSchema = t.Object(
  {
    LogRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    LogGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
  },
  { description: 'Contains logging configuration information for an extension.' },
)

export const SupportedMajorVersionSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const SupportedMajorVersionsSchema = t.Array(SupportedMajorVersionSchema)

export const RequiredActivatedTypeSchema = t.Object(
  {
    TypeNameAlias: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    OriginalTypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])),
    SupportedMajorVersions: t.Optional(t.Intersect([SupportedMajorVersionsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>For extensions that are modules, a public third-party extension that must be activated in your account in order for the module itself to be activated.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html#module-enabling">Activating public modules for use in your account</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export const RequiredActivatedTypesSchema = t.Array(RequiredActivatedTypeSchema)

export const VisibilitySchema = t.UnionEnum(['PUBLIC', 'PRIVATE'], { default: undefined })

export const OptionalSecureUrlSchema = t.String({ maxLength: 4096 })

export const ConfigurationSchemaSchema = t.String({
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 60000,
})

export const PublicVersionNumberSchema = t.String({
  pattern: '^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$',
  minLength: 5,
})

export const IsActivatedSchema = t.Boolean()

export const AutoUpdateSchema = t.Boolean()

export const DescribeTypeOutputSchema = t.Object({
  Arn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([RegistryTypeSchema, t.Unknown()])),
  TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
  DefaultVersionId: t.Optional(t.Intersect([TypeVersionIdSchema, t.Unknown()])),
  IsDefaultVersion: t.Optional(t.Intersect([IsDefaultVersionSchema, t.Unknown()])),
  TypeTestsStatus: t.Optional(t.Intersect([TypeTestsStatusSchema, t.Unknown()])),
  TypeTestsStatusDescription: t.Optional(
    t.Intersect([TypeTestsStatusDescriptionSchema, t.Unknown()]),
  ),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  Schema: t.Optional(t.Intersect([TypeSchemaSchema, t.Unknown()])),
  ProvisioningType: t.Optional(t.Intersect([ProvisioningTypeSchema, t.Unknown()])),
  DeprecatedStatus: t.Optional(t.Intersect([DeprecatedStatusSchema, t.Unknown()])),
  LoggingConfig: t.Optional(t.Intersect([LoggingConfigSchema, t.Unknown()])),
  RequiredActivatedTypes: t.Optional(t.Intersect([RequiredActivatedTypesSchema, t.Unknown()])),
  ExecutionRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
  SourceUrl: t.Optional(t.Intersect([OptionalSecureUrlSchema, t.Unknown()])),
  DocumentationUrl: t.Optional(t.Intersect([OptionalSecureUrlSchema, t.Unknown()])),
  LastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TimeCreated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ConfigurationSchema: t.Optional(t.Intersect([ConfigurationSchemaSchema, t.Unknown()])),
  PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])),
  OriginalTypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
  OriginalTypeArn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
  PublicVersionNumber: t.Optional(t.Intersect([PublicVersionNumberSchema, t.Unknown()])),
  LatestPublicVersion: t.Optional(t.Intersect([PublicVersionNumberSchema, t.Unknown()])),
  IsActivated: t.Optional(t.Intersect([IsActivatedSchema, t.Unknown()])),
  AutoUpdate: t.Optional(t.Intersect([AutoUpdateSchema, t.Unknown()])),
})

export const RegistrationStatusSchema = t.UnionEnum(['COMPLETE', 'IN_PROGRESS', 'FAILED'], {
  default: undefined,
})

export const DescribeTypeRegistrationOutputSchema = t.Object({
  ProgressStatus: t.Optional(t.Intersect([RegistrationStatusSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  TypeArn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
  TypeVersionArn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
})

export const DetectStackDriftOutputSchema = t.Object({
  StackDriftDetectionId: t.Intersect([StackDriftDetectionIdSchema, t.Unknown()]),
})

export const DetectStackResourceDriftOutputSchema = t.Object({
  StackResourceDrift: t.Intersect([StackResourceDriftSchema, t.Unknown()]),
})

export const DetectStackSetDriftOutputSchema = t.Object({
  OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
})

export const UrlSchema = t.String()

export const EstimateTemplateCostOutputSchema = t.Object(
  { Url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])) },
  { description: 'The output for a <a>EstimateTemplateCost</a> action.' },
)

export const ExecuteChangeSetOutputSchema = t.Object(
  {},
  { description: 'The output for the <a>ExecuteChangeSet</a> action.' },
)

export const StackPolicyBodySchema = t.String({ minLength: 1, maxLength: 16384 })

export const GetStackPolicyOutputSchema = t.Object(
  { StackPolicyBody: t.Optional(t.Intersect([StackPolicyBodySchema, t.Unknown()])) },
  { description: 'The output for the <a>GetStackPolicy</a> action.' },
)

export const TemplateStageSchema = t.UnionEnum(['Original', 'Processed'], { default: undefined })

export const StageListSchema = t.Array(TemplateStageSchema)

export const GetTemplateOutputSchema = t.Object(
  {
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    StagesAvailable: t.Optional(t.Intersect([StageListSchema, t.Unknown()])),
  },
  { description: 'The output for <a>GetTemplate</a> action.' },
)

export const ParameterTypeSchema = t.String()

export const NoEchoSchema = t.Boolean()

export const AllowedValueSchema = t.String()

export const AllowedValuesSchema = t.Array(AllowedValueSchema)

export const ParameterConstraintsSchema = t.Object(
  { AllowedValues: t.Optional(t.Intersect([AllowedValuesSchema, t.Unknown()])) },
  {
    description:
      'A set of criteria that CloudFormation uses to validate parameter values. Although other constraints might be defined in the stack template, CloudFormation returns only the <code>AllowedValues</code> property.',
  },
)

export const ParameterDeclarationSchema = t.Object(
  {
    ParameterKey: t.Optional(t.Intersect([ParameterKeySchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([ParameterValueSchema, t.Unknown()])),
    ParameterType: t.Optional(t.Intersect([ParameterTypeSchema, t.Unknown()])),
    NoEcho: t.Optional(t.Intersect([NoEchoSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ParameterConstraints: t.Optional(t.Intersect([ParameterConstraintsSchema, t.Unknown()])),
  },
  { description: 'The ParameterDeclaration data type.' },
)

export const ParameterDeclarationsSchema = t.Array(ParameterDeclarationSchema)

export const CapabilitiesReasonSchema = t.String()

export const ResourceTypesSchema = t.Array(ResourceTypeSchema)

export const VersionSchema = t.String()

export const TransformNameSchema = t.String()

export const TransformsListSchema = t.Array(TransformNameSchema)

export const LogicalResourceIdsSchema = t.Array(LogicalResourceIdSchema, {
  minItems: 1,
  maxItems: 200,
})

export const ResourceIdentifierPropertyKeySchema = t.String({ minLength: 1, maxLength: 2048 })

export const ResourceIdentifiersSchema = t.Array(ResourceIdentifierPropertyKeySchema)

export const ResourceIdentifierSummarySchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    LogicalResourceIds: t.Optional(t.Intersect([LogicalResourceIdsSchema, t.Unknown()])),
    ResourceIdentifiers: t.Optional(t.Intersect([ResourceIdentifiersSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the target resources of a specific type in your import template (for example, all <code>AWS::S3::Bucket</code> resources) and the properties you can provide during the import to identify resources of that type.',
  },
)

export const ResourceIdentifierSummariesSchema = t.Array(ResourceIdentifierSummarySchema)

export const WarningsSchema = t.Object(
  { UnrecognizedResourceTypes: t.Optional(t.Intersect([ResourceTypesSchema, t.Unknown()])) },
  {
    description:
      'Contains any warnings returned by the <code>GetTemplateSummary</code> API action.',
  },
)

export const GetTemplateSummaryOutputSchema = t.Object(
  {
    Parameters: t.Optional(t.Intersect([ParameterDeclarationsSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilitiesSchema, t.Unknown()])),
    CapabilitiesReason: t.Optional(t.Intersect([CapabilitiesReasonSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ResourceTypesSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    DeclaredTransforms: t.Optional(t.Intersect([TransformsListSchema, t.Unknown()])),
    ResourceIdentifierSummaries: t.Optional(
      t.Intersect([ResourceIdentifierSummariesSchema, t.Unknown()]),
    ),
    Warnings: t.Optional(t.Intersect([WarningsSchema, t.Unknown()])),
  },
  { description: 'The output for the <a>GetTemplateSummary</a> action.' },
)

export const TreatUnrecognizedResourceTypesAsWarningsSchema = t.Boolean()

export const ImportStacksToStackSetOutputSchema = t.Object({
  OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
})

export const StackNotFoundExceptionSchema = t.Unknown()

export const ChangeSetSummarySchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    StackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    ChangeSetId: t.Optional(t.Intersect([ChangeSetIdSchema, t.Unknown()])),
    ChangeSetName: t.Optional(t.Intersect([ChangeSetNameSchema, t.Unknown()])),
    ExecutionStatus: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ChangeSetStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([ChangeSetStatusReasonSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    IncludeNestedStacks: t.Optional(t.Intersect([IncludeNestedStacksSchema, t.Unknown()])),
    ParentChangeSetId: t.Optional(t.Intersect([ChangeSetIdSchema, t.Unknown()])),
    RootChangeSetId: t.Optional(t.Intersect([ChangeSetIdSchema, t.Unknown()])),
  },
  {
    description:
      "The <code>ChangeSetSummary</code> structure describes a change set, its status, and the stack with which it's associated.",
  },
)

export const ChangeSetSummariesSchema = t.Array(ChangeSetSummarySchema)

export const ListChangeSetsOutputSchema = t.Object(
  {
    Summaries: t.Optional(t.Intersect([ChangeSetSummariesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output for the <a>ListChangeSets</a> action.' },
)

export const ExportValueSchema = t.String()

export const ExportSchema = t.Object(
  {
    ExportingStackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ExportNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ExportValueSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>Export</code> structure describes the exported output values for a stack.',
  },
)

export const ExportsSchema = t.Array(ExportSchema)

export const ListExportsOutputSchema = t.Object({
  Exports: t.Optional(t.Intersect([ExportsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ImportsSchema = t.Array(StackNameSchema)

export const ListImportsOutputSchema = t.Object({
  Imports: t.Optional(t.Intersect([ImportsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StackInstanceResourceDriftsSummarySchema = t.Object(
  {
    StackId: t.Intersect([StackIdSchema, t.Unknown()]),
    LogicalResourceId: t.Intersect([LogicalResourceIdSchema, t.Unknown()]),
    PhysicalResourceId: t.Optional(t.Intersect([PhysicalResourceIdSchema, t.Unknown()])),
    PhysicalResourceIdContext: t.Optional(
      t.Intersect([PhysicalResourceIdContextSchema, t.Unknown()]),
    ),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    PropertyDifferences: t.Optional(t.Intersect([PropertyDifferencesSchema, t.Unknown()])),
    StackResourceDriftStatus: t.Intersect([StackResourceDriftStatusSchema, t.Unknown()]),
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'The structure containing summary information about resource drifts for a stack instance.',
  },
)

export const StackInstanceResourceDriftsSummariesSchema = t.Array(
  StackInstanceResourceDriftsSummarySchema,
)

export const ListStackInstanceResourceDriftsOutputSchema = t.Object({
  Summaries: t.Optional(t.Intersect([StackInstanceResourceDriftsSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StackInstanceSummarySchema = t.Object(
  {
    StackSetId: t.Optional(t.Intersect([StackSetIdSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    Account: t.Optional(t.Intersect([AccountSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StackInstanceStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([ReasonSchema, t.Unknown()])),
    StackInstanceStatus: t.Optional(
      t.Intersect([StackInstanceComprehensiveStatusSchema, t.Unknown()]),
    ),
    OrganizationalUnitId: t.Optional(t.Intersect([OrganizationalUnitIdSchema, t.Unknown()])),
    DriftStatus: t.Optional(t.Intersect([StackDriftStatusSchema, t.Unknown()])),
    LastDriftCheckTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastOperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { description: 'The structure that contains summary information about a stack instance.' },
)

export const StackInstanceSummariesSchema = t.Array(StackInstanceSummarySchema)

export const ListStackInstancesOutputSchema = t.Object({
  Summaries: t.Optional(t.Intersect([StackInstanceSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StackInstanceFilterNameSchema = t.UnionEnum(
  ['DETAILED_STATUS', 'LAST_OPERATION_ID', 'DRIFT_STATUS'],
  { default: undefined },
)

export const StackInstanceFilterValuesSchema = t.String({
  pattern: '^\\S{1,128}$',
  minLength: 1,
  maxLength: 128,
})

export const StackInstanceFilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StackInstanceFilterNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([StackInstanceFilterValuesSchema, t.Unknown()])),
  },
  { description: 'The filter to apply to stack instances' },
)

export const StackResourceDriftInformationSummarySchema = t.Object(
  {
    StackResourceDriftStatus: t.Intersect([StackResourceDriftStatusSchema, t.Unknown()]),
    LastCheckTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      "Summarizes information about whether the resource's actual configuration differs, or has <i>drifted</i>, from its expected configuration.",
  },
)

export const StackResourceSummarySchema = t.Object(
  {
    LogicalResourceId: t.Intersect([LogicalResourceIdSchema, t.Unknown()]),
    PhysicalResourceId: t.Optional(t.Intersect([PhysicalResourceIdSchema, t.Unknown()])),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    LastUpdatedTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    ResourceStatus: t.Intersect([ResourceStatusSchema, t.Unknown()]),
    ResourceStatusReason: t.Optional(t.Intersect([ResourceStatusReasonSchema, t.Unknown()])),
    DriftInformation: t.Optional(
      t.Intersect([StackResourceDriftInformationSummarySchema, t.Unknown()]),
    ),
    ModuleInfo: t.Optional(t.Intersect([ModuleInfoSchema, t.Unknown()])),
  },
  { description: 'Contains high-level information about the specified stack resource.' },
)

export const StackResourceSummariesSchema = t.Array(StackResourceSummarySchema)

export const ListStackResourcesOutputSchema = t.Object(
  {
    StackResourceSummaries: t.Optional(t.Intersect([StackResourceSummariesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output for a <a>ListStackResources</a> action.' },
)

export const StackSetOperationResultStatusSchema = t.UnionEnum(
  ['PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED'],
  { default: undefined },
)

export const AccountGateStatusSchema = t.UnionEnum(['SUCCEEDED', 'FAILED', 'SKIPPED'], {
  default: undefined,
})

export const AccountGateStatusReasonSchema = t.String()

export const AccountGateResultSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([AccountGateStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([AccountGateStatusReasonSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Structure that contains the results of the account gate function which CloudFormation invokes, if present, before proceeding with a stack set operation in an account and Region.</p> <p>For each account and Region, CloudFormation lets you specify a Lambda function that encapsulates any requirements that must be met before CloudFormation can proceed with a stack set operation in that account and Region. CloudFormation invokes the function each time a stack set operation is requested for that account and Region; if the function returns <code>FAILED</code>, CloudFormation cancels the operation in that account and Region, and sets the stack set operation result status for that account and Region to <code>FAILED</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-account-gating.html">Configuring a target account gate</a>.</p>',
  },
)

export const StackSetOperationResultSummarySchema = t.Object(
  {
    Account: t.Optional(t.Intersect([AccountSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StackSetOperationResultStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([ReasonSchema, t.Unknown()])),
    AccountGateResult: t.Optional(t.Intersect([AccountGateResultSchema, t.Unknown()])),
    OrganizationalUnitId: t.Optional(t.Intersect([OrganizationalUnitIdSchema, t.Unknown()])),
  },
  {
    description:
      "The structure that contains information about a specified operation's results for a given account in a given Region.",
  },
)

export const StackSetOperationResultSummariesSchema = t.Array(StackSetOperationResultSummarySchema)

export const ListStackSetOperationResultsOutputSchema = t.Object({
  Summaries: t.Optional(t.Intersect([StackSetOperationResultSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const OperationResultFilterNameSchema = t.Literal('OPERATION_RESULT_STATUS')

export const OperationResultFilterValuesSchema = t.String({
  pattern: '^\\S{6,9}$',
  minLength: 6,
  maxLength: 9,
})

export const OperationResultFilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([OperationResultFilterNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([OperationResultFilterValuesSchema, t.Unknown()])),
  },
  { description: 'The status that operation results are filtered by.' },
)

export const StackSetOperationSummarySchema = t.Object(
  {
    OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([StackSetOperationActionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StackSetOperationStatusSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([StackSetOperationStatusReasonSchema, t.Unknown()])),
    StatusDetails: t.Optional(t.Intersect([StackSetOperationStatusDetailsSchema, t.Unknown()])),
    OperationPreferences: t.Optional(
      t.Intersect([StackSetOperationPreferencesSchema, t.Unknown()]),
    ),
  },
  { description: 'The structures that contain summary information about the specified operation.' },
)

export const StackSetOperationSummariesSchema = t.Array(StackSetOperationSummarySchema)

export const ListStackSetOperationsOutputSchema = t.Object({
  Summaries: t.Optional(t.Intersect([StackSetOperationSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StackSetSummarySchema = t.Object(
  {
    StackSetName: t.Optional(t.Intersect([StackSetNameSchema, t.Unknown()])),
    StackSetId: t.Optional(t.Intersect([StackSetIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StackSetStatusSchema, t.Unknown()])),
    AutoDeployment: t.Optional(t.Intersect([AutoDeploymentSchema, t.Unknown()])),
    PermissionModel: t.Optional(t.Intersect([PermissionModelsSchema, t.Unknown()])),
    DriftStatus: t.Optional(t.Intersect([StackDriftStatusSchema, t.Unknown()])),
    LastDriftCheckTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ManagedExecution: t.Optional(t.Intersect([ManagedExecutionSchema, t.Unknown()])),
  },
  { description: 'The structures that contain summary information about the specified stack set.' },
)

export const StackSetSummariesSchema = t.Array(StackSetSummarySchema)

export const ListStackSetsOutputSchema = t.Object({
  Summaries: t.Optional(t.Intersect([StackSetSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TemplateDescriptionSchema = t.String()

export const StackDriftInformationSummarySchema = t.Object(
  {
    StackDriftStatus: t.Intersect([StackDriftStatusSchema, t.Unknown()]),
    LastCheckTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      "Contains information about whether the stack's actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted.",
  },
)

export const StackSummarySchema = t.Object(
  {
    StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    StackName: t.Intersect([StackNameSchema, t.Unknown()]),
    TemplateDescription: t.Optional(t.Intersect([TemplateDescriptionSchema, t.Unknown()])),
    CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
    LastUpdatedTime: t.Optional(t.Intersect([LastUpdatedTimeSchema, t.Unknown()])),
    DeletionTime: t.Optional(t.Intersect([DeletionTimeSchema, t.Unknown()])),
    StackStatus: t.Intersect([StackStatusSchema, t.Unknown()]),
    StackStatusReason: t.Optional(t.Intersect([StackStatusReasonSchema, t.Unknown()])),
    ParentId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    RootId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    DriftInformation: t.Optional(t.Intersect([StackDriftInformationSummarySchema, t.Unknown()])),
  },
  { description: 'The StackSummary Data Type' },
)

export const StackSummariesSchema = t.Array(StackSummarySchema)

export const ListStacksOutputSchema = t.Object(
  {
    StackSummaries: t.Optional(t.Intersect([StackSummariesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output for <a>ListStacks</a> action.' },
)

export const RegistrationTokenSchema = t.String({
  pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export const RegistrationTokenListSchema = t.Array(RegistrationTokenSchema)

export const ListTypeRegistrationsOutputSchema = t.Object({
  RegistrationTokenList: t.Optional(t.Intersect([RegistrationTokenListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TypeVersionSummarySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([RegistryTypeSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([TypeVersionIdSchema, t.Unknown()])),
    IsDefaultVersion: t.Optional(t.Intersect([IsDefaultVersionSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
    TimeCreated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    PublicVersionNumber: t.Optional(t.Intersect([PublicVersionNumberSchema, t.Unknown()])),
  },
  {
    description:
      'Contains summary information about a specific version of a CloudFormation extension.',
  },
)

export const TypeVersionSummariesSchema = t.Array(TypeVersionSummarySchema)

export const ListTypeVersionsOutputSchema = t.Object({
  TypeVersionSummaries: t.Optional(t.Intersect([TypeVersionSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PublisherNameSchema = t.String({ pattern: '[\\s\\S]+', minLength: 1, maxLength: 100 })

export const TypeSummarySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([RegistryTypeSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    DefaultVersionId: t.Optional(t.Intersect([TypeVersionIdSchema, t.Unknown()])),
    TypeArn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])),
    OriginalTypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    PublicVersionNumber: t.Optional(t.Intersect([PublicVersionNumberSchema, t.Unknown()])),
    LatestPublicVersion: t.Optional(t.Intersect([PublicVersionNumberSchema, t.Unknown()])),
    PublisherIdentity: t.Optional(t.Intersect([IdentityProviderSchema, t.Unknown()])),
    PublisherName: t.Optional(t.Intersect([PublisherNameSchema, t.Unknown()])),
    IsActivated: t.Optional(t.Intersect([IsActivatedSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about the specified CloudFormation extension.' },
)

export const TypeSummariesSchema = t.Array(TypeSummarySchema)

export const ListTypesOutputSchema = t.Object({
  TypeSummaries: t.Optional(t.Intersect([TypeSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CategorySchema = t.UnionEnum(['REGISTERED', 'ACTIVATED', 'THIRD_PARTY', 'AWS_TYPES'], {
  default: undefined,
})

export const TypeNamePrefixSchema = t.String({
  pattern: '([A-Za-z0-9]{2,64}::){0,2}([A-Za-z0-9]{2,64}:?){0,1}',
  minLength: 1,
  maxLength: 204,
})

export const PublishTypeOutputSchema = t.Object({
  PublicTypeArn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
})

export const RecordHandlerProgressOutputSchema = t.Object({})

export const InvalidStateTransitionExceptionSchema = t.Unknown()

export const OperationStatusCheckFailedExceptionSchema = t.Unknown()

export const RegisterPublisherOutputSchema = t.Object({
  PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])),
})

export const RegisterTypeOutputSchema = t.Object({
  RegistrationToken: t.Optional(t.Intersect([RegistrationTokenSchema, t.Unknown()])),
})

export const RollbackStackOutputSchema = t.Object({
  StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
})

export const SetTypeConfigurationOutputSchema = t.Object({
  ConfigurationArn: t.Optional(t.Intersect([TypeConfigurationArnSchema, t.Unknown()])),
})

export const SetTypeDefaultVersionOutputSchema = t.Object({})

export const StopStackSetOperationOutputSchema = t.Object({})

export const TestTypeOutputSchema = t.Object({
  TypeVersionArn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
})

export const UpdateStackOutputSchema = t.Object(
  { StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])) },
  { description: 'The output for an <a>UpdateStack</a> action.' },
)

export const UpdateStackInstancesOutputSchema = t.Object({
  OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
})

export const UpdateStackSetOutputSchema = t.Object({
  OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
})

export const UpdateTerminationProtectionOutputSchema = t.Object({
  StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
})

export const TemplateParameterSchema = t.Object(
  {
    ParameterKey: t.Optional(t.Intersect([ParameterKeySchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([ParameterValueSchema, t.Unknown()])),
    NoEcho: t.Optional(t.Intersect([NoEchoSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { description: 'The TemplateParameter data type.' },
)

export const TemplateParametersSchema = t.Array(TemplateParameterSchema)

export const ValidateTemplateOutputSchema = t.Object(
  {
    Parameters: t.Optional(t.Intersect([TemplateParametersSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilitiesSchema, t.Unknown()])),
    CapabilitiesReason: t.Optional(t.Intersect([CapabilitiesReasonSchema, t.Unknown()])),
    DeclaredTransforms: t.Optional(t.Intersect([TransformsListSchema, t.Unknown()])),
  },
  { description: 'The output for <a>ValidateTemplate</a> action.' },
)

export const AcceptTermsAndConditionsSchema = t.Boolean()

export const ActivateOrganizationsAccessInputSchema = t.Object(
  {},
  { title: 'ActivateOrganizationsAccessInput' },
)

export const ThirdPartyTypeArnSchema = t.String({
  pattern:
    'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type/.+/[0-9a-zA-Z]{12,40}/.+',
  maxLength: 1024,
})

export const VersionBumpSchema = t.UnionEnum(['MAJOR', 'MINOR'], { default: undefined })

export const MajorVersionSchema = t.Integer({ minimum: 1, maximum: 100000 })

export const ActivateTypeInputSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ThirdPartyTypeSchema, t.Unknown()])),
    PublicTypeArn: t.Optional(t.Intersect([ThirdPartyTypeArnSchema, t.Unknown()])),
    PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    TypeNameAlias: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    AutoUpdate: t.Optional(t.Intersect([AutoUpdateSchema, t.Unknown()])),
    LoggingConfig: t.Optional(t.Intersect([LoggingConfigSchema, t.Unknown()])),
    ExecutionRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    VersionBump: t.Optional(t.Intersect([VersionBumpSchema, t.Unknown()])),
    MajorVersion: t.Optional(t.Intersect([MajorVersionSchema, t.Unknown()])),
  },
  { title: 'ActivateTypeInput' },
)

export const TypeConfigurationIdentifiersSchema = t.Array(TypeConfigurationIdentifierSchema, {
  minItems: 1,
})

export const BatchDescribeTypeConfigurationsInputSchema = t.Object(
  { TypeConfigurationIdentifiers: t.Intersect([TypeConfigurationIdentifiersSchema, t.Unknown()]) },
  { title: 'BatchDescribeTypeConfigurationsInput' },
)

export const BoxedMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const CallAsSchema = t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })

export const CancelUpdateStackInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  {
    title: 'CancelUpdateStackInput',
    description: 'The input for the <a>CancelUpdateStack</a> action.',
  },
)

export const ChangeSetNameOrIdSchema = t.String({
  pattern: '[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*',
  minLength: 1,
  maxLength: 1600,
})

export const ChangeSetTypeSchema = t.UnionEnum(['CREATE', 'UPDATE', 'IMPORT'], {
  default: undefined,
})

export const ClientTokenSchema = t.String({ minLength: 1, maxLength: 128 })

export const ConnectionArnSchema = t.String({
  pattern: 'arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+',
  minLength: 1,
  maxLength: 256,
})

export const StackNameOrIdSchema = t.String({
  pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
  minLength: 1,
})

export const ResourcesToSkipSchema = t.Array(ResourceToSkipSchema)

export const ContinueUpdateRollbackInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameOrIdSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    ResourcesToSkip: t.Optional(t.Intersect([ResourcesToSkipSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  {
    title: 'ContinueUpdateRollbackInput',
    description: 'The input for the <a>ContinueUpdateRollback</a> action.',
  },
)

export const TemplateURLSchema = t.String({ minLength: 1, maxLength: 1024 })

export const UsePreviousTemplateSchema = t.Boolean()

export const ResourcesToImportSchema = t.Array(ResourceToImportSchema, { maxItems: 200 })

export const CreateChangeSetInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameOrIdSchema, t.Unknown()]),
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    TemplateURL: t.Optional(t.Intersect([TemplateURLSchema, t.Unknown()])),
    UsePreviousTemplate: t.Optional(t.Intersect([UsePreviousTemplateSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilitiesSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ResourceTypesSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    RollbackConfiguration: t.Optional(t.Intersect([RollbackConfigurationSchema, t.Unknown()])),
    NotificationARNs: t.Optional(t.Intersect([NotificationARNsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    ChangeSetName: t.Intersect([ChangeSetNameSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ChangeSetType: t.Optional(t.Intersect([ChangeSetTypeSchema, t.Unknown()])),
    ResourcesToImport: t.Optional(t.Intersect([ResourcesToImportSchema, t.Unknown()])),
    IncludeNestedStacks: t.Optional(t.Intersect([IncludeNestedStacksSchema, t.Unknown()])),
    OnStackFailure: t.Optional(t.Intersect([OnStackFailureSchema, t.Unknown()])),
  },
  {
    title: 'CreateChangeSetInput',
    description: 'The input for the <a>CreateChangeSet</a> action.',
  },
)

export const OnFailureSchema = t.UnionEnum(['DO_NOTHING', 'ROLLBACK', 'DELETE'], {
  default: undefined,
})

export const StackPolicyURLSchema = t.String({ minLength: 1, maxLength: 1350 })

export const CreateStackInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameSchema, t.Unknown()]),
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    TemplateURL: t.Optional(t.Intersect([TemplateURLSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    DisableRollback: t.Optional(t.Intersect([DisableRollbackSchema, t.Unknown()])),
    RollbackConfiguration: t.Optional(t.Intersect([RollbackConfigurationSchema, t.Unknown()])),
    TimeoutInMinutes: t.Optional(t.Intersect([TimeoutMinutesSchema, t.Unknown()])),
    NotificationARNs: t.Optional(t.Intersect([NotificationARNsSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilitiesSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ResourceTypesSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    OnFailure: t.Optional(t.Intersect([OnFailureSchema, t.Unknown()])),
    StackPolicyBody: t.Optional(t.Intersect([StackPolicyBodySchema, t.Unknown()])),
    StackPolicyURL: t.Optional(t.Intersect([StackPolicyURLSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    EnableTerminationProtection: t.Optional(
      t.Intersect([EnableTerminationProtectionSchema, t.Unknown()]),
    ),
    RetainExceptOnCreate: t.Optional(t.Intersect([RetainExceptOnCreateSchema, t.Unknown()])),
  },
  { title: 'CreateStackInput', description: 'The input for <a>CreateStack</a> action.' },
)

export const CreateStackInstancesInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    Accounts: t.Optional(t.Intersect([AccountListSchema, t.Unknown()])),
    DeploymentTargets: t.Optional(t.Intersect([DeploymentTargetsSchema, t.Unknown()])),
    Regions: t.Intersect([RegionListSchema, t.Unknown()]),
    ParameterOverrides: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    OperationPreferences: t.Optional(
      t.Intersect([StackSetOperationPreferencesSchema, t.Unknown()]),
    ),
    OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'CreateStackInstancesInput' },
)

export const CreateStackSetInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    TemplateURL: t.Optional(t.Intersect([TemplateURLSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilitiesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    AdministrationRoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    ExecutionRoleName: t.Optional(t.Intersect([ExecutionRoleNameSchema, t.Unknown()])),
    PermissionModel: t.Optional(t.Intersect([PermissionModelsSchema, t.Unknown()])),
    AutoDeployment: t.Optional(t.Intersect([AutoDeploymentSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    ManagedExecution: t.Optional(t.Intersect([ManagedExecutionSchema, t.Unknown()])),
  },
  { title: 'CreateStackSetInput' },
)

export const DeactivateOrganizationsAccessInputSchema = t.Object(
  {},
  { title: 'DeactivateOrganizationsAccessInput' },
)

export const DeactivateTypeInputSchema = t.Object(
  {
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ThirdPartyTypeSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([PrivateTypeArnSchema, t.Unknown()])),
  },
  { title: 'DeactivateTypeInput' },
)

export const DeleteChangeSetInputSchema = t.Object(
  {
    ChangeSetName: t.Intersect([ChangeSetNameOrIdSchema, t.Unknown()]),
    StackName: t.Optional(t.Intersect([StackNameOrIdSchema, t.Unknown()])),
  },
  {
    title: 'DeleteChangeSetInput',
    description: 'The input for the <a>DeleteChangeSet</a> action.',
  },
)

export const RetainResourcesSchema = t.Array(LogicalResourceIdSchema)

export const DeleteStackInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameSchema, t.Unknown()]),
    RetainResources: t.Optional(t.Intersect([RetainResourcesSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'DeleteStackInput', description: 'The input for <a>DeleteStack</a> action.' },
)

export const RetainStacksSchema = t.Boolean()

export const DeleteStackInstancesInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    Accounts: t.Optional(t.Intersect([AccountListSchema, t.Unknown()])),
    DeploymentTargets: t.Optional(t.Intersect([DeploymentTargetsSchema, t.Unknown()])),
    Regions: t.Intersect([RegionListSchema, t.Unknown()]),
    OperationPreferences: t.Optional(
      t.Intersect([StackSetOperationPreferencesSchema, t.Unknown()]),
    ),
    RetainStacks: t.Intersect([RetainStacksSchema, t.Unknown()]),
    OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'DeleteStackInstancesInput' },
)

export const DeleteStackSetInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'DeleteStackSetInput' },
)

export const DeregisterTypeInputSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([PrivateTypeArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RegistryTypeSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([TypeVersionIdSchema, t.Unknown()])),
  },
  { title: 'DeregisterTypeInput' },
)

export const DescribeAccountLimitsInputSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])) },
  {
    title: 'DescribeAccountLimitsInput',
    description: 'The input for the <a>DescribeAccountLimits</a> action.',
  },
)

export const DescribeChangeSetHooksInputSchema = t.Object(
  {
    ChangeSetName: t.Intersect([ChangeSetNameOrIdSchema, t.Unknown()]),
    StackName: t.Optional(t.Intersect([StackNameOrIdSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    LogicalResourceId: t.Optional(t.Intersect([LogicalResourceIdSchema, t.Unknown()])),
  },
  { title: 'DescribeChangeSetHooksInput' },
)

export const DescribeChangeSetInputSchema = t.Object(
  {
    ChangeSetName: t.Intersect([ChangeSetNameOrIdSchema, t.Unknown()]),
    StackName: t.Optional(t.Intersect([StackNameOrIdSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeChangeSetInput',
    description: 'The input for the <a>DescribeChangeSet</a> action.',
  },
)

export const DescribeOrganizationsAccessInputSchema = t.Object(
  { CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])) },
  { title: 'DescribeOrganizationsAccessInput' },
)

export const DescribePublisherInputSchema = t.Object(
  { PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])) },
  { title: 'DescribePublisherInput' },
)

export const DescribeStackDriftDetectionStatusInputSchema = t.Object(
  { StackDriftDetectionId: t.Intersect([StackDriftDetectionIdSchema, t.Unknown()]) },
  { title: 'DescribeStackDriftDetectionStatusInput' },
)

export const DescribeStackEventsInputSchema = t.Object(
  {
    StackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeStackEventsInput',
    description: 'The input for <a>DescribeStackEvents</a> action.',
  },
)

export const DescribeStackInstanceInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    StackInstanceAccount: t.Intersect([AccountSchema, t.Unknown()]),
    StackInstanceRegion: t.Intersect([RegionSchema, t.Unknown()]),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'DescribeStackInstanceInput' },
)

export const StackResourceDriftStatusFiltersSchema = t.Array(StackResourceDriftStatusSchema, {
  minItems: 1,
  maxItems: 4,
})

export const DescribeStackResourceDriftsInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameOrIdSchema, t.Unknown()]),
    StackResourceDriftStatusFilters: t.Optional(
      t.Intersect([StackResourceDriftStatusFiltersSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([BoxedMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeStackResourceDriftsInput' },
)

export const DescribeStackResourceInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameSchema, t.Unknown()]),
    LogicalResourceId: t.Intersect([LogicalResourceIdSchema, t.Unknown()]),
  },
  {
    title: 'DescribeStackResourceInput',
    description: 'The input for <a>DescribeStackResource</a> action.',
  },
)

export const DescribeStackResourcesInputSchema = t.Object(
  {
    StackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    LogicalResourceId: t.Optional(t.Intersect([LogicalResourceIdSchema, t.Unknown()])),
    PhysicalResourceId: t.Optional(t.Intersect([PhysicalResourceIdSchema, t.Unknown()])),
  },
  {
    title: 'DescribeStackResourcesInput',
    description: 'The input for <a>DescribeStackResources</a> action.',
  },
)

export const DescribeStackSetInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'DescribeStackSetInput' },
)

export const DescribeStackSetOperationInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    OperationId: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'DescribeStackSetOperationInput' },
)

export const DescribeStacksInputSchema = t.Object(
  {
    StackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeStacksInput', description: 'The input for <a>DescribeStacks</a> action.' },
)

export const DescribeTypeInputSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([RegistryTypeSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([TypeVersionIdSchema, t.Unknown()])),
    PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])),
    PublicVersionNumber: t.Optional(t.Intersect([PublicVersionNumberSchema, t.Unknown()])),
  },
  { title: 'DescribeTypeInput' },
)

export const DescribeTypeRegistrationInputSchema = t.Object(
  { RegistrationToken: t.Intersect([RegistrationTokenSchema, t.Unknown()]) },
  { title: 'DescribeTypeRegistrationInput' },
)

export const DetectStackDriftInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameOrIdSchema, t.Unknown()]),
    LogicalResourceIds: t.Optional(t.Intersect([LogicalResourceIdsSchema, t.Unknown()])),
  },
  { title: 'DetectStackDriftInput' },
)

export const DetectStackResourceDriftInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameOrIdSchema, t.Unknown()]),
    LogicalResourceId: t.Intersect([LogicalResourceIdSchema, t.Unknown()]),
  },
  { title: 'DetectStackResourceDriftInput' },
)

export const StackSetNameOrIdSchema = t.String({
  pattern:
    '[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?',
})

export const DetectStackSetDriftInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameOrIdSchema, t.Unknown()]),
    OperationPreferences: t.Optional(
      t.Intersect([StackSetOperationPreferencesSchema, t.Unknown()]),
    ),
    OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'DetectStackSetDriftInput' },
)

export const EstimateTemplateCostInputSchema = t.Object(
  {
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    TemplateURL: t.Optional(t.Intersect([TemplateURLSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
  },
  {
    title: 'EstimateTemplateCostInput',
    description: 'The input for an <a>EstimateTemplateCost</a> action.',
  },
)

export const ExecuteChangeSetInputSchema = t.Object(
  {
    ChangeSetName: t.Intersect([ChangeSetNameOrIdSchema, t.Unknown()]),
    StackName: t.Optional(t.Intersect([StackNameOrIdSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    DisableRollback: t.Optional(t.Intersect([DisableRollbackSchema, t.Unknown()])),
    RetainExceptOnCreate: t.Optional(t.Intersect([RetainExceptOnCreateSchema, t.Unknown()])),
  },
  {
    title: 'ExecuteChangeSetInput',
    description: 'The input for the <a>ExecuteChangeSet</a> action.',
  },
)

export const GetStackPolicyInputSchema = t.Object(
  { StackName: t.Intersect([StackNameSchema, t.Unknown()]) },
  { title: 'GetStackPolicyInput', description: 'The input for the <a>GetStackPolicy</a> action.' },
)

export const GetTemplateInputSchema = t.Object(
  {
    StackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    ChangeSetName: t.Optional(t.Intersect([ChangeSetNameOrIdSchema, t.Unknown()])),
    TemplateStage: t.Optional(t.Intersect([TemplateStageSchema, t.Unknown()])),
  },
  { title: 'GetTemplateInput', description: 'The input for a <a>GetTemplate</a> action.' },
)

export const TemplateSummaryConfigSchema = t.Object(
  {
    TreatUnrecognizedResourceTypesAsWarnings: t.Optional(
      t.Intersect([TreatUnrecognizedResourceTypesAsWarningsSchema, t.Unknown()]),
    ),
  },
  { description: 'Options for the <code>GetTemplateSummary</code> API action.' },
)

export const GetTemplateSummaryInputSchema = t.Object(
  {
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    TemplateURL: t.Optional(t.Intersect([TemplateURLSchema, t.Unknown()])),
    StackName: t.Optional(t.Intersect([StackNameOrIdSchema, t.Unknown()])),
    StackSetName: t.Optional(t.Intersect([StackSetNameOrIdSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
    TemplateSummaryConfig: t.Optional(t.Intersect([TemplateSummaryConfigSchema, t.Unknown()])),
  },
  {
    title: 'GetTemplateSummaryInput',
    description: 'The input for the <a>GetTemplateSummary</a> action.',
  },
)

export const HandlerErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StackIdListSchema = t.Array(StackIdSchema)

export const StackIdsUrlSchema = t.String({
  pattern: '(s3://|http(s?)://).+',
  minLength: 1,
  maxLength: 5120,
})

export const ImportStacksToStackSetInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameOrIdSchema, t.Unknown()]),
    StackIds: t.Optional(t.Intersect([StackIdListSchema, t.Unknown()])),
    StackIdsUrl: t.Optional(t.Intersect([StackIdsUrlSchema, t.Unknown()])),
    OrganizationalUnitIds: t.Optional(t.Intersect([OrganizationalUnitIdListSchema, t.Unknown()])),
    OperationPreferences: t.Optional(
      t.Intersect([StackSetOperationPreferencesSchema, t.Unknown()]),
    ),
    OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'ImportStacksToStackSetInput' },
)

export const ListChangeSetsInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameOrIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListChangeSetsInput', description: 'The input for the <a>ListChangeSets</a> action.' },
)

export const ListExportsInputSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])) },
  { title: 'ListExportsInput' },
)

export const ListImportsInputSchema = t.Object(
  {
    ExportName: t.Intersect([ExportNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListImportsInput' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListStackInstanceResourceDriftsInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameOrIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    StackInstanceResourceDriftStatuses: t.Optional(
      t.Intersect([StackResourceDriftStatusFiltersSchema, t.Unknown()]),
    ),
    StackInstanceAccount: t.Intersect([AccountSchema, t.Unknown()]),
    StackInstanceRegion: t.Intersect([RegionSchema, t.Unknown()]),
    OperationId: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'ListStackInstanceResourceDriftsInput' },
)

export const StackInstanceFiltersSchema = t.Array(StackInstanceFilterSchema, { maxItems: 3 })

export const ListStackInstancesInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([StackInstanceFiltersSchema, t.Unknown()])),
    StackInstanceAccount: t.Optional(t.Intersect([AccountSchema, t.Unknown()])),
    StackInstanceRegion: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'ListStackInstancesInput' },
)

export const ListStackResourcesInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListStackResourcesInput',
    description: 'The input for the <a>ListStackResource</a> action.',
  },
)

export const OperationResultFiltersSchema = t.Array(OperationResultFilterSchema, { maxItems: 1 })

export const ListStackSetOperationResultsInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    OperationId: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([OperationResultFiltersSchema, t.Unknown()])),
  },
  { title: 'ListStackSetOperationResultsInput' },
)

export const ListStackSetOperationsInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'ListStackSetOperationsInput' },
)

export const ListStackSetsInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StackSetStatusSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'ListStackSetsInput' },
)

export const StackStatusFilterSchema = t.Array(StackStatusSchema)

export const ListStacksInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    StackStatusFilter: t.Optional(t.Intersect([StackStatusFilterSchema, t.Unknown()])),
  },
  { title: 'ListStacksInput', description: 'The input for <a>ListStacks</a> action.' },
)

export const ListTypeRegistrationsInputSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([RegistryTypeSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    TypeArn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
    RegistrationStatusFilter: t.Optional(t.Intersect([RegistrationStatusSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTypeRegistrationsInput' },
)

export const ListTypeVersionsInputSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([RegistryTypeSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    DeprecatedStatus: t.Optional(t.Intersect([DeprecatedStatusSchema, t.Unknown()])),
    PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])),
  },
  { title: 'ListTypeVersionsInput' },
)

export const TypeFiltersSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([CategorySchema, t.Unknown()])),
    PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])),
    TypeNamePrefix: t.Optional(t.Intersect([TypeNamePrefixSchema, t.Unknown()])),
  },
  { description: 'Filter criteria to use in determining which extensions to return.' },
)

export const ListTypesInputSchema = t.Object(
  {
    Visibility: t.Optional(t.Intersect([VisibilitySchema, t.Unknown()])),
    ProvisioningType: t.Optional(t.Intersect([ProvisioningTypeSchema, t.Unknown()])),
    DeprecatedStatus: t.Optional(t.Intersect([DeprecatedStatusSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RegistryTypeSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([TypeFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTypesInput' },
)

export const OperationStatusSchema = t.UnionEnum(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED'], {
  default: undefined,
})

export const PublishTypeInputSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ThirdPartyTypeSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([PrivateTypeArnSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    PublicVersionNumber: t.Optional(t.Intersect([PublicVersionNumberSchema, t.Unknown()])),
  },
  { title: 'PublishTypeInput' },
)

export const StatusMessageSchema = t.String({ maxLength: 1024 })

export const ResourceModelSchema = t.String({ minLength: 1, maxLength: 16384 })

export const RecordHandlerProgressInputSchema = t.Object(
  {
    BearerToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    OperationStatus: t.Intersect([OperationStatusSchema, t.Unknown()]),
    CurrentOperationStatus: t.Optional(t.Intersect([OperationStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([HandlerErrorCodeSchema, t.Unknown()])),
    ResourceModel: t.Optional(t.Intersect([ResourceModelSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'RecordHandlerProgressInput' },
)

export const RegisterPublisherInputSchema = t.Object(
  {
    AcceptTermsAndConditions: t.Optional(
      t.Intersect([AcceptTermsAndConditionsSchema, t.Unknown()]),
    ),
    ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
  },
  { title: 'RegisterPublisherInput' },
)

export const S3UrlSchema = t.String({ minLength: 1, maxLength: 4096 })

export const RequestTokenSchema = t.String({
  pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 128,
})

export const RegisterTypeInputSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([RegistryTypeSchema, t.Unknown()])),
    TypeName: t.Intersect([TypeNameSchema, t.Unknown()]),
    SchemaHandlerPackage: t.Intersect([S3UrlSchema, t.Unknown()]),
    LoggingConfig: t.Optional(t.Intersect([LoggingConfigSchema, t.Unknown()])),
    ExecutionRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([RequestTokenSchema, t.Unknown()])),
  },
  { title: 'RegisterTypeInput' },
)

export const ResourceSignalStatusSchema = t.UnionEnum(['SUCCESS', 'FAILURE'], {
  default: undefined,
})

export const ResourceSignalUniqueIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const RollbackStackInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameOrIdSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    RetainExceptOnCreate: t.Optional(t.Intersect([RetainExceptOnCreateSchema, t.Unknown()])),
  },
  { title: 'RollbackStackInput' },
)

export const S3BucketSchema = t.String({ pattern: '[\\s\\S]+', minLength: 3, maxLength: 63 })

export const SetStackPolicyInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameSchema, t.Unknown()]),
    StackPolicyBody: t.Optional(t.Intersect([StackPolicyBodySchema, t.Unknown()])),
    StackPolicyURL: t.Optional(t.Intersect([StackPolicyURLSchema, t.Unknown()])),
  },
  { title: 'SetStackPolicyInput', description: 'The input for the <a>SetStackPolicy</a> action.' },
)

export const SetTypeConfigurationInputSchema = t.Object(
  {
    TypeArn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
    Configuration: t.Intersect([TypeConfigurationSchema, t.Unknown()]),
    ConfigurationAlias: t.Optional(t.Intersect([TypeConfigurationAliasSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ThirdPartyTypeSchema, t.Unknown()])),
  },
  { title: 'SetTypeConfigurationInput' },
)

export const SetTypeDefaultVersionInputSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([PrivateTypeArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RegistryTypeSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([TypeVersionIdSchema, t.Unknown()])),
  },
  { title: 'SetTypeDefaultVersionInput' },
)

export const SignalResourceInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameOrIdSchema, t.Unknown()]),
    LogicalResourceId: t.Intersect([LogicalResourceIdSchema, t.Unknown()]),
    UniqueId: t.Intersect([ResourceSignalUniqueIdSchema, t.Unknown()]),
    Status: t.Intersect([ResourceSignalStatusSchema, t.Unknown()]),
  },
  { title: 'SignalResourceInput', description: 'The input for the <a>SignalResource</a> action.' },
)

export const StackPolicyDuringUpdateBodySchema = t.String({ minLength: 1, maxLength: 16384 })

export const StackPolicyDuringUpdateURLSchema = t.String({ minLength: 1, maxLength: 1350 })

export const StopStackSetOperationInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    OperationId: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'StopStackSetOperationInput' },
)

export const TestTypeInputSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([TypeArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ThirdPartyTypeSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([TypeVersionIdSchema, t.Unknown()])),
    LogDeliveryBucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
  },
  { title: 'TestTypeInput' },
)

export const UpdateStackInputSchema = t.Object(
  {
    StackName: t.Intersect([StackNameSchema, t.Unknown()]),
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    TemplateURL: t.Optional(t.Intersect([TemplateURLSchema, t.Unknown()])),
    UsePreviousTemplate: t.Optional(t.Intersect([UsePreviousTemplateSchema, t.Unknown()])),
    StackPolicyDuringUpdateBody: t.Optional(
      t.Intersect([StackPolicyDuringUpdateBodySchema, t.Unknown()]),
    ),
    StackPolicyDuringUpdateURL: t.Optional(
      t.Intersect([StackPolicyDuringUpdateURLSchema, t.Unknown()]),
    ),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilitiesSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ResourceTypesSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    RollbackConfiguration: t.Optional(t.Intersect([RollbackConfigurationSchema, t.Unknown()])),
    StackPolicyBody: t.Optional(t.Intersect([StackPolicyBodySchema, t.Unknown()])),
    StackPolicyURL: t.Optional(t.Intersect([StackPolicyURLSchema, t.Unknown()])),
    NotificationARNs: t.Optional(t.Intersect([NotificationARNsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    DisableRollback: t.Optional(t.Intersect([DisableRollbackSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    RetainExceptOnCreate: t.Optional(t.Intersect([RetainExceptOnCreateSchema, t.Unknown()])),
  },
  { title: 'UpdateStackInput', description: 'The input for an <a>UpdateStack</a> action.' },
)

export const UpdateStackInstancesInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameOrIdSchema, t.Unknown()]),
    Accounts: t.Optional(t.Intersect([AccountListSchema, t.Unknown()])),
    DeploymentTargets: t.Optional(t.Intersect([DeploymentTargetsSchema, t.Unknown()])),
    Regions: t.Intersect([RegionListSchema, t.Unknown()]),
    ParameterOverrides: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    OperationPreferences: t.Optional(
      t.Intersect([StackSetOperationPreferencesSchema, t.Unknown()]),
    ),
    OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
  },
  { title: 'UpdateStackInstancesInput' },
)

export const UpdateStackSetInputSchema = t.Object(
  {
    StackSetName: t.Intersect([StackSetNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    TemplateURL: t.Optional(t.Intersect([TemplateURLSchema, t.Unknown()])),
    UsePreviousTemplate: t.Optional(t.Intersect([UsePreviousTemplateSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    Capabilities: t.Optional(t.Intersect([CapabilitiesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    OperationPreferences: t.Optional(
      t.Intersect([StackSetOperationPreferencesSchema, t.Unknown()]),
    ),
    AdministrationRoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    ExecutionRoleName: t.Optional(t.Intersect([ExecutionRoleNameSchema, t.Unknown()])),
    DeploymentTargets: t.Optional(t.Intersect([DeploymentTargetsSchema, t.Unknown()])),
    PermissionModel: t.Optional(t.Intersect([PermissionModelsSchema, t.Unknown()])),
    AutoDeployment: t.Optional(t.Intersect([AutoDeploymentSchema, t.Unknown()])),
    OperationId: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Accounts: t.Optional(t.Intersect([AccountListSchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])),
    CallAs: t.Optional(t.Intersect([CallAsSchema, t.Unknown()])),
    ManagedExecution: t.Optional(t.Intersect([ManagedExecutionSchema, t.Unknown()])),
  },
  { title: 'UpdateStackSetInput' },
)

export const UpdateTerminationProtectionInputSchema = t.Object(
  {
    EnableTerminationProtection: t.Intersect([EnableTerminationProtectionSchema, t.Unknown()]),
    StackName: t.Intersect([StackNameOrIdSchema, t.Unknown()]),
  },
  { title: 'UpdateTerminationProtectionInput' },
)

export const ValidateTemplateInputSchema = t.Object(
  {
    TemplateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    TemplateURL: t.Optional(t.Intersect([TemplateURLSchema, t.Unknown()])),
  },
  { title: 'ValidateTemplateInput', description: 'The input for <a>ValidateTemplate</a> action.' },
)
