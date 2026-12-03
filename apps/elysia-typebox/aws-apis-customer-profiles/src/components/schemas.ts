import { t } from 'elysia'

export const NameSchema = t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 })

export const String1To255Schema = t.String({ minLength: 1, maxLength: 255 })

export const RequestValueListSchema = t.Array(String1To255Schema)

export const AddProfileKeyResponseSchema = t.Object({
  KeyName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  Values: t.Optional(t.Intersect([RequestValueListSchema, t.Unknown()])),
})

export const BadRequestExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ExpirationDaysIntegerSchema = t.Integer({ minimum: 1, maximum: 1098 })

export const EncryptionKeySchema = t.String({ minLength: 0, maxLength: 255 })

export const SqsQueueUrlSchema = t.String({ minLength: 0, maxLength: 255 })

export const OptionalBooleanSchema = t.Boolean()

export const JobScheduleDayOfTheWeekSchema = t.UnionEnum(
  ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'],
  { default: undefined },
)

export const JobScheduleTimeSchema = t.String({
  pattern: '^([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$',
  minLength: 3,
  maxLength: 5,
})

export const JobScheduleSchema = t.Object(
  {
    DayOfTheWeek: t.Intersect([JobScheduleDayOfTheWeekSchema, t.Unknown()]),
    Time: t.Intersect([JobScheduleTimeSchema, t.Unknown()]),
  },
  {
    description:
      'The day and time when do you want to start the Identity Resolution Job every week.',
  },
)

export const MatchingAttributesSchema = t.Array(String1To255Schema, { minItems: 1, maxItems: 20 })

export const MatchingAttributesListSchema = t.Array(MatchingAttributesSchema, {
  minItems: 1,
  maxItems: 10,
})

export const ConsolidationSchema = t.Object(
  { MatchingAttributesList: t.Intersect([MatchingAttributesListSchema, t.Unknown()]) },
  { description: 'The matching criteria to be used during the auto-merging process. ' },
)

export const ConflictResolvingModelSchema = t.UnionEnum(['RECENCY', 'SOURCE'], {
  default: undefined,
})

export const ConflictResolutionSchema = t.Object(
  {
    ConflictResolvingModel: t.Intersect([ConflictResolvingModelSchema, t.Unknown()]),
    SourceName: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  },
  {
    description:
      'How the auto-merging process should resolve conflicts between different profiles.',
  },
)

export const Double0To1Schema = t.Number({ format: 'double', minimum: 0, maximum: 1 })

export const AutoMergingSchema = t.Object(
  {
    Enabled: t.Intersect([OptionalBooleanSchema, t.Unknown()]),
    Consolidation: t.Optional(t.Intersect([ConsolidationSchema, t.Unknown()])),
    ConflictResolution: t.Optional(t.Intersect([ConflictResolutionSchema, t.Unknown()])),
    MinAllowedConfidenceScoreForMerging: t.Optional(t.Intersect([Double0To1Schema, t.Unknown()])),
  },
  { description: 'Configuration settings for how to perform the auto-merging of profiles.' },
)

export const S3BucketNameSchema = t.String({
  pattern: '^[a-z0-9.-]+$',
  minLength: 3,
  maxLength: 63,
})

export const S3KeyNameCustomerOutputConfigSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 800,
})

export const S3ExportingConfigSchema = t.Object(
  {
    S3BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    S3KeyName: t.Optional(t.Intersect([S3KeyNameCustomerOutputConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration information about the S3 bucket where Identity Resolution Jobs write result files.',
  },
)

export const ExportingConfigSchema = t.Object(
  { S3Exporting: t.Optional(t.Intersect([S3ExportingConfigSchema, t.Unknown()])) },
  {
    description:
      '<p>Configuration information about the S3 bucket where Identity Resolution Jobs writes result files. </p> <note> <p>You need to give Customer Profiles service principal write permission to your S3 bucket. Otherwise, you\'ll get an exception in the API response. For an example policy, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/cross-service-confused-deputy-prevention.html#customer-profiles-cross-service">Amazon Connect Customer Profiles cross-service confused deputy prevention</a>. </p> </note>',
  },
)

export const MatchingResponseSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([OptionalBooleanSchema, t.Unknown()])),
    JobSchedule: t.Optional(t.Intersect([JobScheduleSchema, t.Unknown()])),
    AutoMerging: t.Optional(t.Intersect([AutoMergingSchema, t.Unknown()])),
    ExportingConfig: t.Optional(t.Intersect([ExportingConfigSchema, t.Unknown()])),
  },
  { description: 'The flag that enables the matching process of duplicate profiles.' },
)

export const TimestampSchema = t.Date()

export const TagValueSchema = t.String({ maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const CreateDomainResponseSchema = t.Object({
  DomainName: t.Intersect([NameSchema, t.Unknown()]),
  DefaultExpirationDays: t.Intersect([ExpirationDaysIntegerSchema, t.Unknown()]),
  DefaultEncryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
  DeadLetterQueueUrl: t.Optional(t.Intersect([SqsQueueUrlSchema, t.Unknown()])),
  Matching: t.Optional(t.Intersect([MatchingResponseSchema, t.Unknown()])),
  CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  LastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const UuidSchema = t.String({ pattern: '[a-f0-9]{32}' })

export const CreateIntegrationWorkflowResponseSchema = t.Object({
  WorkflowId: t.Intersect([UuidSchema, t.Unknown()]),
  Message: t.Intersect([String1To255Schema, t.Unknown()]),
})

export const FlowDescriptionSchema = t.String({ pattern: '[\\w!@#\\-.?,\\s]*', maxLength: 2048 })

export const FlowNameSchema = t.String({ pattern: '[a-zA-Z0-9][\\w!@#.-]+', maxLength: 256 })

export const KmsArnSchema = t.String({
  pattern: 'arn:aws:kms:.*:[0-9]+:.*',
  minLength: 20,
  maxLength: 2048,
})

export const ConnectorProfileNameSchema = t.String({ pattern: '[\\w/!@#+=.-]+', maxLength: 256 })

export const SourceConnectorTypeSchema = t.UnionEnum(
  ['Salesforce', 'Marketo', 'Zendesk', 'Servicenow', 'S3'],
  { default: undefined },
)

export const DatetimeTypeFieldNameSchema = t.String({ pattern: '.*', maxLength: 256 })

export const IncrementalPullConfigSchema = t.Object(
  { DatetimeTypeFieldName: t.Optional(t.Intersect([DatetimeTypeFieldNameSchema, t.Unknown()])) },
  {
    description:
      'Specifies the configuration used when importing incremental records from the source.',
  },
)

export const ObjectSchema = t.String({ pattern: '\\S+', maxLength: 512 })

export const MarketoSourcePropertiesSchema = t.Object(
  { Object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: 'The properties that are applied when Marketo is being used as a source.' },
)

export const BucketNameSchema = t.String({ pattern: '\\S+', minLength: 3, maxLength: 63 })

export const BucketPrefixSchema = t.String({ pattern: '.*', maxLength: 512 })

export const S3SourcePropertiesSchema = t.Object(
  {
    BucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    BucketPrefix: t.Optional(t.Intersect([BucketPrefixSchema, t.Unknown()])),
  },
  {
    description: 'The properties that are applied when Amazon S3 is being used as the flow source.',
  },
)

export const BooleanSchema = t.Boolean()

export const SalesforceSourcePropertiesSchema = t.Object(
  {
    Object: t.Intersect([ObjectSchema, t.Unknown()]),
    EnableDynamicFieldUpdate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeDeletedRecords: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The properties that are applied when Salesforce is being used as a source.' },
)

export const ServiceNowSourcePropertiesSchema = t.Object(
  { Object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: 'The properties that are applied when ServiceNow is being used as a source.' },
)

export const ZendeskSourcePropertiesSchema = t.Object(
  { Object: t.Intersect([ObjectSchema, t.Unknown()]) },
  { description: 'The properties that are applied when using Zendesk as a flow source.' },
)

export const SourceConnectorPropertiesSchema = t.Object(
  {
    Marketo: t.Optional(t.Intersect([MarketoSourcePropertiesSchema, t.Unknown()])),
    S3: t.Optional(t.Intersect([S3SourcePropertiesSchema, t.Unknown()])),
    Salesforce: t.Optional(t.Intersect([SalesforceSourcePropertiesSchema, t.Unknown()])),
    ServiceNow: t.Optional(t.Intersect([ServiceNowSourcePropertiesSchema, t.Unknown()])),
    Zendesk: t.Optional(t.Intersect([ZendeskSourcePropertiesSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the information that is required to query a particular Amazon AppFlow connector. Customer Profiles supports Salesforce, Zendesk, Marketo, ServiceNow and Amazon S3.',
  },
)

export const SourceFlowConfigSchema = t.Object(
  {
    ConnectorProfileName: t.Optional(t.Intersect([ConnectorProfileNameSchema, t.Unknown()])),
    ConnectorType: t.Intersect([SourceConnectorTypeSchema, t.Unknown()]),
    IncrementalPullConfig: t.Optional(t.Intersect([IncrementalPullConfigSchema, t.Unknown()])),
    SourceConnectorProperties: t.Intersect([SourceConnectorPropertiesSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about the configuration of the source connector used in the flow.',
  },
)

export const MarketoConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'GREATER_THAN',
    'BETWEEN',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const S3ConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'GREATER_THAN',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'NOT_EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const SalesforceConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'LESS_THAN',
    'CONTAINS',
    'GREATER_THAN',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'NOT_EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const ServiceNowConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'CONTAINS',
    'LESS_THAN',
    'GREATER_THAN',
    'BETWEEN',
    'LESS_THAN_OR_EQUAL_TO',
    'GREATER_THAN_OR_EQUAL_TO',
    'EQUAL_TO',
    'NOT_EQUAL_TO',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const ZendeskConnectorOperatorSchema = t.UnionEnum(
  [
    'PROJECTION',
    'GREATER_THAN',
    'ADDITION',
    'MULTIPLICATION',
    'DIVISION',
    'SUBTRACTION',
    'MASK_ALL',
    'MASK_FIRST_N',
    'MASK_LAST_N',
    'VALIDATE_NON_NULL',
    'VALIDATE_NON_ZERO',
    'VALIDATE_NON_NEGATIVE',
    'VALIDATE_NUMERIC',
    'NO_OP',
  ],
  { default: undefined },
)

export const ConnectorOperatorSchema = t.Object(
  {
    Marketo: t.Optional(t.Intersect([MarketoConnectorOperatorSchema, t.Unknown()])),
    S3: t.Optional(t.Intersect([S3ConnectorOperatorSchema, t.Unknown()])),
    Salesforce: t.Optional(t.Intersect([SalesforceConnectorOperatorSchema, t.Unknown()])),
    ServiceNow: t.Optional(t.Intersect([ServiceNowConnectorOperatorSchema, t.Unknown()])),
    Zendesk: t.Optional(t.Intersect([ZendeskConnectorOperatorSchema, t.Unknown()])),
  },
  { description: 'The operation to be performed on the provided source fields.' },
)

export const DestinationFieldSchema = t.String({ pattern: '.*', maxLength: 256 })

export const StringTo2048Schema = t.String({ pattern: '.*', maxLength: 2048 })

export const SourceFieldsSchema = t.Array(StringTo2048Schema)

export const PropertySchema = t.String({ pattern: '.+', maxLength: 2048 })

export const TaskPropertiesMapSchema = t.Record(t.String(), PropertySchema)

export const TaskTypeSchema = t.UnionEnum(
  ['Arithmetic', 'Filter', 'Map', 'Mask', 'Merge', 'Truncate', 'Validate'],
  { default: undefined },
)

export const TaskSchema = t.Object(
  {
    ConnectorOperator: t.Optional(t.Intersect([ConnectorOperatorSchema, t.Unknown()])),
    DestinationField: t.Optional(t.Intersect([DestinationFieldSchema, t.Unknown()])),
    SourceFields: t.Intersect([SourceFieldsSchema, t.Unknown()]),
    TaskProperties: t.Optional(t.Intersect([TaskPropertiesMapSchema, t.Unknown()])),
    TaskType: t.Intersect([TaskTypeSchema, t.Unknown()]),
  },
  {
    description:
      'A class for modeling different type of tasks. Task implementation varies based on the TaskType.',
  },
)

export const TasksSchema = t.Array(TaskSchema)

export const TriggerTypeSchema = t.UnionEnum(['Scheduled', 'Event', 'OnDemand'], {
  default: undefined,
})

export const ScheduleExpressionSchema = t.String({ pattern: '.*', maxLength: 256 })

export const DataPullModeSchema = t.UnionEnum(['Incremental', 'Complete'], { default: undefined })

export const DateSchema = t.Date()

export const TimezoneSchema = t.String({ pattern: '.*', maxLength: 256 })

export const ScheduleOffsetSchema = t.Integer({ minimum: 0, maximum: 36000 })

export const ScheduledTriggerPropertiesSchema = t.Object(
  {
    ScheduleExpression: t.Intersect([ScheduleExpressionSchema, t.Unknown()]),
    DataPullMode: t.Optional(t.Intersect([DataPullModeSchema, t.Unknown()])),
    ScheduleStartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ScheduleEndTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([TimezoneSchema, t.Unknown()])),
    ScheduleOffset: t.Optional(t.Intersect([ScheduleOffsetSchema, t.Unknown()])),
    FirstExecutionFrom: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the configuration details of a scheduled-trigger flow that you define. Currently, these settings only apply to the scheduled-trigger type.',
  },
)

export const TriggerPropertiesSchema = t.Object(
  { Scheduled: t.Optional(t.Intersect([ScheduledTriggerPropertiesSchema, t.Unknown()])) },
  {
    description:
      'Specifies the configuration details that control the trigger for a flow. Currently, these settings only apply to the Scheduled trigger type.',
  },
)

export const TriggerConfigSchema = t.Object(
  {
    TriggerType: t.Intersect([TriggerTypeSchema, t.Unknown()]),
    TriggerProperties: t.Optional(t.Intersect([TriggerPropertiesSchema, t.Unknown()])),
  },
  {
    description:
      'The trigger settings that determine how and when Amazon AppFlow runs the specified flow.',
  },
)

export const FlowDefinitionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([FlowDescriptionSchema, t.Unknown()])),
    FlowName: t.Intersect([FlowNameSchema, t.Unknown()]),
    KmsArn: t.Intersect([KmsArnSchema, t.Unknown()]),
    SourceFlowConfig: t.Intersect([SourceFlowConfigSchema, t.Unknown()]),
    Tasks: t.Intersect([TasksSchema, t.Unknown()]),
    TriggerConfig: t.Intersect([TriggerConfigSchema, t.Unknown()]),
  },
  {
    description:
      'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
  },
)

export const BatchSchema = t.Object(
  {
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Batch defines the boundaries for ingestion for each step in <code>APPFLOW_INTEGRATION</code> workflow. <code>APPFLOW_INTEGRATION</code> workflow splits ingestion based on these boundaries.',
  },
)

export const BatchesSchema = t.Array(BatchSchema)

export const AppflowIntegrationSchema = t.Object(
  {
    FlowDefinition: FlowDefinitionSchema,
    Batches: t.Optional(t.Intersect([BatchesSchema, t.Unknown()])),
  },
  { description: 'Details for workflow of type <code>APPFLOW_INTEGRATION</code>.' },
)

export const CreateProfileResponseSchema = t.Object({
  ProfileId: t.Intersect([UuidSchema, t.Unknown()]),
})

export const MessageSchema = t.String()

export const DeleteDomainResponseSchema = t.Object({
  Message: t.Intersect([MessageSchema, t.Unknown()]),
})

export const DeleteIntegrationResponseSchema = t.Object({
  Message: t.Intersect([MessageSchema, t.Unknown()]),
})

export const DeleteProfileResponseSchema = t.Object({
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
})

export const DeleteProfileKeyResponseSchema = t.Object({
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
})

export const DeleteProfileObjectResponseSchema = t.Object({
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
})

export const DeleteProfileObjectTypeResponseSchema = t.Object({
  Message: t.Intersect([MessageSchema, t.Unknown()]),
})

export const DeleteWorkflowResponseSchema = t.Object({})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const GetAutoMergingPreviewResponseSchema = t.Object({
  DomainName: t.Intersect([NameSchema, t.Unknown()]),
  NumberOfMatchesInSample: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  NumberOfProfilesInSample: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  NumberOfProfilesWillBeMerged: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
})

export const DomainStatsSchema = t.Object(
  {
    ProfileCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MeteringProfileCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ObjectCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    TotalSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Usage-specific statistics about the domain.' },
)

export const GetDomainResponseSchema = t.Object({
  DomainName: t.Intersect([NameSchema, t.Unknown()]),
  DefaultExpirationDays: t.Optional(t.Intersect([ExpirationDaysIntegerSchema, t.Unknown()])),
  DefaultEncryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
  DeadLetterQueueUrl: t.Optional(t.Intersect([SqsQueueUrlSchema, t.Unknown()])),
  Stats: t.Optional(t.Intersect([DomainStatsSchema, t.Unknown()])),
  Matching: t.Optional(t.Intersect([MatchingResponseSchema, t.Unknown()])),
  CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  LastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const IdentityResolutionJobStatusSchema = t.UnionEnum(
  [
    'PENDING',
    'PREPROCESSING',
    'FIND_MATCHING',
    'MERGING',
    'COMPLETED',
    'PARTIAL_SUCCESS',
    'FAILED',
  ],
  { default: undefined },
)

export const S3KeyNameSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1024 })

export const S3ExportingLocationSchema = t.Object(
  {
    S3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    S3KeyName: t.Optional(t.Intersect([S3KeyNameSchema, t.Unknown()])),
  },
  { description: 'The S3 location where Identity Resolution Jobs write result files.' },
)

export const ExportingLocationSchema = t.Object(
  { S3Exporting: t.Optional(t.Intersect([S3ExportingLocationSchema, t.Unknown()])) },
  { description: 'The S3 location where Identity Resolution Jobs write result files.' },
)

export const JobStatsSchema = t.Object(
  {
    NumberOfProfilesReviewed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    NumberOfMatchesFound: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    NumberOfMergesDone: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Statistics about the Identity Resolution Job.' },
)

export const GetIdentityResolutionJobResponseSchema = t.Object({
  DomainName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([IdentityResolutionJobStatusSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([StringTo2048Schema, t.Unknown()])),
  JobStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  JobEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  JobExpirationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  AutoMerging: t.Optional(t.Intersect([AutoMergingSchema, t.Unknown()])),
  ExportingLocation: t.Optional(t.Intersect([ExportingLocationSchema, t.Unknown()])),
  JobStats: t.Optional(t.Intersect([JobStatsSchema, t.Unknown()])),
})

export const TypeNameSchema = t.String({
  pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
  minLength: 1,
  maxLength: 255,
})

export const ObjectTypeNamesSchema = t.Record(t.String(), TypeNameSchema)

export const GetIntegrationResponseSchema = t.Object({
  DomainName: t.Intersect([NameSchema, t.Unknown()]),
  Uri: t.Intersect([String1To255Schema, t.Unknown()]),
  ObjectTypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
  CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  LastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  ObjectTypeNames: t.Optional(t.Intersect([ObjectTypeNamesSchema, t.Unknown()])),
  WorkflowId: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  IsUnstructured: t.Optional(t.Intersect([OptionalBooleanSchema, t.Unknown()])),
})

export const TokenSchema = t.String({ minLength: 1, maxLength: 1024 })

export const MatchesNumberSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ProfileIdListSchema = t.Array(UuidSchema)

export const DoubleSchema = t.Number({ format: 'double' })

export const MatchItemSchema = t.Object(
  {
    MatchId: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    ProfileIds: t.Optional(t.Intersect([ProfileIdListSchema, t.Unknown()])),
    ConfidenceScore: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The Match group object.' },
)

export const MatchesListSchema = t.Array(MatchItemSchema)

export const GetMatchesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  MatchGenerationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  PotentialMatches: t.Optional(t.Intersect([MatchesNumberSchema, t.Unknown()])),
  Matches: t.Optional(t.Intersect([MatchesListSchema, t.Unknown()])),
})

export const TextSchema = t.String({ minLength: 1, maxLength: 1000 })

export const FieldContentTypeSchema = t.UnionEnum(
  ['STRING', 'NUMBER', 'PHONE_NUMBER', 'EMAIL_ADDRESS', 'NAME'],
  { default: undefined },
)

export const ObjectTypeFieldSchema = t.Object(
  {
    Source: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([FieldContentTypeSchema, t.Unknown()])),
  },
  { description: 'Represents a field in a ProfileObjectType.' },
)

export const FieldMapSchema = t.Record(t.String(), ObjectTypeFieldSchema)

export const StandardIdentifierSchema = t.UnionEnum(
  ['PROFILE', 'ASSET', 'CASE', 'UNIQUE', 'SECONDARY', 'LOOKUP_ONLY', 'NEW_ONLY', 'ORDER'],
  { default: undefined },
)

export const StandardIdentifierListSchema = t.Array(StandardIdentifierSchema)

export const FieldNameListSchema = t.Array(NameSchema)

export const ObjectTypeKeySchema = t.Object(
  {
    StandardIdentifiers: t.Optional(t.Intersect([StandardIdentifierListSchema, t.Unknown()])),
    FieldNames: t.Optional(t.Intersect([FieldNameListSchema, t.Unknown()])),
  },
  {
    description:
      'An object that defines the Key element of a ProfileObject. A Key is a special element that can be used to search for a customer profile.',
  },
)

export const ObjectTypeKeyListSchema = t.Array(ObjectTypeKeySchema)

export const KeyMapSchema = t.Record(t.String(), ObjectTypeKeyListSchema)

export const GetProfileObjectTypeResponseSchema = t.Object({
  ObjectTypeName: t.Intersect([TypeNameSchema, t.Unknown()]),
  Description: t.Intersect([TextSchema, t.Unknown()]),
  TemplateId: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  ExpirationDays: t.Optional(t.Intersect([ExpirationDaysIntegerSchema, t.Unknown()])),
  EncryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
  AllowProfileCreation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  SourceLastUpdatedTimestampFormat: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  Fields: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
  Keys: t.Optional(t.Intersect([KeyMapSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const GetProfileObjectTypeTemplateResponseSchema = t.Object({
  TemplateId: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  SourceName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  SourceObject: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  AllowProfileCreation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  SourceLastUpdatedTimestampFormat: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  Fields: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
  Keys: t.Optional(t.Intersect([KeyMapSchema, t.Unknown()])),
})

export const WorkflowTypeSchema = t.Literal('APPFLOW_INTEGRATION')

export const StatusSchema = t.UnionEnum(
  ['NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'FAILED', 'SPLIT', 'RETRY', 'CANCELLED'],
  { default: undefined },
)

export const AppflowIntegrationWorkflowAttributesSchema = t.Object(
  {
    SourceConnectorType: t.Intersect([SourceConnectorTypeSchema, t.Unknown()]),
    ConnectorProfileName: t.Intersect([ConnectorProfileNameSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  },
  {
    description:
      'Structure holding all <code>APPFLOW_INTEGRATION</code> specific workflow attributes.',
  },
)

export const WorkflowAttributesSchema = t.Object(
  {
    AppflowIntegration: t.Optional(
      t.Intersect([AppflowIntegrationWorkflowAttributesSchema, t.Unknown()]),
    ),
  },
  { description: 'Structure to hold workflow attributes.' },
)

export const AppflowIntegrationWorkflowMetricsSchema = t.Object(
  {
    RecordsProcessed: t.Intersect([LongSchema, t.Unknown()]),
    StepsCompleted: t.Intersect([LongSchema, t.Unknown()]),
    TotalSteps: t.Intersect([LongSchema, t.Unknown()]),
  },
  {
    description:
      'Workflow specific execution metrics for <code>APPFLOW_INTEGRATION</code> workflow.',
  },
)

export const WorkflowMetricsSchema = t.Object(
  {
    AppflowIntegration: t.Optional(
      t.Intersect([AppflowIntegrationWorkflowMetricsSchema, t.Unknown()]),
    ),
  },
  { description: 'Generic object containing workflow execution metrics.' },
)

export const GetWorkflowResponseSchema = t.Object({
  WorkflowId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
  WorkflowType: t.Optional(t.Intersect([WorkflowTypeSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  ErrorDescription: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  StartDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Attributes: t.Optional(t.Intersect([WorkflowAttributesSchema, t.Unknown()])),
  Metrics: t.Optional(t.Intersect([WorkflowMetricsSchema, t.Unknown()])),
})

export const AppflowIntegrationWorkflowStepSchema = t.Object(
  {
    FlowName: t.Intersect([FlowNameSchema, t.Unknown()]),
    Status: t.Intersect([StatusSchema, t.Unknown()]),
    ExecutionMessage: t.Intersect([String1To255Schema, t.Unknown()]),
    RecordsProcessed: t.Intersect([LongSchema, t.Unknown()]),
    BatchRecordsStartTime: t.Intersect([String1To255Schema, t.Unknown()]),
    BatchRecordsEndTime: t.Intersect([String1To255Schema, t.Unknown()]),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    LastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Workflow step details for <code>APPFLOW_INTEGRATION</code> workflow.' },
)

export const WorkflowStepItemSchema = t.Object(
  {
    AppflowIntegration: t.Optional(
      t.Intersect([AppflowIntegrationWorkflowStepSchema, t.Unknown()]),
    ),
  },
  { description: 'List containing steps in workflow.' },
)

export const WorkflowStepsListSchema = t.Array(WorkflowStepItemSchema)

export const GetWorkflowStepsResponseSchema = t.Object({
  WorkflowId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
  WorkflowType: t.Optional(t.Intersect([WorkflowTypeSchema, t.Unknown()])),
  Items: t.Optional(t.Intersect([WorkflowStepsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListIntegrationItemSchema = t.Object(
  {
    DomainName: t.Intersect([NameSchema, t.Unknown()]),
    Uri: t.Intersect([String1To255Schema, t.Unknown()]),
    ObjectTypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    LastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    ObjectTypeNames: t.Optional(t.Intersect([ObjectTypeNamesSchema, t.Unknown()])),
    WorkflowId: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    IsUnstructured: t.Optional(t.Intersect([OptionalBooleanSchema, t.Unknown()])),
  },
  { description: 'An integration in list of integrations.' },
)

export const IntegrationListSchema = t.Array(ListIntegrationItemSchema)

export const ListAccountIntegrationsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([IntegrationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListDomainItemSchema = t.Object(
  {
    DomainName: t.Intersect([NameSchema, t.Unknown()]),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    LastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'An object in a list that represents a domain.' },
)

export const DomainListSchema = t.Array(ListDomainItemSchema)

export const ListDomainsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([DomainListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const IdentityResolutionJobSchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    JobId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([IdentityResolutionJobStatusSchema, t.Unknown()])),
    JobStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    JobEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    JobStats: t.Optional(t.Intersect([JobStatsSchema, t.Unknown()])),
    ExportingLocation: t.Optional(t.Intersect([ExportingLocationSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringTo2048Schema, t.Unknown()])),
  },
  { description: 'Information about the Identity Resolution Job.' },
)

export const IdentityResolutionJobsListSchema = t.Array(IdentityResolutionJobSchema)

export const ListIdentityResolutionJobsResponseSchema = t.Object({
  IdentityResolutionJobsList: t.Optional(
    t.Intersect([IdentityResolutionJobsListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListIntegrationsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([IntegrationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListProfileObjectTypeTemplateItemSchema = t.Object(
  {
    TemplateId: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    SourceName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    SourceObject: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  },
  { description: 'A ProfileObjectTypeTemplate in a list of ProfileObjectTypeTemplates.' },
)

export const ProfileObjectTypeTemplateListSchema = t.Array(ListProfileObjectTypeTemplateItemSchema)

export const ListProfileObjectTypeTemplatesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ProfileObjectTypeTemplateListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListProfileObjectTypeItemSchema = t.Object(
  {
    ObjectTypeName: t.Intersect([TypeNameSchema, t.Unknown()]),
    Description: t.Intersect([TextSchema, t.Unknown()]),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'A ProfileObjectType instance.' },
)

export const ProfileObjectTypeListSchema = t.Array(ListProfileObjectTypeItemSchema)

export const ListProfileObjectTypesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ProfileObjectTypeListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const StringifiedJsonSchema = t.String({ minLength: 1, maxLength: 256000 })

export const ListProfileObjectsItemSchema = t.Object(
  {
    ObjectTypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    ProfileObjectUniqueKey: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Object: t.Optional(t.Intersect([StringifiedJsonSchema, t.Unknown()])),
  },
  { description: 'A ProfileObject in a list of ProfileObjects.' },
)

export const ProfileObjectListSchema = t.Array(ListProfileObjectsItemSchema)

export const ListProfileObjectsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ProfileObjectListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const ListWorkflowsItemSchema = t.Object(
  {
    WorkflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    WorkflowId: t.Intersect([String1To255Schema, t.Unknown()]),
    Status: t.Intersect([StatusSchema, t.Unknown()]),
    StatusDescription: t.Intersect([String1To255Schema, t.Unknown()]),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    LastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'A workflow in list of workflows.' },
)

export const WorkflowListSchema = t.Array(ListWorkflowsItemSchema)

export const ListWorkflowsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([WorkflowListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MergeProfilesResponseSchema = t.Object({
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
})

export const AttributeSourceIdMapSchema = t.Record(t.String(), UuidSchema)

export const PutIntegrationResponseSchema = t.Object({
  DomainName: t.Intersect([NameSchema, t.Unknown()]),
  Uri: t.Intersect([String1To255Schema, t.Unknown()]),
  ObjectTypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
  CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  LastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  ObjectTypeNames: t.Optional(t.Intersect([ObjectTypeNamesSchema, t.Unknown()])),
  WorkflowId: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  IsUnstructured: t.Optional(t.Intersect([OptionalBooleanSchema, t.Unknown()])),
})

export const PutProfileObjectResponseSchema = t.Object({
  ProfileObjectUniqueKey: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
})

export const PutProfileObjectTypeResponseSchema = t.Object({
  ObjectTypeName: t.Intersect([TypeNameSchema, t.Unknown()]),
  Description: t.Intersect([TextSchema, t.Unknown()]),
  TemplateId: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  ExpirationDays: t.Optional(t.Intersect([ExpirationDaysIntegerSchema, t.Unknown()])),
  EncryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
  AllowProfileCreation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  SourceLastUpdatedTimestampFormat: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  Fields: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
  Keys: t.Optional(t.Intersect([KeyMapSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const String1To1000Schema = t.String({ minLength: 1, maxLength: 1000 })

export const PartyTypeSchema = t.UnionEnum(['INDIVIDUAL', 'BUSINESS', 'OTHER'], {
  deprecated: true,
  default: undefined,
})

export const GenderSchema = t.UnionEnum(['MALE', 'FEMALE', 'UNSPECIFIED'], {
  deprecated: true,
  default: undefined,
})

export const AddressSchema = t.Object(
  {
    Address1: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Address2: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Address3: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Address4: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    City: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    County: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    State: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Province: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Country: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    PostalCode: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  },
  {
    description:
      'A generic address associated with the customer that is not mailing, shipping, or billing.',
  },
)

export const AttributesSchema = t.Record(t.String(), String1To255Schema)

export const FoundByKeyValueSchema = t.Object(
  {
    KeyName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([RequestValueListSchema, t.Unknown()])),
  },
  {
    description:
      'A data type pair that consists of a <code>KeyName</code> and <code>Values</code> list that were used to find a profile returned in response to a <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request. ',
  },
)

export const FoundByListSchema = t.Array(FoundByKeyValueSchema, { minItems: 1, maxItems: 5 })

export const ProfileSchema = t.Object(
  {
    ProfileId: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    AccountNumber: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    AdditionalInformation: t.Optional(t.Intersect([String1To1000Schema, t.Unknown()])),
    PartyType: t.Optional(t.Intersect([PartyTypeSchema, t.Unknown()])),
    BusinessName: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    MiddleName: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    BirthDate: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Gender: t.Optional(t.Intersect([GenderSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    MobilePhoneNumber: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    HomePhoneNumber: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    BusinessPhoneNumber: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    PersonalEmailAddress: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    BusinessEmailAddress: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Address: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    ShippingAddress: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    MailingAddress: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    BillingAddress: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    FoundByItems: t.Optional(t.Intersect([FoundByListSchema, t.Unknown()])),
    PartyTypeString: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    GenderString: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  },
  { description: 'The standard profile of a customer.' },
)

export const ProfileListSchema = t.Array(ProfileSchema)

export const SearchProfilesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ProfileListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const AdditionalSearchKeySchema = t.Object(
  {
    KeyName: t.Intersect([NameSchema, t.Unknown()]),
    Values: t.Intersect([RequestValueListSchema, t.Unknown()]),
  },
  {
    description:
      'A data type pair that consists of a <code>KeyName</code> and <code>Values</code> list that is used in conjunction with the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html#customerprofiles-SearchProfiles-request-KeyName">KeyName</a> and <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html#customerprofiles-SearchProfiles-request-Values">Values</a> parameters to search for profiles using the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> API.',
  },
)

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateDomainResponseSchema = t.Object({
  DomainName: t.Intersect([NameSchema, t.Unknown()]),
  DefaultExpirationDays: t.Optional(t.Intersect([ExpirationDaysIntegerSchema, t.Unknown()])),
  DefaultEncryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
  DeadLetterQueueUrl: t.Optional(t.Intersect([SqsQueueUrlSchema, t.Unknown()])),
  Matching: t.Optional(t.Intersect([MatchingResponseSchema, t.Unknown()])),
  CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  LastUpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const UpdateProfileResponseSchema = t.Object({
  ProfileId: t.Intersect([UuidSchema, t.Unknown()]),
})

export const String0To255Schema = t.String({ minLength: 0, maxLength: 255 })

export const AddProfileKeyRequestSchema = t.Object(
  {
    ProfileId: t.Intersect([UuidSchema, t.Unknown()]),
    KeyName: t.Intersect([NameSchema, t.Unknown()]),
    Values: t.Intersect([RequestValueListSchema, t.Unknown()]),
  },
  { title: 'AddProfileKeyRequest' },
)

export const MatchingRequestSchema = t.Object(
  {
    Enabled: t.Intersect([OptionalBooleanSchema, t.Unknown()]),
    JobSchedule: t.Optional(t.Intersect([JobScheduleSchema, t.Unknown()])),
    AutoMerging: t.Optional(t.Intersect([AutoMergingSchema, t.Unknown()])),
    ExportingConfig: t.Optional(t.Intersect([ExportingConfigSchema, t.Unknown()])),
  },
  { description: 'The flag that enables the matching process of duplicate profiles.' },
)

export const CreateDomainRequestSchema = t.Object(
  {
    DefaultExpirationDays: t.Intersect([ExpirationDaysIntegerSchema, t.Unknown()]),
    DefaultEncryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
    DeadLetterQueueUrl: t.Optional(t.Intersect([SqsQueueUrlSchema, t.Unknown()])),
    Matching: t.Optional(t.Intersect([MatchingRequestSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateDomainRequest' },
)

export const IntegrationConfigSchema = t.Object(
  { AppflowIntegration: t.Optional(t.Intersect([AppflowIntegrationSchema, t.Unknown()])) },
  { description: 'Configuration data for integration workflow.' },
)

export const RoleArnSchema = t.String({ pattern: 'arn:aws:iam:.*:[0-9]+:.*', maxLength: 512 })

export const CreateIntegrationWorkflowRequestSchema = t.Object(
  {
    WorkflowType: t.Intersect([WorkflowTypeSchema, t.Unknown()]),
    IntegrationConfig: t.Intersect([IntegrationConfigSchema, t.Unknown()]),
    ObjectTypeName: t.Intersect([TypeNameSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateIntegrationWorkflowRequest' },
)

export const CreateProfileRequestSchema = t.Object(
  {
    AccountNumber: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    AdditionalInformation: t.Optional(t.Intersect([String1To1000Schema, t.Unknown()])),
    PartyType: t.Optional(t.Intersect([PartyTypeSchema, t.Unknown()])),
    BusinessName: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    MiddleName: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    BirthDate: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Gender: t.Optional(t.Intersect([GenderSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    MobilePhoneNumber: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    HomePhoneNumber: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    BusinessPhoneNumber: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    PersonalEmailAddress: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    BusinessEmailAddress: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Address: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    ShippingAddress: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    MailingAddress: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    BillingAddress: t.Optional(t.Intersect([AddressSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    PartyTypeString: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    GenderString: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
  },
  { title: 'CreateProfileRequest' },
)

export const DeleteDomainRequestSchema = t.Object({}, { title: 'DeleteDomainRequest' })

export const DeleteIntegrationRequestSchema = t.Object(
  { Uri: t.Intersect([String1To255Schema, t.Unknown()]) },
  { title: 'DeleteIntegrationRequest' },
)

export const DeleteProfileKeyRequestSchema = t.Object(
  {
    ProfileId: t.Intersect([UuidSchema, t.Unknown()]),
    KeyName: t.Intersect([NameSchema, t.Unknown()]),
    Values: t.Intersect([RequestValueListSchema, t.Unknown()]),
  },
  { title: 'DeleteProfileKeyRequest' },
)

export const DeleteProfileObjectRequestSchema = t.Object(
  {
    ProfileId: t.Intersect([UuidSchema, t.Unknown()]),
    ProfileObjectUniqueKey: t.Intersect([String1To255Schema, t.Unknown()]),
    ObjectTypeName: t.Intersect([TypeNameSchema, t.Unknown()]),
  },
  { title: 'DeleteProfileObjectRequest' },
)

export const DeleteProfileObjectTypeRequestSchema = t.Object(
  {},
  { title: 'DeleteProfileObjectTypeRequest' },
)

export const DeleteProfileRequestSchema = t.Object(
  { ProfileId: t.Intersect([UuidSchema, t.Unknown()]) },
  { title: 'DeleteProfileRequest' },
)

export const DeleteWorkflowRequestSchema = t.Object({}, { title: 'DeleteWorkflowRequest' })

export const FieldSourceProfileIdsSchema = t.Object(
  {
    AccountNumber: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    AdditionalInformation: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    PartyType: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    BusinessName: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    MiddleName: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    BirthDate: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    Gender: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    MobilePhoneNumber: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    HomePhoneNumber: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    BusinessPhoneNumber: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    PersonalEmailAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    BusinessEmailAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    Address: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    ShippingAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    MailingAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    BillingAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributeSourceIdMapSchema, t.Unknown()])),
  },
  { description: 'A duplicate customer profile that is to be merged into a main profile. ' },
)

export const GetAutoMergingPreviewRequestSchema = t.Object(
  {
    Consolidation: t.Intersect([ConsolidationSchema, t.Unknown()]),
    ConflictResolution: t.Intersect([ConflictResolutionSchema, t.Unknown()]),
    MinAllowedConfidenceScoreForMerging: t.Optional(t.Intersect([Double0To1Schema, t.Unknown()])),
  },
  { title: 'GetAutoMergingPreviewRequest' },
)

export const GetDomainRequestSchema = t.Object({}, { title: 'GetDomainRequest' })

export const GetIdentityResolutionJobRequestSchema = t.Object(
  {},
  { title: 'GetIdentityResolutionJobRequest' },
)

export const GetIntegrationRequestSchema = t.Object(
  { Uri: t.Intersect([String1To255Schema, t.Unknown()]) },
  { title: 'GetIntegrationRequest' },
)

export const MaxSize100Schema = t.Integer({ minimum: 1, maximum: 100 })

export const GetMatchesRequestSchema = t.Object({}, { title: 'GetMatchesRequest' })

export const GetProfileObjectTypeRequestSchema = t.Object(
  {},
  { title: 'GetProfileObjectTypeRequest' },
)

export const GetProfileObjectTypeTemplateRequestSchema = t.Object(
  {},
  { title: 'GetProfileObjectTypeTemplateRequest' },
)

export const GetWorkflowRequestSchema = t.Object({}, { title: 'GetWorkflowRequest' })

export const GetWorkflowStepsRequestSchema = t.Object({}, { title: 'GetWorkflowStepsRequest' })

export const ListAccountIntegrationsRequestSchema = t.Object(
  { Uri: t.Intersect([String1To255Schema, t.Unknown()]) },
  { title: 'ListAccountIntegrationsRequest' },
)

export const ListDomainsRequestSchema = t.Object({}, { title: 'ListDomainsRequest' })

export const ListIdentityResolutionJobsRequestSchema = t.Object(
  {},
  { title: 'ListIdentityResolutionJobsRequest' },
)

export const ListIntegrationsRequestSchema = t.Object({}, { title: 'ListIntegrationsRequest' })

export const ListProfileObjectTypeTemplatesRequestSchema = t.Object(
  {},
  { title: 'ListProfileObjectTypeTemplatesRequest' },
)

export const ListProfileObjectTypesRequestSchema = t.Object(
  {},
  { title: 'ListProfileObjectTypesRequest' },
)

export const ObjectFilterSchema = t.Object(
  {
    KeyName: t.Intersect([NameSchema, t.Unknown()]),
    Values: t.Intersect([RequestValueListSchema, t.Unknown()]),
  },
  {
    description:
      'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
  },
)

export const ListProfileObjectsRequestSchema = t.Object(
  {
    ObjectTypeName: t.Intersect([TypeNameSchema, t.Unknown()]),
    ProfileId: t.Intersect([UuidSchema, t.Unknown()]),
    ObjectFilter: t.Optional(t.Intersect([ObjectFilterSchema, t.Unknown()])),
  },
  { title: 'ListProfileObjectsRequest' },
)

export const TagArnSchema = t.String({ pattern: '^arn:[a-z0-9]{1,10}:profile', maxLength: 256 })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListWorkflowsRequestSchema = t.Object(
  {
    WorkflowType: t.Optional(t.Intersect([WorkflowTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    QueryStartDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    QueryEndDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ListWorkflowsRequest' },
)

export const ProfileIdToBeMergedListSchema = t.Array(UuidSchema, { minItems: 1, maxItems: 20 })

export const MergeProfilesRequestSchema = t.Object(
  {
    MainProfileId: t.Intersect([UuidSchema, t.Unknown()]),
    ProfileIdsToBeMerged: t.Intersect([ProfileIdToBeMergedListSchema, t.Unknown()]),
    FieldSourceProfileIds: t.Optional(t.Intersect([FieldSourceProfileIdsSchema, t.Unknown()])),
  },
  { title: 'MergeProfilesRequest' },
)

export const OperatorPropertiesKeysSchema = t.UnionEnum(
  [
    'VALUE',
    'VALUES',
    'DATA_TYPE',
    'UPPER_BOUND',
    'LOWER_BOUND',
    'SOURCE_DATA_TYPE',
    'DESTINATION_DATA_TYPE',
    'VALIDATION_ACTION',
    'MASK_VALUE',
    'MASK_LENGTH',
    'TRUNCATE_LENGTH',
    'MATH_OPERATION_FIELDS_ORDER',
    'CONCAT_FORMAT',
    'SUBFIELD_CATEGORY_MAP',
  ],
  { default: undefined },
)

export const PutIntegrationRequestSchema = t.Object(
  {
    Uri: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    ObjectTypeName: t.Optional(t.Intersect([TypeNameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    FlowDefinition: t.Optional(t.Intersect([FlowDefinitionSchema, t.Unknown()])),
    ObjectTypeNames: t.Optional(t.Intersect([ObjectTypeNamesSchema, t.Unknown()])),
  },
  { title: 'PutIntegrationRequest' },
)

export const PutProfileObjectRequestSchema = t.Object(
  {
    ObjectTypeName: t.Intersect([TypeNameSchema, t.Unknown()]),
    Object: t.Intersect([StringifiedJsonSchema, t.Unknown()]),
  },
  { title: 'PutProfileObjectRequest' },
)

export const PutProfileObjectTypeRequestSchema = t.Object(
  {
    Description: t.Intersect([TextSchema, t.Unknown()]),
    TemplateId: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    ExpirationDays: t.Optional(t.Intersect([ExpirationDaysIntegerSchema, t.Unknown()])),
    EncryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
    AllowProfileCreation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SourceLastUpdatedTimestampFormat: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
    Fields: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    Keys: t.Optional(t.Intersect([KeyMapSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'PutProfileObjectTypeRequest' },
)

export const AdditionalSearchKeysListSchema = t.Array(AdditionalSearchKeySchema, {
  minItems: 1,
  maxItems: 4,
})

export const LogicalOperatorSchema = t.UnionEnum(['AND', 'OR'], { default: undefined })

export const SearchProfilesRequestSchema = t.Object(
  {
    KeyName: t.Intersect([NameSchema, t.Unknown()]),
    Values: t.Intersect([RequestValueListSchema, t.Unknown()]),
    AdditionalSearchKeys: t.Optional(t.Intersect([AdditionalSearchKeysListSchema, t.Unknown()])),
    LogicalOperator: t.Optional(t.Intersect([LogicalOperatorSchema, t.Unknown()])),
  },
  { title: 'SearchProfilesRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAddressSchema = t.Object(
  {
    Address1: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    Address2: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    Address3: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    Address4: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    City: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    County: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    State: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    Province: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    Country: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    PostalCode: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
  },
  { description: 'Updates associated with the address properties of a customer profile.' },
)

export const UpdateAttributesSchema = t.Record(t.String(), String0To255Schema)

export const UpdateDomainRequestSchema = t.Object(
  {
    DefaultExpirationDays: t.Optional(t.Intersect([ExpirationDaysIntegerSchema, t.Unknown()])),
    DefaultEncryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
    DeadLetterQueueUrl: t.Optional(t.Intersect([SqsQueueUrlSchema, t.Unknown()])),
    Matching: t.Optional(t.Intersect([MatchingRequestSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'UpdateDomainRequest' },
)

export const String0To1000Schema = t.String({ minLength: 0, maxLength: 1000 })

export const UpdateProfileRequestSchema = t.Object(
  {
    ProfileId: t.Intersect([UuidSchema, t.Unknown()]),
    AdditionalInformation: t.Optional(t.Intersect([String0To1000Schema, t.Unknown()])),
    AccountNumber: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    PartyType: t.Optional(t.Intersect([PartyTypeSchema, t.Unknown()])),
    BusinessName: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    MiddleName: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    BirthDate: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    Gender: t.Optional(t.Intersect([GenderSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    MobilePhoneNumber: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    HomePhoneNumber: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    BusinessPhoneNumber: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    PersonalEmailAddress: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    BusinessEmailAddress: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    Address: t.Optional(t.Intersect([UpdateAddressSchema, t.Unknown()])),
    ShippingAddress: t.Optional(t.Intersect([UpdateAddressSchema, t.Unknown()])),
    MailingAddress: t.Optional(t.Intersect([UpdateAddressSchema, t.Unknown()])),
    BillingAddress: t.Optional(t.Intersect([UpdateAddressSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([UpdateAttributesSchema, t.Unknown()])),
    PartyTypeString: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
    GenderString: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
  },
  { title: 'UpdateProfileRequest' },
)
