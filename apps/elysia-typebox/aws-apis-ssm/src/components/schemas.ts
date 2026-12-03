import { t } from 'elysia'

export const AddTagsToResourceResultSchema = t.Object({})

export const ResourceTypeForTaggingSchema = t.UnionEnum(
  [
    'Document',
    'ManagedInstance',
    'MaintenanceWindow',
    'Parameter',
    'PatchBaseline',
    'OpsItem',
    'OpsMetadata',
    'Automation',
    'Association',
  ],
  { default: undefined },
)

export const ResourceIdSchema = t.String()

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'Metadata that you assign to your Amazon Web Services resources. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. In Amazon Web Services Systems Manager, you can apply tags to Systems Manager documents (SSM documents), managed nodes, maintenance windows, parameters, patch baselines, OpsItems, and OpsMetadata.',
  },
)

export const TagListSchema = t.Array(TagSchema, { maxItems: 1000 })

export const AddTagsToResourceRequestSchema = t.Object(
  {
    ResourceType: t.Intersect([ResourceTypeForTaggingSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'AddTagsToResourceRequest' },
)

export const InvalidResourceTypeSchema = t.Unknown()

export const InvalidResourceIdSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const TooManyTagsErrorSchema = t.Unknown()

export const TooManyUpdatesSchema = t.Unknown()

export const OpsItemRelatedItemAssociationIdSchema = t.String()

export const AssociateOpsItemRelatedItemResponseSchema = t.Object({
  AssociationId: t.Optional(t.Intersect([OpsItemRelatedItemAssociationIdSchema, t.Unknown()])),
})

export const OpsItemIdSchema = t.String({ pattern: '^(oi)-[0-9a-f]{12}$' })

export const OpsItemRelatedItemAssociationTypeSchema = t.String()

export const OpsItemRelatedItemAssociationResourceTypeSchema = t.String()

export const OpsItemRelatedItemAssociationResourceUriSchema = t.String()

export const AssociateOpsItemRelatedItemRequestSchema = t.Object(
  {
    OpsItemId: t.Intersect([OpsItemIdSchema, t.Unknown()]),
    AssociationType: t.Intersect([OpsItemRelatedItemAssociationTypeSchema, t.Unknown()]),
    ResourceType: t.Intersect([OpsItemRelatedItemAssociationResourceTypeSchema, t.Unknown()]),
    ResourceUri: t.Intersect([OpsItemRelatedItemAssociationResourceUriSchema, t.Unknown()]),
  },
  { title: 'AssociateOpsItemRelatedItemRequest' },
)

export const OpsItemNotFoundExceptionSchema = t.Unknown()

export const OpsItemLimitExceededExceptionSchema = t.Unknown()

export const OpsItemInvalidParameterExceptionSchema = t.Unknown()

export const OpsItemRelatedItemAlreadyExistsExceptionSchema = t.Unknown()

export const CancelCommandResultSchema = t.Object(
  {},
  {
    description:
      'Whether or not the command was successfully canceled. There is no guarantee that a request can be canceled.',
  },
)

export const CommandIdSchema = t.String({ minLength: 36, maxLength: 36 })

export const InstanceIdSchema = t.String({ pattern: '(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)' })

export const InstanceIdListSchema = t.Array(InstanceIdSchema, { minItems: 0, maxItems: 50 })

export const CancelCommandRequestSchema = t.Object(
  {
    CommandId: t.Intersect([CommandIdSchema, t.Unknown()]),
    InstanceIds: t.Optional(t.Intersect([InstanceIdListSchema, t.Unknown()])),
  },
  { title: 'CancelCommandRequest', description: '<p/>' },
)

export const InvalidCommandIdSchema = t.Unknown()

export const InvalidInstanceIdSchema = t.Unknown()

export const DuplicateInstanceIdSchema = t.Unknown()

export const MaintenanceWindowExecutionIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const CancelMaintenanceWindowExecutionResultSchema = t.Object({
  WindowExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()])),
})

export const CancelMaintenanceWindowExecutionRequestSchema = t.Object(
  { WindowExecutionId: t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()]) },
  { title: 'CancelMaintenanceWindowExecutionRequest' },
)

export const DoesNotExistExceptionSchema = t.Unknown()

export const ActivationIdSchema = t.String({
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
})

export const ActivationCodeSchema = t.String({ minLength: 20, maxLength: 250 })

export const CreateActivationResultSchema = t.Object({
  ActivationId: t.Optional(t.Intersect([ActivationIdSchema, t.Unknown()])),
  ActivationCode: t.Optional(t.Intersect([ActivationCodeSchema, t.Unknown()])),
})

export const ActivationDescriptionSchema = t.String({ minLength: 0, maxLength: 256 })

export const DefaultInstanceNameSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const IamRoleSchema = t.String({ maxLength: 64 })

export const RegistrationLimitSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ExpirationDateSchema = t.Date()

export const RegistrationMetadataKeySchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 128,
})

export const RegistrationMetadataValueSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 2048,
})

export const RegistrationMetadataItemSchema = t.Object(
  {
    Key: t.Intersect([RegistrationMetadataKeySchema, t.Unknown()]),
    Value: t.Intersect([RegistrationMetadataValueSchema, t.Unknown()]),
  },
  { description: 'Reserved for internal use.' },
)

export const RegistrationMetadataListSchema = t.Array(RegistrationMetadataItemSchema)

export const CreateActivationRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ActivationDescriptionSchema, t.Unknown()])),
    DefaultInstanceName: t.Optional(t.Intersect([DefaultInstanceNameSchema, t.Unknown()])),
    IamRole: t.Intersect([IamRoleSchema, t.Unknown()]),
    RegistrationLimit: t.Optional(t.Intersect([RegistrationLimitSchema, t.Unknown()])),
    ExpirationDate: t.Optional(t.Intersect([ExpirationDateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    RegistrationMetadata: t.Optional(t.Intersect([RegistrationMetadataListSchema, t.Unknown()])),
  },
  { title: 'CreateActivationRequest' },
)

export const InvalidParametersSchema = t.Unknown()

export const DocumentARNSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-.:/]{3,128}$' })

export const AssociationVersionSchema = t.String({ pattern: '([$]LATEST)|([1-9][0-9]*)' })

export const DateTimeSchema = t.Date()

export const AssociationStatusNameSchema = t.UnionEnum(['Pending', 'Success', 'Failed'], {
  default: undefined,
})

export const StatusMessageSchema = t.String({ minLength: 1, maxLength: 1024 })

export const StatusAdditionalInfoSchema = t.String({ maxLength: 1024 })

export const AssociationStatusSchema = t.Object(
  {
    Date: t.Intersect([DateTimeSchema, t.Unknown()]),
    Name: t.Intersect([AssociationStatusNameSchema, t.Unknown()]),
    Message: t.Intersect([StatusMessageSchema, t.Unknown()]),
    AdditionalInfo: t.Optional(t.Intersect([StatusAdditionalInfoSchema, t.Unknown()])),
  },
  { description: 'Describes an association status.' },
)

export const StatusNameSchema = t.String()

export const InstanceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const AssociationStatusAggregatedCountSchema = t.Record(t.String(), InstanceCountSchema)

export const AssociationOverviewSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    DetailedStatus: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    AssociationStatusAggregatedCount: t.Optional(
      t.Intersect([AssociationStatusAggregatedCountSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the association.' },
)

export const DocumentVersionSchema = t.String({ pattern: '([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)' })

export const AutomationTargetParameterNameSchema = t.String({ minLength: 1, maxLength: 50 })

export const ParameterValueSchema = t.String()

export const ParameterValueListSchema = t.Array(ParameterValueSchema)

export const ParametersSchema = t.Record(t.String(), ParameterValueListSchema)

export const AssociationIdSchema = t.String({
  pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
})

export const TargetKeySchema = t.String({
  pattern:
    '^[\\p{L}\\p{Z}\\p{N}_.:/=\\-@]*$|resource-groups:ResourceTypeFilters|resource-groups:Name',
  minLength: 1,
  maxLength: 163,
})

export const TargetValueSchema = t.String()

export const TargetValuesSchema = t.Array(TargetValueSchema, { minItems: 0, maxItems: 50 })

export const TargetSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TargetKeySchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([TargetValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An array of search criteria that targets managed nodes using a key-value pair that you specify.</p> <note> <p> One or more targets must be specified for maintenance window Run Command-type tasks. Depending on the task, targets are optional for other maintenance window task types (Automation, Lambda, and Step Functions). For more information about running tasks that don\'t specify targets, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/maintenance-windows-targetless-tasks.html">Registering maintenance window tasks without targets</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> </note> <p>Supported formats include the following.</p> <ul> <li> <p> <code>Key=InstanceIds,Values=&lt;instance-id-1&gt;,&lt;instance-id-2&gt;,&lt;instance-id-3&gt;</code> </p> </li> <li> <p> <code>Key=tag:&lt;my-tag-key&gt;,Values=&lt;my-tag-value-1&gt;,&lt;my-tag-value-2&gt;</code> </p> </li> <li> <p> <code>Key=tag-key,Values=&lt;my-tag-key-1&gt;,&lt;my-tag-key-2&gt;</code> </p> </li> <li> <p> <b>Run Command and Maintenance window targets only</b>: <code>Key=resource-groups:Name,Values=&lt;resource-group-name&gt;</code> </p> </li> <li> <p> <b>Maintenance window targets only</b>: <code>Key=resource-groups:ResourceTypeFilters,Values=&lt;resource-type-1&gt;,&lt;resource-type-2&gt;</code> </p> </li> <li> <p> <b>Automation targets only</b>: <code>Key=ResourceGroup;Values=&lt;resource-group-name&gt;</code> </p> </li> </ul> <p>For example:</p> <ul> <li> <p> <code>Key=InstanceIds,Values=i-02573cafcfEXAMPLE,i-0471e04240EXAMPLE,i-07782c72faEXAMPLE</code> </p> </li> <li> <p> <code>Key=tag:CostCenter,Values=CostCenter1,CostCenter2,CostCenter3</code> </p> </li> <li> <p> <code>Key=tag-key,Values=Name,Instance-Type,CostCenter</code> </p> </li> <li> <p> <b>Run Command and Maintenance window targets only</b>: <code>Key=resource-groups:Name,Values=ProductionResourceGroup</code> </p> <p>This example demonstrates how to target all resources in the resource group <b>ProductionResourceGroup</b> in your maintenance window.</p> </li> <li> <p> <b>Maintenance window targets only</b>: <code>Key=resource-groups:ResourceTypeFilters,Values=AWS::EC2::INSTANCE,AWS::EC2::VPC</code> </p> <p>This example demonstrates how to target only Amazon Elastic Compute Cloud (Amazon EC2) instances and VPCs in your maintenance window.</p> </li> <li> <p> <b>Automation targets only</b>: <code>Key=ResourceGroup,Values=MyResourceGroup</code> </p> </li> <li> <p> <b>State Manager association targets only</b>: <code>Key=InstanceIds,Values=*</code> </p> <p>This example demonstrates how to target all managed instances in the Amazon Web Services Region where the association was created.</p> </li> </ul> <p>For more information about how to send commands that target managed nodes using <code>Key,Value</code> parameters, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-targeting">Targeting multiple instances</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p>',
  },
)

export const TargetsSchema = t.Array(TargetSchema, { minItems: 0, maxItems: 5 })

export const ScheduleExpressionSchema = t.String({ minLength: 1, maxLength: 256 })

export const S3RegionSchema = t.String({ minLength: 3, maxLength: 20 })

export const S3BucketNameSchema = t.String({ minLength: 3, maxLength: 63 })

export const S3KeyPrefixSchema = t.String({ maxLength: 500 })

export const S3OutputLocationSchema = t.Object(
  {
    OutputS3Region: t.Optional(t.Intersect([S3RegionSchema, t.Unknown()])),
    OutputS3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    OutputS3KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
  },
  { description: 'An S3 bucket where you want to store the results of this request.' },
)

export const InstanceAssociationOutputLocationSchema = t.Object(
  { S3Location: t.Optional(t.Intersect([S3OutputLocationSchema, t.Unknown()])) },
  {
    description:
      '<p>An S3 bucket where you want to store the results of this request.</p> <p>For the minimal permissions required to enable Amazon S3 output for an association, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-state-assoc.html">Creating associations</a> in the <i>Systems Manager User Guide</i>. </p>',
  },
)

export const AssociationNameSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-.]{3,128}$' })

export const MaxErrorsSchema = t.String({
  pattern: '^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$',
  minLength: 1,
  maxLength: 7,
})

export const MaxConcurrencySchema = t.String({
  pattern: '^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$',
  minLength: 1,
  maxLength: 7,
})

export const AssociationComplianceSeveritySchema = t.UnionEnum(
  ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'UNSPECIFIED'],
  { default: undefined },
)

export const AssociationSyncComplianceSchema = t.UnionEnum(['AUTO', 'MANUAL'], {
  default: undefined,
})

export const ApplyOnlyAtCronIntervalSchema = t.Boolean()

export const CalendarNameOrARNSchema = t.String()

export const CalendarNameOrARNListSchema = t.Array(CalendarNameOrARNSchema)

export const AccountSchema = t.String()

export const AccountsSchema = t.Array(AccountSchema, { minItems: 1, maxItems: 50 })

export const RegionSchema = t.String()

export const RegionsSchema = t.Array(RegionSchema, { minItems: 1, maxItems: 50 })

export const ExecutionRoleNameSchema = t.String({
  pattern: '[\\w+=,.@/-]+',
  minLength: 1,
  maxLength: 64,
})

export const BooleanSchema = t.Boolean()

export const AlarmNameSchema = t.String({ pattern: '^(?!\\s*$).+', minLength: 1, maxLength: 255 })

export const AlarmSchema = t.Object(
  { Name: t.Intersect([AlarmNameSchema, t.Unknown()]) },
  { description: 'A CloudWatch alarm you apply to an automation or command.' },
)

export const AlarmListSchema = t.Array(AlarmSchema, { minItems: 1, maxItems: 1 })

export const AlarmConfigurationSchema = t.Object(
  {
    IgnorePollAlarmFailure: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Alarms: t.Intersect([AlarmListSchema, t.Unknown()]),
  },
  {
    description:
      'The details for the CloudWatch alarm you want to apply to an automation or command.',
  },
)

export const TargetLocationSchema = t.Object(
  {
    Accounts: t.Optional(t.Intersect([AccountsSchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([RegionsSchema, t.Unknown()])),
    TargetLocationMaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    TargetLocationMaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    ExecutionRoleName: t.Optional(t.Intersect([ExecutionRoleNameSchema, t.Unknown()])),
    TargetLocationAlarmConfiguration: t.Optional(AlarmConfigurationSchema),
  },
  {
    description:
      'The combination of Amazon Web Services Regions and Amazon Web Services accounts targeted by the current Automation execution.',
  },
)

export const TargetLocationsSchema = t.Array(TargetLocationSchema, { minItems: 1, maxItems: 100 })

export const ScheduleOffsetSchema = t.Integer({ minimum: 1, maximum: 6 })

export const TargetMapValueSchema = t.String({ minLength: 1, maxLength: 50 })

export const TargetMapValueListSchema = t.Array(TargetMapValueSchema, { minItems: 0, maxItems: 25 })

export const TargetMapSchema = t.Record(t.String(), TargetMapValueListSchema, {
  minProperties: 1,
  maxProperties: 20,
})

export const TargetMapsSchema = t.Array(TargetMapSchema, { minItems: 0, maxItems: 300 })

export const ExternalAlarmStateSchema = t.UnionEnum(['UNKNOWN', 'ALARM'], { default: undefined })

export const AlarmStateInformationSchema = t.Object(
  {
    Name: t.Intersect([AlarmNameSchema, t.Unknown()]),
    State: t.Intersect([ExternalAlarmStateSchema, t.Unknown()]),
  },
  { description: 'The details about the state of your CloudWatch alarm.' },
)

export const AlarmStateInformationListSchema = t.Array(AlarmStateInformationSchema, {
  minItems: 1,
  maxItems: 1,
})

export const AssociationDescriptionSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    AssociationVersion: t.Optional(t.Intersect([AssociationVersionSchema, t.Unknown()])),
    Date: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastUpdateAssociationDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AssociationStatusSchema, t.Unknown()])),
    Overview: t.Optional(t.Intersect([AssociationOverviewSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    AutomationTargetParameterName: t.Optional(
      t.Intersect([AutomationTargetParameterNameSchema, t.Unknown()]),
    ),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    ScheduleExpression: t.Optional(t.Intersect([ScheduleExpressionSchema, t.Unknown()])),
    OutputLocation: t.Optional(t.Intersect([InstanceAssociationOutputLocationSchema, t.Unknown()])),
    LastExecutionDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastSuccessfulExecutionDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    AssociationName: t.Optional(t.Intersect([AssociationNameSchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    ComplianceSeverity: t.Optional(t.Intersect([AssociationComplianceSeveritySchema, t.Unknown()])),
    SyncCompliance: t.Optional(t.Intersect([AssociationSyncComplianceSchema, t.Unknown()])),
    ApplyOnlyAtCronInterval: t.Optional(t.Intersect([ApplyOnlyAtCronIntervalSchema, t.Unknown()])),
    CalendarNames: t.Optional(t.Intersect([CalendarNameOrARNListSchema, t.Unknown()])),
    TargetLocations: t.Optional(t.Intersect([TargetLocationsSchema, t.Unknown()])),
    ScheduleOffset: t.Optional(t.Intersect([ScheduleOffsetSchema, t.Unknown()])),
    TargetMaps: t.Optional(t.Intersect([TargetMapsSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(AlarmConfigurationSchema),
    TriggeredAlarms: t.Optional(t.Intersect([AlarmStateInformationListSchema, t.Unknown()])),
  },
  { description: 'Describes the parameters for a document.' },
)

export const CreateAssociationResultSchema = t.Object({
  AssociationDescription: t.Optional(t.Intersect([AssociationDescriptionSchema, t.Unknown()])),
})

export const CreateAssociationRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentARNSchema, t.Unknown()]),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    ScheduleExpression: t.Optional(t.Intersect([ScheduleExpressionSchema, t.Unknown()])),
    OutputLocation: t.Optional(t.Intersect([InstanceAssociationOutputLocationSchema, t.Unknown()])),
    AssociationName: t.Optional(t.Intersect([AssociationNameSchema, t.Unknown()])),
    AutomationTargetParameterName: t.Optional(
      t.Intersect([AutomationTargetParameterNameSchema, t.Unknown()]),
    ),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    ComplianceSeverity: t.Optional(t.Intersect([AssociationComplianceSeveritySchema, t.Unknown()])),
    SyncCompliance: t.Optional(t.Intersect([AssociationSyncComplianceSchema, t.Unknown()])),
    ApplyOnlyAtCronInterval: t.Optional(t.Intersect([ApplyOnlyAtCronIntervalSchema, t.Unknown()])),
    CalendarNames: t.Optional(t.Intersect([CalendarNameOrARNListSchema, t.Unknown()])),
    TargetLocations: t.Optional(t.Intersect([TargetLocationsSchema, t.Unknown()])),
    ScheduleOffset: t.Optional(t.Intersect([ScheduleOffsetSchema, t.Unknown()])),
    TargetMaps: t.Optional(t.Intersect([TargetMapsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(AlarmConfigurationSchema),
  },
  { title: 'CreateAssociationRequest' },
)

export const AssociationAlreadyExistsSchema = t.Unknown()

export const AssociationLimitExceededSchema = t.Unknown()

export const InvalidDocumentSchema = t.Unknown()

export const InvalidDocumentVersionSchema = t.Unknown()

export const UnsupportedPlatformTypeSchema = t.Unknown()

export const InvalidOutputLocationSchema = t.Unknown()

export const InvalidTargetSchema = t.Unknown()

export const InvalidScheduleSchema = t.Unknown()

export const InvalidTargetMapsSchema = t.Unknown()

export const InvalidTagSchema = t.Unknown()

export const AssociationDescriptionListSchema = t.Array(AssociationDescriptionSchema)

export const CreateAssociationBatchRequestEntrySchema = t.Object(
  {
    Name: t.Intersect([DocumentARNSchema, t.Unknown()]),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    AutomationTargetParameterName: t.Optional(
      t.Intersect([AutomationTargetParameterNameSchema, t.Unknown()]),
    ),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    ScheduleExpression: t.Optional(t.Intersect([ScheduleExpressionSchema, t.Unknown()])),
    OutputLocation: t.Optional(t.Intersect([InstanceAssociationOutputLocationSchema, t.Unknown()])),
    AssociationName: t.Optional(t.Intersect([AssociationNameSchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    ComplianceSeverity: t.Optional(t.Intersect([AssociationComplianceSeveritySchema, t.Unknown()])),
    SyncCompliance: t.Optional(t.Intersect([AssociationSyncComplianceSchema, t.Unknown()])),
    ApplyOnlyAtCronInterval: t.Optional(t.Intersect([ApplyOnlyAtCronIntervalSchema, t.Unknown()])),
    CalendarNames: t.Optional(t.Intersect([CalendarNameOrARNListSchema, t.Unknown()])),
    TargetLocations: t.Optional(t.Intersect([TargetLocationsSchema, t.Unknown()])),
    ScheduleOffset: t.Optional(t.Intersect([ScheduleOffsetSchema, t.Unknown()])),
    TargetMaps: t.Optional(t.Intersect([TargetMapsSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(AlarmConfigurationSchema),
  },
  {
    description:
      'Describes the association of a Amazon Web Services Systems Manager document (SSM document) and a managed node.',
  },
)

export const BatchErrorMessageSchema = t.String()

export const FaultSchema = t.UnionEnum(['Client', 'Server', 'Unknown'], { default: undefined })

export const FailedCreateAssociationSchema = t.Object(
  {
    Entry: t.Optional(t.Intersect([CreateAssociationBatchRequestEntrySchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([BatchErrorMessageSchema, t.Unknown()])),
    Fault: t.Optional(t.Intersect([FaultSchema, t.Unknown()])),
  },
  { description: 'Describes a failed association.' },
)

export const FailedCreateAssociationListSchema = t.Array(FailedCreateAssociationSchema)

export const CreateAssociationBatchResultSchema = t.Object({
  Successful: t.Optional(t.Intersect([AssociationDescriptionListSchema, t.Unknown()])),
  Failed: t.Optional(t.Intersect([FailedCreateAssociationListSchema, t.Unknown()])),
})

export const CreateAssociationBatchRequestEntriesSchema = t.Array(
  CreateAssociationBatchRequestEntrySchema,
  { minItems: 1 },
)

export const CreateAssociationBatchRequestSchema = t.Object(
  { Entries: t.Intersect([CreateAssociationBatchRequestEntriesSchema, t.Unknown()]) },
  { title: 'CreateAssociationBatchRequest' },
)

export const DocumentSha1Schema = t.String()

export const DocumentHashSchema = t.String({ maxLength: 256 })

export const DocumentHashTypeSchema = t.UnionEnum(['Sha256', 'Sha1'], { default: undefined })

export const DocumentDisplayNameSchema = t.String({
  pattern: '^[\\w\\.\\-\\:\\/ ]*$',
  maxLength: 1024,
})

export const DocumentVersionNameSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-.]{1,128}$' })

export const DocumentOwnerSchema = t.String()

export const DocumentStatusSchema = t.UnionEnum(
  ['Creating', 'Active', 'Updating', 'Deleting', 'Failed'],
  { description: 'The status of a document.', default: undefined },
)

export const DocumentStatusInformationSchema = t.String()

export const DescriptionInDocumentSchema = t.String()

export const DocumentParameterNameSchema = t.String()

export const DocumentParameterTypeSchema = t.UnionEnum(['String', 'StringList'], {
  default: undefined,
})

export const DocumentParameterDescrptionSchema = t.String()

export const DocumentParameterDefaultValueSchema = t.String()

export const DocumentParameterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DocumentParameterNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([DocumentParameterTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DocumentParameterDescrptionSchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([DocumentParameterDefaultValueSchema, t.Unknown()])),
  },
  {
    description:
      'Parameters specified in a Systems Manager document that run on the server when the command is run. ',
  },
)

export const DocumentParameterListSchema = t.Array(DocumentParameterSchema)

export const PlatformTypeSchema = t.UnionEnum(['Windows', 'Linux', 'MacOS'], { default: undefined })

export const PlatformTypeListSchema = t.Array(PlatformTypeSchema)

export const DocumentTypeSchema = t.UnionEnum(
  [
    'Command',
    'Policy',
    'Automation',
    'Session',
    'Package',
    'ApplicationConfiguration',
    'ApplicationConfigurationSchema',
    'DeploymentStrategy',
    'ChangeCalendar',
    'Automation.ChangeTemplate',
    'ProblemAnalysis',
    'ProblemAnalysisTemplate',
    'CloudFormation',
    'ConformancePackTemplate',
    'QuickSetup',
  ],
  { default: undefined },
)

export const DocumentSchemaVersionSchema = t.String({ pattern: '([0-9]+)\\.([0-9]+)' })

export const DocumentFormatSchema = t.UnionEnum(['YAML', 'JSON', 'TEXT'], { default: undefined })

export const TargetTypeSchema = t.String({ pattern: '^\\/[\\w\\.\\-\\:\\/]*$', maxLength: 200 })

export const AttachmentNameSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-.]{3,128}$' })

export const AttachmentInformationSchema = t.Object(
  { Name: t.Optional(t.Intersect([AttachmentNameSchema, t.Unknown()])) },
  { description: 'An attribute of an attachment, such as the attachment name.' },
)

export const AttachmentInformationListSchema = t.Array(AttachmentInformationSchema)

export const RequireTypeSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-.]{1,128}$', maxLength: 128 })

export const DocumentRequiresSchema = t.Object(
  {
    Name: t.Intersect([DocumentARNSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    RequireType: t.Optional(t.Intersect([RequireTypeSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
  },
  { description: 'An SSM document required by the current document.' },
)

export const DocumentRequiresListSchema = t.Array(DocumentRequiresSchema, { minItems: 1 })

export const DocumentAuthorSchema = t.String()

export const ReviewStatusSchema = t.UnionEnum(['APPROVED', 'NOT_REVIEWED', 'PENDING', 'REJECTED'], {
  default: undefined,
})

export const ReviewerSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-.]{1,128}$', maxLength: 50 })

export const ReviewInformationSchema = t.Object(
  {
    ReviewedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ReviewStatusSchema, t.Unknown()])),
    Reviewer: t.Optional(t.Intersect([ReviewerSchema, t.Unknown()])),
  },
  { description: 'Information about the result of a document review request.' },
)

export const ReviewInformationListSchema = t.Array(ReviewInformationSchema, { minItems: 1 })

export const CategorySchema = t.String({ maxLength: 128 })

export const CategoryListSchema = t.Array(CategorySchema, { minItems: 0, maxItems: 3 })

export const CategoryEnumListSchema = t.Array(CategorySchema, { minItems: 0, maxItems: 3 })

export const DocumentDescriptionSchema = t.Object(
  {
    Sha1: t.Optional(t.Intersect([DocumentSha1Schema, t.Unknown()])),
    Hash: t.Optional(t.Intersect([DocumentHashSchema, t.Unknown()])),
    HashType: t.Optional(t.Intersect([DocumentHashTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DocumentDisplayNameSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([DocumentOwnerSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DocumentStatusSchema, t.Unknown()])),
    StatusInformation: t.Optional(t.Intersect([DocumentStatusInformationSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionInDocumentSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([DocumentParameterListSchema, t.Unknown()])),
    PlatformTypes: t.Optional(t.Intersect([PlatformTypeListSchema, t.Unknown()])),
    DocumentType: t.Optional(t.Intersect([DocumentTypeSchema, t.Unknown()])),
    SchemaVersion: t.Optional(t.Intersect([DocumentSchemaVersionSchema, t.Unknown()])),
    LatestVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    DefaultVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    DocumentFormat: t.Optional(t.Intersect([DocumentFormatSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    AttachmentsInformation: t.Optional(t.Intersect([AttachmentInformationListSchema, t.Unknown()])),
    Requires: t.Optional(t.Intersect([DocumentRequiresListSchema, t.Unknown()])),
    Author: t.Optional(t.Intersect([DocumentAuthorSchema, t.Unknown()])),
    ReviewInformation: t.Optional(t.Intersect([ReviewInformationListSchema, t.Unknown()])),
    ApprovedVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    PendingReviewVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    ReviewStatus: t.Optional(t.Intersect([ReviewStatusSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([CategoryListSchema, t.Unknown()])),
    CategoryEnum: t.Optional(t.Intersect([CategoryEnumListSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Web Services Systems Manager document (SSM document). ' },
)

export const CreateDocumentResultSchema = t.Object({
  DocumentDescription: t.Optional(t.Intersect([DocumentDescriptionSchema, t.Unknown()])),
})

export const DocumentContentSchema = t.String({ minLength: 1 })

export const AttachmentsSourceKeySchema = t.UnionEnum(
  ['SourceUrl', 'S3FileUrl', 'AttachmentReference'],
  { default: undefined },
)

export const AttachmentsSourceValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const AttachmentsSourceValuesSchema = t.Array(AttachmentsSourceValueSchema, {
  minItems: 1,
  maxItems: 1,
})

export const AttachmentIdentifierSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-.]{3,128}$' })

export const AttachmentsSourceSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([AttachmentsSourceKeySchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([AttachmentsSourceValuesSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AttachmentIdentifierSchema, t.Unknown()])),
  },
  {
    description:
      'Identifying information about a document attachment, including the file name and a key-value pair that identifies the location of an attachment to a document.',
  },
)

export const AttachmentsSourceListSchema = t.Array(AttachmentsSourceSchema, {
  minItems: 0,
  maxItems: 20,
})

export const DocumentNameSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-.]{3,128}$' })

export const CreateDocumentRequestSchema = t.Object(
  {
    Content: t.Intersect([DocumentContentSchema, t.Unknown()]),
    Requires: t.Optional(t.Intersect([DocumentRequiresListSchema, t.Unknown()])),
    Attachments: t.Optional(t.Intersect([AttachmentsSourceListSchema, t.Unknown()])),
    Name: t.Intersect([DocumentNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([DocumentDisplayNameSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
    DocumentType: t.Optional(t.Intersect([DocumentTypeSchema, t.Unknown()])),
    DocumentFormat: t.Optional(t.Intersect([DocumentFormatSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDocumentRequest' },
)

export const DocumentAlreadyExistsSchema = t.Unknown()

export const MaxDocumentSizeExceededSchema = t.Unknown()

export const InvalidDocumentContentSchema = t.Unknown()

export const DocumentLimitExceededSchema = t.Unknown()

export const InvalidDocumentSchemaVersionSchema = t.Unknown()

export const MaintenanceWindowIdSchema = t.String({
  pattern: '^mw-[0-9a-f]{17}$',
  minLength: 20,
  maxLength: 20,
})

export const CreateMaintenanceWindowResultSchema = t.Object({
  WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
})

export const MaintenanceWindowNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-.]{3,128}$',
  minLength: 3,
  maxLength: 128,
})

export const MaintenanceWindowDescriptionSchema = t.String({ minLength: 1, maxLength: 128 })

export const MaintenanceWindowStringDateTimeSchema = t.String()

export const MaintenanceWindowScheduleSchema = t.String({ minLength: 1, maxLength: 256 })

export const MaintenanceWindowTimezoneSchema = t.String()

export const MaintenanceWindowOffsetSchema = t.Integer({ minimum: 1, maximum: 6 })

export const MaintenanceWindowDurationHoursSchema = t.Integer({ minimum: 1, maximum: 24 })

export const MaintenanceWindowCutoffSchema = t.Integer({ minimum: 0, maximum: 23 })

export const MaintenanceWindowAllowUnassociatedTargetsSchema = t.Boolean()

export const ClientTokenSchema = t.String({ minLength: 1, maxLength: 64 })

export const CreateMaintenanceWindowRequestSchema = t.Object(
  {
    Name: t.Intersect([MaintenanceWindowNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
    Schedule: t.Intersect([MaintenanceWindowScheduleSchema, t.Unknown()]),
    ScheduleTimezone: t.Optional(t.Intersect([MaintenanceWindowTimezoneSchema, t.Unknown()])),
    ScheduleOffset: t.Optional(t.Intersect([MaintenanceWindowOffsetSchema, t.Unknown()])),
    Duration: t.Intersect([MaintenanceWindowDurationHoursSchema, t.Unknown()]),
    Cutoff: t.Intersect([MaintenanceWindowCutoffSchema, t.Unknown()]),
    AllowUnassociatedTargets: t.Intersect([
      MaintenanceWindowAllowUnassociatedTargetsSchema,
      t.Unknown(),
    ]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateMaintenanceWindowRequest' },
)

export const IdempotentParameterMismatchSchema = t.Unknown()

export const ResourceLimitExceededExceptionSchema = t.Unknown()

export const StringSchema = t.String()

export const OpsItemArnSchema = t.String({
  pattern: 'arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem.*',
  minLength: 20,
  maxLength: 2048,
})

export const CreateOpsItemResponseSchema = t.Object({
  OpsItemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OpsItemArn: t.Optional(t.Intersect([OpsItemArnSchema, t.Unknown()])),
})

export const OpsItemDescriptionSchema = t.String({
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 2048,
})

export const OpsItemTypeSchema = t.String()

export const OpsItemDataValueStringSchema = t.String({ pattern: '[\\s\\S]*\\S[\\s\\S]*' })

export const OpsItemDataTypeSchema = t.UnionEnum(['SearchableString', 'String'], {
  default: undefined,
})

export const OpsItemDataValueSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([OpsItemDataValueStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([OpsItemDataTypeSchema, t.Unknown()])),
  },
  {
    description:
      'An object that defines the value of the key and its type in the OperationalData map.',
  },
)

export const OpsItemOperationalDataSchema = t.Record(t.String(), OpsItemDataValueSchema)

export const OpsItemNotificationSchema = t.Object(
  { Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'A notification about the OpsItem.' },
)

export const OpsItemNotificationsSchema = t.Array(OpsItemNotificationSchema)

export const OpsItemPrioritySchema = t.Integer({ minimum: 1, maximum: 5 })

export const RelatedOpsItemSchema = t.Object(
  { OpsItemId: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      'An OpsItems that shares something in common with the current OpsItem. For example, related OpsItems can include OpsItems with similar error messages, impacted resources, or statuses for the impacted resource.',
  },
)

export const RelatedOpsItemsSchema = t.Array(RelatedOpsItemSchema)

export const OpsItemSourceSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 128,
})

export const OpsItemTitleSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 1024,
})

export const OpsItemCategorySchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 64,
})

export const OpsItemSeveritySchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 64,
})

export const OpsItemAccountIdSchema = t.String({ pattern: '^[0-9]{12}$' })

export const CreateOpsItemRequestSchema = t.Object(
  {
    Description: t.Intersect([OpsItemDescriptionSchema, t.Unknown()]),
    OpsItemType: t.Optional(t.Intersect([OpsItemTypeSchema, t.Unknown()])),
    OperationalData: t.Optional(t.Intersect([OpsItemOperationalDataSchema, t.Unknown()])),
    Notifications: t.Optional(t.Intersect([OpsItemNotificationsSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([OpsItemPrioritySchema, t.Unknown()])),
    RelatedOpsItems: t.Optional(t.Intersect([RelatedOpsItemsSchema, t.Unknown()])),
    Source: t.Intersect([OpsItemSourceSchema, t.Unknown()]),
    Title: t.Intersect([OpsItemTitleSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([OpsItemCategorySchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([OpsItemSeveritySchema, t.Unknown()])),
    ActualStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ActualEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    PlannedStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    PlannedEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([OpsItemAccountIdSchema, t.Unknown()])),
  },
  { title: 'CreateOpsItemRequest' },
)

export const OpsItemAlreadyExistsExceptionSchema = t.Unknown()

export const OpsItemAccessDeniedExceptionSchema = t.Unknown()

export const OpsMetadataArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)',
  minLength: 1,
  maxLength: 1011,
})

export const CreateOpsMetadataResultSchema = t.Object({
  OpsMetadataArn: t.Optional(t.Intersect([OpsMetadataArnSchema, t.Unknown()])),
})

export const OpsMetadataResourceIdSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 1024,
})

export const MetadataValueStringSchema = t.String({ minLength: 1, maxLength: 4096 })

export const MetadataValueSchema = t.Object(
  { Value: t.Optional(t.Intersect([MetadataValueStringSchema, t.Unknown()])) },
  { description: 'Metadata to assign to an Application Manager application.' },
)

export const MetadataMapSchema = t.Record(t.String(), MetadataValueSchema, {
  minProperties: 1,
  maxProperties: 5,
})

export const CreateOpsMetadataRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([OpsMetadataResourceIdSchema, t.Unknown()]),
    Metadata: t.Optional(t.Intersect([MetadataMapSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateOpsMetadataRequest' },
)

export const OpsMetadataAlreadyExistsExceptionSchema = t.Unknown()

export const OpsMetadataTooManyUpdatesExceptionSchema = t.Unknown()

export const OpsMetadataInvalidArgumentExceptionSchema = t.Unknown()

export const OpsMetadataLimitExceededExceptionSchema = t.Unknown()

export const BaselineIdSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-:/]{20,128}$',
  minLength: 20,
  maxLength: 128,
})

export const CreatePatchBaselineResultSchema = t.Object({
  BaselineId: t.Optional(t.Intersect([BaselineIdSchema, t.Unknown()])),
})

export const OperatingSystemSchema = t.UnionEnum(
  [
    'WINDOWS',
    'AMAZON_LINUX',
    'AMAZON_LINUX_2',
    'AMAZON_LINUX_2022',
    'UBUNTU',
    'REDHAT_ENTERPRISE_LINUX',
    'SUSE',
    'CENTOS',
    'ORACLE_LINUX',
    'DEBIAN',
    'MACOS',
    'RASPBIAN',
    'ROCKY_LINUX',
    'ALMA_LINUX',
    'AMAZON_LINUX_2023',
  ],
  { default: undefined },
)

export const BaselineNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-.]{3,128}$',
  minLength: 3,
  maxLength: 128,
})

export const PatchFilterKeySchema = t.UnionEnum(
  [
    'ARCH',
    'ADVISORY_ID',
    'BUGZILLA_ID',
    'PATCH_SET',
    'PRODUCT',
    'PRODUCT_FAMILY',
    'CLASSIFICATION',
    'CVE_ID',
    'EPOCH',
    'MSRC_SEVERITY',
    'NAME',
    'PATCH_ID',
    'SECTION',
    'PRIORITY',
    'REPOSITORY',
    'RELEASE',
    'SEVERITY',
    'SECURITY',
    'VERSION',
  ],
  { default: undefined },
)

export const PatchFilterValueSchema = t.String({ minLength: 1, maxLength: 64 })

export const PatchFilterValueListSchema = t.Array(PatchFilterValueSchema, {
  minItems: 1,
  maxItems: 20,
})

export const PatchFilterSchema = t.Object(
  {
    Key: t.Intersect([PatchFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([PatchFilterValueListSchema, t.Unknown()]),
  },
  {
    description:
      '<p> Defines which patches should be included in a patch baseline.</p> <p>A patch filter consists of a key and a set of values. The filter key is a patch property. For example, the available filter keys for <code>WINDOWS</code> are <code>PATCH_SET</code>, <code>PRODUCT</code>, <code>PRODUCT_FAMILY</code>, <code>CLASSIFICATION</code>, and <code>MSRC_SEVERITY</code>.</p> <p>The filter values define a matching criterion for the patch property indicated by the key. For example, if the filter key is <code>PRODUCT</code> and the filter values are <code>["Office 2013", "Office 2016"]</code>, then the filter accepts all patches where product name is either "Office 2013" or "Office 2016". The filter values can be exact values for the patch property given as a key, or a wildcard (*), which matches all values.</p> <p>You can view lists of valid values for the patch properties by running the <code>DescribePatchProperties</code> command. For information about which patch properties can be used with each major operating system, see <a>DescribePatchProperties</a>.</p>',
  },
)

export const PatchFilterListSchema = t.Array(PatchFilterSchema, { minItems: 0, maxItems: 4 })

export const PatchFilterGroupSchema = t.Object(
  { PatchFilters: t.Intersect([PatchFilterListSchema, t.Unknown()]) },
  { description: 'A set of patch filters, typically used for approval rules.' },
)

export const PatchComplianceLevelSchema = t.UnionEnum(
  ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFORMATIONAL', 'UNSPECIFIED'],
  { default: undefined },
)

export const ApproveAfterDaysSchema = t.Integer({ minimum: 0, maximum: 360 })

export const PatchStringDateTimeSchema = t.String({ minLength: 1, maxLength: 10 })

export const PatchRuleSchema = t.Object(
  {
    PatchFilterGroup: t.Intersect([PatchFilterGroupSchema, t.Unknown()]),
    ComplianceLevel: t.Optional(t.Intersect([PatchComplianceLevelSchema, t.Unknown()])),
    ApproveAfterDays: t.Optional(t.Intersect([ApproveAfterDaysSchema, t.Unknown()])),
    ApproveUntilDate: t.Optional(t.Intersect([PatchStringDateTimeSchema, t.Unknown()])),
    EnableNonSecurity: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Defines an approval rule for a patch baseline.' },
)

export const PatchRuleListSchema = t.Array(PatchRuleSchema, { minItems: 0, maxItems: 10 })

export const PatchRuleGroupSchema = t.Object(
  { PatchRules: t.Intersect([PatchRuleListSchema, t.Unknown()]) },
  { description: 'A set of rules defining the approval rules for a patch baseline.' },
)

export const PatchIdSchema = t.String({ minLength: 1, maxLength: 100 })

export const PatchIdListSchema = t.Array(PatchIdSchema, { minItems: 0, maxItems: 50 })

export const PatchActionSchema = t.UnionEnum(['ALLOW_AS_DEPENDENCY', 'BLOCK'], {
  default: undefined,
})

export const BaselineDescriptionSchema = t.String({ minLength: 1, maxLength: 1024 })

export const PatchSourceNameSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-.]{3,50}$' })

export const PatchSourceProductSchema = t.String({ minLength: 1, maxLength: 128 })

export const PatchSourceProductListSchema = t.Array(PatchSourceProductSchema, {
  minItems: 1,
  maxItems: 20,
})

export const PatchSourceConfigurationSchema = t.String({ minLength: 1, maxLength: 1024 })

export const PatchSourceSchema = t.Object(
  {
    Name: t.Intersect([PatchSourceNameSchema, t.Unknown()]),
    Products: t.Intersect([PatchSourceProductListSchema, t.Unknown()]),
    Configuration: t.Intersect([PatchSourceConfigurationSchema, t.Unknown()]),
  },
  {
    description:
      'Information about the patches to use to update the managed nodes, including target operating systems and source repository. Applies to Linux managed nodes only.',
  },
)

export const PatchSourceListSchema = t.Array(PatchSourceSchema, { minItems: 0, maxItems: 20 })

export const CreatePatchBaselineRequestSchema = t.Object(
  {
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    Name: t.Intersect([BaselineNameSchema, t.Unknown()]),
    GlobalFilters: t.Optional(t.Intersect([PatchFilterGroupSchema, t.Unknown()])),
    ApprovalRules: t.Optional(t.Intersect([PatchRuleGroupSchema, t.Unknown()])),
    ApprovedPatches: t.Optional(t.Intersect([PatchIdListSchema, t.Unknown()])),
    ApprovedPatchesComplianceLevel: t.Optional(
      t.Intersect([PatchComplianceLevelSchema, t.Unknown()]),
    ),
    ApprovedPatchesEnableNonSecurity: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RejectedPatches: t.Optional(t.Intersect([PatchIdListSchema, t.Unknown()])),
    RejectedPatchesAction: t.Optional(t.Intersect([PatchActionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([BaselineDescriptionSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([PatchSourceListSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreatePatchBaselineRequest' },
)

export const CreateResourceDataSyncResultSchema = t.Object({})

export const ResourceDataSyncNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const ResourceDataSyncS3BucketNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ResourceDataSyncS3PrefixSchema = t.String({ minLength: 1, maxLength: 256 })

export const ResourceDataSyncS3FormatSchema = t.Literal('JsonSerDe')

export const ResourceDataSyncS3RegionSchema = t.String({ minLength: 1, maxLength: 64 })

export const ResourceDataSyncAWSKMSKeyARNSchema = t.String({
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 512,
})

export const ResourceDataSyncDestinationDataSharingTypeSchema = t.String({
  minLength: 1,
  maxLength: 64,
})

export const ResourceDataSyncDestinationDataSharingSchema = t.Object(
  {
    DestinationDataSharingType: t.Optional(
      t.Intersect([ResourceDataSyncDestinationDataSharingTypeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Synchronize Amazon Web Services Systems Manager Inventory data from multiple Amazon Web Services accounts defined in Organizations to a centralized Amazon S3 bucket. Data is synchronized to individual key prefixes in the central bucket. Each key prefix represents a different Amazon Web Services account ID.',
  },
)

export const ResourceDataSyncS3DestinationSchema = t.Object(
  {
    BucketName: t.Intersect([ResourceDataSyncS3BucketNameSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([ResourceDataSyncS3PrefixSchema, t.Unknown()])),
    SyncFormat: t.Intersect([ResourceDataSyncS3FormatSchema, t.Unknown()]),
    Region: t.Intersect([ResourceDataSyncS3RegionSchema, t.Unknown()]),
    AWSKMSKeyARN: t.Optional(t.Intersect([ResourceDataSyncAWSKMSKeyARNSchema, t.Unknown()])),
    DestinationDataSharing: t.Optional(
      t.Intersect([ResourceDataSyncDestinationDataSharingSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the target S3 bucket for the resource data sync.' },
)

export const ResourceDataSyncTypeSchema = t.String({ minLength: 1, maxLength: 64 })

export const ResourceDataSyncSourceTypeSchema = t.String({ minLength: 1, maxLength: 64 })

export const ResourceDataSyncOrganizationSourceTypeSchema = t.String({
  minLength: 1,
  maxLength: 64,
})

export const ResourceDataSyncOrganizationalUnitIdSchema = t.String({
  pattern: '^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$',
  minLength: 1,
  maxLength: 128,
})

export const ResourceDataSyncOrganizationalUnitSchema = t.Object(
  {
    OrganizationalUnitId: t.Optional(
      t.Intersect([ResourceDataSyncOrganizationalUnitIdSchema, t.Unknown()]),
    ),
  },
  { description: 'The Organizations organizational unit data source for the sync.' },
)

export const ResourceDataSyncOrganizationalUnitListSchema = t.Array(
  ResourceDataSyncOrganizationalUnitSchema,
  { minItems: 1, maxItems: 1000 },
)

export const ResourceDataSyncAwsOrganizationsSourceSchema = t.Object(
  {
    OrganizationSourceType: t.Intersect([
      ResourceDataSyncOrganizationSourceTypeSchema,
      t.Unknown(),
    ]),
    OrganizationalUnits: t.Optional(
      t.Intersect([ResourceDataSyncOrganizationalUnitListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Information about the <code>AwsOrganizationsSource</code> resource data sync source. A sync source of this type can synchronize data from Organizations or, if an Amazon Web Services organization isn't present, from multiple Amazon Web Services Regions.",
  },
)

export const ResourceDataSyncSourceRegionSchema = t.String({ minLength: 1, maxLength: 64 })

export const ResourceDataSyncSourceRegionListSchema = t.Array(ResourceDataSyncSourceRegionSchema)

export const ResourceDataSyncIncludeFutureRegionsSchema = t.Boolean()

export const ResourceDataSyncEnableAllOpsDataSourcesSchema = t.Boolean()

export const ResourceDataSyncSourceSchema = t.Object(
  {
    SourceType: t.Intersect([ResourceDataSyncSourceTypeSchema, t.Unknown()]),
    AwsOrganizationsSource: t.Optional(
      t.Intersect([ResourceDataSyncAwsOrganizationsSourceSchema, t.Unknown()]),
    ),
    SourceRegions: t.Intersect([ResourceDataSyncSourceRegionListSchema, t.Unknown()]),
    IncludeFutureRegions: t.Optional(
      t.Intersect([ResourceDataSyncIncludeFutureRegionsSchema, t.Unknown()]),
    ),
    EnableAllOpsDataSources: t.Optional(
      t.Intersect([ResourceDataSyncEnableAllOpsDataSourcesSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the source of the data included in the resource data sync.' },
)

export const CreateResourceDataSyncRequestSchema = t.Object(
  {
    SyncName: t.Intersect([ResourceDataSyncNameSchema, t.Unknown()]),
    S3Destination: t.Optional(t.Intersect([ResourceDataSyncS3DestinationSchema, t.Unknown()])),
    SyncType: t.Optional(t.Intersect([ResourceDataSyncTypeSchema, t.Unknown()])),
    SyncSource: t.Optional(t.Intersect([ResourceDataSyncSourceSchema, t.Unknown()])),
  },
  { title: 'CreateResourceDataSyncRequest' },
)

export const ResourceDataSyncCountExceededExceptionSchema = t.Unknown()

export const ResourceDataSyncAlreadyExistsExceptionSchema = t.Unknown()

export const ResourceDataSyncInvalidConfigurationExceptionSchema = t.Unknown()

export const DeleteActivationResultSchema = t.Object({})

export const DeleteActivationRequestSchema = t.Object(
  { ActivationId: t.Intersect([ActivationIdSchema, t.Unknown()]) },
  { title: 'DeleteActivationRequest' },
)

export const InvalidActivationIdSchema = t.Unknown()

export const InvalidActivationSchema = t.Unknown()

export const DeleteAssociationResultSchema = t.Object({})

export const DeleteAssociationRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
  },
  { title: 'DeleteAssociationRequest' },
)

export const AssociationDoesNotExistSchema = t.Unknown()

export const DeleteDocumentResultSchema = t.Object({})

export const DeleteDocumentRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentNameSchema, t.Unknown()]),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteDocumentRequest' },
)

export const InvalidDocumentOperationSchema = t.Unknown()

export const AssociatedInstancesSchema = t.Unknown()

export const UUIDSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export const InventoryItemTypeNameSchema = t.String({
  pattern: '^(AWS|Custom):.*$',
  minLength: 1,
  maxLength: 100,
})

export const TotalCountSchema = t.Integer({ maximum: 9007199254740991 })

export const RemainingCountSchema = t.Integer({ maximum: 9007199254740991 })

export const InventoryItemSchemaVersionSchema = t.String({
  pattern: '^([0-9]{1,6})(\\.[0-9]{1,6})$',
})

export const ResourceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const InventoryDeletionSummaryItemSchema = t.Object(
  {
    Version: t.Optional(t.Intersect([InventoryItemSchemaVersionSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([ResourceCountSchema, t.Unknown()])),
    RemainingCount: t.Optional(t.Intersect([RemainingCountSchema, t.Unknown()])),
  },
  {
    description:
      'Either a count, remaining count, or a version number in a delete inventory summary.',
  },
)

export const InventoryDeletionSummaryItemsSchema = t.Array(InventoryDeletionSummaryItemSchema)

export const InventoryDeletionSummarySchema = t.Object(
  {
    TotalCount: t.Optional(t.Intersect([TotalCountSchema, t.Unknown()])),
    RemainingCount: t.Optional(t.Intersect([RemainingCountSchema, t.Unknown()])),
    SummaryItems: t.Optional(t.Intersect([InventoryDeletionSummaryItemsSchema, t.Unknown()])),
  },
  { description: 'Information about the delete operation.' },
)

export const DeleteInventoryResultSchema = t.Object({
  DeletionId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  TypeName: t.Optional(t.Intersect([InventoryItemTypeNameSchema, t.Unknown()])),
  DeletionSummary: t.Optional(t.Intersect([InventoryDeletionSummarySchema, t.Unknown()])),
})

export const InventorySchemaDeleteOptionSchema = t.UnionEnum(['DisableSchema', 'DeleteSchema'], {
  default: undefined,
})

export const DryRunSchema = t.Boolean()

export const DeleteInventoryRequestSchema = t.Object(
  {
    TypeName: t.Intersect([InventoryItemTypeNameSchema, t.Unknown()]),
    SchemaDeleteOption: t.Optional(t.Intersect([InventorySchemaDeleteOptionSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  },
  { title: 'DeleteInventoryRequest' },
)

export const InvalidTypeNameExceptionSchema = t.Unknown()

export const InvalidOptionExceptionSchema = t.Unknown()

export const InvalidDeleteInventoryParametersExceptionSchema = t.Unknown()

export const InvalidInventoryRequestExceptionSchema = t.Unknown()

export const DeleteMaintenanceWindowResultSchema = t.Object({
  WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
})

export const DeleteMaintenanceWindowRequestSchema = t.Object(
  { WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]) },
  { title: 'DeleteMaintenanceWindowRequest' },
)

export const DeleteOpsMetadataResultSchema = t.Object({})

export const DeleteOpsMetadataRequestSchema = t.Object(
  { OpsMetadataArn: t.Intersect([OpsMetadataArnSchema, t.Unknown()]) },
  { title: 'DeleteOpsMetadataRequest' },
)

export const OpsMetadataNotFoundExceptionSchema = t.Unknown()

export const DeleteParameterResultSchema = t.Object({})

export const PSParameterNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const DeleteParameterRequestSchema = t.Object(
  { Name: t.Intersect([PSParameterNameSchema, t.Unknown()]) },
  { title: 'DeleteParameterRequest' },
)

export const ParameterNotFoundSchema = t.Unknown()

export const ParameterNameListSchema = t.Array(PSParameterNameSchema, { minItems: 1, maxItems: 10 })

export const DeleteParametersResultSchema = t.Object({
  DeletedParameters: t.Optional(t.Intersect([ParameterNameListSchema, t.Unknown()])),
  InvalidParameters: t.Optional(t.Intersect([ParameterNameListSchema, t.Unknown()])),
})

export const DeleteParametersRequestSchema = t.Object(
  { Names: t.Intersect([ParameterNameListSchema, t.Unknown()]) },
  { title: 'DeleteParametersRequest' },
)

export const DeletePatchBaselineResultSchema = t.Object({
  BaselineId: t.Optional(t.Intersect([BaselineIdSchema, t.Unknown()])),
})

export const DeletePatchBaselineRequestSchema = t.Object(
  { BaselineId: t.Intersect([BaselineIdSchema, t.Unknown()]) },
  { title: 'DeletePatchBaselineRequest' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const DeleteResourceDataSyncResultSchema = t.Object({})

export const DeleteResourceDataSyncRequestSchema = t.Object(
  {
    SyncName: t.Intersect([ResourceDataSyncNameSchema, t.Unknown()]),
    SyncType: t.Optional(t.Intersect([ResourceDataSyncTypeSchema, t.Unknown()])),
  },
  { title: 'DeleteResourceDataSyncRequest' },
)

export const ResourceDataSyncNotFoundExceptionSchema = t.Unknown()

export const DeleteResourcePolicyResponseSchema = t.Object({})

export const ResourceArnStringSchema = t.String({ minLength: 20, maxLength: 2048 })

export const PolicyIdSchema = t.String()

export const PolicyHashSchema = t.String()

export const DeleteResourcePolicyRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    PolicyHash: t.Intersect([PolicyHashSchema, t.Unknown()]),
  },
  { title: 'DeleteResourcePolicyRequest' },
)

export const ResourcePolicyInvalidParameterExceptionSchema = t.Unknown()

export const ResourcePolicyConflictExceptionSchema = t.Unknown()

export const DeregisterManagedInstanceResultSchema = t.Object({})

export const ManagedInstanceIdSchema = t.String({
  pattern: '(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\\-_]{0,99}_\\w{17}$)',
  minLength: 20,
  maxLength: 124,
})

export const DeregisterManagedInstanceRequestSchema = t.Object(
  { InstanceId: t.Intersect([ManagedInstanceIdSchema, t.Unknown()]) },
  { title: 'DeregisterManagedInstanceRequest' },
)

export const PatchGroupSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 256,
})

export const DeregisterPatchBaselineForPatchGroupResultSchema = t.Object({
  BaselineId: t.Optional(t.Intersect([BaselineIdSchema, t.Unknown()])),
  PatchGroup: t.Optional(t.Intersect([PatchGroupSchema, t.Unknown()])),
})

export const DeregisterPatchBaselineForPatchGroupRequestSchema = t.Object(
  {
    BaselineId: t.Intersect([BaselineIdSchema, t.Unknown()]),
    PatchGroup: t.Intersect([PatchGroupSchema, t.Unknown()]),
  },
  { title: 'DeregisterPatchBaselineForPatchGroupRequest' },
)

export const MaintenanceWindowTargetIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const DeregisterTargetFromMaintenanceWindowResultSchema = t.Object({
  WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
  WindowTargetId: t.Optional(t.Intersect([MaintenanceWindowTargetIdSchema, t.Unknown()])),
})

export const DeregisterTargetFromMaintenanceWindowRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    WindowTargetId: t.Intersect([MaintenanceWindowTargetIdSchema, t.Unknown()]),
    Safe: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeregisterTargetFromMaintenanceWindowRequest' },
)

export const TargetInUseExceptionSchema = t.Unknown()

export const MaintenanceWindowTaskIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const DeregisterTaskFromMaintenanceWindowResultSchema = t.Object({
  WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
  WindowTaskId: t.Optional(t.Intersect([MaintenanceWindowTaskIdSchema, t.Unknown()])),
})

export const DeregisterTaskFromMaintenanceWindowRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    WindowTaskId: t.Intersect([MaintenanceWindowTaskIdSchema, t.Unknown()]),
  },
  { title: 'DeregisterTaskFromMaintenanceWindowRequest' },
)

export const RegistrationsCountSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const CreatedDateSchema = t.Date()

export const ActivationSchema = t.Object(
  {
    ActivationId: t.Optional(t.Intersect([ActivationIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ActivationDescriptionSchema, t.Unknown()])),
    DefaultInstanceName: t.Optional(t.Intersect([DefaultInstanceNameSchema, t.Unknown()])),
    IamRole: t.Optional(t.Intersect([IamRoleSchema, t.Unknown()])),
    RegistrationLimit: t.Optional(t.Intersect([RegistrationLimitSchema, t.Unknown()])),
    RegistrationsCount: t.Optional(t.Intersect([RegistrationsCountSchema, t.Unknown()])),
    ExpirationDate: t.Optional(t.Intersect([ExpirationDateSchema, t.Unknown()])),
    Expired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([CreatedDateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'An activation registers one or more on-premises servers or virtual machines (VMs) with Amazon Web Services so that you can configure those servers or VMs using Run Command. A server or VM that has been registered with Amazon Web Services Systems Manager is called a managed node.',
  },
)

export const ActivationListSchema = t.Array(ActivationSchema)

export const NextTokenSchema = t.String()

export const DescribeActivationsResultSchema = t.Object({
  ActivationList: t.Optional(t.Intersect([ActivationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeActivationsFilterKeysSchema = t.UnionEnum(
  ['ActivationIds', 'DefaultInstanceName', 'IamRole'],
  { default: undefined },
)

export const StringListSchema = t.Array(StringSchema)

export const DescribeActivationsFilterSchema = t.Object(
  {
    FilterKey: t.Optional(t.Intersect([DescribeActivationsFilterKeysSchema, t.Unknown()])),
    FilterValues: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Filter for the DescribeActivation API.' },
)

export const DescribeActivationsFilterListSchema = t.Array(DescribeActivationsFilterSchema)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const DescribeActivationsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([DescribeActivationsFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeActivationsRequest' },
)

export const InvalidFilterSchema = t.Unknown()

export const InvalidNextTokenSchema = t.Unknown()

export const DescribeAssociationResultSchema = t.Object({
  AssociationDescription: t.Optional(t.Intersect([AssociationDescriptionSchema, t.Unknown()])),
})

export const DescribeAssociationRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    AssociationVersion: t.Optional(t.Intersect([AssociationVersionSchema, t.Unknown()])),
  },
  { title: 'DescribeAssociationRequest' },
)

export const InvalidAssociationVersionSchema = t.Unknown()

export const AssociationExecutionIdSchema = t.String({
  pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
})

export const AssociationResourceIdSchema = t.String({ minLength: 1, maxLength: 100 })

export const AssociationResourceTypeSchema = t.String({ minLength: 1, maxLength: 50 })

export const OutputSourceIdSchema = t.String({ minLength: 36, maxLength: 36 })

export const OutputSourceTypeSchema = t.String()

export const OutputSourceSchema = t.Object(
  {
    OutputSourceId: t.Optional(t.Intersect([OutputSourceIdSchema, t.Unknown()])),
    OutputSourceType: t.Optional(t.Intersect([OutputSourceTypeSchema, t.Unknown()])),
  },
  {
    description: 'Information about the source where the association execution details are stored.',
  },
)

export const AssociationExecutionTargetSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    AssociationVersion: t.Optional(t.Intersect([AssociationVersionSchema, t.Unknown()])),
    ExecutionId: t.Optional(t.Intersect([AssociationExecutionIdSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([AssociationResourceIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([AssociationResourceTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    DetailedStatus: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    LastExecutionDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    OutputSource: t.Optional(t.Intersect([OutputSourceSchema, t.Unknown()])),
  },
  { description: 'Includes information about the specified association execution.' },
)

export const AssociationExecutionTargetsListSchema = t.Array(AssociationExecutionTargetSchema)

export const DescribeAssociationExecutionTargetsResultSchema = t.Object({
  AssociationExecutionTargets: t.Optional(
    t.Intersect([AssociationExecutionTargetsListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssociationExecutionTargetsFilterKeySchema = t.UnionEnum(
  ['Status', 'ResourceId', 'ResourceType'],
  { default: undefined },
)

export const AssociationExecutionTargetsFilterValueSchema = t.String({ minLength: 1 })

export const AssociationExecutionTargetsFilterSchema = t.Object(
  {
    Key: t.Intersect([AssociationExecutionTargetsFilterKeySchema, t.Unknown()]),
    Value: t.Intersect([AssociationExecutionTargetsFilterValueSchema, t.Unknown()]),
  },
  { description: 'Filters for the association execution.' },
)

export const AssociationExecutionTargetsFilterListSchema = t.Array(
  AssociationExecutionTargetsFilterSchema,
  { minItems: 1 },
)

export const DescribeAssociationExecutionTargetsRequestSchema = t.Object(
  {
    AssociationId: t.Intersect([AssociationIdSchema, t.Unknown()]),
    ExecutionId: t.Intersect([AssociationExecutionIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([AssociationExecutionTargetsFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeAssociationExecutionTargetsRequest' },
)

export const AssociationExecutionDoesNotExistSchema = t.Unknown()

export const ResourceCountByStatusSchema = t.String()

export const AssociationExecutionSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    AssociationVersion: t.Optional(t.Intersect([AssociationVersionSchema, t.Unknown()])),
    ExecutionId: t.Optional(t.Intersect([AssociationExecutionIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    DetailedStatus: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastExecutionDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ResourceCountByStatus: t.Optional(t.Intersect([ResourceCountByStatusSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(AlarmConfigurationSchema),
    TriggeredAlarms: t.Optional(t.Intersect([AlarmStateInformationListSchema, t.Unknown()])),
  },
  { description: 'Includes information about the specified association.' },
)

export const AssociationExecutionsListSchema = t.Array(AssociationExecutionSchema)

export const DescribeAssociationExecutionsResultSchema = t.Object({
  AssociationExecutions: t.Optional(t.Intersect([AssociationExecutionsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssociationExecutionFilterKeySchema = t.UnionEnum(
  ['ExecutionId', 'Status', 'CreatedTime'],
  { default: undefined },
)

export const AssociationExecutionFilterValueSchema = t.String({ minLength: 1 })

export const AssociationFilterOperatorTypeSchema = t.UnionEnum(
  ['EQUAL', 'LESS_THAN', 'GREATER_THAN'],
  { default: undefined },
)

export const AssociationExecutionFilterSchema = t.Object(
  {
    Key: t.Intersect([AssociationExecutionFilterKeySchema, t.Unknown()]),
    Value: t.Intersect([AssociationExecutionFilterValueSchema, t.Unknown()]),
    Type: t.Intersect([AssociationFilterOperatorTypeSchema, t.Unknown()]),
  },
  { description: 'Filters used in the request.' },
)

export const AssociationExecutionFilterListSchema = t.Array(AssociationExecutionFilterSchema, {
  minItems: 1,
})

export const DescribeAssociationExecutionsRequestSchema = t.Object(
  {
    AssociationId: t.Intersect([AssociationIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([AssociationExecutionFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeAssociationExecutionsRequest' },
)

export const AutomationExecutionIdSchema = t.String({ minLength: 36, maxLength: 36 })

export const AutomationExecutionStatusSchema = t.UnionEnum(
  [
    'Pending',
    'InProgress',
    'Waiting',
    'Success',
    'TimedOut',
    'Cancelling',
    'Cancelled',
    'Failed',
    'PendingApproval',
    'Approved',
    'Rejected',
    'Scheduled',
    'RunbookInProgress',
    'PendingChangeCalendarOverride',
    'ChangeCalendarOverrideApproved',
    'ChangeCalendarOverrideRejected',
    'CompletedWithSuccess',
    'CompletedWithFailure',
  ],
  { default: undefined },
)

export const AutomationParameterValueSchema = t.String({ minLength: 1, maxLength: 512 })

export const AutomationParameterValueListSchema = t.Array(AutomationParameterValueSchema, {
  minItems: 0,
  maxItems: 50,
})

export const AutomationParameterMapSchema = t.Record(
  t.String(),
  AutomationParameterValueListSchema,
  { minProperties: 1, maxProperties: 200 },
)

export const ExecutionModeSchema = t.UnionEnum(['Auto', 'Interactive'], { default: undefined })

export const AutomationParameterKeySchema = t.String({ minLength: 1, maxLength: 50 })

export const TargetParameterListSchema = t.Array(ParameterValueSchema)

export const ResolvedTargetsSchema = t.Object(
  {
    ParameterValues: t.Optional(t.Intersect([TargetParameterListSchema, t.Unknown()])),
    Truncated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about targets that resolved during the Automation execution.' },
)

export const AutomationTypeSchema = t.UnionEnum(['CrossAccount', 'Local'], { default: undefined })

export const AutomationSubtypeSchema = t.Literal('ChangeRequest')

export const RunbookSchema = t.Object(
  {
    DocumentName: t.Intersect([DocumentARNSchema, t.Unknown()]),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
    TargetParameterName: t.Optional(t.Intersect([AutomationParameterKeySchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    TargetMaps: t.Optional(t.Intersect([TargetMapsSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    TargetLocations: t.Optional(t.Intersect([TargetLocationsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Information about an Automation runbook used in a runbook workflow in Change Manager.</p> <note> <p>The Automation runbooks specified for the runbook workflow can't run until all required approvals for the change request have been received.</p> </note>",
  },
)

export const RunbooksSchema = t.Array(RunbookSchema, { minItems: 1, maxItems: 1 })

export const ChangeRequestNameSchema = t.String({ minLength: 1, maxLength: 1024 })

export const AutomationExecutionMetadataSchema = t.Object(
  {
    AutomationExecutionId: t.Optional(t.Intersect([AutomationExecutionIdSchema, t.Unknown()])),
    DocumentName: t.Optional(t.Intersect([DocumentNameSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    AutomationExecutionStatus: t.Optional(
      t.Intersect([AutomationExecutionStatusSchema, t.Unknown()]),
    ),
    ExecutionStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ExecutionEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ExecutedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogFile: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([ExecutionModeSchema, t.Unknown()])),
    ParentAutomationExecutionId: t.Optional(
      t.Intersect([AutomationExecutionIdSchema, t.Unknown()]),
    ),
    CurrentStepName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrentAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetParameterName: t.Optional(t.Intersect([AutomationParameterKeySchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    TargetMaps: t.Optional(t.Intersect([TargetMapsSchema, t.Unknown()])),
    ResolvedTargets: t.Optional(t.Intersect([ResolvedTargetsSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomationType: t.Optional(t.Intersect([AutomationTypeSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
    TriggeredAlarms: t.Optional(t.Intersect([AlarmStateInformationListSchema, t.Unknown()])),
    AutomationSubtype: t.Optional(t.Intersect([AutomationSubtypeSchema, t.Unknown()])),
    ScheduledTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Runbooks: t.Optional(t.Intersect([RunbooksSchema, t.Unknown()])),
    OpsItemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ChangeRequestName: t.Optional(t.Intersect([ChangeRequestNameSchema, t.Unknown()])),
  },
  { description: 'Details about a specific Automation execution.' },
)

export const AutomationExecutionMetadataListSchema = t.Array(AutomationExecutionMetadataSchema)

export const DescribeAutomationExecutionsResultSchema = t.Object({
  AutomationExecutionMetadataList: t.Optional(
    t.Intersect([AutomationExecutionMetadataListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AutomationExecutionFilterKeySchema = t.UnionEnum(
  [
    'DocumentNamePrefix',
    'ExecutionStatus',
    'ExecutionId',
    'ParentExecutionId',
    'CurrentAction',
    'StartTimeBefore',
    'StartTimeAfter',
    'AutomationType',
    'TagKey',
    'TargetResourceGroup',
    'AutomationSubtype',
    'OpsItemId',
  ],
  { default: undefined },
)

export const AutomationExecutionFilterValueSchema = t.String({ minLength: 1, maxLength: 150 })

export const AutomationExecutionFilterValueListSchema = t.Array(
  AutomationExecutionFilterValueSchema,
  { minItems: 1, maxItems: 10 },
)

export const AutomationExecutionFilterSchema = t.Object(
  {
    Key: t.Intersect([AutomationExecutionFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([AutomationExecutionFilterValueListSchema, t.Unknown()]),
  },
  {
    description:
      'A filter used to match specific automation executions. This is used to limit the scope of Automation execution information returned.',
  },
)

export const AutomationExecutionFilterListSchema = t.Array(AutomationExecutionFilterSchema, {
  minItems: 1,
  maxItems: 10,
})

export const DescribeAutomationExecutionsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([AutomationExecutionFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeAutomationExecutionsRequest' },
)

export const InvalidFilterKeySchema = t.Unknown()

export const InvalidFilterValueSchema = t.Unknown()

export const AutomationActionNameSchema = t.String({ pattern: '^aws:[a-zA-Z]{3,25}$' })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const NormalStringMapSchema = t.Record(t.String(), StringSchema)

export const FailureDetailsSchema = t.Object(
  {
    FailureStage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
  },
  { description: 'Information about an Automation failure.' },
)

export const ValidNextStepSchema = t.String({ minLength: 1, maxLength: 65535 })

export const ValidNextStepListSchema = t.Array(ValidNextStepSchema)

export const StepExecutionSchema = t.Object(
  {
    StepName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([AutomationActionNameSchema, t.Unknown()])),
    TimeoutSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    OnFailure: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxAttempts: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ExecutionStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ExecutionEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    StepStatus: t.Optional(t.Intersect([AutomationExecutionStatusSchema, t.Unknown()])),
    ResponseCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Inputs: t.Optional(t.Intersect([NormalStringMapSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
    Response: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureDetails: t.Optional(t.Intersect([FailureDetailsSchema, t.Unknown()])),
    StepExecutionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OverriddenParameters: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
    IsEnd: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextStep: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsCritical: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ValidNextSteps: t.Optional(t.Intersect([ValidNextStepListSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    TargetLocation: t.Optional(t.Intersect([TargetLocationSchema, t.Unknown()])),
    TriggeredAlarms: t.Optional(t.Intersect([AlarmStateInformationListSchema, t.Unknown()])),
  },
  { description: 'Detailed information about an the execution state of an Automation step.' },
)

export const StepExecutionListSchema = t.Array(StepExecutionSchema)

export const DescribeAutomationStepExecutionsResultSchema = t.Object({
  StepExecutions: t.Optional(t.Intersect([StepExecutionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StepExecutionFilterKeySchema = t.UnionEnum(
  [
    'StartTimeBefore',
    'StartTimeAfter',
    'StepExecutionStatus',
    'StepExecutionId',
    'StepName',
    'Action',
  ],
  { default: undefined },
)

export const StepExecutionFilterValueSchema = t.String({ minLength: 1, maxLength: 150 })

export const StepExecutionFilterValueListSchema = t.Array(StepExecutionFilterValueSchema, {
  minItems: 1,
  maxItems: 10,
})

export const StepExecutionFilterSchema = t.Object(
  {
    Key: t.Intersect([StepExecutionFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([StepExecutionFilterValueListSchema, t.Unknown()]),
  },
  {
    description: 'A filter to limit the amount of step execution information returned by the call.',
  },
)

export const StepExecutionFilterListSchema = t.Array(StepExecutionFilterSchema, {
  minItems: 1,
  maxItems: 6,
})

export const DescribeAutomationStepExecutionsRequestSchema = t.Object(
  {
    AutomationExecutionId: t.Intersect([AutomationExecutionIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([StepExecutionFilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    ReverseOrder: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeAutomationStepExecutionsRequest' },
)

export const AutomationExecutionNotFoundExceptionSchema = t.Unknown()

export const PatchTitleSchema = t.String()

export const PatchDescriptionSchema = t.String()

export const PatchContentUrlSchema = t.String()

export const PatchVendorSchema = t.String()

export const PatchProductFamilySchema = t.String()

export const PatchProductSchema = t.String()

export const PatchClassificationSchema = t.String()

export const PatchMsrcSeveritySchema = t.String()

export const PatchKbNumberSchema = t.String()

export const PatchMsrcNumberSchema = t.String()

export const PatchLanguageSchema = t.String()

export const PatchAdvisoryIdSchema = t.String()

export const PatchAdvisoryIdListSchema = t.Array(PatchAdvisoryIdSchema)

export const PatchBugzillaIdSchema = t.String()

export const PatchBugzillaIdListSchema = t.Array(PatchBugzillaIdSchema)

export const PatchCVEIdSchema = t.String()

export const PatchCVEIdListSchema = t.Array(PatchCVEIdSchema)

export const PatchNameSchema = t.String()

export const PatchEpochSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchVersionSchema = t.String()

export const PatchReleaseSchema = t.String()

export const PatchArchSchema = t.String()

export const PatchSeveritySchema = t.String()

export const PatchRepositorySchema = t.String()

export const PatchSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([PatchIdSchema, t.Unknown()])),
    ReleaseDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([PatchTitleSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PatchDescriptionSchema, t.Unknown()])),
    ContentUrl: t.Optional(t.Intersect([PatchContentUrlSchema, t.Unknown()])),
    Vendor: t.Optional(t.Intersect([PatchVendorSchema, t.Unknown()])),
    ProductFamily: t.Optional(t.Intersect([PatchProductFamilySchema, t.Unknown()])),
    Product: t.Optional(t.Intersect([PatchProductSchema, t.Unknown()])),
    Classification: t.Optional(t.Intersect([PatchClassificationSchema, t.Unknown()])),
    MsrcSeverity: t.Optional(t.Intersect([PatchMsrcSeveritySchema, t.Unknown()])),
    KbNumber: t.Optional(t.Intersect([PatchKbNumberSchema, t.Unknown()])),
    MsrcNumber: t.Optional(t.Intersect([PatchMsrcNumberSchema, t.Unknown()])),
    Language: t.Optional(t.Intersect([PatchLanguageSchema, t.Unknown()])),
    AdvisoryIds: t.Optional(t.Intersect([PatchAdvisoryIdListSchema, t.Unknown()])),
    BugzillaIds: t.Optional(t.Intersect([PatchBugzillaIdListSchema, t.Unknown()])),
    CVEIds: t.Optional(t.Intersect([PatchCVEIdListSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([PatchNameSchema, t.Unknown()])),
    Epoch: t.Optional(t.Intersect([PatchEpochSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([PatchVersionSchema, t.Unknown()])),
    Release: t.Optional(t.Intersect([PatchReleaseSchema, t.Unknown()])),
    Arch: t.Optional(t.Intersect([PatchArchSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([PatchSeveritySchema, t.Unknown()])),
    Repository: t.Optional(t.Intersect([PatchRepositorySchema, t.Unknown()])),
  },
  { description: 'Represents metadata about a patch.' },
)

export const PatchListSchema = t.Array(PatchSchema)

export const DescribeAvailablePatchesResultSchema = t.Object({
  Patches: t.Optional(t.Intersect([PatchListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PatchOrchestratorFilterKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const PatchOrchestratorFilterValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const PatchOrchestratorFilterValuesSchema = t.Array(PatchOrchestratorFilterValueSchema)

export const PatchOrchestratorFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([PatchOrchestratorFilterKeySchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([PatchOrchestratorFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Defines a filter used in Patch Manager APIs. Supported filter keys depend on the API operation that includes the filter. Patch Manager API operations that use <code>PatchOrchestratorFilter</code> include the following:</p> <ul> <li> <p> <a>DescribeAvailablePatches</a> </p> </li> <li> <p> <a>DescribeInstancePatches</a> </p> </li> <li> <p> <a>DescribePatchBaselines</a> </p> </li> <li> <p> <a>DescribePatchGroups</a> </p> </li> </ul>',
  },
)

export const PatchOrchestratorFilterListSchema = t.Array(PatchOrchestratorFilterSchema, {
  minItems: 0,
  maxItems: 5,
})

export const PatchBaselineMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeAvailablePatchesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([PatchOrchestratorFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PatchBaselineMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeAvailablePatchesRequest' },
)

export const DescribeDocumentResultSchema = t.Object({
  Document: t.Optional(t.Intersect([DocumentDescriptionSchema, t.Unknown()])),
})

export const DescribeDocumentRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentARNSchema, t.Unknown()]),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
  },
  { title: 'DescribeDocumentRequest' },
)

export const AccountIdSchema = t.String({ pattern: '\\(\\?i\\)all\\|[0-9]\\{12\\}' })

export const AccountIdListSchema = t.Array(AccountIdSchema, { maxItems: 20 })

export const SharedDocumentVersionSchema = t.String({
  pattern: '([$]LATEST|[$]DEFAULT|[$]ALL)',
  maxLength: 8,
  description:
    'The document version shared with other Amazon Web Services accounts. You can share <code>Latest</code>, <code>Default</code> or <code>All versions</code>.',
})

export const AccountSharingInfoSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    SharedDocumentVersion: t.Optional(t.Intersect([SharedDocumentVersionSchema, t.Unknown()])),
  },
  {
    description:
      'Information includes the Amazon Web Services account ID where the current document is shared and the version shared with that account.',
  },
)

export const AccountSharingInfoListSchema = t.Array(AccountSharingInfoSchema, {
  description:
    'A list of Amazon Web Services accounts where the current document is shared and the version shared with each account.',
})

export const DescribeDocumentPermissionResponseSchema = t.Object({
  AccountIds: t.Optional(t.Intersect([AccountIdListSchema, t.Unknown()])),
  AccountSharingInfoList: t.Optional(t.Intersect([AccountSharingInfoListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DocumentPermissionTypeSchema = t.Literal('Share')

export const DocumentPermissionMaxResultsSchema = t.Integer({ minimum: 1, maximum: 200 })

export const DescribeDocumentPermissionRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentNameSchema, t.Unknown()]),
    PermissionType: t.Intersect([DocumentPermissionTypeSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([DocumentPermissionMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeDocumentPermissionRequest' },
)

export const InvalidPermissionTypeSchema = t.Unknown()

export const InstanceAssociationSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([DocumentContentSchema, t.Unknown()])),
    AssociationVersion: t.Optional(t.Intersect([AssociationVersionSchema, t.Unknown()])),
  },
  { description: 'One or more association documents on the managed node. ' },
)

export const InstanceAssociationListSchema = t.Array(InstanceAssociationSchema)

export const DescribeEffectiveInstanceAssociationsResultSchema = t.Object({
  Associations: t.Optional(t.Intersect([InstanceAssociationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EffectiveInstanceAssociationMaxResultsSchema = t.Integer({ minimum: 1, maximum: 5 })

export const DescribeEffectiveInstanceAssociationsRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    MaxResults: t.Optional(
      t.Intersect([EffectiveInstanceAssociationMaxResultsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeEffectiveInstanceAssociationsRequest' },
)

export const PatchDeploymentStatusSchema = t.UnionEnum(
  ['APPROVED', 'PENDING_APPROVAL', 'EXPLICIT_APPROVED', 'EXPLICIT_REJECTED'],
  { default: undefined },
)

export const PatchStatusSchema = t.Object(
  {
    DeploymentStatus: t.Optional(t.Intersect([PatchDeploymentStatusSchema, t.Unknown()])),
    ComplianceLevel: t.Optional(t.Intersect([PatchComplianceLevelSchema, t.Unknown()])),
    ApprovalDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Information about the approval status of a patch.' },
)

export const EffectivePatchSchema = t.Object(
  {
    Patch: t.Optional(t.Intersect([PatchSchema, t.Unknown()])),
    PatchStatus: t.Optional(t.Intersect([PatchStatusSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>EffectivePatch</code> structure defines metadata about a patch along with the approval state of the patch in a particular patch baseline. The approval state includes information about whether the patch is currently approved, due to be approved by a rule, explicitly approved, or explicitly rejected and the date the patch was or will be approved.',
  },
)

export const EffectivePatchListSchema = t.Array(EffectivePatchSchema)

export const DescribeEffectivePatchesForPatchBaselineResultSchema = t.Object({
  EffectivePatches: t.Optional(t.Intersect([EffectivePatchListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeEffectivePatchesForPatchBaselineRequestSchema = t.Object(
  {
    BaselineId: t.Intersect([BaselineIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([PatchBaselineMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeEffectivePatchesForPatchBaselineRequest' },
)

export const UnsupportedOperatingSystemSchema = t.Unknown()

export const InstanceAssociationExecutionSummarySchema = t.String({ minLength: 1, maxLength: 512 })

export const AgentErrorCodeSchema = t.String({ maxLength: 10 })

export const UrlSchema = t.String()

export const S3OutputUrlSchema = t.Object(
  { OutputUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])) },
  {
    description:
      'A URL for the Amazon Web Services Systems Manager (Systems Manager) bucket where you want to store the results of this request.',
  },
)

export const InstanceAssociationOutputUrlSchema = t.Object(
  { S3OutputUrl: t.Optional(t.Intersect([S3OutputUrlSchema, t.Unknown()])) },
  { description: 'The URL of S3 bucket where you want to store the results of this request.' },
)

export const InstanceAssociationStatusInfoSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    AssociationVersion: t.Optional(t.Intersect([AssociationVersionSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    ExecutionDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    DetailedStatus: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    ExecutionSummary: t.Optional(
      t.Intersect([InstanceAssociationExecutionSummarySchema, t.Unknown()]),
    ),
    ErrorCode: t.Optional(t.Intersect([AgentErrorCodeSchema, t.Unknown()])),
    OutputUrl: t.Optional(t.Intersect([InstanceAssociationOutputUrlSchema, t.Unknown()])),
    AssociationName: t.Optional(t.Intersect([AssociationNameSchema, t.Unknown()])),
  },
  { description: 'Status information about the association.' },
)

export const InstanceAssociationStatusInfosSchema = t.Array(InstanceAssociationStatusInfoSchema)

export const DescribeInstanceAssociationsStatusResultSchema = t.Object({
  InstanceAssociationStatusInfos: t.Optional(
    t.Intersect([InstanceAssociationStatusInfosSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeInstanceAssociationsStatusRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeInstanceAssociationsStatusRequest' },
)

export const PingStatusSchema = t.UnionEnum(['Online', 'ConnectionLost', 'Inactive'], {
  default: undefined,
})

export const VersionSchema = t.String({ pattern: '^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$' })

export const ResourceTypeSchema = t.UnionEnum(['ManagedInstance', 'Document', 'EC2Instance'], {
  default: undefined,
})

export const IPAddressSchema = t.String({ minLength: 1, maxLength: 46 })

export const ComputerNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const InstanceAssociationStatusAggregatedCountSchema = t.Record(
  t.String(),
  InstanceCountSchema,
)

export const InstanceAggregatedAssociationOverviewSchema = t.Object(
  {
    DetailedStatus: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    InstanceAssociationStatusAggregatedCount: t.Optional(
      t.Intersect([InstanceAssociationStatusAggregatedCountSchema, t.Unknown()]),
    ),
  },
  { description: 'Status information about the aggregated associations.' },
)

export const SourceIdSchema = t.String({
  pattern: '^[a-zA-Z0-9:_-]*$',
  minLength: 0,
  maxLength: 128,
})

export const SourceTypeSchema = t.UnionEnum(
  ['AWS::EC2::Instance', 'AWS::IoT::Thing', 'AWS::SSM::ManagedInstance'],
  { default: undefined },
)

export const InstanceInformationSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    PingStatus: t.Optional(t.Intersect([PingStatusSchema, t.Unknown()])),
    LastPingDateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    AgentVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    IsLatestVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PlatformType: t.Optional(t.Intersect([PlatformTypeSchema, t.Unknown()])),
    PlatformName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PlatformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActivationId: t.Optional(t.Intersect([ActivationIdSchema, t.Unknown()])),
    IamRole: t.Optional(t.Intersect([IamRoleSchema, t.Unknown()])),
    RegistrationDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IPAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
    ComputerName: t.Optional(t.Intersect([ComputerNameSchema, t.Unknown()])),
    AssociationStatus: t.Optional(t.Intersect([StatusNameSchema, t.Unknown()])),
    LastAssociationExecutionDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastSuccessfulAssociationExecutionDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    AssociationOverview: t.Optional(
      t.Intersect([InstanceAggregatedAssociationOverviewSchema, t.Unknown()]),
    ),
    SourceId: t.Optional(t.Intersect([SourceIdSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
  },
  { description: 'Describes a filter for a specific list of managed nodes. ' },
)

export const InstanceInformationListSchema = t.Array(InstanceInformationSchema)

export const DescribeInstanceInformationResultSchema = t.Object({
  InstanceInformationList: t.Optional(t.Intersect([InstanceInformationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InstanceInformationFilterKeySchema = t.UnionEnum(
  [
    'InstanceIds',
    'AgentVersion',
    'PingStatus',
    'PlatformTypes',
    'ActivationIds',
    'IamRole',
    'ResourceType',
    'AssociationStatus',
  ],
  { default: undefined },
)

export const InstanceInformationFilterValueSchema = t.String({ minLength: 1 })

export const InstanceInformationFilterValueSetSchema = t.Array(
  InstanceInformationFilterValueSchema,
  { minItems: 1, maxItems: 100 },
)

export const InstanceInformationFilterSchema = t.Object(
  {
    key: t.Intersect([InstanceInformationFilterKeySchema, t.Unknown()]),
    valueSet: t.Intersect([InstanceInformationFilterValueSetSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Describes a filter for a specific list of managed nodes. You can filter node information by using tags. You specify tags by using a key-value mapping.</p> <p>Use this operation instead of the <a>DescribeInstanceInformationRequest$InstanceInformationFilterList</a> method. The <code>InstanceInformationFilterList</code> method is a legacy method and doesn't support tags. </p>",
  },
)

export const InstanceInformationFilterListSchema = t.Array(InstanceInformationFilterSchema, {
  minItems: 0,
})

export const InstanceInformationStringFilterKeySchema = t.String({ minLength: 1 })

export const InstanceInformationStringFilterSchema = t.Object(
  {
    Key: t.Intersect([InstanceInformationStringFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([InstanceInformationFilterValueSetSchema, t.Unknown()]),
  },
  { description: 'The filters to describe or get information about your managed nodes.' },
)

export const InstanceInformationStringFilterListSchema = t.Array(
  InstanceInformationStringFilterSchema,
  { minItems: 0 },
)

export const MaxResultsEC2CompatibleSchema = t.Integer({ minimum: 5, maximum: 50 })

export const DescribeInstanceInformationRequestSchema = t.Object(
  {
    InstanceInformationFilterList: t.Optional(
      t.Intersect([InstanceInformationFilterListSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([InstanceInformationStringFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsEC2CompatibleSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeInstanceInformationRequest' },
)

export const InvalidInstanceInformationFilterValueSchema = t.Unknown()

export const SnapshotIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const InstallOverrideListSchema = t.String({
  pattern: '^https://.+$|^s3://([^/]+)/(.*?([^/]+))$',
  minLength: 1,
  maxLength: 256,
})

export const OwnerInformationSchema = t.String({ minLength: 1, maxLength: 128 })

export const PatchInstalledCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchInstalledOtherCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchInstalledPendingRebootCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchInstalledRejectedCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchMissingCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchFailedCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchUnreportedNotApplicableCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchNotApplicableCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchOperationTypeSchema = t.UnionEnum(['Scan', 'Install'], { default: undefined })

export const RebootOptionSchema = t.UnionEnum(['RebootIfNeeded', 'NoReboot'], {
  default: undefined,
})

export const PatchCriticalNonCompliantCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchSecurityNonCompliantCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PatchOtherNonCompliantCountSchema = t.Integer({ maximum: 9007199254740991 })

export const InstancePatchStateSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    PatchGroup: t.Intersect([PatchGroupSchema, t.Unknown()]),
    BaselineId: t.Intersect([BaselineIdSchema, t.Unknown()]),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    InstallOverrideList: t.Optional(t.Intersect([InstallOverrideListSchema, t.Unknown()])),
    OwnerInformation: t.Optional(t.Intersect([OwnerInformationSchema, t.Unknown()])),
    InstalledCount: t.Optional(t.Intersect([PatchInstalledCountSchema, t.Unknown()])),
    InstalledOtherCount: t.Optional(t.Intersect([PatchInstalledOtherCountSchema, t.Unknown()])),
    InstalledPendingRebootCount: t.Optional(
      t.Intersect([PatchInstalledPendingRebootCountSchema, t.Unknown()]),
    ),
    InstalledRejectedCount: t.Optional(
      t.Intersect([PatchInstalledRejectedCountSchema, t.Unknown()]),
    ),
    MissingCount: t.Optional(t.Intersect([PatchMissingCountSchema, t.Unknown()])),
    FailedCount: t.Optional(t.Intersect([PatchFailedCountSchema, t.Unknown()])),
    UnreportedNotApplicableCount: t.Optional(
      t.Intersect([PatchUnreportedNotApplicableCountSchema, t.Unknown()]),
    ),
    NotApplicableCount: t.Optional(t.Intersect([PatchNotApplicableCountSchema, t.Unknown()])),
    OperationStartTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    OperationEndTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    Operation: t.Intersect([PatchOperationTypeSchema, t.Unknown()]),
    LastNoRebootInstallOperationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    RebootOption: t.Optional(t.Intersect([RebootOptionSchema, t.Unknown()])),
    CriticalNonCompliantCount: t.Optional(
      t.Intersect([PatchCriticalNonCompliantCountSchema, t.Unknown()]),
    ),
    SecurityNonCompliantCount: t.Optional(
      t.Intersect([PatchSecurityNonCompliantCountSchema, t.Unknown()]),
    ),
    OtherNonCompliantCount: t.Optional(
      t.Intersect([PatchOtherNonCompliantCountSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Defines the high-level patch compliance state for a managed node, providing information about the number of installed, missing, not applicable, and failed patches along with metadata about the operation when this information was gathered for the managed node.',
  },
)

export const InstancePatchStateListSchema = t.Array(InstancePatchStateSchema)

export const DescribeInstancePatchStatesResultSchema = t.Object({
  InstancePatchStates: t.Optional(t.Intersect([InstancePatchStateListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PatchComplianceMaxResultsSchema = t.Integer({ minimum: 10, maximum: 100 })

export const DescribeInstancePatchStatesRequestSchema = t.Object(
  {
    InstanceIds: t.Intersect([InstanceIdListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PatchComplianceMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeInstancePatchStatesRequest' },
)

export const InstancePatchStatesListSchema = t.Array(InstancePatchStateSchema, {
  minItems: 1,
  maxItems: 5,
})

export const DescribeInstancePatchStatesForPatchGroupResultSchema = t.Object({
  InstancePatchStates: t.Optional(t.Intersect([InstancePatchStatesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InstancePatchStateFilterKeySchema = t.String({ minLength: 1, maxLength: 200 })

export const InstancePatchStateFilterValueSchema = t.String()

export const InstancePatchStateFilterValuesSchema = t.Array(InstancePatchStateFilterValueSchema, {
  minItems: 1,
  maxItems: 1,
})

export const InstancePatchStateOperatorTypeSchema = t.UnionEnum(
  ['Equal', 'NotEqual', 'LessThan', 'GreaterThan'],
  { default: undefined },
)

export const InstancePatchStateFilterSchema = t.Object(
  {
    Key: t.Intersect([InstancePatchStateFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([InstancePatchStateFilterValuesSchema, t.Unknown()]),
    Type: t.Intersect([InstancePatchStateOperatorTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Defines a filter used in <a>DescribeInstancePatchStatesForPatchGroup</a> to scope down the information returned by the API.</p> <p> <b>Example</b>: To filter for all managed nodes in a patch group having more than three patches with a <code>FailedCount</code> status, use the following for the filter:</p> <ul> <li> <p>Value for <code>Key</code>: <code>FailedCount</code> </p> </li> <li> <p>Value for <code>Type</code>: <code>GreaterThan</code> </p> </li> <li> <p>Value for <code>Values</code>: <code>3</code> </p> </li> </ul>',
  },
)

export const InstancePatchStateFilterListSchema = t.Array(InstancePatchStateFilterSchema, {
  minItems: 0,
  maxItems: 4,
})

export const DescribeInstancePatchStatesForPatchGroupRequestSchema = t.Object(
  {
    PatchGroup: t.Intersect([PatchGroupSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([InstancePatchStateFilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PatchComplianceMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeInstancePatchStatesForPatchGroupRequest' },
)

export const PatchComplianceDataStateSchema = t.UnionEnum(
  [
    'INSTALLED',
    'INSTALLED_OTHER',
    'INSTALLED_PENDING_REBOOT',
    'INSTALLED_REJECTED',
    'MISSING',
    'NOT_APPLICABLE',
    'FAILED',
  ],
  { default: undefined },
)

export const PatchCVEIdsSchema = t.String()

export const PatchComplianceDataSchema = t.Object(
  {
    Title: t.Intersect([PatchTitleSchema, t.Unknown()]),
    KBId: t.Intersect([PatchKbNumberSchema, t.Unknown()]),
    Classification: t.Intersect([PatchClassificationSchema, t.Unknown()]),
    Severity: t.Intersect([PatchSeveritySchema, t.Unknown()]),
    State: t.Intersect([PatchComplianceDataStateSchema, t.Unknown()]),
    InstalledTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    CVEIds: t.Optional(t.Intersect([PatchCVEIdsSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the state of a patch on a particular managed node as it relates to the patch baseline used to patch the node.',
  },
)

export const PatchComplianceDataListSchema = t.Array(PatchComplianceDataSchema)

export const DescribeInstancePatchesResultSchema = t.Object({
  Patches: t.Optional(t.Intersect([PatchComplianceDataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeInstancePatchesRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([PatchOrchestratorFilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PatchComplianceMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeInstancePatchesRequest' },
)

export const InventoryDeletionStartTimeSchema = t.Date()

export const InventoryDeletionStatusSchema = t.UnionEnum(['InProgress', 'Complete'], {
  default: undefined,
})

export const InventoryDeletionLastStatusMessageSchema = t.String()

export const InventoryDeletionLastStatusUpdateTimeSchema = t.Date()

export const InventoryDeletionStatusItemSchema = t.Object(
  {
    DeletionId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([InventoryItemTypeNameSchema, t.Unknown()])),
    DeletionStartTime: t.Optional(t.Intersect([InventoryDeletionStartTimeSchema, t.Unknown()])),
    LastStatus: t.Optional(t.Intersect([InventoryDeletionStatusSchema, t.Unknown()])),
    LastStatusMessage: t.Optional(
      t.Intersect([InventoryDeletionLastStatusMessageSchema, t.Unknown()]),
    ),
    DeletionSummary: t.Optional(t.Intersect([InventoryDeletionSummarySchema, t.Unknown()])),
    LastStatusUpdateTime: t.Optional(
      t.Intersect([InventoryDeletionLastStatusUpdateTimeSchema, t.Unknown()]),
    ),
  },
  { description: 'Status information returned by the <code>DeleteInventory</code> operation.' },
)

export const InventoryDeletionsListSchema = t.Array(InventoryDeletionStatusItemSchema)

export const DescribeInventoryDeletionsResultSchema = t.Object({
  InventoryDeletions: t.Optional(t.Intersect([InventoryDeletionsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeInventoryDeletionsRequestSchema = t.Object(
  {
    DeletionId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeInventoryDeletionsRequest' },
)

export const InvalidDeletionIdExceptionSchema = t.Unknown()

export const MaintenanceWindowExecutionTaskIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const MaintenanceWindowExecutionTaskInvocationIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const MaintenanceWindowExecutionTaskExecutionIdSchema = t.String()

export const MaintenanceWindowTaskTypeSchema = t.UnionEnum(
  ['RUN_COMMAND', 'AUTOMATION', 'STEP_FUNCTIONS', 'LAMBDA'],
  { default: undefined },
)

export const MaintenanceWindowExecutionTaskInvocationParametersSchema = t.String()

export const MaintenanceWindowExecutionStatusSchema = t.UnionEnum(
  [
    'PENDING',
    'IN_PROGRESS',
    'SUCCESS',
    'FAILED',
    'TIMED_OUT',
    'CANCELLING',
    'CANCELLED',
    'SKIPPED_OVERLAPPING',
  ],
  { default: undefined },
)

export const MaintenanceWindowExecutionStatusDetailsSchema = t.String({
  minLength: 0,
  maxLength: 250,
})

export const MaintenanceWindowTaskTargetIdSchema = t.String({ maxLength: 36 })

export const MaintenanceWindowExecutionTaskInvocationIdentitySchema = t.Object(
  {
    WindowExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()])),
    TaskExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionTaskIdSchema, t.Unknown()])),
    InvocationId: t.Optional(
      t.Intersect([MaintenanceWindowExecutionTaskInvocationIdSchema, t.Unknown()]),
    ),
    ExecutionId: t.Optional(
      t.Intersect([MaintenanceWindowExecutionTaskExecutionIdSchema, t.Unknown()]),
    ),
    TaskType: t.Optional(t.Intersect([MaintenanceWindowTaskTypeSchema, t.Unknown()])),
    Parameters: t.Optional(
      t.Intersect([MaintenanceWindowExecutionTaskInvocationParametersSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([MaintenanceWindowExecutionStatusSchema, t.Unknown()])),
    StatusDetails: t.Optional(
      t.Intersect([MaintenanceWindowExecutionStatusDetailsSchema, t.Unknown()]),
    ),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    OwnerInformation: t.Optional(t.Intersect([OwnerInformationSchema, t.Unknown()])),
    WindowTargetId: t.Optional(t.Intersect([MaintenanceWindowTaskTargetIdSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the information about a task invocation for a particular target as part of a task execution performed as part of a maintenance window execution.',
  },
)

export const MaintenanceWindowExecutionTaskInvocationIdentityListSchema = t.Array(
  MaintenanceWindowExecutionTaskInvocationIdentitySchema,
)

export const DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema = t.Object({
  WindowExecutionTaskInvocationIdentities: t.Optional(
    t.Intersect([MaintenanceWindowExecutionTaskInvocationIdentityListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaintenanceWindowFilterKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const MaintenanceWindowFilterValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const MaintenanceWindowFilterValuesSchema = t.Array(MaintenanceWindowFilterValueSchema)

export const MaintenanceWindowFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([MaintenanceWindowFilterKeySchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([MaintenanceWindowFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Filter used in the request. Supported filter keys depend on the API operation that includes the filter. API operations that use <code>MaintenanceWindowFilter&gt;</code> include the following:</p> <ul> <li> <p> <a>DescribeMaintenanceWindowExecutions</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowExecutionTaskInvocations</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowExecutionTasks</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindows</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowTargets</a> </p> </li> <li> <p> <a>DescribeMaintenanceWindowTasks</a> </p> </li> </ul>',
  },
)

export const MaintenanceWindowFilterListSchema = t.Array(MaintenanceWindowFilterSchema, {
  minItems: 0,
  maxItems: 5,
})

export const MaintenanceWindowMaxResultsSchema = t.Integer({ minimum: 10, maximum: 100 })

export const DescribeMaintenanceWindowExecutionTaskInvocationsRequestSchema = t.Object(
  {
    WindowExecutionId: t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()]),
    TaskId: t.Intersect([MaintenanceWindowExecutionTaskIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([MaintenanceWindowFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaintenanceWindowMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeMaintenanceWindowExecutionTaskInvocationsRequest' },
)

export const MaintenanceWindowTaskArnSchema = t.String({ minLength: 1, maxLength: 1600 })

export const MaintenanceWindowExecutionTaskIdentitySchema = t.Object(
  {
    WindowExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()])),
    TaskExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionTaskIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([MaintenanceWindowExecutionStatusSchema, t.Unknown()])),
    StatusDetails: t.Optional(
      t.Intersect([MaintenanceWindowExecutionStatusDetailsSchema, t.Unknown()]),
    ),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    TaskArn: t.Optional(t.Intersect([MaintenanceWindowTaskArnSchema, t.Unknown()])),
    TaskType: t.Optional(t.Intersect([MaintenanceWindowTaskTypeSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
    TriggeredAlarms: t.Optional(t.Intersect([AlarmStateInformationListSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a task execution performed as part of a maintenance window execution.',
  },
)

export const MaintenanceWindowExecutionTaskIdentityListSchema = t.Array(
  MaintenanceWindowExecutionTaskIdentitySchema,
)

export const DescribeMaintenanceWindowExecutionTasksResultSchema = t.Object({
  WindowExecutionTaskIdentities: t.Optional(
    t.Intersect([MaintenanceWindowExecutionTaskIdentityListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeMaintenanceWindowExecutionTasksRequestSchema = t.Object(
  {
    WindowExecutionId: t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([MaintenanceWindowFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaintenanceWindowMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeMaintenanceWindowExecutionTasksRequest' },
)

export const MaintenanceWindowExecutionSchema = t.Object(
  {
    WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
    WindowExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([MaintenanceWindowExecutionStatusSchema, t.Unknown()])),
    StatusDetails: t.Optional(
      t.Intersect([MaintenanceWindowExecutionStatusDetailsSchema, t.Unknown()]),
    ),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes the information about an execution of a maintenance window. ' },
)

export const MaintenanceWindowExecutionListSchema = t.Array(MaintenanceWindowExecutionSchema)

export const DescribeMaintenanceWindowExecutionsResultSchema = t.Object({
  WindowExecutions: t.Optional(t.Intersect([MaintenanceWindowExecutionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeMaintenanceWindowExecutionsRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([MaintenanceWindowFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaintenanceWindowMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeMaintenanceWindowExecutionsRequest' },
)

export const ScheduledWindowExecutionSchema = t.Object(
  {
    WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
    ExecutionTime: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
  },
  { description: 'Information about a scheduled execution for a maintenance window.' },
)

export const ScheduledWindowExecutionListSchema = t.Array(ScheduledWindowExecutionSchema)

export const DescribeMaintenanceWindowScheduleResultSchema = t.Object({
  ScheduledWindowExecutions: t.Optional(
    t.Intersect([ScheduledWindowExecutionListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaintenanceWindowResourceTypeSchema = t.UnionEnum(['INSTANCE', 'RESOURCE_GROUP'], {
  default: undefined,
})

export const MaintenanceWindowSearchMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const DescribeMaintenanceWindowScheduleRequestSchema = t.Object(
  {
    WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([MaintenanceWindowResourceTypeSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([PatchOrchestratorFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaintenanceWindowSearchMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeMaintenanceWindowScheduleRequest' },
)

export const MaintenanceWindowTargetSchema = t.Object(
  {
    WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
    WindowTargetId: t.Optional(t.Intersect([MaintenanceWindowTargetIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([MaintenanceWindowResourceTypeSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    OwnerInformation: t.Optional(t.Intersect([OwnerInformationSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
  },
  { description: 'The target registered with the maintenance window.' },
)

export const MaintenanceWindowTargetListSchema = t.Array(MaintenanceWindowTargetSchema)

export const DescribeMaintenanceWindowTargetsResultSchema = t.Object({
  Targets: t.Optional(t.Intersect([MaintenanceWindowTargetListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeMaintenanceWindowTargetsRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([MaintenanceWindowFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaintenanceWindowMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeMaintenanceWindowTargetsRequest' },
)

export const MaintenanceWindowTaskParameterValueSchema = t.String({ minLength: 1, maxLength: 255 })

export const MaintenanceWindowTaskParameterValueListSchema = t.Array(
  MaintenanceWindowTaskParameterValueSchema,
)

export const MaintenanceWindowTaskParameterValueExpressionSchema = t.Object(
  { Values: t.Optional(t.Intersect([MaintenanceWindowTaskParameterValueListSchema, t.Unknown()])) },
  { description: 'Defines the values for a task parameter.' },
)

export const MaintenanceWindowTaskParametersSchema = t.Record(
  t.String(),
  MaintenanceWindowTaskParameterValueExpressionSchema,
)

export const MaintenanceWindowTaskPrioritySchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const LoggingInfoSchema = t.Object(
  {
    S3BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    S3KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    S3Region: t.Intersect([S3RegionSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Information about an Amazon Simple Storage Service (Amazon S3) bucket to write managed node-level logs to.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> </note>',
  },
)

export const ServiceRoleSchema = t.String()

export const MaintenanceWindowTaskCutoffBehaviorSchema = t.UnionEnum(
  ['CONTINUE_TASK', 'CANCEL_TASK'],
  { default: undefined },
)

export const MaintenanceWindowTaskSchema = t.Object(
  {
    WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
    WindowTaskId: t.Optional(t.Intersect([MaintenanceWindowTaskIdSchema, t.Unknown()])),
    TaskArn: t.Optional(t.Intersect([MaintenanceWindowTaskArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([MaintenanceWindowTaskTypeSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    TaskParameters: t.Optional(t.Intersect([MaintenanceWindowTaskParametersSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([MaintenanceWindowTaskPrioritySchema, t.Unknown()])),
    LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
    ServiceRoleArn: t.Optional(t.Intersect([ServiceRoleSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
    CutoffBehavior: t.Optional(
      t.Intersect([MaintenanceWindowTaskCutoffBehaviorSchema, t.Unknown()]),
    ),
    AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
  },
  { description: 'Information about a task defined for a maintenance window.' },
)

export const MaintenanceWindowTaskListSchema = t.Array(MaintenanceWindowTaskSchema)

export const DescribeMaintenanceWindowTasksResultSchema = t.Object({
  Tasks: t.Optional(t.Intersect([MaintenanceWindowTaskListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeMaintenanceWindowTasksRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([MaintenanceWindowFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaintenanceWindowMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeMaintenanceWindowTasksRequest' },
)

export const MaintenanceWindowEnabledSchema = t.Boolean()

export const MaintenanceWindowIdentitySchema = t.Object(
  {
    WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([MaintenanceWindowEnabledSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([MaintenanceWindowDurationHoursSchema, t.Unknown()])),
    Cutoff: t.Optional(t.Intersect([MaintenanceWindowCutoffSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([MaintenanceWindowScheduleSchema, t.Unknown()])),
    ScheduleTimezone: t.Optional(t.Intersect([MaintenanceWindowTimezoneSchema, t.Unknown()])),
    ScheduleOffset: t.Optional(t.Intersect([MaintenanceWindowOffsetSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
    NextExecutionTime: t.Optional(
      t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the maintenance window.' },
)

export const MaintenanceWindowIdentityListSchema = t.Array(MaintenanceWindowIdentitySchema)

export const DescribeMaintenanceWindowsResultSchema = t.Object({
  WindowIdentities: t.Optional(t.Intersect([MaintenanceWindowIdentityListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeMaintenanceWindowsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([MaintenanceWindowFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaintenanceWindowMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeMaintenanceWindowsRequest' },
)

export const MaintenanceWindowIdentityForTargetSchema = t.Object(
  {
    WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
  },
  { description: 'The maintenance window to which the specified target belongs.' },
)

export const MaintenanceWindowsForTargetListSchema = t.Array(
  MaintenanceWindowIdentityForTargetSchema,
)

export const DescribeMaintenanceWindowsForTargetResultSchema = t.Object({
  WindowIdentities: t.Optional(t.Intersect([MaintenanceWindowsForTargetListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeMaintenanceWindowsForTargetRequestSchema = t.Object(
  {
    Targets: t.Intersect([TargetsSchema, t.Unknown()]),
    ResourceType: t.Intersect([MaintenanceWindowResourceTypeSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaintenanceWindowSearchMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeMaintenanceWindowsForTargetRequest' },
)

export const OpsItemStatusSchema = t.UnionEnum(
  [
    'Open',
    'InProgress',
    'Resolved',
    'Pending',
    'TimedOut',
    'Cancelling',
    'Cancelled',
    'Failed',
    'CompletedWithSuccess',
    'CompletedWithFailure',
    'Scheduled',
    'RunbookInProgress',
    'PendingChangeCalendarOverride',
    'ChangeCalendarOverrideApproved',
    'ChangeCalendarOverrideRejected',
    'PendingApproval',
    'Approved',
    'Rejected',
    'Closed',
  ],
  { default: undefined },
)

export const OpsItemSummarySchema = t.Object(
  {
    CreatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([OpsItemPrioritySchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([OpsItemSourceSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OpsItemStatusSchema, t.Unknown()])),
    OpsItemId: t.Optional(t.Intersect([OpsItemIdSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([OpsItemTitleSchema, t.Unknown()])),
    OperationalData: t.Optional(t.Intersect([OpsItemOperationalDataSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([OpsItemCategorySchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([OpsItemSeveritySchema, t.Unknown()])),
    OpsItemType: t.Optional(t.Intersect([OpsItemTypeSchema, t.Unknown()])),
    ActualStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ActualEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    PlannedStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    PlannedEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'A count of OpsItems.' },
)

export const OpsItemSummariesSchema = t.Array(OpsItemSummarySchema)

export const DescribeOpsItemsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OpsItemSummaries: t.Optional(t.Intersect([OpsItemSummariesSchema, t.Unknown()])),
})

export const OpsItemFilterKeySchema = t.UnionEnum(
  [
    'Status',
    'CreatedBy',
    'Source',
    'Priority',
    'Title',
    'OpsItemId',
    'CreatedTime',
    'LastModifiedTime',
    'ActualStartTime',
    'ActualEndTime',
    'PlannedStartTime',
    'PlannedEndTime',
    'OperationalData',
    'OperationalDataKey',
    'OperationalDataValue',
    'ResourceId',
    'AutomationId',
    'Category',
    'Severity',
    'OpsItemType',
    'ChangeRequestByRequesterArn',
    'ChangeRequestByRequesterName',
    'ChangeRequestByApproverArn',
    'ChangeRequestByApproverName',
    'ChangeRequestByTemplate',
    'ChangeRequestByTargetsResourceGroup',
    'InsightByType',
    'AccountId',
  ],
  { default: undefined },
)

export const OpsItemFilterValueSchema = t.String()

export const OpsItemFilterValuesSchema = t.Array(OpsItemFilterValueSchema)

export const OpsItemFilterOperatorSchema = t.UnionEnum(
  ['Equal', 'Contains', 'GreaterThan', 'LessThan'],
  { default: undefined },
)

export const OpsItemFilterSchema = t.Object(
  {
    Key: t.Intersect([OpsItemFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([OpsItemFilterValuesSchema, t.Unknown()]),
    Operator: t.Intersect([OpsItemFilterOperatorSchema, t.Unknown()]),
  },
  { description: 'Describes an OpsItem filter.' },
)

export const OpsItemFiltersSchema = t.Array(OpsItemFilterSchema)

export const OpsItemMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const DescribeOpsItemsRequestSchema = t.Object(
  {
    OpsItemFilters: t.Optional(t.Intersect([OpsItemFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([OpsItemMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeOpsItemsRequest' },
)

export const ParameterTypeSchema = t.UnionEnum(['String', 'StringList', 'SecureString'], {
  default: undefined,
})

export const ParameterKeyIdSchema = t.String({
  pattern: '^([a-zA-Z0-9:/_-]+)$',
  minLength: 1,
  maxLength: 256,
})

export const ParameterDescriptionSchema = t.String({ minLength: 0, maxLength: 1024 })

export const AllowedPatternSchema = t.String({ minLength: 0, maxLength: 1024 })

export const PSParameterVersionSchema = t.Integer({ maximum: 9007199254740991 })

export const ParameterTierSchema = t.UnionEnum(['Standard', 'Advanced', 'Intelligent-Tiering'], {
  default: undefined,
})

export const ParameterInlinePolicySchema = t.Object(
  {
    PolicyText: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PolicyType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PolicyStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'One or more policies assigned to a parameter.' },
)

export const ParameterPolicyListSchema = t.Array(ParameterInlinePolicySchema)

export const ParameterDataTypeSchema = t.String({ minLength: 0, maxLength: 128 })

export const ParameterMetadataSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([PSParameterNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ParameterTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([ParameterKeyIdSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastModifiedUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ParameterDescriptionSchema, t.Unknown()])),
    AllowedPattern: t.Optional(t.Intersect([AllowedPatternSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([PSParameterVersionSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([ParameterTierSchema, t.Unknown()])),
    Policies: t.Optional(t.Intersect([ParameterPolicyListSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([ParameterDataTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Metadata includes information like the ARN of the last user and the date/time the parameter was last used.',
  },
)

export const ParameterMetadataListSchema = t.Array(ParameterMetadataSchema)

export const DescribeParametersResultSchema = t.Object({
  Parameters: t.Optional(t.Intersect([ParameterMetadataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ParametersFilterKeySchema = t.UnionEnum(['Name', 'Type', 'KeyId'], {
  default: undefined,
})

export const ParametersFilterValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ParametersFilterValueListSchema = t.Array(ParametersFilterValueSchema, {
  minItems: 1,
  maxItems: 50,
})

export const ParametersFilterSchema = t.Object(
  {
    Key: t.Intersect([ParametersFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([ParametersFilterValueListSchema, t.Unknown()]),
  },
  { description: 'This data type is deprecated. Instead, use <a>ParameterStringFilter</a>.' },
)

export const ParametersFilterListSchema = t.Array(ParametersFilterSchema)

export const ParameterStringFilterKeySchema = t.String({
  pattern: 'tag:.+|Name|Type|KeyId|Path|Label|Tier|DataType',
  minLength: 1,
  maxLength: 132,
})

export const ParameterStringQueryOptionSchema = t.String({ minLength: 1, maxLength: 10 })

export const ParameterStringFilterValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ParameterStringFilterValueListSchema = t.Array(ParameterStringFilterValueSchema, {
  minItems: 1,
  maxItems: 50,
})

export const ParameterStringFilterSchema = t.Object(
  {
    Key: t.Intersect([ParameterStringFilterKeySchema, t.Unknown()]),
    Option: t.Optional(t.Intersect([ParameterStringQueryOptionSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ParameterStringFilterValueListSchema, t.Unknown()])),
  },
  { description: 'One or more filters. Use a filter to return a more specific list of results.' },
)

export const ParameterStringFilterListSchema = t.Array(ParameterStringFilterSchema)

export const DescribeParametersRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ParametersFilterListSchema, t.Unknown()])),
    ParameterFilters: t.Optional(t.Intersect([ParameterStringFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeParametersRequest' },
)

export const InvalidFilterOptionSchema = t.Unknown()

export const DefaultBaselineSchema = t.Boolean()

export const PatchBaselineIdentitySchema = t.Object(
  {
    BaselineId: t.Optional(t.Intersect([BaselineIdSchema, t.Unknown()])),
    BaselineName: t.Optional(t.Intersect([BaselineNameSchema, t.Unknown()])),
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    BaselineDescription: t.Optional(t.Intersect([BaselineDescriptionSchema, t.Unknown()])),
    DefaultBaseline: t.Optional(t.Intersect([DefaultBaselineSchema, t.Unknown()])),
  },
  { description: 'Defines the basic information about a patch baseline.' },
)

export const PatchBaselineIdentityListSchema = t.Array(PatchBaselineIdentitySchema)

export const DescribePatchBaselinesResultSchema = t.Object({
  BaselineIdentities: t.Optional(t.Intersect([PatchBaselineIdentityListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribePatchBaselinesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([PatchOrchestratorFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PatchBaselineMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribePatchBaselinesRequest' },
)

export const InstancesCountSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribePatchGroupStateResultSchema = t.Object({
  Instances: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  InstancesWithInstalledPatches: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  InstancesWithInstalledOtherPatches: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  InstancesWithInstalledPendingRebootPatches: t.Optional(
    t.Intersect([InstancesCountSchema, t.Unknown()]),
  ),
  InstancesWithInstalledRejectedPatches: t.Optional(
    t.Intersect([InstancesCountSchema, t.Unknown()]),
  ),
  InstancesWithMissingPatches: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  InstancesWithFailedPatches: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  InstancesWithNotApplicablePatches: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  InstancesWithUnreportedNotApplicablePatches: t.Optional(
    t.Intersect([IntegerSchema, t.Unknown()]),
  ),
  InstancesWithCriticalNonCompliantPatches: t.Optional(
    t.Intersect([InstancesCountSchema, t.Unknown()]),
  ),
  InstancesWithSecurityNonCompliantPatches: t.Optional(
    t.Intersect([InstancesCountSchema, t.Unknown()]),
  ),
  InstancesWithOtherNonCompliantPatches: t.Optional(
    t.Intersect([InstancesCountSchema, t.Unknown()]),
  ),
})

export const DescribePatchGroupStateRequestSchema = t.Object(
  { PatchGroup: t.Intersect([PatchGroupSchema, t.Unknown()]) },
  { title: 'DescribePatchGroupStateRequest' },
)

export const PatchGroupPatchBaselineMappingSchema = t.Object(
  {
    PatchGroup: t.Optional(t.Intersect([PatchGroupSchema, t.Unknown()])),
    BaselineIdentity: t.Optional(t.Intersect([PatchBaselineIdentitySchema, t.Unknown()])),
  },
  {
    description:
      'The mapping between a patch group and the patch baseline the patch group is registered with.',
  },
)

export const PatchGroupPatchBaselineMappingListSchema = t.Array(
  PatchGroupPatchBaselineMappingSchema,
)

export const DescribePatchGroupsResultSchema = t.Object({
  Mappings: t.Optional(t.Intersect([PatchGroupPatchBaselineMappingListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribePatchGroupsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([PatchBaselineMaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([PatchOrchestratorFilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribePatchGroupsRequest' },
)

export const AttributeValueSchema = t.String({ minLength: 0, maxLength: 4096 })

export const PatchPropertyEntrySchema = t.Record(t.String(), AttributeValueSchema)

export const PatchPropertiesListSchema = t.Array(PatchPropertyEntrySchema)

export const DescribePatchPropertiesResultSchema = t.Object({
  Properties: t.Optional(t.Intersect([PatchPropertiesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PatchPropertySchema = t.UnionEnum(
  ['PRODUCT', 'PRODUCT_FAMILY', 'CLASSIFICATION', 'MSRC_SEVERITY', 'PRIORITY', 'SEVERITY'],
  { default: undefined },
)

export const PatchSetSchema = t.UnionEnum(['OS', 'APPLICATION'], { default: undefined })

export const DescribePatchPropertiesRequestSchema = t.Object(
  {
    OperatingSystem: t.Intersect([OperatingSystemSchema, t.Unknown()]),
    Property: t.Intersect([PatchPropertySchema, t.Unknown()]),
    PatchSet: t.Optional(t.Intersect([PatchSetSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribePatchPropertiesRequest' },
)

export const SessionIdSchema = t.String({ minLength: 1, maxLength: 96 })

export const SessionTargetSchema = t.String({ minLength: 1, maxLength: 400 })

export const SessionStatusSchema = t.UnionEnum(
  ['Connected', 'Connecting', 'Disconnected', 'Terminated', 'Terminating', 'Failed'],
  { default: undefined },
)

export const SessionOwnerSchema = t.String({ minLength: 1, maxLength: 256 })

export const SessionReasonSchema = t.String({ pattern: '^.{1,256}$', minLength: 1, maxLength: 256 })

export const SessionDetailsSchema = t.String({ minLength: 1, maxLength: 1024 })

export const SessionManagerS3OutputUrlSchema = t.String({ minLength: 1, maxLength: 2083 })

export const SessionManagerCloudWatchOutputUrlSchema = t.String({ minLength: 1, maxLength: 2083 })

export const SessionManagerOutputUrlSchema = t.Object(
  {
    S3OutputUrl: t.Optional(t.Intersect([SessionManagerS3OutputUrlSchema, t.Unknown()])),
    CloudWatchOutputUrl: t.Optional(
      t.Intersect([SessionManagerCloudWatchOutputUrlSchema, t.Unknown()]),
    ),
  },
  { description: 'Reserved for future use.' },
)

export const MaxSessionDurationSchema = t.String({
  pattern: '^([1-9]|[1-9][0-9]|[1-9][0-9][0-9]|1[0-4][0-3][0-9]|1440)$',
  minLength: 1,
  maxLength: 4,
})

export const SessionSchema = t.Object(
  {
    SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([SessionTargetSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SessionStatusSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    DocumentName: t.Optional(t.Intersect([DocumentNameSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([SessionOwnerSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([SessionReasonSchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([SessionDetailsSchema, t.Unknown()])),
    OutputUrl: t.Optional(t.Intersect([SessionManagerOutputUrlSchema, t.Unknown()])),
    MaxSessionDuration: t.Optional(t.Intersect([MaxSessionDurationSchema, t.Unknown()])),
  },
  { description: 'Information about a Session Manager connection to a managed node.' },
)

export const SessionListSchema = t.Array(SessionSchema)

export const DescribeSessionsResponseSchema = t.Object({
  Sessions: t.Optional(t.Intersect([SessionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SessionStateSchema = t.UnionEnum(['Active', 'History'], { default: undefined })

export const SessionMaxResultsSchema = t.Integer({ minimum: 1, maximum: 200 })

export const SessionFilterKeySchema = t.UnionEnum(
  ['InvokedAfter', 'InvokedBefore', 'Target', 'Owner', 'Status', 'SessionId'],
  { default: undefined },
)

export const SessionFilterValueSchema = t.String({ minLength: 1, maxLength: 400 })

export const SessionFilterSchema = t.Object(
  {
    key: t.Intersect([SessionFilterKeySchema, t.Unknown()]),
    value: t.Intersect([SessionFilterValueSchema, t.Unknown()]),
  },
  { description: 'Describes a filter for Session Manager information.' },
)

export const SessionFilterListSchema = t.Array(SessionFilterSchema, { minItems: 1, maxItems: 6 })

export const DescribeSessionsRequestSchema = t.Object(
  {
    State: t.Intersect([SessionStateSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([SessionMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([SessionFilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeSessionsRequest' },
)

export const DisassociateOpsItemRelatedItemResponseSchema = t.Object({})

export const DisassociateOpsItemRelatedItemRequestSchema = t.Object(
  {
    OpsItemId: t.Intersect([OpsItemIdSchema, t.Unknown()]),
    AssociationId: t.Intersect([OpsItemRelatedItemAssociationIdSchema, t.Unknown()]),
  },
  { title: 'DisassociateOpsItemRelatedItemRequest' },
)

export const OpsItemRelatedItemAssociationNotFoundExceptionSchema = t.Unknown()

export const ProgressCountersSchema = t.Object(
  {
    TotalSteps: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SuccessSteps: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FailedSteps: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CancelledSteps: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TimedOutSteps: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'An aggregate of step execution statuses displayed in the Amazon Web Services Systems Manager console for a multi-Region and multi-account Automation execution.',
  },
)

export const AutomationExecutionSchema = t.Object(
  {
    AutomationExecutionId: t.Optional(t.Intersect([AutomationExecutionIdSchema, t.Unknown()])),
    DocumentName: t.Optional(t.Intersect([DocumentNameSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    ExecutionStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ExecutionEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    AutomationExecutionStatus: t.Optional(
      t.Intersect([AutomationExecutionStatusSchema, t.Unknown()]),
    ),
    StepExecutions: t.Optional(t.Intersect([StepExecutionListSchema, t.Unknown()])),
    StepExecutionsTruncated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
    FailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([ExecutionModeSchema, t.Unknown()])),
    ParentAutomationExecutionId: t.Optional(
      t.Intersect([AutomationExecutionIdSchema, t.Unknown()]),
    ),
    ExecutedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrentStepName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CurrentAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetParameterName: t.Optional(t.Intersect([AutomationParameterKeySchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    TargetMaps: t.Optional(t.Intersect([TargetMapsSchema, t.Unknown()])),
    ResolvedTargets: t.Optional(t.Intersect([ResolvedTargetsSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetLocations: t.Optional(t.Intersect([TargetLocationsSchema, t.Unknown()])),
    ProgressCounters: t.Optional(t.Intersect([ProgressCountersSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
    TriggeredAlarms: t.Optional(t.Intersect([AlarmStateInformationListSchema, t.Unknown()])),
    AutomationSubtype: t.Optional(t.Intersect([AutomationSubtypeSchema, t.Unknown()])),
    ScheduledTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Runbooks: t.Optional(t.Intersect([RunbooksSchema, t.Unknown()])),
    OpsItemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ChangeRequestName: t.Optional(t.Intersect([ChangeRequestNameSchema, t.Unknown()])),
  },
  {
    description:
      'Detailed information about the current state of an individual Automation execution.',
  },
)

export const GetAutomationExecutionResultSchema = t.Object({
  AutomationExecution: t.Optional(t.Intersect([AutomationExecutionSchema, t.Unknown()])),
})

export const GetAutomationExecutionRequestSchema = t.Object(
  { AutomationExecutionId: t.Intersect([AutomationExecutionIdSchema, t.Unknown()]) },
  { title: 'GetAutomationExecutionRequest' },
)

export const CalendarStateSchema = t.UnionEnum(['OPEN', 'CLOSED'], { default: undefined })

export const ISO8601StringSchema = t.String()

export const GetCalendarStateResponseSchema = t.Object({
  State: t.Optional(t.Intersect([CalendarStateSchema, t.Unknown()])),
  AtTime: t.Optional(t.Intersect([ISO8601StringSchema, t.Unknown()])),
  NextTransitionTime: t.Optional(t.Intersect([ISO8601StringSchema, t.Unknown()])),
})

export const GetCalendarStateRequestSchema = t.Object(
  {
    CalendarNames: t.Intersect([CalendarNameOrARNListSchema, t.Unknown()]),
    AtTime: t.Optional(t.Intersect([ISO8601StringSchema, t.Unknown()])),
  },
  { title: 'GetCalendarStateRequest' },
)

export const InvalidDocumentTypeSchema = t.Unknown()

export const UnsupportedCalendarExceptionSchema = t.Unknown()

export const CommentSchema = t.String({ maxLength: 100 })

export const CommandPluginNameSchema = t.String({ minLength: 4 })

export const ResponseCodeSchema = t.Integer({ maximum: 9007199254740991 })

export const StringDateTimeSchema = t.String({
  pattern:
    '^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24\\:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$',
})

export const CommandInvocationStatusSchema = t.UnionEnum(
  ['Pending', 'InProgress', 'Delayed', 'Success', 'Cancelled', 'TimedOut', 'Failed', 'Cancelling'],
  { default: undefined },
)

export const StatusDetailsSchema = t.String({ minLength: 0, maxLength: 100 })

export const StandardOutputContentSchema = t.String({ maxLength: 24000 })

export const StandardErrorContentSchema = t.String({ maxLength: 8000 })

export const CloudWatchLogGroupNameSchema = t.String({ minLength: 1, maxLength: 512 })

export const CloudWatchOutputEnabledSchema = t.Boolean()

export const CloudWatchOutputConfigSchema = t.Object(
  {
    CloudWatchLogGroupName: t.Optional(t.Intersect([CloudWatchLogGroupNameSchema, t.Unknown()])),
    CloudWatchOutputEnabled: t.Optional(t.Intersect([CloudWatchOutputEnabledSchema, t.Unknown()])),
  },
  { description: 'Configuration options for sending command output to Amazon CloudWatch Logs.' },
)

export const GetCommandInvocationResultSchema = t.Object({
  CommandId: t.Optional(t.Intersect([CommandIdSchema, t.Unknown()])),
  InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
  Comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
  DocumentName: t.Optional(t.Intersect([DocumentNameSchema, t.Unknown()])),
  DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
  PluginName: t.Optional(t.Intersect([CommandPluginNameSchema, t.Unknown()])),
  ResponseCode: t.Optional(t.Intersect([ResponseCodeSchema, t.Unknown()])),
  ExecutionStartDateTime: t.Optional(t.Intersect([StringDateTimeSchema, t.Unknown()])),
  ExecutionElapsedTime: t.Optional(t.Intersect([StringDateTimeSchema, t.Unknown()])),
  ExecutionEndDateTime: t.Optional(t.Intersect([StringDateTimeSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([CommandInvocationStatusSchema, t.Unknown()])),
  StatusDetails: t.Optional(t.Intersect([StatusDetailsSchema, t.Unknown()])),
  StandardOutputContent: t.Optional(t.Intersect([StandardOutputContentSchema, t.Unknown()])),
  StandardOutputUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  StandardErrorContent: t.Optional(t.Intersect([StandardErrorContentSchema, t.Unknown()])),
  StandardErrorUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  CloudWatchOutputConfig: t.Optional(t.Intersect([CloudWatchOutputConfigSchema, t.Unknown()])),
})

export const GetCommandInvocationRequestSchema = t.Object(
  {
    CommandId: t.Intersect([CommandIdSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    PluginName: t.Optional(t.Intersect([CommandPluginNameSchema, t.Unknown()])),
  },
  { title: 'GetCommandInvocationRequest' },
)

export const InvalidPluginNameSchema = t.Unknown()

export const InvocationDoesNotExistSchema = t.Unknown()

export const ConnectionStatusSchema = t.UnionEnum(['Connected', 'NotConnected'], {
  default: undefined,
})

export const GetConnectionStatusResponseSchema = t.Object({
  Target: t.Optional(t.Intersect([SessionTargetSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ConnectionStatusSchema, t.Unknown()])),
})

export const GetConnectionStatusRequestSchema = t.Object(
  { Target: t.Intersect([SessionTargetSchema, t.Unknown()]) },
  { title: 'GetConnectionStatusRequest' },
)

export const GetDefaultPatchBaselineResultSchema = t.Object({
  BaselineId: t.Optional(t.Intersect([BaselineIdSchema, t.Unknown()])),
  OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
})

export const GetDefaultPatchBaselineRequestSchema = t.Object(
  { OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])) },
  { title: 'GetDefaultPatchBaselineRequest' },
)

export const SnapshotDownloadUrlSchema = t.String()

export const ProductSchema = t.String()

export const GetDeployablePatchSnapshotForInstanceResultSchema = t.Object({
  InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
  SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
  SnapshotDownloadUrl: t.Optional(t.Intersect([SnapshotDownloadUrlSchema, t.Unknown()])),
  Product: t.Optional(t.Intersect([ProductSchema, t.Unknown()])),
})

export const BaselineOverrideSchema = t.Object(
  {
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    GlobalFilters: t.Optional(PatchFilterGroupSchema),
    ApprovalRules: t.Optional(PatchRuleGroupSchema),
    ApprovedPatches: t.Optional(t.Intersect([PatchIdListSchema, t.Unknown()])),
    ApprovedPatchesComplianceLevel: t.Optional(
      t.Intersect([PatchComplianceLevelSchema, t.Unknown()]),
    ),
    RejectedPatches: t.Optional(t.Intersect([PatchIdListSchema, t.Unknown()])),
    RejectedPatchesAction: t.Optional(t.Intersect([PatchActionSchema, t.Unknown()])),
    ApprovedPatchesEnableNonSecurity: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([PatchSourceListSchema, t.Unknown()])),
  },
  { description: 'Defines the basic information about a patch baseline override.' },
)

export const GetDeployablePatchSnapshotForInstanceRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
    BaselineOverride: t.Optional(t.Intersect([BaselineOverrideSchema, t.Unknown()])),
  },
  { title: 'GetDeployablePatchSnapshotForInstanceRequest' },
)

export const UnsupportedFeatureRequiredExceptionSchema = t.Unknown()

export const ContentLengthSchema = t.Integer({ maximum: 9007199254740991 })

export const AttachmentHashSchema = t.String({ maxLength: 256 })

export const AttachmentHashTypeSchema = t.Literal('Sha256')

export const AttachmentUrlSchema = t.String()

export const AttachmentContentSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([AttachmentNameSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([ContentLengthSchema, t.Unknown()])),
    Hash: t.Optional(t.Intersect([AttachmentHashSchema, t.Unknown()])),
    HashType: t.Optional(t.Intersect([AttachmentHashTypeSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([AttachmentUrlSchema, t.Unknown()])),
  },
  { description: 'A structure that includes attributes that describe a document attachment.' },
)

export const AttachmentContentListSchema = t.Array(AttachmentContentSchema)

export const GetDocumentResultSchema = t.Object({
  Name: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([DocumentDisplayNameSchema, t.Unknown()])),
  VersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
  DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([DocumentStatusSchema, t.Unknown()])),
  StatusInformation: t.Optional(t.Intersect([DocumentStatusInformationSchema, t.Unknown()])),
  Content: t.Optional(t.Intersect([DocumentContentSchema, t.Unknown()])),
  DocumentType: t.Optional(t.Intersect([DocumentTypeSchema, t.Unknown()])),
  DocumentFormat: t.Optional(t.Intersect([DocumentFormatSchema, t.Unknown()])),
  Requires: t.Optional(t.Intersect([DocumentRequiresListSchema, t.Unknown()])),
  AttachmentsContent: t.Optional(t.Intersect([AttachmentContentListSchema, t.Unknown()])),
  ReviewStatus: t.Optional(t.Intersect([ReviewStatusSchema, t.Unknown()])),
})

export const GetDocumentRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentARNSchema, t.Unknown()]),
    VersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    DocumentFormat: t.Optional(t.Intersect([DocumentFormatSchema, t.Unknown()])),
  },
  { title: 'GetDocumentRequest' },
)

export const InventoryResultEntityIdSchema = t.String()

export const InventoryItemCaptureTimeSchema = t.String({
  pattern:
    '^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$',
})

export const InventoryItemContentHashSchema = t.String({ maxLength: 256 })

export const InventoryItemEntrySchema = t.Record(t.String(), AttributeValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const InventoryItemEntryListSchema = t.Array(InventoryItemEntrySchema, {
  minItems: 0,
  maxItems: 10000,
})

export const InventoryResultItemSchema = t.Object(
  {
    TypeName: t.Intersect([InventoryItemTypeNameSchema, t.Unknown()]),
    SchemaVersion: t.Intersect([InventoryItemSchemaVersionSchema, t.Unknown()]),
    CaptureTime: t.Optional(t.Intersect([InventoryItemCaptureTimeSchema, t.Unknown()])),
    ContentHash: t.Optional(t.Intersect([InventoryItemContentHashSchema, t.Unknown()])),
    Content: t.Intersect([InventoryItemEntryListSchema, t.Unknown()]),
  },
  { description: 'The inventory result item.' },
)

export const InventoryResultItemMapSchema = t.Record(t.String(), InventoryResultItemSchema)

export const InventoryResultEntitySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([InventoryResultEntityIdSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([InventoryResultItemMapSchema, t.Unknown()])),
  },
  { description: 'Inventory query results.' },
)

export const InventoryResultEntityListSchema = t.Array(InventoryResultEntitySchema)

export const GetInventoryResultSchema = t.Object({
  Entities: t.Optional(t.Intersect([InventoryResultEntityListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InventoryFilterKeySchema = t.String({ minLength: 1, maxLength: 200 })

export const InventoryFilterValueSchema = t.String()

export const InventoryFilterValueListSchema = t.Array(InventoryFilterValueSchema, {
  minItems: 1,
  maxItems: 40,
})

export const InventoryQueryOperatorTypeSchema = t.UnionEnum(
  ['Equal', 'NotEqual', 'BeginWith', 'LessThan', 'GreaterThan', 'Exists'],
  { default: undefined },
)

export const InventoryFilterSchema = t.Object(
  {
    Key: t.Intersect([InventoryFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([InventoryFilterValueListSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([InventoryQueryOperatorTypeSchema, t.Unknown()])),
  },
  { description: 'One or more filters. Use a filter to return a more specific list of results.' },
)

export const InventoryFilterListSchema = t.Array(InventoryFilterSchema, {
  minItems: 1,
  maxItems: 5,
})

export const InventoryAggregatorExpressionSchema = t.String({ minLength: 1, maxLength: 1000 })

export const InventoryGroupNameSchema = t.String({ minLength: 1, maxLength: 200 })

export const InventoryGroupSchema = t.Object(
  {
    Name: t.Intersect([InventoryGroupNameSchema, t.Unknown()]),
    Filters: t.Intersect([InventoryFilterListSchema, t.Unknown()]),
  },
  {
    description:
      "A user-defined set of one or more filters on which to aggregate inventory data. Groups return a count of resources that match and don't match the specified criteria.",
  },
)

export const InventoryGroupListSchema = t.Array(InventoryGroupSchema, { minItems: 1, maxItems: 15 })

export const InventoryAggregatorSchema = t.Recursive((Self) =>
  t.Object(
    {
      Expression: t.Optional(t.Intersect([InventoryAggregatorExpressionSchema, t.Unknown()])),
      Aggregators: t.Optional(
        t.Intersect([t.Array(Self, { minItems: 1, maxItems: 10 }), t.Unknown()]),
      ),
      Groups: t.Optional(t.Intersect([InventoryGroupListSchema, t.Unknown()])),
    },
    { description: 'Specifies the inventory type and attribute for the aggregation execution.' },
  ),
)

export const InventoryAggregatorListSchema = t.Array(InventoryAggregatorSchema, {
  minItems: 1,
  maxItems: 10,
})

export const ResultAttributeSchema = t.Object(
  { TypeName: t.Intersect([InventoryItemTypeNameSchema, t.Unknown()]) },
  { description: 'The inventory item result attribute.' },
)

export const ResultAttributeListSchema = t.Array(ResultAttributeSchema, {
  minItems: 1,
  maxItems: 1,
})

export const GetInventoryRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([InventoryFilterListSchema, t.Unknown()])),
    Aggregators: t.Optional(t.Intersect([InventoryAggregatorListSchema, t.Unknown()])),
    ResultAttributes: t.Optional(t.Intersect([ResultAttributeListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetInventoryRequest' },
)

export const InvalidInventoryGroupExceptionSchema = t.Unknown()

export const InvalidAggregatorExceptionSchema = t.Unknown()

export const InvalidResultAttributeExceptionSchema = t.Unknown()

export const InventoryItemAttributeNameSchema = t.String()

export const InventoryAttributeDataTypeSchema = t.UnionEnum(['string', 'number'], {
  default: undefined,
})

export const InventoryItemAttributeSchema = t.Object(
  {
    Name: t.Intersect([InventoryItemAttributeNameSchema, t.Unknown()]),
    DataType: t.Intersect([InventoryAttributeDataTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Attributes are the entries within the inventory item content. It contains name and value.',
  },
)

export const InventoryItemAttributeListSchema = t.Array(InventoryItemAttributeSchema, {
  minItems: 1,
  maxItems: 50,
})

export const InventoryTypeDisplayNameSchema = t.String()

export const InventoryItemSchemaSchema = t.Object(
  {
    TypeName: t.Intersect([InventoryItemTypeNameSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([InventoryItemSchemaVersionSchema, t.Unknown()])),
    Attributes: t.Intersect([InventoryItemAttributeListSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([InventoryTypeDisplayNameSchema, t.Unknown()])),
  },
  {
    description:
      'The inventory item schema definition. Users can use this to compose inventory query filters.',
  },
)

export const InventoryItemSchemaResultListSchema = t.Array(InventoryItemSchemaSchema)

export const GetInventorySchemaResultSchema = t.Object({
  Schemas: t.Optional(t.Intersect([InventoryItemSchemaResultListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InventoryItemTypeNameFilterSchema = t.String({ minLength: 0, maxLength: 100 })

export const GetInventorySchemaMaxResultsSchema = t.Integer({ minimum: 50, maximum: 200 })

export const AggregatorSchemaOnlySchema = t.Boolean()

export const IsSubTypeSchemaSchema = t.Boolean()

export const GetInventorySchemaRequestSchema = t.Object(
  {
    TypeName: t.Optional(t.Intersect([InventoryItemTypeNameFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([GetInventorySchemaMaxResultsSchema, t.Unknown()])),
    Aggregator: t.Optional(t.Intersect([AggregatorSchemaOnlySchema, t.Unknown()])),
    SubType: t.Optional(t.Intersect([IsSubTypeSchemaSchema, t.Unknown()])),
  },
  { title: 'GetInventorySchemaRequest' },
)

export const GetMaintenanceWindowResultSchema = t.Object({
  WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
  StartDate: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
  EndDate: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
  Schedule: t.Optional(t.Intersect([MaintenanceWindowScheduleSchema, t.Unknown()])),
  ScheduleTimezone: t.Optional(t.Intersect([MaintenanceWindowTimezoneSchema, t.Unknown()])),
  ScheduleOffset: t.Optional(t.Intersect([MaintenanceWindowOffsetSchema, t.Unknown()])),
  NextExecutionTime: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
  Duration: t.Optional(t.Intersect([MaintenanceWindowDurationHoursSchema, t.Unknown()])),
  Cutoff: t.Optional(t.Intersect([MaintenanceWindowCutoffSchema, t.Unknown()])),
  AllowUnassociatedTargets: t.Optional(
    t.Intersect([MaintenanceWindowAllowUnassociatedTargetsSchema, t.Unknown()]),
  ),
  Enabled: t.Optional(t.Intersect([MaintenanceWindowEnabledSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  ModifiedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const GetMaintenanceWindowRequestSchema = t.Object(
  { WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]) },
  { title: 'GetMaintenanceWindowRequest' },
)

export const MaintenanceWindowExecutionTaskIdListSchema = t.Array(
  MaintenanceWindowExecutionTaskIdSchema,
)

export const GetMaintenanceWindowExecutionResultSchema = t.Object({
  WindowExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()])),
  TaskIds: t.Optional(t.Intersect([MaintenanceWindowExecutionTaskIdListSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([MaintenanceWindowExecutionStatusSchema, t.Unknown()])),
  StatusDetails: t.Optional(
    t.Intersect([MaintenanceWindowExecutionStatusDetailsSchema, t.Unknown()]),
  ),
  StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const GetMaintenanceWindowExecutionRequestSchema = t.Object(
  { WindowExecutionId: t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()]) },
  { title: 'GetMaintenanceWindowExecutionRequest' },
)

export const MaintenanceWindowTaskParametersListSchema = t.Array(
  MaintenanceWindowTaskParametersSchema,
)

export const GetMaintenanceWindowExecutionTaskResultSchema = t.Object({
  WindowExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()])),
  TaskExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionTaskIdSchema, t.Unknown()])),
  TaskArn: t.Optional(t.Intersect([MaintenanceWindowTaskArnSchema, t.Unknown()])),
  ServiceRole: t.Optional(t.Intersect([ServiceRoleSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([MaintenanceWindowTaskTypeSchema, t.Unknown()])),
  TaskParameters: t.Optional(t.Intersect([MaintenanceWindowTaskParametersListSchema, t.Unknown()])),
  Priority: t.Optional(t.Intersect([MaintenanceWindowTaskPrioritySchema, t.Unknown()])),
  MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
  MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([MaintenanceWindowExecutionStatusSchema, t.Unknown()])),
  StatusDetails: t.Optional(
    t.Intersect([MaintenanceWindowExecutionStatusDetailsSchema, t.Unknown()]),
  ),
  StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
  TriggeredAlarms: t.Optional(t.Intersect([AlarmStateInformationListSchema, t.Unknown()])),
})

export const GetMaintenanceWindowExecutionTaskRequestSchema = t.Object(
  {
    WindowExecutionId: t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()]),
    TaskId: t.Intersect([MaintenanceWindowExecutionTaskIdSchema, t.Unknown()]),
  },
  { title: 'GetMaintenanceWindowExecutionTaskRequest' },
)

export const GetMaintenanceWindowExecutionTaskInvocationResultSchema = t.Object({
  WindowExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()])),
  TaskExecutionId: t.Optional(t.Intersect([MaintenanceWindowExecutionTaskIdSchema, t.Unknown()])),
  InvocationId: t.Optional(
    t.Intersect([MaintenanceWindowExecutionTaskInvocationIdSchema, t.Unknown()]),
  ),
  ExecutionId: t.Optional(
    t.Intersect([MaintenanceWindowExecutionTaskExecutionIdSchema, t.Unknown()]),
  ),
  TaskType: t.Optional(t.Intersect([MaintenanceWindowTaskTypeSchema, t.Unknown()])),
  Parameters: t.Optional(
    t.Intersect([MaintenanceWindowExecutionTaskInvocationParametersSchema, t.Unknown()]),
  ),
  Status: t.Optional(t.Intersect([MaintenanceWindowExecutionStatusSchema, t.Unknown()])),
  StatusDetails: t.Optional(
    t.Intersect([MaintenanceWindowExecutionStatusDetailsSchema, t.Unknown()]),
  ),
  StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  OwnerInformation: t.Optional(t.Intersect([OwnerInformationSchema, t.Unknown()])),
  WindowTargetId: t.Optional(t.Intersect([MaintenanceWindowTaskTargetIdSchema, t.Unknown()])),
})

export const GetMaintenanceWindowExecutionTaskInvocationRequestSchema = t.Object(
  {
    WindowExecutionId: t.Intersect([MaintenanceWindowExecutionIdSchema, t.Unknown()]),
    TaskId: t.Intersect([MaintenanceWindowExecutionTaskIdSchema, t.Unknown()]),
    InvocationId: t.Intersect([MaintenanceWindowExecutionTaskInvocationIdSchema, t.Unknown()]),
  },
  { title: 'GetMaintenanceWindowExecutionTaskInvocationRequest' },
)

export const NotificationArnSchema = t.String()

export const NotificationEventSchema = t.UnionEnum(
  ['All', 'InProgress', 'Success', 'TimedOut', 'Cancelled', 'Failed'],
  { default: undefined },
)

export const NotificationEventListSchema = t.Array(NotificationEventSchema)

export const NotificationTypeSchema = t.UnionEnum(['Command', 'Invocation'], { default: undefined })

export const NotificationConfigSchema = t.Object(
  {
    NotificationArn: t.Optional(t.Intersect([NotificationArnSchema, t.Unknown()])),
    NotificationEvents: t.Optional(t.Intersect([NotificationEventListSchema, t.Unknown()])),
    NotificationType: t.Optional(t.Intersect([NotificationTypeSchema, t.Unknown()])),
  },
  { description: 'Configurations for sending notifications.' },
)

export const TimeoutSecondsSchema = t.Integer({ minimum: 30, maximum: 2592000 })

export const MaintenanceWindowRunCommandParametersSchema = t.Object(
  {
    Comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
    CloudWatchOutputConfig: t.Optional(CloudWatchOutputConfigSchema),
    DocumentHash: t.Optional(t.Intersect([DocumentHashSchema, t.Unknown()])),
    DocumentHashType: t.Optional(t.Intersect([DocumentHashTypeSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    NotificationConfig: t.Optional(t.Intersect([NotificationConfigSchema, t.Unknown()])),
    OutputS3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    OutputS3KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    ServiceRoleArn: t.Optional(t.Intersect([ServiceRoleSchema, t.Unknown()])),
    TimeoutSeconds: t.Optional(t.Intersect([TimeoutSecondsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The parameters for a <code>RUN_COMMAND</code> task type.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For <code>RUN_COMMAND</code> tasks, Systems Manager uses specified values for <code>TaskParameters</code> and <code>LoggingInfo</code> only if no values are specified for <code>TaskInvocationParameters</code>. </p> </note>',
  },
)

export const MaintenanceWindowAutomationParametersSchema = t.Object(
  {
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
  },
  { description: 'The parameters for an <code>AUTOMATION</code> task type.' },
)

export const MaintenanceWindowStepFunctionsInputSchema = t.String({ maxLength: 4096 })

export const MaintenanceWindowStepFunctionsNameSchema = t.String({ minLength: 1, maxLength: 80 })

export const MaintenanceWindowStepFunctionsParametersSchema = t.Object(
  {
    Input: t.Optional(t.Intersect([MaintenanceWindowStepFunctionsInputSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MaintenanceWindowStepFunctionsNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The parameters for a <code>STEP_FUNCTIONS</code> task.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For Step Functions tasks, Systems Manager ignores any values specified for <code>TaskParameters</code> and <code>LoggingInfo</code>.</p> </note>',
  },
)

export const MaintenanceWindowLambdaClientContextSchema = t.String({
  minLength: 1,
  maxLength: 8000,
})

export const MaintenanceWindowLambdaQualifierSchema = t.String({ minLength: 1, maxLength: 128 })

export const MaintenanceWindowLambdaPayloadSchema = t.String({ maxLength: 4096 })

export const MaintenanceWindowLambdaParametersSchema = t.Object(
  {
    ClientContext: t.Optional(
      t.Intersect([MaintenanceWindowLambdaClientContextSchema, t.Unknown()]),
    ),
    Qualifier: t.Optional(t.Intersect([MaintenanceWindowLambdaQualifierSchema, t.Unknown()])),
    Payload: t.Optional(t.Intersect([MaintenanceWindowLambdaPayloadSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The parameters for a <code>LAMBDA</code> task type.</p> <p>For information about specifying and updating task parameters, see <a>RegisterTaskWithMaintenanceWindow</a> and <a>UpdateMaintenanceWindowTask</a>.</p> <note> <p> <code>LoggingInfo</code> has been deprecated. To specify an Amazon Simple Storage Service (Amazon S3) bucket to contain logs, instead use the <code>OutputS3BucketName</code> and <code>OutputS3KeyPrefix</code> options in the <code>TaskInvocationParameters</code> structure. For information about how Amazon Web Services Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p> <code>TaskParameters</code> has been deprecated. To specify parameters to pass to a task when it runs, instead use the <code>Parameters</code> option in the <code>TaskInvocationParameters</code> structure. For information about how Systems Manager handles these options for the supported maintenance window task types, see <a>MaintenanceWindowTaskInvocationParameters</a>.</p> <p>For Lambda tasks, Systems Manager ignores any values specified for TaskParameters and LoggingInfo.</p> </note>',
  },
)

export const MaintenanceWindowTaskInvocationParametersSchema = t.Object(
  {
    RunCommand: t.Optional(t.Intersect([MaintenanceWindowRunCommandParametersSchema, t.Unknown()])),
    Automation: t.Optional(t.Intersect([MaintenanceWindowAutomationParametersSchema, t.Unknown()])),
    StepFunctions: t.Optional(
      t.Intersect([MaintenanceWindowStepFunctionsParametersSchema, t.Unknown()]),
    ),
    Lambda: t.Optional(t.Intersect([MaintenanceWindowLambdaParametersSchema, t.Unknown()])),
  },
  { description: 'The parameters for task execution.' },
)

export const GetMaintenanceWindowTaskResultSchema = t.Object({
  WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
  WindowTaskId: t.Optional(t.Intersect([MaintenanceWindowTaskIdSchema, t.Unknown()])),
  Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
  TaskArn: t.Optional(t.Intersect([MaintenanceWindowTaskArnSchema, t.Unknown()])),
  ServiceRoleArn: t.Optional(t.Intersect([ServiceRoleSchema, t.Unknown()])),
  TaskType: t.Optional(t.Intersect([MaintenanceWindowTaskTypeSchema, t.Unknown()])),
  TaskParameters: t.Optional(t.Intersect([MaintenanceWindowTaskParametersSchema, t.Unknown()])),
  TaskInvocationParameters: t.Optional(
    t.Intersect([MaintenanceWindowTaskInvocationParametersSchema, t.Unknown()]),
  ),
  Priority: t.Optional(t.Intersect([MaintenanceWindowTaskPrioritySchema, t.Unknown()])),
  MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
  MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
  LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
  CutoffBehavior: t.Optional(t.Intersect([MaintenanceWindowTaskCutoffBehaviorSchema, t.Unknown()])),
  AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
})

export const GetMaintenanceWindowTaskRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    WindowTaskId: t.Intersect([MaintenanceWindowTaskIdSchema, t.Unknown()]),
  },
  { title: 'GetMaintenanceWindowTaskRequest' },
)

export const OpsItemSchema = t.Object(
  {
    CreatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OpsItemType: t.Optional(t.Intersect([OpsItemTypeSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([OpsItemDescriptionSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Notifications: t.Optional(t.Intersect([OpsItemNotificationsSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([OpsItemPrioritySchema, t.Unknown()])),
    RelatedOpsItems: t.Optional(t.Intersect([RelatedOpsItemsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OpsItemStatusSchema, t.Unknown()])),
    OpsItemId: t.Optional(t.Intersect([OpsItemIdSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([OpsItemTitleSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([OpsItemSourceSchema, t.Unknown()])),
    OperationalData: t.Optional(t.Intersect([OpsItemOperationalDataSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([OpsItemCategorySchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([OpsItemSeveritySchema, t.Unknown()])),
    ActualStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ActualEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    PlannedStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    PlannedEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    OpsItemArn: t.Optional(t.Intersect([OpsItemArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational work items (OpsItems) impacting the performance and health of their Amazon Web Services resources. OpsCenter is integrated with Amazon EventBridge and Amazon CloudWatch. This means you can configure these services to automatically create an OpsItem in OpsCenter when a CloudWatch alarm enters the ALARM state or when EventBridge processes an event from any Amazon Web Services service that publishes events. Configuring Amazon CloudWatch alarms and EventBridge events to automatically create OpsItems allows you to quickly diagnose and remediate issues with Amazon Web Services resources from a single console.</p> <p>To help you diagnose issues, each OpsItem includes contextually relevant information such as the name and ID of the Amazon Web Services resource that generated the OpsItem, alarm or event details, alarm history, and an alarm timeline graph. For the Amazon Web Services resource, OpsCenter aggregates information from Config, CloudTrail logs, and EventBridge, so you don\'t have to navigate across multiple console pages during your investigation. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
  },
)

export const GetOpsItemResponseSchema = t.Object({
  OpsItem: t.Optional(t.Intersect([OpsItemSchema, t.Unknown()])),
})

export const GetOpsItemRequestSchema = t.Object(
  {
    OpsItemId: t.Intersect([OpsItemIdSchema, t.Unknown()]),
    OpsItemArn: t.Optional(t.Intersect([OpsItemArnSchema, t.Unknown()])),
  },
  { title: 'GetOpsItemRequest' },
)

export const GetOpsMetadataResultSchema = t.Object({
  ResourceId: t.Optional(t.Intersect([OpsMetadataResourceIdSchema, t.Unknown()])),
  Metadata: t.Optional(t.Intersect([MetadataMapSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetOpsMetadataMaxResultsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const GetOpsMetadataRequestSchema = t.Object(
  {
    OpsMetadataArn: t.Intersect([OpsMetadataArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([GetOpsMetadataMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetOpsMetadataRequest' },
)

export const OpsEntityIdSchema = t.String()

export const OpsEntityItemCaptureTimeSchema = t.String({
  pattern:
    '^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$',
})

export const OpsEntityItemEntrySchema = t.Record(t.String(), AttributeValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const OpsEntityItemEntryListSchema = t.Array(OpsEntityItemEntrySchema, {
  minItems: 0,
  maxItems: 10000,
})

export const OpsEntityItemSchema = t.Object(
  {
    CaptureTime: t.Optional(t.Intersect([OpsEntityItemCaptureTimeSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([OpsEntityItemEntryListSchema, t.Unknown()])),
  },
  { description: 'The OpsData summary.' },
)

export const OpsEntityItemMapSchema = t.Record(t.String(), OpsEntityItemSchema)

export const OpsEntitySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([OpsEntityIdSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([OpsEntityItemMapSchema, t.Unknown()])),
  },
  { description: 'The result of the query.' },
)

export const OpsEntityListSchema = t.Array(OpsEntitySchema)

export const GetOpsSummaryResultSchema = t.Object({
  Entities: t.Optional(t.Intersect([OpsEntityListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const OpsFilterKeySchema = t.String({ minLength: 1, maxLength: 200 })

export const OpsFilterValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const OpsFilterValueListSchema = t.Array(OpsFilterValueSchema, { minItems: 1, maxItems: 40 })

export const OpsFilterOperatorTypeSchema = t.UnionEnum(
  ['Equal', 'NotEqual', 'BeginWith', 'LessThan', 'GreaterThan', 'Exists'],
  { default: undefined },
)

export const OpsFilterSchema = t.Object(
  {
    Key: t.Intersect([OpsFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([OpsFilterValueListSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([OpsFilterOperatorTypeSchema, t.Unknown()])),
  },
  { description: 'A filter for viewing OpsData summaries.' },
)

export const OpsFilterListSchema = t.Array(OpsFilterSchema, { minItems: 1, maxItems: 5 })

export const OpsAggregatorTypeSchema = t.String({
  pattern: '^(range|count|sum)',
  minLength: 1,
  maxLength: 20,
})

export const OpsDataTypeNameSchema = t.String({
  pattern: '^(AWS|Custom):.*$',
  minLength: 1,
  maxLength: 100,
})

export const OpsDataAttributeNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const OpsAggregatorValueSchema = t.String({ minLength: 0, maxLength: 2048 })

export const OpsAggregatorValueMapSchema = t.Record(t.String(), OpsAggregatorValueSchema, {
  minProperties: 0,
  maxProperties: 5,
})

export const OpsAggregatorSchema = t.Recursive((Self) =>
  t.Object(
    {
      AggregatorType: t.Optional(t.Intersect([OpsAggregatorTypeSchema, t.Unknown()])),
      TypeName: t.Optional(t.Intersect([OpsDataTypeNameSchema, t.Unknown()])),
      AttributeName: t.Optional(t.Intersect([OpsDataAttributeNameSchema, t.Unknown()])),
      Values: t.Optional(t.Intersect([OpsAggregatorValueMapSchema, t.Unknown()])),
      Filters: t.Optional(t.Intersect([OpsFilterListSchema, t.Unknown()])),
      Aggregators: t.Optional(
        t.Intersect([t.Array(Self, { minItems: 1, maxItems: 12 }), t.Unknown()]),
      ),
    },
    {
      description:
        'One or more aggregators for viewing counts of OpsData using different dimensions such as <code>Source</code>, <code>CreatedTime</code>, or <code>Source and CreatedTime</code>, to name a few.',
    },
  ),
)

export const OpsAggregatorListSchema = t.Array(OpsAggregatorSchema, { minItems: 1, maxItems: 12 })

export const OpsResultAttributeSchema = t.Object(
  { TypeName: t.Intersect([OpsDataTypeNameSchema, t.Unknown()]) },
  { description: 'The OpsItem data type to return.' },
)

export const OpsResultAttributeListSchema = t.Array(OpsResultAttributeSchema, { minItems: 1 })

export const GetOpsSummaryRequestSchema = t.Object(
  {
    SyncName: t.Optional(t.Intersect([ResourceDataSyncNameSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([OpsFilterListSchema, t.Unknown()])),
    Aggregators: t.Optional(t.Intersect([OpsAggregatorListSchema, t.Unknown()])),
    ResultAttributes: t.Optional(t.Intersect([OpsResultAttributeListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetOpsSummaryRequest' },
)

export const PSParameterValueSchema = t.String()

export const PSParameterSelectorSchema = t.String({ minLength: 0, maxLength: 128 })

export const ParameterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([PSParameterNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ParameterTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([PSParameterValueSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([PSParameterVersionSchema, t.Unknown()])),
    Selector: t.Optional(t.Intersect([PSParameterSelectorSchema, t.Unknown()])),
    SourceResult: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([ParameterDataTypeSchema, t.Unknown()])),
  },
  { description: 'An Amazon Web Services Systems Manager parameter in Parameter Store.' },
)

export const GetParameterResultSchema = t.Object({
  Parameter: t.Optional(t.Intersect([ParameterSchema, t.Unknown()])),
})

export const GetParameterRequestSchema = t.Object(
  {
    Name: t.Intersect([PSParameterNameSchema, t.Unknown()]),
    WithDecryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetParameterRequest' },
)

export const InvalidKeyIdSchema = t.Unknown()

export const ParameterVersionNotFoundSchema = t.Unknown()

export const ParameterLabelSchema = t.String({ minLength: 1, maxLength: 100 })

export const ParameterLabelListSchema = t.Array(ParameterLabelSchema, { minItems: 1, maxItems: 10 })

export const ParameterHistorySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([PSParameterNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ParameterTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([ParameterKeyIdSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastModifiedUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ParameterDescriptionSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([PSParameterValueSchema, t.Unknown()])),
    AllowedPattern: t.Optional(t.Intersect([AllowedPatternSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([PSParameterVersionSchema, t.Unknown()])),
    Labels: t.Optional(t.Intersect([ParameterLabelListSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([ParameterTierSchema, t.Unknown()])),
    Policies: t.Optional(t.Intersect([ParameterPolicyListSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([ParameterDataTypeSchema, t.Unknown()])),
  },
  { description: 'Information about parameter usage.' },
)

export const ParameterHistoryListSchema = t.Array(ParameterHistorySchema)

export const GetParameterHistoryResultSchema = t.Object({
  Parameters: t.Optional(t.Intersect([ParameterHistoryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetParameterHistoryRequestSchema = t.Object(
  {
    Name: t.Intersect([PSParameterNameSchema, t.Unknown()]),
    WithDecryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetParameterHistoryRequest' },
)

export const ParameterListSchema = t.Array(ParameterSchema)

export const GetParametersResultSchema = t.Object({
  Parameters: t.Optional(t.Intersect([ParameterListSchema, t.Unknown()])),
  InvalidParameters: t.Optional(t.Intersect([ParameterNameListSchema, t.Unknown()])),
})

export const GetParametersRequestSchema = t.Object(
  {
    Names: t.Intersect([ParameterNameListSchema, t.Unknown()]),
    WithDecryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetParametersRequest' },
)

export const GetParametersByPathResultSchema = t.Object({
  Parameters: t.Optional(t.Intersect([ParameterListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetParametersByPathMaxResultsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const GetParametersByPathRequestSchema = t.Object(
  {
    Path: t.Intersect([PSParameterNameSchema, t.Unknown()]),
    Recursive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ParameterFilters: t.Optional(t.Intersect([ParameterStringFilterListSchema, t.Unknown()])),
    WithDecryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([GetParametersByPathMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetParametersByPathRequest' },
)

export const PatchGroupListSchema = t.Array(PatchGroupSchema)

export const GetPatchBaselineResultSchema = t.Object({
  BaselineId: t.Optional(t.Intersect([BaselineIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([BaselineNameSchema, t.Unknown()])),
  OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
  GlobalFilters: t.Optional(t.Intersect([PatchFilterGroupSchema, t.Unknown()])),
  ApprovalRules: t.Optional(t.Intersect([PatchRuleGroupSchema, t.Unknown()])),
  ApprovedPatches: t.Optional(t.Intersect([PatchIdListSchema, t.Unknown()])),
  ApprovedPatchesComplianceLevel: t.Optional(
    t.Intersect([PatchComplianceLevelSchema, t.Unknown()]),
  ),
  ApprovedPatchesEnableNonSecurity: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RejectedPatches: t.Optional(t.Intersect([PatchIdListSchema, t.Unknown()])),
  RejectedPatchesAction: t.Optional(t.Intersect([PatchActionSchema, t.Unknown()])),
  PatchGroups: t.Optional(t.Intersect([PatchGroupListSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  ModifiedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([BaselineDescriptionSchema, t.Unknown()])),
  Sources: t.Optional(t.Intersect([PatchSourceListSchema, t.Unknown()])),
})

export const GetPatchBaselineRequestSchema = t.Object(
  { BaselineId: t.Intersect([BaselineIdSchema, t.Unknown()]) },
  { title: 'GetPatchBaselineRequest' },
)

export const GetPatchBaselineForPatchGroupResultSchema = t.Object({
  BaselineId: t.Optional(t.Intersect([BaselineIdSchema, t.Unknown()])),
  PatchGroup: t.Optional(t.Intersect([PatchGroupSchema, t.Unknown()])),
  OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
})

export const GetPatchBaselineForPatchGroupRequestSchema = t.Object(
  {
    PatchGroup: t.Intersect([PatchGroupSchema, t.Unknown()]),
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
  },
  { title: 'GetPatchBaselineForPatchGroupRequest' },
)

export const PolicySchema = t.String({ pattern: '\\S+' })

export const GetResourcePoliciesResponseEntrySchema = t.Object(
  {
    PolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
    PolicyHash: t.Optional(t.Intersect([PolicyHashSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
  },
  {
    description:
      'A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
  },
)

export const GetResourcePoliciesResponseEntriesSchema = t.Array(
  GetResourcePoliciesResponseEntrySchema,
)

export const GetResourcePoliciesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Policies: t.Optional(t.Intersect([GetResourcePoliciesResponseEntriesSchema, t.Unknown()])),
})

export const ResourcePolicyMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const GetResourcePoliciesRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ResourcePolicyMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetResourcePoliciesRequest' },
)

export const ServiceSettingIdSchema = t.String({ minLength: 1, maxLength: 1000 })

export const ServiceSettingValueSchema = t.String({ minLength: 1, maxLength: 4096 })

export const ServiceSettingSchema = t.Object(
  {
    SettingId: t.Optional(t.Intersect([ServiceSettingIdSchema, t.Unknown()])),
    SettingValue: t.Optional(t.Intersect([ServiceSettingValueSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastModifiedUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The service setting data structure.</p> <p> <code>ServiceSetting</code> is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can\'t use this feature unless they change the setting to "true" and intentionally opt in for a paid feature.</p> <p>Services map a <code>SettingId</code> object to a setting value. Amazon Web Services services teams define the default value for a <code>SettingId</code>. You can\'t create a new <code>SettingId</code>, but you can overwrite the default value if you have the <code>ssm:UpdateServiceSetting</code> permission for the setting. Use the <a>UpdateServiceSetting</a> API operation to change the default setting. Or, use the <a>ResetServiceSetting</a> to change the value back to the original value defined by the Amazon Web Services service team.</p>',
  },
)

export const GetServiceSettingResultSchema = t.Object(
  { ServiceSetting: t.Optional(t.Intersect([ServiceSettingSchema, t.Unknown()])) },
  { description: 'The query result body of the GetServiceSetting API operation.' },
)

export const GetServiceSettingRequestSchema = t.Object(
  { SettingId: t.Intersect([ServiceSettingIdSchema, t.Unknown()]) },
  {
    title: 'GetServiceSettingRequest',
    description: 'The request body of the GetServiceSetting API operation.',
  },
)

export const ServiceSettingNotFoundSchema = t.Unknown()

export const LabelParameterVersionResultSchema = t.Object({
  InvalidLabels: t.Optional(t.Intersect([ParameterLabelListSchema, t.Unknown()])),
  ParameterVersion: t.Optional(t.Intersect([PSParameterVersionSchema, t.Unknown()])),
})

export const LabelParameterVersionRequestSchema = t.Object(
  {
    Name: t.Intersect([PSParameterNameSchema, t.Unknown()]),
    ParameterVersion: t.Optional(t.Intersect([PSParameterVersionSchema, t.Unknown()])),
    Labels: t.Intersect([ParameterLabelListSchema, t.Unknown()]),
  },
  { title: 'LabelParameterVersionRequest' },
)

export const ParameterVersionLabelLimitExceededSchema = t.Unknown()

export const AssociationVersionInfoSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    AssociationVersion: t.Optional(t.Intersect([AssociationVersionSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    ScheduleExpression: t.Optional(t.Intersect([ScheduleExpressionSchema, t.Unknown()])),
    OutputLocation: t.Optional(t.Intersect([InstanceAssociationOutputLocationSchema, t.Unknown()])),
    AssociationName: t.Optional(t.Intersect([AssociationNameSchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    ComplianceSeverity: t.Optional(t.Intersect([AssociationComplianceSeveritySchema, t.Unknown()])),
    SyncCompliance: t.Optional(t.Intersect([AssociationSyncComplianceSchema, t.Unknown()])),
    ApplyOnlyAtCronInterval: t.Optional(t.Intersect([ApplyOnlyAtCronIntervalSchema, t.Unknown()])),
    CalendarNames: t.Optional(t.Intersect([CalendarNameOrARNListSchema, t.Unknown()])),
    TargetLocations: t.Optional(t.Intersect([TargetLocationsSchema, t.Unknown()])),
    ScheduleOffset: t.Optional(t.Intersect([ScheduleOffsetSchema, t.Unknown()])),
    TargetMaps: t.Optional(t.Intersect([TargetMapsSchema, t.Unknown()])),
  },
  { description: 'Information about the association version.' },
)

export const AssociationVersionListSchema = t.Array(AssociationVersionInfoSchema, { minItems: 1 })

export const ListAssociationVersionsResultSchema = t.Object({
  AssociationVersions: t.Optional(t.Intersect([AssociationVersionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListAssociationVersionsRequestSchema = t.Object(
  {
    AssociationId: t.Intersect([AssociationIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAssociationVersionsRequest' },
)

export const AssociationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    AssociationVersion: t.Optional(t.Intersect([AssociationVersionSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    LastExecutionDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Overview: t.Optional(t.Intersect([AssociationOverviewSchema, t.Unknown()])),
    ScheduleExpression: t.Optional(t.Intersect([ScheduleExpressionSchema, t.Unknown()])),
    AssociationName: t.Optional(t.Intersect([AssociationNameSchema, t.Unknown()])),
    ScheduleOffset: t.Optional(t.Intersect([ScheduleOffsetSchema, t.Unknown()])),
    TargetMaps: t.Optional(t.Intersect([TargetMapsSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an association of a Amazon Web Services Systems Manager document (SSM document) and a managed node.',
  },
)

export const AssociationListSchema = t.Array(AssociationSchema)

export const ListAssociationsResultSchema = t.Object({
  Associations: t.Optional(t.Intersect([AssociationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssociationFilterKeySchema = t.UnionEnum(
  [
    'InstanceId',
    'Name',
    'AssociationId',
    'AssociationStatusName',
    'LastExecutedBefore',
    'LastExecutedAfter',
    'AssociationName',
    'ResourceGroupName',
  ],
  { default: undefined },
)

export const AssociationFilterValueSchema = t.String({ minLength: 1 })

export const AssociationFilterSchema = t.Object(
  {
    key: t.Intersect([AssociationFilterKeySchema, t.Unknown()]),
    value: t.Intersect([AssociationFilterValueSchema, t.Unknown()]),
  },
  { description: 'Describes a filter.' },
)

export const AssociationFilterListSchema = t.Array(AssociationFilterSchema, { minItems: 1 })

export const ListAssociationsRequestSchema = t.Object(
  {
    AssociationFilterList: t.Optional(t.Intersect([AssociationFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAssociationsRequest' },
)

export const InstanceTagNameSchema = t.String({ maxLength: 255 })

export const InvocationTraceOutputSchema = t.String({ maxLength: 2500 })

export const CommandPluginStatusSchema = t.UnionEnum(
  ['Pending', 'InProgress', 'Success', 'TimedOut', 'Cancelled', 'Failed'],
  { default: undefined },
)

export const CommandPluginOutputSchema = t.String({ maxLength: 2500 })

export const CommandPluginSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([CommandPluginNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CommandPluginStatusSchema, t.Unknown()])),
    StatusDetails: t.Optional(t.Intersect([StatusDetailsSchema, t.Unknown()])),
    ResponseCode: t.Optional(t.Intersect([ResponseCodeSchema, t.Unknown()])),
    ResponseStartDateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ResponseFinishDateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Output: t.Optional(t.Intersect([CommandPluginOutputSchema, t.Unknown()])),
    StandardOutputUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    StandardErrorUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    OutputS3Region: t.Optional(t.Intersect([S3RegionSchema, t.Unknown()])),
    OutputS3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    OutputS3KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
  },
  { description: 'Describes plugin details.' },
)

export const CommandPluginListSchema = t.Array(CommandPluginSchema)

export const CommandInvocationSchema = t.Object(
  {
    CommandId: t.Optional(t.Intersect([CommandIdSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    InstanceName: t.Optional(t.Intersect([InstanceTagNameSchema, t.Unknown()])),
    Comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
    DocumentName: t.Optional(t.Intersect([DocumentNameSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    RequestedDateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CommandInvocationStatusSchema, t.Unknown()])),
    StatusDetails: t.Optional(t.Intersect([StatusDetailsSchema, t.Unknown()])),
    TraceOutput: t.Optional(t.Intersect([InvocationTraceOutputSchema, t.Unknown()])),
    StandardOutputUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    StandardErrorUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    CommandPlugins: t.Optional(t.Intersect([CommandPluginListSchema, t.Unknown()])),
    ServiceRole: t.Optional(t.Intersect([ServiceRoleSchema, t.Unknown()])),
    NotificationConfig: t.Optional(t.Intersect([NotificationConfigSchema, t.Unknown()])),
    CloudWatchOutputConfig: t.Optional(t.Intersect([CloudWatchOutputConfigSchema, t.Unknown()])),
  },
  {
    description:
      'An invocation is a copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs <code>SendCommand</code> against three managed nodes, then a command invocation is created for each requested managed node ID. A command invocation returns status and detail information about a command you ran. ',
  },
)

export const CommandInvocationListSchema = t.Array(CommandInvocationSchema)

export const ListCommandInvocationsResultSchema = t.Object({
  CommandInvocations: t.Optional(t.Intersect([CommandInvocationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CommandMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const CommandFilterKeySchema = t.UnionEnum(
  ['InvokedAfter', 'InvokedBefore', 'Status', 'ExecutionStage', 'DocumentName'],
  { default: undefined },
)

export const CommandFilterValueSchema = t.String({ minLength: 1, maxLength: 128 })

export const CommandFilterSchema = t.Object(
  {
    key: t.Intersect([CommandFilterKeySchema, t.Unknown()]),
    value: t.Intersect([CommandFilterValueSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Describes a command filter.</p> <note> <p>A managed node ID can't be specified when a command status is <code>Pending</code> because the command hasn't run on the node yet.</p> </note>",
  },
)

export const CommandFilterListSchema = t.Array(CommandFilterSchema, { minItems: 1, maxItems: 5 })

export const ListCommandInvocationsRequestSchema = t.Object(
  {
    CommandId: t.Optional(t.Intersect([CommandIdSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CommandMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([CommandFilterListSchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ListCommandInvocationsRequest' },
)

export const CommandStatusSchema = t.UnionEnum(
  ['Pending', 'InProgress', 'Success', 'Cancelled', 'Failed', 'TimedOut', 'Cancelling'],
  { default: undefined },
)

export const TargetCountSchema = t.Integer({ maximum: 9007199254740991 })

export const CompletedCountSchema = t.Integer({ maximum: 9007199254740991 })

export const ErrorCountSchema = t.Integer({ maximum: 9007199254740991 })

export const DeliveryTimedOutCountSchema = t.Integer({ maximum: 9007199254740991 })

export const CommandSchema = t.Object(
  {
    CommandId: t.Optional(t.Intersect([CommandIdSchema, t.Unknown()])),
    DocumentName: t.Optional(t.Intersect([DocumentNameSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    Comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
    ExpiresAfter: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([InstanceIdListSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    RequestedDateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CommandStatusSchema, t.Unknown()])),
    StatusDetails: t.Optional(t.Intersect([StatusDetailsSchema, t.Unknown()])),
    OutputS3Region: t.Optional(t.Intersect([S3RegionSchema, t.Unknown()])),
    OutputS3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    OutputS3KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    TargetCount: t.Optional(t.Intersect([TargetCountSchema, t.Unknown()])),
    CompletedCount: t.Optional(t.Intersect([CompletedCountSchema, t.Unknown()])),
    ErrorCount: t.Optional(t.Intersect([ErrorCountSchema, t.Unknown()])),
    DeliveryTimedOutCount: t.Optional(t.Intersect([DeliveryTimedOutCountSchema, t.Unknown()])),
    ServiceRole: t.Optional(t.Intersect([ServiceRoleSchema, t.Unknown()])),
    NotificationConfig: t.Optional(t.Intersect([NotificationConfigSchema, t.Unknown()])),
    CloudWatchOutputConfig: t.Optional(t.Intersect([CloudWatchOutputConfigSchema, t.Unknown()])),
    TimeoutSeconds: t.Optional(t.Intersect([TimeoutSecondsSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
    TriggeredAlarms: t.Optional(t.Intersect([AlarmStateInformationListSchema, t.Unknown()])),
  },
  { description: 'Describes a command request.' },
)

export const CommandListSchema = t.Array(CommandSchema)

export const ListCommandsResultSchema = t.Object({
  Commands: t.Optional(t.Intersect([CommandListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListCommandsRequestSchema = t.Object(
  {
    CommandId: t.Optional(t.Intersect([CommandIdSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CommandMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([CommandFilterListSchema, t.Unknown()])),
  },
  { title: 'ListCommandsRequest' },
)

export const ComplianceTypeNameSchema = t.String({
  pattern: '[A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+',
  minLength: 1,
  maxLength: 100,
})

export const ComplianceResourceTypeSchema = t.String({ minLength: 1, maxLength: 50 })

export const ComplianceResourceIdSchema = t.String({ minLength: 1, maxLength: 100 })

export const ComplianceItemIdSchema = t.String()

export const ComplianceItemTitleSchema = t.String({ maxLength: 500 })

export const ComplianceStatusSchema = t.UnionEnum(['COMPLIANT', 'NON_COMPLIANT'], {
  default: undefined,
})

export const ComplianceSeveritySchema = t.UnionEnum(
  ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFORMATIONAL', 'UNSPECIFIED'],
  { default: undefined },
)

export const ComplianceExecutionIdSchema = t.String({ maxLength: 100 })

export const ComplianceExecutionTypeSchema = t.String({ maxLength: 50 })

export const ComplianceExecutionSummarySchema = t.Object(
  {
    ExecutionTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    ExecutionId: t.Optional(t.Intersect([ComplianceExecutionIdSchema, t.Unknown()])),
    ExecutionType: t.Optional(t.Intersect([ComplianceExecutionTypeSchema, t.Unknown()])),
  },
  {
    description:
      "A summary of the call execution that includes an execution ID, the type of execution (for example, <code>Command</code>), and the date/time of the execution using a datetime object that is saved in the following format: yyyy-MM-dd'T'HH:mm:ss'Z'.",
  },
)

export const ComplianceItemDetailsSchema = t.Record(t.String(), AttributeValueSchema)

export const ComplianceItemSchema = t.Object(
  {
    ComplianceType: t.Optional(t.Intersect([ComplianceTypeNameSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ComplianceResourceTypeSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ComplianceResourceIdSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ComplianceItemIdSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([ComplianceItemTitleSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ComplianceStatusSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([ComplianceSeveritySchema, t.Unknown()])),
    ExecutionSummary: t.Optional(t.Intersect([ComplianceExecutionSummarySchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([ComplianceItemDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the compliance as defined by the resource type. For example, for a patch resource type, <code>Items</code> includes information about the PatchSeverity, Classification, and so on.',
  },
)

export const ComplianceItemListSchema = t.Array(ComplianceItemSchema)

export const ListComplianceItemsResultSchema = t.Object({
  ComplianceItems: t.Optional(t.Intersect([ComplianceItemListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ComplianceStringFilterKeySchema = t.String({ minLength: 1, maxLength: 200 })

export const ComplianceFilterValueSchema = t.String()

export const ComplianceStringFilterValueListSchema = t.Array(ComplianceFilterValueSchema, {
  minItems: 1,
  maxItems: 20,
})

export const ComplianceQueryOperatorTypeSchema = t.UnionEnum(
  ['EQUAL', 'NOT_EQUAL', 'BEGIN_WITH', 'LESS_THAN', 'GREATER_THAN'],
  { default: undefined },
)

export const ComplianceStringFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([ComplianceStringFilterKeySchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ComplianceStringFilterValueListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ComplianceQueryOperatorTypeSchema, t.Unknown()])),
  },
  { description: 'One or more filters. Use a filter to return a more specific list of results.' },
)

export const ComplianceStringFilterListSchema = t.Array(ComplianceStringFilterSchema)

export const ComplianceResourceIdListSchema = t.Array(ComplianceResourceIdSchema, { minItems: 1 })

export const ComplianceResourceTypeListSchema = t.Array(ComplianceResourceTypeSchema, {
  minItems: 1,
})

export const ListComplianceItemsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ComplianceStringFilterListSchema, t.Unknown()])),
    ResourceIds: t.Optional(t.Intersect([ComplianceResourceIdListSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ComplianceResourceTypeListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListComplianceItemsRequest' },
)

export const ComplianceSummaryCountSchema = t.Integer({ maximum: 9007199254740991 })

export const SeveritySummarySchema = t.Object(
  {
    CriticalCount: t.Optional(t.Intersect([ComplianceSummaryCountSchema, t.Unknown()])),
    HighCount: t.Optional(t.Intersect([ComplianceSummaryCountSchema, t.Unknown()])),
    MediumCount: t.Optional(t.Intersect([ComplianceSummaryCountSchema, t.Unknown()])),
    LowCount: t.Optional(t.Intersect([ComplianceSummaryCountSchema, t.Unknown()])),
    InformationalCount: t.Optional(t.Intersect([ComplianceSummaryCountSchema, t.Unknown()])),
    UnspecifiedCount: t.Optional(t.Intersect([ComplianceSummaryCountSchema, t.Unknown()])),
  },
  {
    description:
      'The number of managed nodes found for each patch severity level defined in the request filter.',
  },
)

export const CompliantSummarySchema = t.Object(
  {
    CompliantCount: t.Optional(t.Intersect([ComplianceSummaryCountSchema, t.Unknown()])),
    SeveritySummary: t.Optional(t.Intersect([SeveritySummarySchema, t.Unknown()])),
  },
  {
    description:
      'A summary of resources that are compliant. The summary is organized according to the resource count for each compliance type.',
  },
)

export const NonCompliantSummarySchema = t.Object(
  {
    NonCompliantCount: t.Optional(t.Intersect([ComplianceSummaryCountSchema, t.Unknown()])),
    SeveritySummary: t.Optional(t.Intersect([SeveritySummarySchema, t.Unknown()])),
  },
  {
    description:
      "A summary of resources that aren't compliant. The summary is organized according to resource type.",
  },
)

export const ComplianceSummaryItemSchema = t.Object(
  {
    ComplianceType: t.Optional(t.Intersect([ComplianceTypeNameSchema, t.Unknown()])),
    CompliantSummary: t.Optional(t.Intersect([CompliantSummarySchema, t.Unknown()])),
    NonCompliantSummary: t.Optional(t.Intersect([NonCompliantSummarySchema, t.Unknown()])),
  },
  { description: 'A summary of compliance information by compliance type.' },
)

export const ComplianceSummaryItemListSchema = t.Array(ComplianceSummaryItemSchema)

export const ListComplianceSummariesResultSchema = t.Object({
  ComplianceSummaryItems: t.Optional(t.Intersect([ComplianceSummaryItemListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListComplianceSummariesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ComplianceStringFilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListComplianceSummariesRequest' },
)

export const DocumentReviewCommentTypeSchema = t.Literal('Comment')

export const DocumentReviewCommentSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 1024,
})

export const DocumentReviewCommentSourceSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([DocumentReviewCommentTypeSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([DocumentReviewCommentSchema, t.Unknown()])),
  },
  { description: 'Information about comments added to a document review request.' },
)

export const DocumentReviewCommentListSchema = t.Array(DocumentReviewCommentSourceSchema, {
  minItems: 0,
  maxItems: 1,
})

export const DocumentReviewerResponseSourceSchema = t.Object(
  {
    CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    UpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ReviewStatus: t.Optional(t.Intersect([ReviewStatusSchema, t.Unknown()])),
    Comment: t.Optional(t.Intersect([DocumentReviewCommentListSchema, t.Unknown()])),
    Reviewer: t.Optional(t.Intersect([ReviewerSchema, t.Unknown()])),
  },
  { description: "Information about a reviewer's response to a document review request." },
)

export const DocumentReviewerResponseListSchema = t.Array(DocumentReviewerResponseSourceSchema)

export const DocumentMetadataResponseInfoSchema = t.Object(
  { ReviewerResponse: t.Optional(t.Intersect([DocumentReviewerResponseListSchema, t.Unknown()])) },
  { description: 'Details about the response to a document review request.' },
)

export const ListDocumentMetadataHistoryResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([DocumentNameSchema, t.Unknown()])),
  DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
  Author: t.Optional(t.Intersect([DocumentAuthorSchema, t.Unknown()])),
  Metadata: t.Optional(t.Intersect([DocumentMetadataResponseInfoSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DocumentMetadataEnumSchema = t.Literal('DocumentReviews')

export const ListDocumentMetadataHistoryRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentNameSchema, t.Unknown()]),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    Metadata: t.Intersect([DocumentMetadataEnumSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDocumentMetadataHistoryRequest' },
)

export const DocumentVersionInfoSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DocumentNameSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DocumentDisplayNameSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    IsDefaultVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DocumentFormat: t.Optional(t.Intersect([DocumentFormatSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DocumentStatusSchema, t.Unknown()])),
    StatusInformation: t.Optional(t.Intersect([DocumentStatusInformationSchema, t.Unknown()])),
    ReviewStatus: t.Optional(t.Intersect([ReviewStatusSchema, t.Unknown()])),
  },
  { description: 'Version information about the document.' },
)

export const DocumentVersionListSchema = t.Array(DocumentVersionInfoSchema, { minItems: 1 })

export const ListDocumentVersionsResultSchema = t.Object({
  DocumentVersions: t.Optional(t.Intersect([DocumentVersionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDocumentVersionsRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentARNSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListDocumentVersionsRequest' },
)

export const DocumentIdentifierSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DocumentDisplayNameSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([DocumentOwnerSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
    PlatformTypes: t.Optional(t.Intersect([PlatformTypeListSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    DocumentType: t.Optional(t.Intersect([DocumentTypeSchema, t.Unknown()])),
    SchemaVersion: t.Optional(t.Intersect([DocumentSchemaVersionSchema, t.Unknown()])),
    DocumentFormat: t.Optional(t.Intersect([DocumentFormatSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Requires: t.Optional(t.Intersect([DocumentRequiresListSchema, t.Unknown()])),
    ReviewStatus: t.Optional(t.Intersect([ReviewStatusSchema, t.Unknown()])),
    Author: t.Optional(t.Intersect([DocumentAuthorSchema, t.Unknown()])),
  },
  { description: 'Describes the name of a SSM document.' },
)

export const DocumentIdentifierListSchema = t.Array(DocumentIdentifierSchema)

export const ListDocumentsResultSchema = t.Object({
  DocumentIdentifiers: t.Optional(t.Intersect([DocumentIdentifierListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DocumentFilterKeySchema = t.UnionEnum(
  ['Name', 'Owner', 'PlatformTypes', 'DocumentType'],
  { default: undefined },
)

export const DocumentFilterValueSchema = t.String({ minLength: 1 })

export const DocumentFilterSchema = t.Object(
  {
    key: t.Intersect([DocumentFilterKeySchema, t.Unknown()]),
    value: t.Intersect([DocumentFilterValueSchema, t.Unknown()]),
  },
  { description: 'This data type is deprecated. Instead, use <a>DocumentKeyValuesFilter</a>.' },
)

export const DocumentFilterListSchema = t.Array(DocumentFilterSchema, { minItems: 1 })

export const DocumentKeyValuesFilterKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const DocumentKeyValuesFilterValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const DocumentKeyValuesFilterValuesSchema = t.Array(DocumentKeyValuesFilterValueSchema)

export const DocumentKeyValuesFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([DocumentKeyValuesFilterKeySchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([DocumentKeyValuesFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>One or more filters. Use a filter to return a more specific list of documents.</p> <p>For keys, you can specify one or more tags that have been applied to a document. </p> <p>You can also use Amazon Web Services-provided keys, some of which have specific allowed values. These keys and their associated values are as follows:</p> <dl> <dt>DocumentType</dt> <dd> <ul> <li> <p> <code>ApplicationConfiguration</code> </p> </li> <li> <p> <code>ApplicationConfigurationSchema</code> </p> </li> <li> <p> <code>Automation</code> </p> </li> <li> <p> <code>ChangeCalendar</code> </p> </li> <li> <p> <code>Command</code> </p> </li> <li> <p> <code>Package</code> </p> </li> <li> <p> <code>Policy</code> </p> </li> <li> <p> <code>Session</code> </p> </li> </ul> </dd> <dt>Owner</dt> <dd> <p>Note that only one <code>Owner</code> can be specified in a request. For example: <code>Key=Owner,Values=Self</code>.</p> <ul> <li> <p> <code>Amazon</code> </p> </li> <li> <p> <code>Private</code> </p> </li> <li> <p> <code>Public</code> </p> </li> <li> <p> <code>Self</code> </p> </li> <li> <p> <code>ThirdParty</code> </p> </li> </ul> </dd> <dt>PlatformTypes</dt> <dd> <ul> <li> <p> <code>Linux</code> </p> </li> <li> <p> <code>Windows</code> </p> </li> </ul> </dd> </dl> <p> <code>Name</code> is another Amazon Web Services-provided key. If you use <code>Name</code> as a key, you can use a name prefix to return a list of documents. For example, in the Amazon Web Services CLI, to return a list of all documents that begin with <code>Te</code>, run the following command:</p> <p> <code>aws ssm list-documents --filters Key=Name,Values=Te</code> </p> <p>You can also use the <code>TargetType</code> Amazon Web Services-provided key. For a list of valid resource type values that can be used with this key, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>CloudFormation User Guide</i>.</p> <p>If you specify more than two keys, only documents that are identified by all the tags are returned in the results. If you specify more than two values for a key, documents that are identified by any of the values are returned in the results.</p> <p>To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <p>For example, if you created a key called region and are using the Amazon Web Services CLI to call the <code>list-documents</code> command: </p> <p> <code>aws ssm list-documents --filters Key=tag:region,Values=east,west Key=Owner,Values=Self</code> </p>',
  },
)

export const DocumentKeyValuesFilterListSchema = t.Array(DocumentKeyValuesFilterSchema, {
  minItems: 0,
  maxItems: 6,
})

export const ListDocumentsRequestSchema = t.Object(
  {
    DocumentFilterList: t.Optional(t.Intersect([DocumentFilterListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([DocumentKeyValuesFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListDocumentsRequest' },
)

export const ListInventoryEntriesResultSchema = t.Object({
  TypeName: t.Optional(t.Intersect([InventoryItemTypeNameSchema, t.Unknown()])),
  InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
  SchemaVersion: t.Optional(t.Intersect([InventoryItemSchemaVersionSchema, t.Unknown()])),
  CaptureTime: t.Optional(t.Intersect([InventoryItemCaptureTimeSchema, t.Unknown()])),
  Entries: t.Optional(t.Intersect([InventoryItemEntryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListInventoryEntriesRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    TypeName: t.Intersect([InventoryItemTypeNameSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([InventoryFilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListInventoryEntriesRequest' },
)

export const OpsItemIdentitySchema = t.Object(
  { Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Information about the user or resource that created an OpsItem event.' },
)

export const OpsItemEventSummarySchema = t.Object(
  {
    OpsItemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DetailType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Detail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([OpsItemIdentitySchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information about an OpsItem event or that associated an OpsItem with a related item.',
  },
)

export const OpsItemEventSummariesSchema = t.Array(OpsItemEventSummarySchema)

export const ListOpsItemEventsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Summaries: t.Optional(t.Intersect([OpsItemEventSummariesSchema, t.Unknown()])),
})

export const OpsItemEventFilterKeySchema = t.Literal('OpsItemId')

export const OpsItemEventFilterValueSchema = t.String({
  pattern: '^(oi)-[0-9a-f]{12}$',
  minLength: 1,
  maxLength: 15,
})

export const OpsItemEventFilterValuesSchema = t.Array(OpsItemEventFilterValueSchema)

export const OpsItemEventFilterOperatorSchema = t.Literal('Equal')

export const OpsItemEventFilterSchema = t.Object(
  {
    Key: t.Intersect([OpsItemEventFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([OpsItemEventFilterValuesSchema, t.Unknown()]),
    Operator: t.Intersect([OpsItemEventFilterOperatorSchema, t.Unknown()]),
  },
  {
    description:
      'Describes a filter for a specific list of OpsItem events. You can filter event information by using tags. You specify tags by using a key-value pair mapping. ',
  },
)

export const OpsItemEventFiltersSchema = t.Array(OpsItemEventFilterSchema)

export const OpsItemEventMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListOpsItemEventsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([OpsItemEventFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([OpsItemEventMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListOpsItemEventsRequest' },
)

export const OpsItemRelatedItemSummarySchema = t.Object(
  {
    OpsItemId: t.Optional(t.Intersect([OpsItemIdSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([OpsItemRelatedItemAssociationIdSchema, t.Unknown()])),
    ResourceType: t.Optional(
      t.Intersect([OpsItemRelatedItemAssociationResourceTypeSchema, t.Unknown()]),
    ),
    AssociationType: t.Optional(
      t.Intersect([OpsItemRelatedItemAssociationTypeSchema, t.Unknown()]),
    ),
    ResourceUri: t.Optional(
      t.Intersect([OpsItemRelatedItemAssociationResourceUriSchema, t.Unknown()]),
    ),
    CreatedBy: t.Optional(OpsItemIdentitySchema),
    CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(OpsItemIdentitySchema),
    LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Summary information about related-item resources for an OpsItem.' },
)

export const OpsItemRelatedItemSummariesSchema = t.Array(OpsItemRelatedItemSummarySchema)

export const ListOpsItemRelatedItemsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Summaries: t.Optional(t.Intersect([OpsItemRelatedItemSummariesSchema, t.Unknown()])),
})

export const OpsItemRelatedItemsFilterKeySchema = t.UnionEnum(
  ['ResourceType', 'AssociationId', 'ResourceUri'],
  { default: undefined },
)

export const OpsItemRelatedItemsFilterValueSchema = t.String()

export const OpsItemRelatedItemsFilterValuesSchema = t.Array(OpsItemRelatedItemsFilterValueSchema)

export const OpsItemRelatedItemsFilterOperatorSchema = t.Literal('Equal')

export const OpsItemRelatedItemsFilterSchema = t.Object(
  {
    Key: t.Intersect([OpsItemRelatedItemsFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([OpsItemRelatedItemsFilterValuesSchema, t.Unknown()]),
    Operator: t.Intersect([OpsItemRelatedItemsFilterOperatorSchema, t.Unknown()]),
  },
  { description: 'Describes a filter for a specific list of related-item resources. ' },
)

export const OpsItemRelatedItemsFiltersSchema = t.Array(OpsItemRelatedItemsFilterSchema)

export const OpsItemRelatedItemsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListOpsItemRelatedItemsRequestSchema = t.Object(
  {
    OpsItemId: t.Optional(t.Intersect([OpsItemIdSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([OpsItemRelatedItemsFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([OpsItemRelatedItemsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListOpsItemRelatedItemsRequest' },
)

export const OpsMetadataSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([OpsMetadataResourceIdSchema, t.Unknown()])),
    OpsMetadataArn: t.Optional(t.Intersect([OpsMetadataArnSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastModifiedUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Operational metadata for an application in Application Manager.' },
)

export const OpsMetadataListSchema = t.Array(OpsMetadataSchema, { minItems: 1, maxItems: 50 })

export const ListOpsMetadataResultSchema = t.Object({
  OpsMetadataList: t.Optional(t.Intersect([OpsMetadataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const OpsMetadataFilterKeySchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 128,
})

export const OpsMetadataFilterValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const OpsMetadataFilterValueListSchema = t.Array(OpsMetadataFilterValueSchema, {
  minItems: 1,
  maxItems: 10,
})

export const OpsMetadataFilterSchema = t.Object(
  {
    Key: t.Intersect([OpsMetadataFilterKeySchema, t.Unknown()]),
    Values: t.Intersect([OpsMetadataFilterValueListSchema, t.Unknown()]),
  },
  { description: 'A filter to limit the number of OpsMetadata objects displayed.' },
)

export const OpsMetadataFilterListSchema = t.Array(OpsMetadataFilterSchema, {
  minItems: 0,
  maxItems: 10,
})

export const ListOpsMetadataMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListOpsMetadataRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([OpsMetadataFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListOpsMetadataMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListOpsMetadataRequest' },
)

export const ResourceComplianceSummaryItemSchema = t.Object(
  {
    ComplianceType: t.Optional(t.Intersect([ComplianceTypeNameSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ComplianceResourceTypeSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ComplianceResourceIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ComplianceStatusSchema, t.Unknown()])),
    OverallSeverity: t.Optional(t.Intersect([ComplianceSeveritySchema, t.Unknown()])),
    ExecutionSummary: t.Optional(t.Intersect([ComplianceExecutionSummarySchema, t.Unknown()])),
    CompliantSummary: t.Optional(t.Intersect([CompliantSummarySchema, t.Unknown()])),
    NonCompliantSummary: t.Optional(t.Intersect([NonCompliantSummarySchema, t.Unknown()])),
  },
  { description: 'Compliance summary information for a specific resource. ' },
)

export const ResourceComplianceSummaryItemListSchema = t.Array(ResourceComplianceSummaryItemSchema)

export const ListResourceComplianceSummariesResultSchema = t.Object({
  ResourceComplianceSummaryItems: t.Optional(
    t.Intersect([ResourceComplianceSummaryItemListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListResourceComplianceSummariesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ComplianceStringFilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListResourceComplianceSummariesRequest' },
)

export const ResourceDataSyncStateSchema = t.String({ minLength: 1, maxLength: 64 })

export const ResourceDataSyncSourceWithStateSchema = t.Object(
  {
    SourceType: t.Optional(t.Intersect([ResourceDataSyncSourceTypeSchema, t.Unknown()])),
    AwsOrganizationsSource: t.Optional(
      t.Intersect([ResourceDataSyncAwsOrganizationsSourceSchema, t.Unknown()]),
    ),
    SourceRegions: t.Optional(t.Intersect([ResourceDataSyncSourceRegionListSchema, t.Unknown()])),
    IncludeFutureRegions: t.Optional(
      t.Intersect([ResourceDataSyncIncludeFutureRegionsSchema, t.Unknown()]),
    ),
    State: t.Optional(t.Intersect([ResourceDataSyncStateSchema, t.Unknown()])),
    EnableAllOpsDataSources: t.Optional(
      t.Intersect([ResourceDataSyncEnableAllOpsDataSourcesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "<p>The data type name for including resource data sync state. There are four sync states:</p> <p> <code>OrganizationNotExists</code> (Your organization doesn't exist)</p> <p> <code>NoPermissions</code> (The system can't locate the service-linked role. This role is automatically created when a user creates a resource data sync in Amazon Web Services Systems Manager Explorer.)</p> <p> <code>InvalidOrganizationalUnit</code> (You specified or selected an invalid unit in the resource data sync configuration.)</p> <p> <code>TrustedAccessDisabled</code> (You disabled Systems Manager access in the organization in Organizations.)</p>",
  },
)

export const LastResourceDataSyncTimeSchema = t.Date()

export const LastSuccessfulResourceDataSyncTimeSchema = t.Date()

export const ResourceDataSyncLastModifiedTimeSchema = t.Date()

export const LastResourceDataSyncStatusSchema = t.UnionEnum(
  ['Successful', 'Failed', 'InProgress'],
  { default: undefined },
)

export const ResourceDataSyncCreatedTimeSchema = t.Date()

export const LastResourceDataSyncMessageSchema = t.String()

export const ResourceDataSyncItemSchema = t.Object(
  {
    SyncName: t.Optional(t.Intersect([ResourceDataSyncNameSchema, t.Unknown()])),
    SyncType: t.Optional(t.Intersect([ResourceDataSyncTypeSchema, t.Unknown()])),
    SyncSource: t.Optional(t.Intersect([ResourceDataSyncSourceWithStateSchema, t.Unknown()])),
    S3Destination: t.Optional(t.Intersect([ResourceDataSyncS3DestinationSchema, t.Unknown()])),
    LastSyncTime: t.Optional(t.Intersect([LastResourceDataSyncTimeSchema, t.Unknown()])),
    LastSuccessfulSyncTime: t.Optional(
      t.Intersect([LastSuccessfulResourceDataSyncTimeSchema, t.Unknown()]),
    ),
    SyncLastModifiedTime: t.Optional(
      t.Intersect([ResourceDataSyncLastModifiedTimeSchema, t.Unknown()]),
    ),
    LastStatus: t.Optional(t.Intersect([LastResourceDataSyncStatusSchema, t.Unknown()])),
    SyncCreatedTime: t.Optional(t.Intersect([ResourceDataSyncCreatedTimeSchema, t.Unknown()])),
    LastSyncStatusMessage: t.Optional(
      t.Intersect([LastResourceDataSyncMessageSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Information about a resource data sync configuration, including its current status and last successful sync.',
  },
)

export const ResourceDataSyncItemListSchema = t.Array(ResourceDataSyncItemSchema)

export const ListResourceDataSyncResultSchema = t.Object({
  ResourceDataSyncItems: t.Optional(t.Intersect([ResourceDataSyncItemListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListResourceDataSyncRequestSchema = t.Object(
  {
    SyncType: t.Optional(t.Intersect([ResourceDataSyncTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListResourceDataSyncRequest' },
)

export const ListTagsForResourceResultSchema = t.Object({
  TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceType: t.Intersect([ResourceTypeForTaggingSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const ModifyDocumentPermissionResponseSchema = t.Object({})

export const ModifyDocumentPermissionRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentNameSchema, t.Unknown()]),
    PermissionType: t.Intersect([DocumentPermissionTypeSchema, t.Unknown()]),
    AccountIdsToAdd: t.Optional(t.Intersect([AccountIdListSchema, t.Unknown()])),
    AccountIdsToRemove: t.Optional(t.Intersect([AccountIdListSchema, t.Unknown()])),
    SharedDocumentVersion: t.Optional(t.Intersect([SharedDocumentVersionSchema, t.Unknown()])),
  },
  { title: 'ModifyDocumentPermissionRequest' },
)

export const DocumentPermissionLimitSchema = t.Unknown()

export const PutComplianceItemsResultSchema = t.Object({})

export const ComplianceItemEntrySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ComplianceItemIdSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([ComplianceItemTitleSchema, t.Unknown()])),
    Severity: t.Intersect([ComplianceSeveritySchema, t.Unknown()]),
    Status: t.Intersect([ComplianceStatusSchema, t.Unknown()]),
    Details: t.Optional(t.Intersect([ComplianceItemDetailsSchema, t.Unknown()])),
  },
  { description: 'Information about a compliance item.' },
)

export const ComplianceItemEntryListSchema = t.Array(ComplianceItemEntrySchema, {
  minItems: 0,
  maxItems: 10000,
})

export const ComplianceItemContentHashSchema = t.String({ maxLength: 256 })

export const ComplianceUploadTypeSchema = t.UnionEnum(['COMPLETE', 'PARTIAL'], {
  default: undefined,
})

export const PutComplianceItemsRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([ComplianceResourceIdSchema, t.Unknown()]),
    ResourceType: t.Intersect([ComplianceResourceTypeSchema, t.Unknown()]),
    ComplianceType: t.Intersect([ComplianceTypeNameSchema, t.Unknown()]),
    ExecutionSummary: t.Intersect([ComplianceExecutionSummarySchema, t.Unknown()]),
    Items: t.Intersect([ComplianceItemEntryListSchema, t.Unknown()]),
    ItemContentHash: t.Optional(t.Intersect([ComplianceItemContentHashSchema, t.Unknown()])),
    UploadType: t.Optional(t.Intersect([ComplianceUploadTypeSchema, t.Unknown()])),
  },
  { title: 'PutComplianceItemsRequest' },
)

export const InvalidItemContentExceptionSchema = t.Unknown()

export const TotalSizeLimitExceededExceptionSchema = t.Unknown()

export const ItemSizeLimitExceededExceptionSchema = t.Unknown()

export const ComplianceTypeCountLimitExceededExceptionSchema = t.Unknown()

export const PutInventoryMessageSchema = t.String()

export const PutInventoryResultSchema = t.Object({
  Message: t.Optional(t.Intersect([PutInventoryMessageSchema, t.Unknown()])),
})

export const InventoryItemContentContextSchema = t.Record(t.String(), AttributeValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const InventoryItemSchema = t.Object(
  {
    TypeName: t.Intersect([InventoryItemTypeNameSchema, t.Unknown()]),
    SchemaVersion: t.Intersect([InventoryItemSchemaVersionSchema, t.Unknown()]),
    CaptureTime: t.Intersect([InventoryItemCaptureTimeSchema, t.Unknown()]),
    ContentHash: t.Optional(t.Intersect([InventoryItemContentHashSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([InventoryItemEntryListSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([InventoryItemContentContextSchema, t.Unknown()])),
  },
  {
    description: 'Information collected from managed nodes based on your inventory policy document',
  },
)

export const InventoryItemListSchema = t.Array(InventoryItemSchema, { minItems: 1, maxItems: 30 })

export const PutInventoryRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    Items: t.Intersect([InventoryItemListSchema, t.Unknown()]),
  },
  { title: 'PutInventoryRequest' },
)

export const ItemContentMismatchExceptionSchema = t.Unknown()

export const CustomSchemaCountLimitExceededExceptionSchema = t.Unknown()

export const UnsupportedInventorySchemaVersionExceptionSchema = t.Unknown()

export const UnsupportedInventoryItemContextExceptionSchema = t.Unknown()

export const InvalidInventoryItemContextExceptionSchema = t.Unknown()

export const SubTypeCountLimitExceededExceptionSchema = t.Unknown()

export const PutParameterResultSchema = t.Object({
  Version: t.Optional(t.Intersect([PSParameterVersionSchema, t.Unknown()])),
  Tier: t.Optional(t.Intersect([ParameterTierSchema, t.Unknown()])),
})

export const ParameterPoliciesSchema = t.String({ minLength: 1, maxLength: 4096 })

export const PutParameterRequestSchema = t.Object(
  {
    Name: t.Intersect([PSParameterNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ParameterDescriptionSchema, t.Unknown()])),
    Value: t.Intersect([PSParameterValueSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([ParameterTypeSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([ParameterKeyIdSchema, t.Unknown()])),
    Overwrite: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowedPattern: t.Optional(t.Intersect([AllowedPatternSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([ParameterTierSchema, t.Unknown()])),
    Policies: t.Optional(t.Intersect([ParameterPoliciesSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([ParameterDataTypeSchema, t.Unknown()])),
  },
  { title: 'PutParameterRequest' },
)

export const ParameterLimitExceededSchema = t.Unknown()

export const ParameterAlreadyExistsSchema = t.Unknown()

export const HierarchyLevelLimitExceededExceptionSchema = t.Unknown()

export const HierarchyTypeMismatchExceptionSchema = t.Unknown()

export const InvalidAllowedPatternExceptionSchema = t.Unknown()

export const ParameterMaxVersionLimitExceededSchema = t.Unknown()

export const ParameterPatternMismatchExceptionSchema = t.Unknown()

export const UnsupportedParameterTypeSchema = t.Unknown()

export const PoliciesLimitExceededExceptionSchema = t.Unknown()

export const InvalidPolicyTypeExceptionSchema = t.Unknown()

export const InvalidPolicyAttributeExceptionSchema = t.Unknown()

export const IncompatiblePolicyExceptionSchema = t.Unknown()

export const PutResourcePolicyResponseSchema = t.Object({
  PolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
  PolicyHash: t.Optional(t.Intersect([PolicyHashSchema, t.Unknown()])),
})

export const PutResourcePolicyRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    Policy: t.Intersect([PolicySchema, t.Unknown()]),
    PolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
    PolicyHash: t.Optional(t.Intersect([PolicyHashSchema, t.Unknown()])),
  },
  { title: 'PutResourcePolicyRequest' },
)

export const ResourcePolicyLimitExceededExceptionSchema = t.Unknown()

export const RegisterDefaultPatchBaselineResultSchema = t.Object({
  BaselineId: t.Optional(t.Intersect([BaselineIdSchema, t.Unknown()])),
})

export const RegisterDefaultPatchBaselineRequestSchema = t.Object(
  { BaselineId: t.Intersect([BaselineIdSchema, t.Unknown()]) },
  { title: 'RegisterDefaultPatchBaselineRequest' },
)

export const RegisterPatchBaselineForPatchGroupResultSchema = t.Object({
  BaselineId: t.Optional(t.Intersect([BaselineIdSchema, t.Unknown()])),
  PatchGroup: t.Optional(t.Intersect([PatchGroupSchema, t.Unknown()])),
})

export const RegisterPatchBaselineForPatchGroupRequestSchema = t.Object(
  {
    BaselineId: t.Intersect([BaselineIdSchema, t.Unknown()]),
    PatchGroup: t.Intersect([PatchGroupSchema, t.Unknown()]),
  },
  { title: 'RegisterPatchBaselineForPatchGroupRequest' },
)

export const AlreadyExistsExceptionSchema = t.Unknown()

export const RegisterTargetWithMaintenanceWindowResultSchema = t.Object({
  WindowTargetId: t.Optional(t.Intersect([MaintenanceWindowTargetIdSchema, t.Unknown()])),
})

export const RegisterTargetWithMaintenanceWindowRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    ResourceType: t.Intersect([MaintenanceWindowResourceTypeSchema, t.Unknown()]),
    Targets: t.Intersect([TargetsSchema, t.Unknown()]),
    OwnerInformation: t.Optional(t.Intersect([OwnerInformationSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'RegisterTargetWithMaintenanceWindowRequest' },
)

export const RegisterTaskWithMaintenanceWindowResultSchema = t.Object({
  WindowTaskId: t.Optional(t.Intersect([MaintenanceWindowTaskIdSchema, t.Unknown()])),
})

export const RegisterTaskWithMaintenanceWindowRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    TaskArn: t.Intersect([MaintenanceWindowTaskArnSchema, t.Unknown()]),
    ServiceRoleArn: t.Optional(t.Intersect([ServiceRoleSchema, t.Unknown()])),
    TaskType: t.Intersect([MaintenanceWindowTaskTypeSchema, t.Unknown()]),
    TaskParameters: t.Optional(t.Intersect([MaintenanceWindowTaskParametersSchema, t.Unknown()])),
    TaskInvocationParameters: t.Optional(
      t.Intersect([MaintenanceWindowTaskInvocationParametersSchema, t.Unknown()]),
    ),
    Priority: t.Optional(t.Intersect([MaintenanceWindowTaskPrioritySchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    CutoffBehavior: t.Optional(
      t.Intersect([MaintenanceWindowTaskCutoffBehaviorSchema, t.Unknown()]),
    ),
    AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
  },
  { title: 'RegisterTaskWithMaintenanceWindowRequest' },
)

export const FeatureNotAvailableExceptionSchema = t.Unknown()

export const RemoveTagsFromResourceResultSchema = t.Object({})

export const KeyListSchema = t.Array(TagKeySchema)

export const RemoveTagsFromResourceRequestSchema = t.Object(
  {
    ResourceType: t.Intersect([ResourceTypeForTaggingSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    TagKeys: t.Intersect([KeyListSchema, t.Unknown()]),
  },
  { title: 'RemoveTagsFromResourceRequest' },
)

export const ResetServiceSettingResultSchema = t.Object(
  { ServiceSetting: t.Optional(t.Intersect([ServiceSettingSchema, t.Unknown()])) },
  { description: 'The result body of the ResetServiceSetting API operation.' },
)

export const ResetServiceSettingRequestSchema = t.Object(
  { SettingId: t.Intersect([ServiceSettingIdSchema, t.Unknown()]) },
  {
    title: 'ResetServiceSettingRequest',
    description: 'The request body of the ResetServiceSetting API operation.',
  },
)

export const TokenValueSchema = t.String({ minLength: 0, maxLength: 300 })

export const StreamUrlSchema = t.String()

export const ResumeSessionResponseSchema = t.Object({
  SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
  TokenValue: t.Optional(t.Intersect([TokenValueSchema, t.Unknown()])),
  StreamUrl: t.Optional(t.Intersect([StreamUrlSchema, t.Unknown()])),
})

export const ResumeSessionRequestSchema = t.Object(
  { SessionId: t.Intersect([SessionIdSchema, t.Unknown()]) },
  { title: 'ResumeSessionRequest' },
)

export const SendAutomationSignalResultSchema = t.Object({})

export const SignalTypeSchema = t.UnionEnum(
  ['Approve', 'Reject', 'StartStep', 'StopStep', 'Resume'],
  { default: undefined },
)

export const SendAutomationSignalRequestSchema = t.Object(
  {
    AutomationExecutionId: t.Intersect([AutomationExecutionIdSchema, t.Unknown()]),
    SignalType: t.Intersect([SignalTypeSchema, t.Unknown()]),
    Payload: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
  },
  { title: 'SendAutomationSignalRequest' },
)

export const AutomationStepNotFoundExceptionSchema = t.Unknown()

export const InvalidAutomationSignalExceptionSchema = t.Unknown()

export const SendCommandResultSchema = t.Object({
  Command: t.Optional(t.Intersect([CommandSchema, t.Unknown()])),
})

export const SendCommandRequestSchema = t.Object(
  {
    InstanceIds: t.Optional(t.Intersect([InstanceIdListSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    DocumentName: t.Intersect([DocumentARNSchema, t.Unknown()]),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    DocumentHash: t.Optional(t.Intersect([DocumentHashSchema, t.Unknown()])),
    DocumentHashType: t.Optional(t.Intersect([DocumentHashTypeSchema, t.Unknown()])),
    TimeoutSeconds: t.Optional(t.Intersect([TimeoutSecondsSchema, t.Unknown()])),
    Comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    OutputS3Region: t.Optional(t.Intersect([S3RegionSchema, t.Unknown()])),
    OutputS3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    OutputS3KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    ServiceRoleArn: t.Optional(t.Intersect([ServiceRoleSchema, t.Unknown()])),
    NotificationConfig: t.Optional(t.Intersect([NotificationConfigSchema, t.Unknown()])),
    CloudWatchOutputConfig: t.Optional(t.Intersect([CloudWatchOutputConfigSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
  },
  { title: 'SendCommandRequest' },
)

export const InvalidOutputFolderSchema = t.Unknown()

export const InvalidRoleSchema = t.Unknown()

export const InvalidNotificationConfigSchema = t.Unknown()

export const StartAssociationsOnceResultSchema = t.Object({})

export const AssociationIdListSchema = t.Array(AssociationIdSchema, { minItems: 1, maxItems: 10 })

export const StartAssociationsOnceRequestSchema = t.Object(
  { AssociationIds: t.Intersect([AssociationIdListSchema, t.Unknown()]) },
  { title: 'StartAssociationsOnceRequest' },
)

export const InvalidAssociationSchema = t.Unknown()

export const StartAutomationExecutionResultSchema = t.Object({
  AutomationExecutionId: t.Optional(t.Intersect([AutomationExecutionIdSchema, t.Unknown()])),
})

export const IdempotencyTokenSchema = t.String({
  pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
  minLength: 36,
  maxLength: 36,
})

export const StartAutomationExecutionRequestSchema = t.Object(
  {
    DocumentName: t.Intersect([DocumentARNSchema, t.Unknown()]),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([ExecutionModeSchema, t.Unknown()])),
    TargetParameterName: t.Optional(t.Intersect([AutomationParameterKeySchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    TargetMaps: t.Optional(t.Intersect([TargetMapsSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    TargetLocations: t.Optional(t.Intersect([TargetLocationsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
  },
  { title: 'StartAutomationExecutionRequest' },
)

export const AutomationDefinitionNotFoundExceptionSchema = t.Unknown()

export const InvalidAutomationExecutionParametersExceptionSchema = t.Unknown()

export const AutomationExecutionLimitExceededExceptionSchema = t.Unknown()

export const AutomationDefinitionVersionNotFoundExceptionSchema = t.Unknown()

export const StartChangeRequestExecutionResultSchema = t.Object({
  AutomationExecutionId: t.Optional(t.Intersect([AutomationExecutionIdSchema, t.Unknown()])),
})

export const ChangeDetailsValueSchema = t.String({ minLength: 1, maxLength: 32768 })

export const StartChangeRequestExecutionRequestSchema = t.Object(
  {
    ScheduledTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    DocumentName: t.Intersect([DocumentARNSchema, t.Unknown()]),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([AutomationParameterMapSchema, t.Unknown()])),
    ChangeRequestName: t.Optional(t.Intersect([ChangeRequestNameSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    AutoApprove: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Runbooks: t.Intersect([RunbooksSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ScheduledEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ChangeDetails: t.Optional(t.Intersect([ChangeDetailsValueSchema, t.Unknown()])),
  },
  { title: 'StartChangeRequestExecutionRequest' },
)

export const AutomationDefinitionNotApprovedExceptionSchema = t.Unknown()

export const StartSessionResponseSchema = t.Object({
  SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
  TokenValue: t.Optional(t.Intersect([TokenValueSchema, t.Unknown()])),
  StreamUrl: t.Optional(t.Intersect([StreamUrlSchema, t.Unknown()])),
})

export const SessionManagerParameterValueSchema = t.String({ minLength: 1, maxLength: 65535 })

export const SessionManagerParameterValueListSchema = t.Array(SessionManagerParameterValueSchema)

export const SessionManagerParametersSchema = t.Record(
  t.String(),
  SessionManagerParameterValueListSchema,
)

export const StartSessionRequestSchema = t.Object(
  {
    Target: t.Intersect([SessionTargetSchema, t.Unknown()]),
    DocumentName: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([SessionReasonSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([SessionManagerParametersSchema, t.Unknown()])),
  },
  { title: 'StartSessionRequest' },
)

export const TargetNotConnectedSchema = t.Unknown()

export const StopAutomationExecutionResultSchema = t.Object({})

export const StopTypeSchema = t.UnionEnum(['Complete', 'Cancel'], { default: undefined })

export const StopAutomationExecutionRequestSchema = t.Object(
  {
    AutomationExecutionId: t.Intersect([AutomationExecutionIdSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([StopTypeSchema, t.Unknown()])),
  },
  { title: 'StopAutomationExecutionRequest' },
)

export const InvalidAutomationStatusUpdateExceptionSchema = t.Unknown()

export const TerminateSessionResponseSchema = t.Object({
  SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
})

export const TerminateSessionRequestSchema = t.Object(
  { SessionId: t.Intersect([SessionIdSchema, t.Unknown()]) },
  { title: 'TerminateSessionRequest' },
)

export const UnlabelParameterVersionResultSchema = t.Object({
  RemovedLabels: t.Optional(t.Intersect([ParameterLabelListSchema, t.Unknown()])),
  InvalidLabels: t.Optional(t.Intersect([ParameterLabelListSchema, t.Unknown()])),
})

export const UnlabelParameterVersionRequestSchema = t.Object(
  {
    Name: t.Intersect([PSParameterNameSchema, t.Unknown()]),
    ParameterVersion: t.Intersect([PSParameterVersionSchema, t.Unknown()]),
    Labels: t.Intersect([ParameterLabelListSchema, t.Unknown()]),
  },
  { title: 'UnlabelParameterVersionRequest' },
)

export const UpdateAssociationResultSchema = t.Object({
  AssociationDescription: t.Optional(t.Intersect([AssociationDescriptionSchema, t.Unknown()])),
})

export const UpdateAssociationRequestSchema = t.Object(
  {
    AssociationId: t.Intersect([AssociationIdSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    ScheduleExpression: t.Optional(t.Intersect([ScheduleExpressionSchema, t.Unknown()])),
    OutputLocation: t.Optional(t.Intersect([InstanceAssociationOutputLocationSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([DocumentARNSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    AssociationName: t.Optional(t.Intersect([AssociationNameSchema, t.Unknown()])),
    AssociationVersion: t.Optional(t.Intersect([AssociationVersionSchema, t.Unknown()])),
    AutomationTargetParameterName: t.Optional(
      t.Intersect([AutomationTargetParameterNameSchema, t.Unknown()]),
    ),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    ComplianceSeverity: t.Optional(t.Intersect([AssociationComplianceSeveritySchema, t.Unknown()])),
    SyncCompliance: t.Optional(t.Intersect([AssociationSyncComplianceSchema, t.Unknown()])),
    ApplyOnlyAtCronInterval: t.Optional(t.Intersect([ApplyOnlyAtCronIntervalSchema, t.Unknown()])),
    CalendarNames: t.Optional(t.Intersect([CalendarNameOrARNListSchema, t.Unknown()])),
    TargetLocations: t.Optional(t.Intersect([TargetLocationsSchema, t.Unknown()])),
    ScheduleOffset: t.Optional(t.Intersect([ScheduleOffsetSchema, t.Unknown()])),
    TargetMaps: t.Optional(t.Intersect([TargetMapsSchema, t.Unknown()])),
    AlarmConfiguration: t.Optional(AlarmConfigurationSchema),
  },
  { title: 'UpdateAssociationRequest' },
)

export const InvalidUpdateSchema = t.Unknown()

export const AssociationVersionLimitExceededSchema = t.Unknown()

export const UpdateAssociationStatusResultSchema = t.Object({
  AssociationDescription: t.Optional(t.Intersect([AssociationDescriptionSchema, t.Unknown()])),
})

export const UpdateAssociationStatusRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentARNSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    AssociationStatus: t.Intersect([AssociationStatusSchema, t.Unknown()]),
  },
  { title: 'UpdateAssociationStatusRequest' },
)

export const StatusUnchangedSchema = t.Unknown()

export const UpdateDocumentResultSchema = t.Object({
  DocumentDescription: t.Optional(t.Intersect([DocumentDescriptionSchema, t.Unknown()])),
})

export const UpdateDocumentRequestSchema = t.Object(
  {
    Content: t.Intersect([DocumentContentSchema, t.Unknown()]),
    Attachments: t.Optional(t.Intersect([AttachmentsSourceListSchema, t.Unknown()])),
    Name: t.Intersect([DocumentNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([DocumentDisplayNameSchema, t.Unknown()])),
    VersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    DocumentFormat: t.Optional(t.Intersect([DocumentFormatSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateDocumentRequest' },
)

export const DocumentVersionLimitExceededSchema = t.Unknown()

export const DuplicateDocumentContentSchema = t.Unknown()

export const DuplicateDocumentVersionNameSchema = t.Unknown()

export const DocumentDefaultVersionDescriptionSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DocumentNameSchema, t.Unknown()])),
    DefaultVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    DefaultVersionName: t.Optional(t.Intersect([DocumentVersionNameSchema, t.Unknown()])),
  },
  { description: 'A default version of a document.' },
)

export const UpdateDocumentDefaultVersionResultSchema = t.Object({
  Description: t.Optional(t.Intersect([DocumentDefaultVersionDescriptionSchema, t.Unknown()])),
})

export const DocumentVersionNumberSchema = t.String({ pattern: '(^[1-9][0-9]*$)' })

export const UpdateDocumentDefaultVersionRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentNameSchema, t.Unknown()]),
    DocumentVersion: t.Intersect([DocumentVersionNumberSchema, t.Unknown()]),
  },
  { title: 'UpdateDocumentDefaultVersionRequest' },
)

export const UpdateDocumentMetadataResponseSchema = t.Object({})

export const DocumentReviewActionSchema = t.UnionEnum(
  ['SendForReview', 'UpdateReview', 'Approve', 'Reject'],
  { default: undefined },
)

export const DocumentReviewsSchema = t.Object(
  {
    Action: t.Intersect([DocumentReviewActionSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([DocumentReviewCommentListSchema, t.Unknown()])),
  },
  { description: 'Information about a document approval review.' },
)

export const UpdateDocumentMetadataRequestSchema = t.Object(
  {
    Name: t.Intersect([DocumentNameSchema, t.Unknown()]),
    DocumentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    DocumentReviews: t.Intersect([DocumentReviewsSchema, t.Unknown()]),
  },
  { title: 'UpdateDocumentMetadataRequest' },
)

export const UpdateMaintenanceWindowResultSchema = t.Object({
  WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
  StartDate: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
  EndDate: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
  Schedule: t.Optional(t.Intersect([MaintenanceWindowScheduleSchema, t.Unknown()])),
  ScheduleTimezone: t.Optional(t.Intersect([MaintenanceWindowTimezoneSchema, t.Unknown()])),
  ScheduleOffset: t.Optional(t.Intersect([MaintenanceWindowOffsetSchema, t.Unknown()])),
  Duration: t.Optional(t.Intersect([MaintenanceWindowDurationHoursSchema, t.Unknown()])),
  Cutoff: t.Optional(t.Intersect([MaintenanceWindowCutoffSchema, t.Unknown()])),
  AllowUnassociatedTargets: t.Optional(
    t.Intersect([MaintenanceWindowAllowUnassociatedTargetsSchema, t.Unknown()]),
  ),
  Enabled: t.Optional(t.Intersect([MaintenanceWindowEnabledSchema, t.Unknown()])),
})

export const UpdateMaintenanceWindowRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([MaintenanceWindowStringDateTimeSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([MaintenanceWindowScheduleSchema, t.Unknown()])),
    ScheduleTimezone: t.Optional(t.Intersect([MaintenanceWindowTimezoneSchema, t.Unknown()])),
    ScheduleOffset: t.Optional(t.Intersect([MaintenanceWindowOffsetSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([MaintenanceWindowDurationHoursSchema, t.Unknown()])),
    Cutoff: t.Optional(t.Intersect([MaintenanceWindowCutoffSchema, t.Unknown()])),
    AllowUnassociatedTargets: t.Optional(
      t.Intersect([MaintenanceWindowAllowUnassociatedTargetsSchema, t.Unknown()]),
    ),
    Enabled: t.Optional(t.Intersect([MaintenanceWindowEnabledSchema, t.Unknown()])),
    Replace: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateMaintenanceWindowRequest' },
)

export const UpdateMaintenanceWindowTargetResultSchema = t.Object({
  WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
  WindowTargetId: t.Optional(t.Intersect([MaintenanceWindowTargetIdSchema, t.Unknown()])),
  Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
  OwnerInformation: t.Optional(t.Intersect([OwnerInformationSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
})

export const UpdateMaintenanceWindowTargetRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    WindowTargetId: t.Intersect([MaintenanceWindowTargetIdSchema, t.Unknown()]),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    OwnerInformation: t.Optional(t.Intersect([OwnerInformationSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
    Replace: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateMaintenanceWindowTargetRequest' },
)

export const UpdateMaintenanceWindowTaskResultSchema = t.Object({
  WindowId: t.Optional(t.Intersect([MaintenanceWindowIdSchema, t.Unknown()])),
  WindowTaskId: t.Optional(t.Intersect([MaintenanceWindowTaskIdSchema, t.Unknown()])),
  Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
  TaskArn: t.Optional(t.Intersect([MaintenanceWindowTaskArnSchema, t.Unknown()])),
  ServiceRoleArn: t.Optional(t.Intersect([ServiceRoleSchema, t.Unknown()])),
  TaskParameters: t.Optional(t.Intersect([MaintenanceWindowTaskParametersSchema, t.Unknown()])),
  TaskInvocationParameters: t.Optional(
    t.Intersect([MaintenanceWindowTaskInvocationParametersSchema, t.Unknown()]),
  ),
  Priority: t.Optional(t.Intersect([MaintenanceWindowTaskPrioritySchema, t.Unknown()])),
  MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
  MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
  LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
  CutoffBehavior: t.Optional(t.Intersect([MaintenanceWindowTaskCutoffBehaviorSchema, t.Unknown()])),
  AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
})

export const UpdateMaintenanceWindowTaskRequestSchema = t.Object(
  {
    WindowId: t.Intersect([MaintenanceWindowIdSchema, t.Unknown()]),
    WindowTaskId: t.Intersect([MaintenanceWindowTaskIdSchema, t.Unknown()]),
    Targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    TaskArn: t.Optional(t.Intersect([MaintenanceWindowTaskArnSchema, t.Unknown()])),
    ServiceRoleArn: t.Optional(t.Intersect([ServiceRoleSchema, t.Unknown()])),
    TaskParameters: t.Optional(t.Intersect([MaintenanceWindowTaskParametersSchema, t.Unknown()])),
    TaskInvocationParameters: t.Optional(
      t.Intersect([MaintenanceWindowTaskInvocationParametersSchema, t.Unknown()]),
    ),
    Priority: t.Optional(t.Intersect([MaintenanceWindowTaskPrioritySchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([MaxConcurrencySchema, t.Unknown()])),
    MaxErrors: t.Optional(t.Intersect([MaxErrorsSchema, t.Unknown()])),
    LoggingInfo: t.Optional(t.Intersect([LoggingInfoSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([MaintenanceWindowNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([MaintenanceWindowDescriptionSchema, t.Unknown()])),
    Replace: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CutoffBehavior: t.Optional(
      t.Intersect([MaintenanceWindowTaskCutoffBehaviorSchema, t.Unknown()]),
    ),
    AlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
  },
  { title: 'UpdateMaintenanceWindowTaskRequest' },
)

export const UpdateManagedInstanceRoleResultSchema = t.Object({})

export const UpdateManagedInstanceRoleRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([ManagedInstanceIdSchema, t.Unknown()]),
    IamRole: t.Intersect([IamRoleSchema, t.Unknown()]),
  },
  { title: 'UpdateManagedInstanceRoleRequest' },
)

export const UpdateOpsItemResponseSchema = t.Object({})

export const OpsItemOpsDataKeysListSchema = t.Array(StringSchema)

export const UpdateOpsItemRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([OpsItemDescriptionSchema, t.Unknown()])),
    OperationalData: t.Optional(t.Intersect([OpsItemOperationalDataSchema, t.Unknown()])),
    OperationalDataToDelete: t.Optional(t.Intersect([OpsItemOpsDataKeysListSchema, t.Unknown()])),
    Notifications: t.Optional(t.Intersect([OpsItemNotificationsSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([OpsItemPrioritySchema, t.Unknown()])),
    RelatedOpsItems: t.Optional(t.Intersect([RelatedOpsItemsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OpsItemStatusSchema, t.Unknown()])),
    OpsItemId: t.Intersect([OpsItemIdSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([OpsItemTitleSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([OpsItemCategorySchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([OpsItemSeveritySchema, t.Unknown()])),
    ActualStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ActualEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    PlannedStartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    PlannedEndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    OpsItemArn: t.Optional(t.Intersect([OpsItemArnSchema, t.Unknown()])),
  },
  { title: 'UpdateOpsItemRequest' },
)

export const UpdateOpsMetadataResultSchema = t.Object({
  OpsMetadataArn: t.Optional(t.Intersect([OpsMetadataArnSchema, t.Unknown()])),
})

export const MetadataKeySchema = t.String({ pattern: '^(?!\\s*$).+', minLength: 1, maxLength: 256 })

export const MetadataKeysToDeleteListSchema = t.Array(MetadataKeySchema, {
  minItems: 1,
  maxItems: 10,
})

export const UpdateOpsMetadataRequestSchema = t.Object(
  {
    OpsMetadataArn: t.Intersect([OpsMetadataArnSchema, t.Unknown()]),
    MetadataToUpdate: t.Optional(t.Intersect([MetadataMapSchema, t.Unknown()])),
    KeysToDelete: t.Optional(t.Intersect([MetadataKeysToDeleteListSchema, t.Unknown()])),
  },
  { title: 'UpdateOpsMetadataRequest' },
)

export const OpsMetadataKeyLimitExceededExceptionSchema = t.Unknown()

export const UpdatePatchBaselineResultSchema = t.Object({
  BaselineId: t.Optional(t.Intersect([BaselineIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([BaselineNameSchema, t.Unknown()])),
  OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
  GlobalFilters: t.Optional(t.Intersect([PatchFilterGroupSchema, t.Unknown()])),
  ApprovalRules: t.Optional(t.Intersect([PatchRuleGroupSchema, t.Unknown()])),
  ApprovedPatches: t.Optional(t.Intersect([PatchIdListSchema, t.Unknown()])),
  ApprovedPatchesComplianceLevel: t.Optional(
    t.Intersect([PatchComplianceLevelSchema, t.Unknown()]),
  ),
  ApprovedPatchesEnableNonSecurity: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RejectedPatches: t.Optional(t.Intersect([PatchIdListSchema, t.Unknown()])),
  RejectedPatchesAction: t.Optional(t.Intersect([PatchActionSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  ModifiedDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([BaselineDescriptionSchema, t.Unknown()])),
  Sources: t.Optional(t.Intersect([PatchSourceListSchema, t.Unknown()])),
})

export const UpdatePatchBaselineRequestSchema = t.Object(
  {
    BaselineId: t.Intersect([BaselineIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([BaselineNameSchema, t.Unknown()])),
    GlobalFilters: t.Optional(t.Intersect([PatchFilterGroupSchema, t.Unknown()])),
    ApprovalRules: t.Optional(t.Intersect([PatchRuleGroupSchema, t.Unknown()])),
    ApprovedPatches: t.Optional(t.Intersect([PatchIdListSchema, t.Unknown()])),
    ApprovedPatchesComplianceLevel: t.Optional(
      t.Intersect([PatchComplianceLevelSchema, t.Unknown()]),
    ),
    ApprovedPatchesEnableNonSecurity: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RejectedPatches: t.Optional(t.Intersect([PatchIdListSchema, t.Unknown()])),
    RejectedPatchesAction: t.Optional(t.Intersect([PatchActionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([BaselineDescriptionSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([PatchSourceListSchema, t.Unknown()])),
    Replace: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdatePatchBaselineRequest' },
)

export const UpdateResourceDataSyncResultSchema = t.Object({})

export const UpdateResourceDataSyncRequestSchema = t.Object(
  {
    SyncName: t.Intersect([ResourceDataSyncNameSchema, t.Unknown()]),
    SyncType: t.Intersect([ResourceDataSyncTypeSchema, t.Unknown()]),
    SyncSource: t.Intersect([ResourceDataSyncSourceSchema, t.Unknown()]),
  },
  { title: 'UpdateResourceDataSyncRequest' },
)

export const ResourceDataSyncConflictExceptionSchema = t.Unknown()

export const UpdateServiceSettingResultSchema = t.Object(
  {},
  { description: 'The result body of the UpdateServiceSetting API operation.' },
)

export const UpdateServiceSettingRequestSchema = t.Object(
  {
    SettingId: t.Intersect([ServiceSettingIdSchema, t.Unknown()]),
    SettingValue: t.Intersect([ServiceSettingValueSchema, t.Unknown()]),
  },
  {
    title: 'UpdateServiceSettingRequest',
    description: 'The request body of the UpdateServiceSetting API operation.',
  },
)

export const AttributeNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const InventoryResultItemKeySchema = t.String()

export const MaintenanceWindowTaskParameterNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const OpsAggregatorValueKeySchema = t.String({ minLength: 1, maxLength: 32 })

export const OpsEntityItemKeySchema = t.String()

export const OpsItemDataKeySchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 128,
})

export const ParameterNameSchema = t.String()

export const SessionManagerParameterNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const TargetMapKeySchema = t.String({ minLength: 1, maxLength: 50 })
