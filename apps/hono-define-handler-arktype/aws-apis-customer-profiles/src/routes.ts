import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NameSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Name = typeof NameSchema.infer

export const String1To255Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type String1To255 = typeof String1To255Schema.infer

export const RequestValueListSchema = type(String1To255Schema).array()

export type RequestValueList = typeof RequestValueListSchema.infer

export const AddProfileKeyResponseSchema = type({
  'KeyName?': type(NameSchema).and(
    type('unknown').describe('A searchable identifier of a customer profile.'),
  ),
  'Values?': type(RequestValueListSchema).and(type('unknown').describe('A list of key values.')),
})

export type AddProfileKeyResponse = typeof AddProfileKeyResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ExpirationDaysIntegerSchema = type('number.integer >= 1 & number.integer <= 1098')

export type ExpirationDaysInteger = typeof ExpirationDaysIntegerSchema.infer

export const EncryptionKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EncryptionKey = typeof EncryptionKeySchema.infer

export const SqsQueueUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SqsQueueUrl = typeof SqsQueueUrlSchema.infer

export const OptionalBooleanSchema = type('boolean')

export type OptionalBoolean = typeof OptionalBooleanSchema.infer

export const JobScheduleDayOfTheWeekSchema = type(
  "'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY'",
)

export type JobScheduleDayOfTheWeek = typeof JobScheduleDayOfTheWeekSchema.infer

export const JobScheduleTimeSchema = type('string')
  .and(/^([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type JobScheduleTime = typeof JobScheduleTimeSchema.infer

export const JobScheduleSchema = type({
  DayOfTheWeek: type(JobScheduleDayOfTheWeekSchema).and(
    type('unknown').describe('The day when the Identity Resolution Job should run every week.'),
  ),
  Time: type(JobScheduleTimeSchema).and(
    type('unknown').describe('The time when the Identity Resolution Job should run every week.'),
  ),
}).describe('The day and time when do you want to start the Identity Resolution Job every week.')

export type JobSchedule = typeof JobScheduleSchema.infer

export const MatchingAttributesSchema = type(type(String1To255Schema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type MatchingAttributes = typeof MatchingAttributesSchema.infer

export const MatchingAttributesListSchema = type(type(MatchingAttributesSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type MatchingAttributesList = typeof MatchingAttributesListSchema.infer

export const ConsolidationSchema = type({
  MatchingAttributesList: type(MatchingAttributesListSchema).and(
    type('unknown').describe('A list of matching criteria.'),
  ),
}).describe('The matching criteria to be used during the auto-merging process. ')

export type Consolidation = typeof ConsolidationSchema.infer

export const ConflictResolvingModelSchema = type("'RECENCY' | 'SOURCE'")

export type ConflictResolvingModel = typeof ConflictResolvingModelSchema.infer

export const ConflictResolutionSchema = type({
  ConflictResolvingModel: type(ConflictResolvingModelSchema).and(
    type('unknown').describe(
      '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
    ),
  ),
  'SourceName?': type(String1To255Schema).and(
    type('unknown').describe(
      'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
    ),
  ),
}).describe('How the auto-merging process should resolve conflicts between different profiles.')

export type ConflictResolution = typeof ConflictResolutionSchema.infer

export const Double0To1Schema = type('number >= 0 & number <= 1')

export type Double0To1 = typeof Double0To1Schema.infer

export const AutoMergingSchema = type({
  Enabled: type(OptionalBooleanSchema).and(
    type('unknown').describe('The flag that enables the auto-merging of duplicate profiles.'),
  ),
  'Consolidation?': type(ConsolidationSchema).and(
    type('unknown').describe(
      'A list of matching attributes that represent matching criteria. If two profiles meet at least one of the requirements in the matching attributes list, they will be merged.',
    ),
  ),
  'ConflictResolution?': type(ConflictResolutionSchema).and(
    type('unknown').describe(
      'How the auto-merging process should resolve conflicts between different profiles. For example, if Profile A and Profile B have the same <code>FirstName</code> and <code>LastName</code> (and that is the matching criteria), which <code>EmailAddress</code> should be used? ',
    ),
  ),
  'MinAllowedConfidenceScoreForMerging?': type(Double0To1Schema).and(
    type('unknown').describe(
      'A number between 0 and 1 that represents the minimum confidence score required for profiles within a matching group to be merged during the auto-merge process. A higher score means higher similarity required to merge profiles. ',
    ),
  ),
}).describe('Configuration settings for how to perform the auto-merging of profiles.')

export type AutoMerging = typeof AutoMergingSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/^[a-z0-9.-]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3KeyNameCustomerOutputConfigSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'))

export type S3KeyNameCustomerOutputConfig = typeof S3KeyNameCustomerOutputConfigSchema.infer

export const S3ExportingConfigSchema = type({
  S3BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe(
      'The name of the S3 bucket where Identity Resolution Jobs write result files.',
    ),
  ),
  'S3KeyName?': type(S3KeyNameCustomerOutputConfigSchema).and(
    type('unknown').describe(
      'The S3 key name of the location where Identity Resolution Jobs write result files.',
    ),
  ),
}).describe(
  'Configuration information about the S3 bucket where Identity Resolution Jobs write result files.',
)

export type S3ExportingConfig = typeof S3ExportingConfigSchema.infer

export const ExportingConfigSchema = type({
  'S3Exporting?': type(S3ExportingConfigSchema).and(
    type('unknown').describe('The S3 location where Identity Resolution Jobs write result files.'),
  ),
}).describe(
  '<p>Configuration information about the S3 bucket where Identity Resolution Jobs writes result files. </p> <note> <p>You need to give Customer Profiles service principal write permission to your S3 bucket. Otherwise, you\'ll get an exception in the API response. For an example policy, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/cross-service-confused-deputy-prevention.html#customer-profiles-cross-service">Amazon Connect Customer Profiles cross-service confused deputy prevention</a>. </p> </note>',
)

export type ExportingConfig = typeof ExportingConfigSchema.infer

export const MatchingResponseSchema = type({
  'Enabled?': type(OptionalBooleanSchema).and(
    type('unknown').describe('The flag that enables the matching process of duplicate profiles.'),
  ),
  'JobSchedule?': type(JobScheduleSchema).and(
    type('unknown').describe(
      'The day and time when do you want to start the Identity Resolution Job every week.',
    ),
  ),
  'AutoMerging?': type(AutoMergingSchema).and(
    type('unknown').describe('Configuration information about the auto-merging process.'),
  ),
  'ExportingConfig?': type(ExportingConfigSchema).and(
    type('unknown').describe(
      'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
    ),
  ),
}).describe('The flag that enables the matching process of duplicate profiles.')

export type MatchingResponse = typeof MatchingResponseSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const CreateDomainResponseSchema = type({
  DomainName: type(NameSchema).and(type('unknown').describe('The unique name of the domain.')),
  DefaultExpirationDays: type(ExpirationDaysIntegerSchema).and(
    type('unknown').describe(
      'The default number of days until the data within the domain expires.',
    ),
  ),
  'DefaultEncryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
    ),
  ),
  'DeadLetterQueueUrl?': type(SqsQueueUrlSchema).and(
    type('unknown').describe(
      'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
    ),
  ),
  'Matching?': type(MatchingResponseSchema).and(
    type('unknown').describe(
      '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
    ),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was created.'),
  ),
  LastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was most recently edited.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type CreateDomainResponse = typeof CreateDomainResponseSchema.infer

export const UuidSchema = type('string').and(/[a-f0-9]{32}/)

export type Uuid = typeof UuidSchema.infer

export const CreateIntegrationWorkflowResponseSchema = type({
  WorkflowId: type(UuidSchema).and(type('unknown').describe('Unique identifier for the workflow.')),
  Message: type(String1To255Schema).and(
    type('unknown').describe('A message indicating create request was received.'),
  ),
})

export type CreateIntegrationWorkflowResponse = typeof CreateIntegrationWorkflowResponseSchema.infer

export const FlowDescriptionSchema = type('string')
  .and(/[\w!@#\-.?,\s]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type FlowDescription = typeof FlowDescriptionSchema.infer

export const FlowNameSchema = type('string')
  .and(/[a-zA-Z0-9][\w!@#.-]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type FlowName = typeof FlowNameSchema.infer

export const KmsArnSchema = type('string')
  .and(/arn:aws:kms:.*:[0-9]+:.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsArn = typeof KmsArnSchema.infer

export const ConnectorProfileNameSchema = type('string')
  .and(/[\w\/!@#+=.-]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectorProfileName = typeof ConnectorProfileNameSchema.infer

export const SourceConnectorTypeSchema = type(
  "'Salesforce' | 'Marketo' | 'Zendesk' | 'Servicenow' | 'S3'",
)

export type SourceConnectorType = typeof SourceConnectorTypeSchema.infer

export const DatetimeTypeFieldNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DatetimeTypeFieldName = typeof DatetimeTypeFieldNameSchema.infer

export const IncrementalPullConfigSchema = type({
  'DatetimeTypeFieldName?': type(DatetimeTypeFieldNameSchema).and(
    type('unknown').describe(
      'A field that specifies the date time or timestamp field as the criteria to use when importing incremental records from the source.',
    ),
  ),
}).describe('Specifies the configuration used when importing incremental records from the source.')

export type IncrementalPullConfig = typeof IncrementalPullConfigSchema.infer

export const ObjectSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Object = typeof ObjectSchema.infer

export const MarketoSourcePropertiesSchema = type({
  Object: type(ObjectSchema).and(
    type('unknown').describe('The object specified in the Marketo flow source.'),
  ),
}).describe('The properties that are applied when Marketo is being used as a source.')

export type MarketoSourceProperties = typeof MarketoSourcePropertiesSchema.infer

export const BucketNameSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type BucketName = typeof BucketNameSchema.infer

export const BucketPrefixSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type BucketPrefix = typeof BucketPrefixSchema.infer

export const S3SourcePropertiesSchema = type({
  BucketName: type(BucketNameSchema).and(
    type('unknown').describe('The Amazon S3 bucket name where the source files are stored.'),
  ),
  'BucketPrefix?': type(BucketPrefixSchema).and(
    type('unknown').describe(
      'The object key for the Amazon S3 bucket in which the source files are stored.',
    ),
  ),
}).describe('The properties that are applied when Amazon S3 is being used as the flow source.')

export type S3SourceProperties = typeof S3SourcePropertiesSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const SalesforceSourcePropertiesSchema = type({
  Object: type(ObjectSchema).and(
    type('unknown').describe('The object specified in the Salesforce flow source.'),
  ),
  'EnableDynamicFieldUpdate?': type(BooleanSchema).and(
    type('unknown').describe(
      'The flag that enables dynamic fetching of new (recently added) fields in the Salesforce objects while running a flow.',
    ),
  ),
  'IncludeDeletedRecords?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon AppFlow includes deleted files in the flow run.',
    ),
  ),
}).describe('The properties that are applied when Salesforce is being used as a source.')

export type SalesforceSourceProperties = typeof SalesforceSourcePropertiesSchema.infer

export const ServiceNowSourcePropertiesSchema = type({
  Object: type(ObjectSchema).and(
    type('unknown').describe('The object specified in the ServiceNow flow source.'),
  ),
}).describe('The properties that are applied when ServiceNow is being used as a source.')

export type ServiceNowSourceProperties = typeof ServiceNowSourcePropertiesSchema.infer

export const ZendeskSourcePropertiesSchema = type({
  Object: type(ObjectSchema).and(
    type('unknown').describe('The object specified in the Zendesk flow source.'),
  ),
}).describe('The properties that are applied when using Zendesk as a flow source.')

export type ZendeskSourceProperties = typeof ZendeskSourcePropertiesSchema.infer

export const SourceConnectorPropertiesSchema = type({
  'Marketo?': type(MarketoSourcePropertiesSchema).and(
    type('unknown').describe(
      'The properties that are applied when Marketo is being used as a source.',
    ),
  ),
  'S3?': type(S3SourcePropertiesSchema).and(
    type('unknown').describe(
      'The properties that are applied when Amazon S3 is being used as the flow source.',
    ),
  ),
  'Salesforce?': type(SalesforceSourcePropertiesSchema).and(
    type('unknown').describe(
      'The properties that are applied when Salesforce is being used as a source.',
    ),
  ),
  'ServiceNow?': type(ServiceNowSourcePropertiesSchema).and(
    type('unknown').describe(
      'The properties that are applied when ServiceNow is being used as a source.',
    ),
  ),
  'Zendesk?': type(ZendeskSourcePropertiesSchema).and(
    type('unknown').describe(
      'The properties that are applied when using Zendesk as a flow source.',
    ),
  ),
}).describe(
  'Specifies the information that is required to query a particular Amazon AppFlow connector. Customer Profiles supports Salesforce, Zendesk, Marketo, ServiceNow and Amazon S3.',
)

export type SourceConnectorProperties = typeof SourceConnectorPropertiesSchema.infer

export const SourceFlowConfigSchema = type({
  'ConnectorProfileName?': type(ConnectorProfileNameSchema).and(
    type('unknown').describe(
      'The name of the AppFlow connector profile. This name must be unique for each connector profile in the AWS account.',
    ),
  ),
  ConnectorType: type(SourceConnectorTypeSchema).and(
    type('unknown').describe('The type of connector, such as Salesforce, Marketo, and so on.'),
  ),
  'IncrementalPullConfig?': type(IncrementalPullConfigSchema).and(
    type('unknown').describe(
      'Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull.',
    ),
  ),
  SourceConnectorProperties: type(SourceConnectorPropertiesSchema).and(
    type('unknown').describe(
      'Specifies the information that is required to query a particular source connector.',
    ),
  ),
}).describe(
  'Contains information about the configuration of the source connector used in the flow.',
)

export type SourceFlowConfig = typeof SourceFlowConfigSchema.infer

export const MarketoConnectorOperatorSchema = type(
  "'PROJECTION' | 'LESS_THAN' | 'GREATER_THAN' | 'BETWEEN' | 'ADDITION' | 'MULTIPLICATION' | 'DIVISION' | 'SUBTRACTION' | 'MASK_ALL' | 'MASK_FIRST_N' | 'MASK_LAST_N' | 'VALIDATE_NON_NULL' | 'VALIDATE_NON_ZERO' | 'VALIDATE_NON_NEGATIVE' | 'VALIDATE_NUMERIC' | 'NO_OP'",
)

export type MarketoConnectorOperator = typeof MarketoConnectorOperatorSchema.infer

export const S3ConnectorOperatorSchema = type.enumerated(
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
)

export type S3ConnectorOperator = typeof S3ConnectorOperatorSchema.infer

export const SalesforceConnectorOperatorSchema = type.enumerated(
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
)

export type SalesforceConnectorOperator = typeof SalesforceConnectorOperatorSchema.infer

export const ServiceNowConnectorOperatorSchema = type.enumerated(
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
)

export type ServiceNowConnectorOperator = typeof ServiceNowConnectorOperatorSchema.infer

export const ZendeskConnectorOperatorSchema = type(
  "'PROJECTION' | 'GREATER_THAN' | 'ADDITION' | 'MULTIPLICATION' | 'DIVISION' | 'SUBTRACTION' | 'MASK_ALL' | 'MASK_FIRST_N' | 'MASK_LAST_N' | 'VALIDATE_NON_NULL' | 'VALIDATE_NON_ZERO' | 'VALIDATE_NON_NEGATIVE' | 'VALIDATE_NUMERIC' | 'NO_OP'",
)

export type ZendeskConnectorOperator = typeof ZendeskConnectorOperatorSchema.infer

export const ConnectorOperatorSchema = type({
  'Marketo?': type(MarketoConnectorOperatorSchema).and(
    type('unknown').describe(
      'The operation to be performed on the provided Marketo source fields.',
    ),
  ),
  'S3?': type(S3ConnectorOperatorSchema).and(
    type('unknown').describe(
      'The operation to be performed on the provided Amazon S3 source fields.',
    ),
  ),
  'Salesforce?': type(SalesforceConnectorOperatorSchema).and(
    type('unknown').describe(
      'The operation to be performed on the provided Salesforce source fields.',
    ),
  ),
  'ServiceNow?': type(ServiceNowConnectorOperatorSchema).and(
    type('unknown').describe(
      'The operation to be performed on the provided ServiceNow source fields.',
    ),
  ),
  'Zendesk?': type(ZendeskConnectorOperatorSchema).and(
    type('unknown').describe(
      'The operation to be performed on the provided Zendesk source fields.',
    ),
  ),
}).describe('The operation to be performed on the provided source fields.')

export type ConnectorOperator = typeof ConnectorOperatorSchema.infer

export const DestinationFieldSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DestinationField = typeof DestinationFieldSchema.infer

export const StringTo2048Schema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type StringTo2048 = typeof StringTo2048Schema.infer

export const SourceFieldsSchema = type(StringTo2048Schema).array()

export type SourceFields = typeof SourceFieldsSchema.infer

export const PropertySchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Property = typeof PropertySchema.infer

export const TaskPropertiesMapSchema = type({ '[string]': PropertySchema })

export type TaskPropertiesMap = typeof TaskPropertiesMapSchema.infer

export const TaskTypeSchema = type(
  "'Arithmetic' | 'Filter' | 'Map' | 'Mask' | 'Merge' | 'Truncate' | 'Validate'",
)

export type TaskType = typeof TaskTypeSchema.infer

export const TaskSchema = type({
  'ConnectorOperator?': type(ConnectorOperatorSchema).and(
    type('unknown').describe('The operation to be performed on the provided source fields.'),
  ),
  'DestinationField?': type(DestinationFieldSchema).and(
    type('unknown').describe(
      'A field in a destination connector, or a field value against which Amazon AppFlow validates a source field.',
    ),
  ),
  SourceFields: type(SourceFieldsSchema).and(
    type('unknown').describe('The source fields to which a particular task is applied.'),
  ),
  'TaskProperties?': type(TaskPropertiesMapSchema).and(
    type('unknown').describe(
      'A map used to store task-related information. The service looks for particular information based on the TaskType.',
    ),
  ),
  TaskType: type(TaskTypeSchema).and(
    type('unknown').describe(
      'Specifies the particular task implementation that Amazon AppFlow performs.',
    ),
  ),
}).describe(
  'A class for modeling different type of tasks. Task implementation varies based on the TaskType.',
)

export type Task = typeof TaskSchema.infer

export const TasksSchema = type(TaskSchema).array()

export type Tasks = typeof TasksSchema.infer

export const TriggerTypeSchema = type("'Scheduled' | 'Event' | 'OnDemand'")

export type TriggerType = typeof TriggerTypeSchema.infer

export const ScheduleExpressionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ScheduleExpression = typeof ScheduleExpressionSchema.infer

export const DataPullModeSchema = type("'Incremental' | 'Complete'")

export type DataPullMode = typeof DataPullModeSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const TimezoneSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Timezone = typeof TimezoneSchema.infer

export const ScheduleOffsetSchema = type('number.integer >= 0 & number.integer <= 36000')

export type ScheduleOffset = typeof ScheduleOffsetSchema.infer

export const ScheduledTriggerPropertiesSchema = type({
  ScheduleExpression: type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'The scheduling expression that determines the rate at which the schedule will run, for example rate (5 minutes).',
    ),
  ),
  'DataPullMode?': type(DataPullModeSchema).and(
    type('unknown').describe(
      'Specifies whether a scheduled flow has an incremental data transfer or a complete data transfer for each flow run.',
    ),
  ),
  'ScheduleStartTime?': type(DateSchema).and(
    type('unknown').describe('Specifies the scheduled start time for a scheduled-trigger flow.'),
  ),
  'ScheduleEndTime?': type(DateSchema).and(
    type('unknown').describe('Specifies the scheduled end time for a scheduled-trigger flow.'),
  ),
  'Timezone?': type(TimezoneSchema).and(
    type('unknown').describe(
      'Specifies the time zone used when referring to the date and time of a scheduled-triggered flow, such as America/New_York.',
    ),
  ),
  'ScheduleOffset?': type(ScheduleOffsetSchema).and(
    type('unknown').describe(
      'Specifies the optional offset that is added to the time interval for a schedule-triggered flow.',
    ),
  ),
  'FirstExecutionFrom?': type(DateSchema).and(
    type('unknown').describe(
      'Specifies the date range for the records to import from the connector in the first flow run.',
    ),
  ),
}).describe(
  'Specifies the configuration details of a scheduled-trigger flow that you define. Currently, these settings only apply to the scheduled-trigger type.',
)

export type ScheduledTriggerProperties = typeof ScheduledTriggerPropertiesSchema.infer

export const TriggerPropertiesSchema = type({
  'Scheduled?': type(ScheduledTriggerPropertiesSchema).and(
    type('unknown').describe(
      'Specifies the configuration details of a schedule-triggered flow that you define.',
    ),
  ),
}).describe(
  'Specifies the configuration details that control the trigger for a flow. Currently, these settings only apply to the Scheduled trigger type.',
)

export type TriggerProperties = typeof TriggerPropertiesSchema.infer

export const TriggerConfigSchema = type({
  TriggerType: type(TriggerTypeSchema).and(
    type('unknown').describe(
      'Specifies the type of flow trigger. It can be OnDemand, Scheduled, or Event.',
    ),
  ),
  'TriggerProperties?': type(TriggerPropertiesSchema).and(
    type('unknown').describe(
      'Specifies the configuration details of a schedule-triggered flow that you define. Currently, these settings only apply to the Scheduled trigger type.',
    ),
  ),
}).describe(
  'The trigger settings that determine how and when Amazon AppFlow runs the specified flow.',
)

export type TriggerConfig = typeof TriggerConfigSchema.infer

export const FlowDefinitionSchema = type({
  'Description?': type(FlowDescriptionSchema).and(
    type('unknown').describe('A description of the flow you want to create.'),
  ),
  FlowName: type(FlowNameSchema).and(
    type('unknown').describe(
      'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
    ),
  ),
  KmsArn: type(KmsArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
    ),
  ),
  SourceFlowConfig: type(SourceFlowConfigSchema).and(
    type('unknown').describe(
      'The configuration that controls how Customer Profiles retrieves data from the source.',
    ),
  ),
  Tasks: type(TasksSchema).and(
    type('unknown').describe(
      'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
    ),
  ),
  TriggerConfig: type(TriggerConfigSchema).and(
    type('unknown').describe('The trigger settings that determine how and when the flow runs.'),
  ),
}).describe(
  'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
)

export type FlowDefinition = typeof FlowDefinitionSchema.infer

export const BatchSchema = type({
  StartTime: type(TimestampSchema).and(
    type('unknown').describe('Start time of batch to split ingestion.'),
  ),
  EndTime: type(TimestampSchema).and(
    type('unknown').describe('End time of batch to split ingestion.'),
  ),
}).describe(
  'Batch defines the boundaries for ingestion for each step in <code>APPFLOW_INTEGRATION</code> workflow. <code>APPFLOW_INTEGRATION</code> workflow splits ingestion based on these boundaries.',
)

export type Batch = typeof BatchSchema.infer

export const BatchesSchema = type(BatchSchema).array()

export type Batches = typeof BatchesSchema.infer

export const AppflowIntegrationSchema = type({
  FlowDefinition: FlowDefinitionSchema,
  'Batches?': type(BatchesSchema).and(
    type('unknown').describe('Batches in workflow of type <code>APPFLOW_INTEGRATION</code>.'),
  ),
}).describe('Details for workflow of type <code>APPFLOW_INTEGRATION</code>.')

export type AppflowIntegration = typeof AppflowIntegrationSchema.infer

export const CreateProfileResponseSchema = type({
  ProfileId: type(UuidSchema).and(
    type('unknown').describe('The unique identifier of a customer profile.'),
  ),
})

export type CreateProfileResponse = typeof CreateProfileResponseSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const DeleteDomainResponseSchema = type({
  Message: type(MessageSchema).and(
    type('unknown').describe('A message that indicates the delete request is done.'),
  ),
})

export type DeleteDomainResponse = typeof DeleteDomainResponseSchema.infer

export const DeleteIntegrationResponseSchema = type({
  Message: type(MessageSchema).and(
    type('unknown').describe('A message that indicates the delete request is done.'),
  ),
})

export type DeleteIntegrationResponse = typeof DeleteIntegrationResponseSchema.infer

export const DeleteProfileResponseSchema = type({
  'Message?': type(MessageSchema).and(
    type('unknown').describe('A message that indicates the delete request is done.'),
  ),
})

export type DeleteProfileResponse = typeof DeleteProfileResponseSchema.infer

export const DeleteProfileKeyResponseSchema = type({
  'Message?': type(MessageSchema).and(
    type('unknown').describe('A message that indicates the delete request is done.'),
  ),
})

export type DeleteProfileKeyResponse = typeof DeleteProfileKeyResponseSchema.infer

export const DeleteProfileObjectResponseSchema = type({
  'Message?': type(MessageSchema).and(
    type('unknown').describe('A message that indicates the delete request is done.'),
  ),
})

export type DeleteProfileObjectResponse = typeof DeleteProfileObjectResponseSchema.infer

export const DeleteProfileObjectTypeResponseSchema = type({
  Message: type(MessageSchema).and(
    type('unknown').describe('A message that indicates the delete request is done.'),
  ),
})

export type DeleteProfileObjectTypeResponse = typeof DeleteProfileObjectTypeResponseSchema.infer

export const DeleteWorkflowResponseSchema = type({})

export type DeleteWorkflowResponse = typeof DeleteWorkflowResponseSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const GetAutoMergingPreviewResponseSchema = type({
  DomainName: type(NameSchema).and(type('unknown').describe('The unique name of the domain.')),
  'NumberOfMatchesInSample?': type(LongSchema).and(
    type('unknown').describe(
      'The number of match groups in the domain that have been reviewed in this preview dry run.',
    ),
  ),
  'NumberOfProfilesInSample?': type(LongSchema).and(
    type('unknown').describe('The number of profiles found in this preview dry run.'),
  ),
  'NumberOfProfilesWillBeMerged?': type(LongSchema).and(
    type('unknown').describe(
      "The number of profiles that would be merged if this wasn't a preview dry run.",
    ),
  ),
})

export type GetAutoMergingPreviewResponse = typeof GetAutoMergingPreviewResponseSchema.infer

export const DomainStatsSchema = type({
  'ProfileCount?': type(LongSchema).and(
    type('unknown').describe('The total number of profiles currently in the domain.'),
  ),
  'MeteringProfileCount?': type(LongSchema).and(
    type('unknown').describe(
      'The number of profiles that you are currently paying for in the domain. If you have more than 100 objects associated with a single profile, that profile counts as two profiles. If you have more than 200 objects, that profile counts as three, and so on.',
    ),
  ),
  'ObjectCount?': type(LongSchema).and(
    type('unknown').describe('The total number of objects in domain.'),
  ),
  'TotalSize?': type(LongSchema).and(
    type('unknown').describe('The total size, in bytes, of all objects in the domain.'),
  ),
}).describe('Usage-specific statistics about the domain.')

export type DomainStats = typeof DomainStatsSchema.infer

export const GetDomainResponseSchema = type({
  DomainName: type(NameSchema).and(type('unknown').describe('The unique name of the domain.')),
  'DefaultExpirationDays?': type(ExpirationDaysIntegerSchema).and(
    type('unknown').describe(
      'The default number of days until the data within the domain expires.',
    ),
  ),
  'DefaultEncryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
    ),
  ),
  'DeadLetterQueueUrl?': type(SqsQueueUrlSchema).and(
    type('unknown').describe(
      'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
    ),
  ),
  'Stats?': type(DomainStatsSchema).and(
    type('unknown').describe('Usage-specific statistics about the domain.'),
  ),
  'Matching?': type(MatchingResponseSchema).and(
    type('unknown').describe(
      '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
    ),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was created.'),
  ),
  LastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was most recently edited.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type GetDomainResponse = typeof GetDomainResponseSchema.infer

export const IdentityResolutionJobStatusSchema = type(
  "'PENDING' | 'PREPROCESSING' | 'FIND_MATCHING' | 'MERGING' | 'COMPLETED' | 'PARTIAL_SUCCESS' | 'FAILED'",
)

export type IdentityResolutionJobStatus = typeof IdentityResolutionJobStatusSchema.infer

export const S3KeyNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3KeyName = typeof S3KeyNameSchema.infer

export const S3ExportingLocationSchema = type({
  'S3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe(
      'The name of the S3 bucket name where Identity Resolution Jobs write result files.',
    ),
  ),
  'S3KeyName?': type(S3KeyNameSchema).and(
    type('unknown').describe(
      'The S3 key name of the location where Identity Resolution Jobs write result files.',
    ),
  ),
}).describe('The S3 location where Identity Resolution Jobs write result files.')

export type S3ExportingLocation = typeof S3ExportingLocationSchema.infer

export const ExportingLocationSchema = type({
  'S3Exporting?': type(S3ExportingLocationSchema).and(
    type('unknown').describe(
      'Information about the S3 location where Identity Resolution Jobs write result files.',
    ),
  ),
}).describe('The S3 location where Identity Resolution Jobs write result files.')

export type ExportingLocation = typeof ExportingLocationSchema.infer

export const JobStatsSchema = type({
  'NumberOfProfilesReviewed?': type(LongSchema).and(
    type('unknown').describe('The number of profiles reviewed.'),
  ),
  'NumberOfMatchesFound?': type(LongSchema).and(
    type('unknown').describe('The number of matches found.'),
  ),
  'NumberOfMergesDone?': type(LongSchema).and(
    type('unknown').describe('The number of merges completed.'),
  ),
}).describe('Statistics about the Identity Resolution Job.')

export type JobStats = typeof JobStatsSchema.infer

export const GetIdentityResolutionJobResponseSchema = type({
  'DomainName?': type(NameSchema).and(type('unknown').describe('The unique name of the domain.')),
  'JobId?': type(UuidSchema).and(
    type('unknown').describe('The unique identifier of the Identity Resolution Job.'),
  ),
  'Status?': type(IdentityResolutionJobStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the Identity Resolution Job.</p> <ul> <li> <p> <code>PENDING</code>: The Identity Resolution Job is scheduled but has not started yet. If you turn off the Identity Resolution feature in your domain, jobs in the <code>PENDING</code> state are deleted.</p> </li> <li> <p> <code>PREPROCESSING</code>: The Identity Resolution Job is loading your data.</p> </li> <li> <p> <code>FIND_MATCHING</code>: The Identity Resolution Job is using the machine learning model to identify profiles that belong to the same matching group.</p> </li> <li> <p> <code>MERGING</code>: The Identity Resolution Job is merging duplicate profiles.</p> </li> <li> <p> <code>COMPLETED</code>: The Identity Resolution Job completed successfully.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: There's a system error and not all of the data is merged. The Identity Resolution Job writes a message indicating the source of the problem.</p> </li> <li> <p> <code>FAILED</code>: The Identity Resolution Job did not merge any data. It writes a message indicating the source of the problem.</p> </li> </ul>",
    ),
  ),
  'Message?': type(StringTo2048Schema).and(
    type('unknown').describe(
      'The error messages that are generated when the Identity Resolution Job runs.',
    ),
  ),
  'JobStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp of when the Identity Resolution Job was started or will be started.',
    ),
  ),
  'JobEndTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the Identity Resolution Job was completed.'),
  ),
  'LastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp of when the Identity Resolution Job was most recently edited.',
    ),
  ),
  'JobExpirationTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the Identity Resolution Job will expire.'),
  ),
  'AutoMerging?': type(AutoMergingSchema).and(
    type('unknown').describe(
      'Configuration settings for how to perform the auto-merging of profiles.',
    ),
  ),
  'ExportingLocation?': type(ExportingLocationSchema).and(
    type('unknown').describe(
      'The S3 location where the Identity Resolution Job writes result files.',
    ),
  ),
  'JobStats?': type(JobStatsSchema).and(
    type('unknown').describe('Statistics about the Identity Resolution Job.'),
  ),
})

export type GetIdentityResolutionJobResponse = typeof GetIdentityResolutionJobResponseSchema.infer

export const TypeNameSchema = type('string')
  .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TypeName = typeof TypeNameSchema.infer

export const ObjectTypeNamesSchema = type({ '[string]': TypeNameSchema })

export type ObjectTypeNames = typeof ObjectTypeNamesSchema.infer

export const GetIntegrationResponseSchema = type({
  DomainName: type(NameSchema).and(type('unknown').describe('The unique name of the domain.')),
  Uri: type(String1To255Schema).and(
    type('unknown').describe('The URI of the S3 bucket or any other type of data source.'),
  ),
  'ObjectTypeName?': type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was created.'),
  ),
  LastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was most recently edited.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
  'ObjectTypeNames?': type(ObjectTypeNamesSchema).and(
    type('unknown').describe(
      'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
    ),
  ),
  'WorkflowId?': type(String1To255Schema).and(
    type('unknown').describe('Unique identifier for the workflow.'),
  ),
  'IsUnstructured?': type(OptionalBooleanSchema).and(
    type('unknown').describe(
      "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
    ),
  ),
})

export type GetIntegrationResponse = typeof GetIntegrationResponseSchema.infer

export const TokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Token = typeof TokenSchema.infer

export const MatchesNumberSchema = type('number.integer >= 0')

export type MatchesNumber = typeof MatchesNumberSchema.infer

export const ProfileIdListSchema = type(UuidSchema).array()

export type ProfileIdList = typeof ProfileIdListSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const MatchItemSchema = type({
  'MatchId?': type(String1To255Schema).and(
    type('unknown').describe('The unique identifiers for this group of profiles that match.'),
  ),
  'ProfileIds?': type(ProfileIdListSchema).and(
    type('unknown').describe('A list of identifiers for profiles that match.'),
  ),
  'ConfidenceScore?': type(DoubleSchema).and(
    type('unknown').describe(
      'A number between 0 and 1, where a higher score means higher similarity. Examining match confidence scores lets you distinguish between groups of similar records in which the system is highly confident (which you may decide to merge), groups of similar records about which the system is uncertain (which you may decide to have reviewed by a human), and groups of similar records that the system deems to be unlikely (which you may decide to reject). Given confidence scores vary as per the data input, it should not be used an absolute measure of matching quality.',
    ),
  ),
}).describe('The Match group object.')

export type MatchItem = typeof MatchItemSchema.infer

export const MatchesListSchema = type(MatchItemSchema).array()

export type MatchesList = typeof MatchesListSchema.infer

export const GetMatchesResponseSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
  'MatchGenerationDate?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp this version of Match Result generated.'),
  ),
  'PotentialMatches?': type(MatchesNumberSchema).and(
    type('unknown').describe('The number of potential matches found.'),
  ),
  'Matches?': type(MatchesListSchema).and(
    type('unknown').describe('The list of matched profiles for this instance.'),
  ),
})

export type GetMatchesResponse = typeof GetMatchesResponseSchema.infer

export const TextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Text = typeof TextSchema.infer

export const FieldContentTypeSchema = type(
  "'STRING' | 'NUMBER' | 'PHONE_NUMBER' | 'EMAIL_ADDRESS' | 'NAME'",
)

export type FieldContentType = typeof FieldContentTypeSchema.infer

export const ObjectTypeFieldSchema = type({
  'Source?': type(TextSchema).and(
    type('unknown').describe(
      'A field of a ProfileObject. For example: _source.FirstName, where “_source” is a ProfileObjectType of a Zendesk user and “FirstName” is a field in that ObjectType.',
    ),
  ),
  'Target?': type(TextSchema).and(
    type('unknown').describe(
      'The location of the data in the standard ProfileObject model. For example: _profile.Address.PostalCode.',
    ),
  ),
  'ContentType?': type(FieldContentTypeSchema).and(
    type('unknown').describe(
      'The content type of the field. Used for determining equality when searching.',
    ),
  ),
}).describe('Represents a field in a ProfileObjectType.')

export type ObjectTypeField = typeof ObjectTypeFieldSchema.infer

export const FieldMapSchema = type({ '[string]': ObjectTypeFieldSchema })

export type FieldMap = typeof FieldMapSchema.infer

export const StandardIdentifierSchema = type(
  "'PROFILE' | 'ASSET' | 'CASE' | 'UNIQUE' | 'SECONDARY' | 'LOOKUP_ONLY' | 'NEW_ONLY' | 'ORDER'",
)

export type StandardIdentifier = typeof StandardIdentifierSchema.infer

export const StandardIdentifierListSchema = type(StandardIdentifierSchema).array()

export type StandardIdentifierList = typeof StandardIdentifierListSchema.infer

export const FieldNameListSchema = type(NameSchema).array()

export type FieldNameList = typeof FieldNameListSchema.infer

export const ObjectTypeKeySchema = type({
  'StandardIdentifiers?': type(StandardIdentifierListSchema).and(
    type('unknown').describe(
      'The types of keys that a ProfileObject can have. Each ProfileObject can have only 1 UNIQUE key but multiple PROFILE keys. PROFILE, ASSET, CASE, or ORDER means that this key can be used to tie an object to a PROFILE, ASSET, CASE, or ORDER respectively. UNIQUE means that it can be used to uniquely identify an object. If a key a is marked as SECONDARY, it will be used to search for profiles after all other PROFILE keys have been searched. A LOOKUP_ONLY key is only used to match a profile but is not persisted to be used for searching of the profile. A NEW_ONLY key is only used if the profile does not already exist before the object is ingested, otherwise it is only used for matching objects to profiles.',
    ),
  ),
  'FieldNames?': type(FieldNameListSchema).and(
    type('unknown').describe('The reference for the key name of the fields map.'),
  ),
}).describe(
  'An object that defines the Key element of a ProfileObject. A Key is a special element that can be used to search for a customer profile.',
)

export type ObjectTypeKey = typeof ObjectTypeKeySchema.infer

export const ObjectTypeKeyListSchema = type(ObjectTypeKeySchema).array()

export type ObjectTypeKeyList = typeof ObjectTypeKeyListSchema.infer

export const KeyMapSchema = type({ '[string]': ObjectTypeKeyListSchema })

export type KeyMap = typeof KeyMapSchema.infer

export const GetProfileObjectTypeResponseSchema = type({
  ObjectTypeName: type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
  Description: type(TextSchema).and(
    type('unknown').describe('The description of the profile object type.'),
  ),
  'TemplateId?': type(NameSchema).and(
    type('unknown').describe('A unique identifier for the object template.'),
  ),
  'ExpirationDays?': type(ExpirationDaysIntegerSchema).and(
    type('unknown').describe('The number of days until the data in the object expires.'),
  ),
  'EncryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
    ),
  ),
  'AllowProfileCreation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
    ),
  ),
  'SourceLastUpdatedTimestampFormat?': type(String1To255Schema).and(
    type('unknown').describe(
      'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up.',
    ),
  ),
  'Fields?': type(FieldMapSchema).and(
    type('unknown').describe('A map of the name and ObjectType field.'),
  ),
  'Keys?': type(KeyMapSchema).and(
    type('unknown').describe('A list of unique keys that can be used to map data to the profile.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was created.'),
  ),
  'LastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was most recently edited.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type GetProfileObjectTypeResponse = typeof GetProfileObjectTypeResponseSchema.infer

export const GetProfileObjectTypeTemplateResponseSchema = type({
  'TemplateId?': type(NameSchema).and(
    type('unknown').describe('A unique identifier for the object template.'),
  ),
  'SourceName?': type(NameSchema).and(
    type('unknown').describe('The name of the source of the object template.'),
  ),
  'SourceObject?': type(NameSchema).and(
    type('unknown').describe('The source of the object template.'),
  ),
  'AllowProfileCreation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
    ),
  ),
  'SourceLastUpdatedTimestampFormat?': type(String1To255Schema).and(
    type('unknown').describe(
      'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up.',
    ),
  ),
  'Fields?': type(FieldMapSchema).and(
    type('unknown').describe('A map of the name and ObjectType field.'),
  ),
  'Keys?': type(KeyMapSchema).and(
    type('unknown').describe('A list of unique keys that can be used to map data to the profile.'),
  ),
})

export type GetProfileObjectTypeTemplateResponse =
  typeof GetProfileObjectTypeTemplateResponseSchema.infer

export const WorkflowTypeSchema = type("'APPFLOW_INTEGRATION'")

export type WorkflowType = typeof WorkflowTypeSchema.infer

export const StatusSchema = type(
  "'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETE' | 'FAILED' | 'SPLIT' | 'RETRY' | 'CANCELLED'",
)

export type Status = typeof StatusSchema.infer

export const AppflowIntegrationWorkflowAttributesSchema = type({
  SourceConnectorType: type(SourceConnectorTypeSchema).and(
    type('unknown').describe(
      'Specifies the source connector type, such as Salesforce, ServiceNow, and Marketo. Indicates source of ingestion.',
    ),
  ),
  ConnectorProfileName: type(ConnectorProfileNameSchema).and(
    type('unknown').describe('The name of the AppFlow connector profile used for ingestion.'),
  ),
  'RoleArn?': type(String1To255Schema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
    ),
  ),
}).describe('Structure holding all <code>APPFLOW_INTEGRATION</code> specific workflow attributes.')

export type AppflowIntegrationWorkflowAttributes =
  typeof AppflowIntegrationWorkflowAttributesSchema.infer

export const WorkflowAttributesSchema = type({
  'AppflowIntegration?': type(AppflowIntegrationWorkflowAttributesSchema).and(
    type('unknown').describe(
      'Workflow attributes specific to <code>APPFLOW_INTEGRATION</code> workflow.',
    ),
  ),
}).describe('Structure to hold workflow attributes.')

export type WorkflowAttributes = typeof WorkflowAttributesSchema.infer

export const AppflowIntegrationWorkflowMetricsSchema = type({
  RecordsProcessed: type(LongSchema).and(
    type('unknown').describe(
      'Number of records processed in <code>APPFLOW_INTEGRATION</code> workflow.',
    ),
  ),
  StepsCompleted: type(LongSchema).and(
    type('unknown').describe('Total steps completed in <code>APPFLOW_INTEGRATION</code> workflow.'),
  ),
  TotalSteps: type(LongSchema).and(
    type('unknown').describe('Total steps in <code>APPFLOW_INTEGRATION</code> workflow.'),
  ),
}).describe('Workflow specific execution metrics for <code>APPFLOW_INTEGRATION</code> workflow.')

export type AppflowIntegrationWorkflowMetrics = typeof AppflowIntegrationWorkflowMetricsSchema.infer

export const WorkflowMetricsSchema = type({
  'AppflowIntegration?': type(AppflowIntegrationWorkflowMetricsSchema).and(
    type('unknown').describe(
      'Workflow execution metrics for <code>APPFLOW_INTEGRATION</code> workflow.',
    ),
  ),
}).describe('Generic object containing workflow execution metrics.')

export type WorkflowMetrics = typeof WorkflowMetricsSchema.infer

export const GetWorkflowResponseSchema = type({
  'WorkflowId?': type(UuidSchema).and(
    type('unknown').describe('Unique identifier for the workflow.'),
  ),
  'WorkflowType?': type(WorkflowTypeSchema).and(
    type('unknown').describe(
      'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
    ),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('Status of workflow execution.')),
  'ErrorDescription?': type(String1To255Schema).and(
    type('unknown').describe('Workflow error messages during execution (if any).'),
  ),
  'StartDate?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp that represents when workflow execution started.'),
  ),
  'LastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp that represents when workflow execution last updated.'),
  ),
  'Attributes?': type(WorkflowAttributesSchema).and(
    type('unknown').describe('Attributes provided for workflow execution.'),
  ),
  'Metrics?': type(WorkflowMetricsSchema).and(
    type('unknown').describe('Workflow specific execution metrics.'),
  ),
})

export type GetWorkflowResponse = typeof GetWorkflowResponseSchema.infer

export const AppflowIntegrationWorkflowStepSchema = type({
  FlowName: type(FlowNameSchema).and(
    type('unknown').describe(
      'Name of the flow created during execution of workflow step. <code>APPFLOW_INTEGRATION</code> workflow type creates an appflow flow during workflow step execution on the customers behalf.',
    ),
  ),
  Status: type(StatusSchema).and(
    type('unknown').describe('Workflow step status for <code>APPFLOW_INTEGRATION</code> workflow.'),
  ),
  ExecutionMessage: type(String1To255Schema).and(
    type('unknown').describe(
      'Message indicating execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
    ),
  ),
  RecordsProcessed: type(LongSchema).and(
    type('unknown').describe(
      'Total number of records processed during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
    ),
  ),
  BatchRecordsStartTime: type(String1To255Schema).and(
    type('unknown').describe(
      'Start datetime of records pulled in batch during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
    ),
  ),
  BatchRecordsEndTime: type(String1To255Schema).and(
    type('unknown').describe(
      'End datetime of records pulled in batch during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
    ),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'Creation timestamp of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
    ),
  ),
  LastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'Last updated timestamp for workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
    ),
  ),
}).describe('Workflow step details for <code>APPFLOW_INTEGRATION</code> workflow.')

export type AppflowIntegrationWorkflowStep = typeof AppflowIntegrationWorkflowStepSchema.infer

export const WorkflowStepItemSchema = type({
  'AppflowIntegration?': type(AppflowIntegrationWorkflowStepSchema).and(
    type('unknown').describe(
      'Workflow step information specific to <code>APPFLOW_INTEGRATION</code> workflow.',
    ),
  ),
}).describe('List containing steps in workflow.')

export type WorkflowStepItem = typeof WorkflowStepItemSchema.infer

export const WorkflowStepsListSchema = type(WorkflowStepItemSchema).array()

export type WorkflowStepsList = typeof WorkflowStepsListSchema.infer

export const GetWorkflowStepsResponseSchema = type({
  'WorkflowId?': type(UuidSchema).and(
    type('unknown').describe('Unique identifier for the workflow.'),
  ),
  'WorkflowType?': type(WorkflowTypeSchema).and(
    type('unknown').describe(
      'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
    ),
  ),
  'Items?': type(WorkflowStepsListSchema).and(
    type('unknown').describe('List containing workflow step details.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type GetWorkflowStepsResponse = typeof GetWorkflowStepsResponseSchema.infer

export const ListIntegrationItemSchema = type({
  DomainName: type(NameSchema).and(type('unknown').describe('The unique name of the domain.')),
  Uri: type(String1To255Schema).and(
    type('unknown').describe('The URI of the S3 bucket or any other type of data source.'),
  ),
  'ObjectTypeName?': type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was created.'),
  ),
  LastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was most recently edited.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
  'ObjectTypeNames?': type(ObjectTypeNamesSchema).and(
    type('unknown').describe(
      'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
    ),
  ),
  'WorkflowId?': type(String1To255Schema).and(
    type('unknown').describe('Unique identifier for the workflow.'),
  ),
  'IsUnstructured?': type(OptionalBooleanSchema).and(
    type('unknown').describe(
      "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
    ),
  ),
}).describe('An integration in list of integrations.')

export type ListIntegrationItem = typeof ListIntegrationItemSchema.infer

export const IntegrationListSchema = type(ListIntegrationItemSchema).array()

export type IntegrationList = typeof IntegrationListSchema.infer

export const ListAccountIntegrationsResponseSchema = type({
  'Items?': type(IntegrationListSchema).and(
    type('unknown').describe('The list of ListAccountIntegration instances.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token from the previous ListAccountIntegrations API call.',
    ),
  ),
})

export type ListAccountIntegrationsResponse = typeof ListAccountIntegrationsResponseSchema.infer

export const ListDomainItemSchema = type({
  DomainName: type(NameSchema).and(type('unknown').describe('The unique name of the domain.')),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was created.'),
  ),
  LastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was most recently edited.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
}).describe('An object in a list that represents a domain.')

export type ListDomainItem = typeof ListDomainItemSchema.infer

export const DomainListSchema = type(ListDomainItemSchema).array()

export type DomainList = typeof DomainListSchema.infer

export const ListDomainsResponseSchema = type({
  'Items?': type(DomainListSchema).and(
    type('unknown').describe('The list of ListDomains instances.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('The pagination token from the previous ListDomains API call.'),
  ),
})

export type ListDomainsResponse = typeof ListDomainsResponseSchema.infer

export const IdentityResolutionJobSchema = type({
  'DomainName?': type(NameSchema).and(type('unknown').describe('The unique name of the domain.')),
  'JobId?': type(UuidSchema).and(
    type('unknown').describe('The unique identifier of the Identity Resolution Job.'),
  ),
  'Status?': type(IdentityResolutionJobStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the Identity Resolution Job.</p> <ul> <li> <p> <code>PENDING</code>: The Identity Resolution Job is scheduled but has not started yet. If you turn off the Identity Resolution feature in your domain, jobs in the <code>PENDING</code> state are deleted.</p> </li> <li> <p> <code>PREPROCESSING</code>: The Identity Resolution Job is loading your data.</p> </li> <li> <p> <code>FIND_MATCHING</code>: The Identity Resolution Job is using the machine learning model to identify profiles that belong to the same matching group.</p> </li> <li> <p> <code>MERGING</code>: The Identity Resolution Job is merging duplicate profiles.</p> </li> <li> <p> <code>COMPLETED</code>: The Identity Resolution Job completed successfully.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: There's a system error and not all of the data is merged. The Identity Resolution Job writes a message indicating the source of the problem.</p> </li> <li> <p> <code>FAILED</code>: The Identity Resolution Job did not merge any data. It writes a message indicating the source of the problem.</p> </li> </ul>",
    ),
  ),
  'JobStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the job was started or will be started.'),
  ),
  'JobEndTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the job was completed.'),
  ),
  'JobStats?': type(JobStatsSchema).and(
    type('unknown').describe('Statistics about an Identity Resolution Job.'),
  ),
  'ExportingLocation?': type(ExportingLocationSchema).and(
    type('unknown').describe(
      'The S3 location where the Identity Resolution Job writes result files.',
    ),
  ),
  'Message?': type(StringTo2048Schema).and(
    type('unknown').describe(
      'The error messages that are generated when the Identity Resolution Job runs.',
    ),
  ),
}).describe('Information about the Identity Resolution Job.')

export type IdentityResolutionJob = typeof IdentityResolutionJobSchema.infer

export const IdentityResolutionJobsListSchema = type(IdentityResolutionJobSchema).array()

export type IdentityResolutionJobsList = typeof IdentityResolutionJobsListSchema.infer

export const ListIdentityResolutionJobsResponseSchema = type({
  'IdentityResolutionJobsList?': type(IdentityResolutionJobsListSchema).and(
    type('unknown').describe('A list of Identity Resolution Jobs.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListIdentityResolutionJobsResponse =
  typeof ListIdentityResolutionJobsResponseSchema.infer

export const ListIntegrationsResponseSchema = type({
  'Items?': type(IntegrationListSchema).and(
    type('unknown').describe('The list of ListIntegrations instances.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('The pagination token from the previous ListIntegrations API call.'),
  ),
})

export type ListIntegrationsResponse = typeof ListIntegrationsResponseSchema.infer

export const ListProfileObjectTypeTemplateItemSchema = type({
  'TemplateId?': type(NameSchema).and(
    type('unknown').describe('A unique identifier for the object template.'),
  ),
  'SourceName?': type(NameSchema).and(
    type('unknown').describe('The name of the source of the object template.'),
  ),
  'SourceObject?': type(NameSchema).and(
    type('unknown').describe('The source of the object template.'),
  ),
}).describe('A ProfileObjectTypeTemplate in a list of ProfileObjectTypeTemplates.')

export type ListProfileObjectTypeTemplateItem = typeof ListProfileObjectTypeTemplateItemSchema.infer

export const ProfileObjectTypeTemplateListSchema = type(
  ListProfileObjectTypeTemplateItemSchema,
).array()

export type ProfileObjectTypeTemplateList = typeof ProfileObjectTypeTemplateListSchema.infer

export const ListProfileObjectTypeTemplatesResponseSchema = type({
  'Items?': type(ProfileObjectTypeTemplateListSchema).and(
    type('unknown').describe('The list of ListProfileObjectType template instances.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token from the previous ListObjectTypeTemplates API call. ',
    ),
  ),
})

export type ListProfileObjectTypeTemplatesResponse =
  typeof ListProfileObjectTypeTemplatesResponseSchema.infer

export const ListProfileObjectTypeItemSchema = type({
  ObjectTypeName: type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
  Description: type(TextSchema).and(
    type('unknown').describe('Description of the profile object type.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was created.'),
  ),
  'LastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was most recently edited.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
}).describe('A ProfileObjectType instance.')

export type ListProfileObjectTypeItem = typeof ListProfileObjectTypeItemSchema.infer

export const ProfileObjectTypeListSchema = type(ListProfileObjectTypeItemSchema).array()

export type ProfileObjectTypeList = typeof ProfileObjectTypeListSchema.infer

export const ListProfileObjectTypesResponseSchema = type({
  'Items?': type(ProfileObjectTypeListSchema).and(
    type('unknown').describe('The list of ListProfileObjectTypes instances.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
})

export type ListProfileObjectTypesResponse = typeof ListProfileObjectTypesResponseSchema.infer

export const StringifiedJsonSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256000 || ctx.mustBe('at most 256000 characters'))

export type StringifiedJson = typeof StringifiedJsonSchema.infer

export const ListProfileObjectsItemSchema = type({
  'ObjectTypeName?': type(TypeNameSchema).and(
    type('unknown').describe(
      'Specifies the kind of object being added to a profile, such as "Salesforce-Account."',
    ),
  ),
  'ProfileObjectUniqueKey?': type(String1To255Schema).and(
    type('unknown').describe(
      'The unique identifier of the ProfileObject generated by the service.',
    ),
  ),
  'Object?': type(StringifiedJsonSchema).and(
    type('unknown').describe('A JSON representation of a ProfileObject that belongs to a profile.'),
  ),
}).describe('A ProfileObject in a list of ProfileObjects.')

export type ListProfileObjectsItem = typeof ListProfileObjectsItemSchema.infer

export const ProfileObjectListSchema = type(ListProfileObjectsItemSchema).array()

export type ProfileObjectList = typeof ProfileObjectListSchema.infer

export const ListProfileObjectsResponseSchema = type({
  'Items?': type(ProfileObjectListSchema).and(
    type('unknown').describe('The list of ListProfileObject instances.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('The pagination token from the previous call to ListProfileObjects.'),
  ),
})

export type ListProfileObjectsResponse = typeof ListProfileObjectsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListWorkflowsItemSchema = type({
  WorkflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe(
      'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
    ),
  ),
  WorkflowId: type(String1To255Schema).and(
    type('unknown').describe('Unique identifier for the workflow.'),
  ),
  Status: type(StatusSchema).and(type('unknown').describe('Status of workflow execution.')),
  StatusDescription: type(String1To255Schema).and(
    type('unknown').describe('Description for workflow execution status.'),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('Creation timestamp for workflow.'),
  ),
  LastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe('Last updated timestamp for workflow.'),
  ),
}).describe('A workflow in list of workflows.')

export type ListWorkflowsItem = typeof ListWorkflowsItemSchema.infer

export const WorkflowListSchema = type(ListWorkflowsItemSchema).array()

export type WorkflowList = typeof WorkflowListSchema.infer

export const ListWorkflowsResponseSchema = type({
  'Items?': type(WorkflowListSchema).and(
    type('unknown').describe('List containing workflow details.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the token for the next set of results.',
    ),
  ),
})

export type ListWorkflowsResponse = typeof ListWorkflowsResponseSchema.infer

export const MergeProfilesResponseSchema = type({
  'Message?': type(MessageSchema).and(
    type('unknown').describe('A message that indicates the merge request is complete.'),
  ),
})

export type MergeProfilesResponse = typeof MergeProfilesResponseSchema.infer

export const AttributeSourceIdMapSchema = type({ '[string]': UuidSchema })

export type AttributeSourceIdMap = typeof AttributeSourceIdMapSchema.infer

export const PutIntegrationResponseSchema = type({
  DomainName: type(NameSchema).and(type('unknown').describe('The unique name of the domain.')),
  Uri: type(String1To255Schema).and(
    type('unknown').describe('The URI of the S3 bucket or any other type of data source.'),
  ),
  'ObjectTypeName?': type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was created.'),
  ),
  LastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was most recently edited.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
  'ObjectTypeNames?': type(ObjectTypeNamesSchema).and(
    type('unknown').describe(
      'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
    ),
  ),
  'WorkflowId?': type(String1To255Schema).and(
    type('unknown').describe('Unique identifier for the workflow.'),
  ),
  'IsUnstructured?': type(OptionalBooleanSchema).and(
    type('unknown').describe(
      "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
    ),
  ),
})

export type PutIntegrationResponse = typeof PutIntegrationResponseSchema.infer

export const PutProfileObjectResponseSchema = type({
  'ProfileObjectUniqueKey?': type(String1To255Schema).and(
    type('unknown').describe(
      'The unique identifier of the profile object generated by the service.',
    ),
  ),
})

export type PutProfileObjectResponse = typeof PutProfileObjectResponseSchema.infer

export const PutProfileObjectTypeResponseSchema = type({
  ObjectTypeName: type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
  Description: type(TextSchema).and(
    type('unknown').describe('Description of the profile object type.'),
  ),
  'TemplateId?': type(NameSchema).and(
    type('unknown').describe('A unique identifier for the object template.'),
  ),
  'ExpirationDays?': type(ExpirationDaysIntegerSchema).and(
    type('unknown').describe('The number of days until the data in the object expires.'),
  ),
  'EncryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
    ),
  ),
  'AllowProfileCreation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
    ),
  ),
  'SourceLastUpdatedTimestampFormat?': type(String1To255Schema).and(
    type('unknown').describe(
      'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up in fields that were parsed using <a href="https://docs.oracle.com/javase/10/docs/api/java/text/SimpleDateFormat.html">SimpleDateFormat</a>. If you have <code>sourceLastUpdatedTimestamp</code> in your field, you must set up <code>sourceLastUpdatedTimestampFormat</code>.',
    ),
  ),
  'Fields?': type(FieldMapSchema).and(
    type('unknown').describe('A map of the name and ObjectType field.'),
  ),
  'Keys?': type(KeyMapSchema).and(
    type('unknown').describe('A list of unique keys that can be used to map data to the profile.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was created.'),
  ),
  'LastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was most recently edited.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type PutProfileObjectTypeResponse = typeof PutProfileObjectTypeResponseSchema.infer

export const String1To1000Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type String1To1000 = typeof String1To1000Schema.infer

export const PartyTypeSchema = type("'INDIVIDUAL' | 'BUSINESS' | 'OTHER'")

export type PartyType = typeof PartyTypeSchema.infer

export const GenderSchema = type("'MALE' | 'FEMALE' | 'UNSPECIFIED'")

export type Gender = typeof GenderSchema.infer

export const AddressSchema = type({
  'Address1?': type(String1To255Schema).and(
    type('unknown').describe('The first line of a customer address.'),
  ),
  'Address2?': type(String1To255Schema).and(
    type('unknown').describe('The second line of a customer address.'),
  ),
  'Address3?': type(String1To255Schema).and(
    type('unknown').describe('The third line of a customer address.'),
  ),
  'Address4?': type(String1To255Schema).and(
    type('unknown').describe('The fourth line of a customer address.'),
  ),
  'City?': type(String1To255Schema).and(
    type('unknown').describe('The city in which a customer lives.'),
  ),
  'County?': type(String1To255Schema).and(
    type('unknown').describe('The county in which a customer lives.'),
  ),
  'State?': type(String1To255Schema).and(
    type('unknown').describe('The state in which a customer lives.'),
  ),
  'Province?': type(String1To255Schema).and(
    type('unknown').describe('The province in which a customer lives.'),
  ),
  'Country?': type(String1To255Schema).and(
    type('unknown').describe('The country in which a customer lives.'),
  ),
  'PostalCode?': type(String1To255Schema).and(
    type('unknown').describe('The postal code of a customer address.'),
  ),
}).describe(
  'A generic address associated with the customer that is not mailing, shipping, or billing.',
)

export type Address = typeof AddressSchema.infer

export const AttributesSchema = type({ '[string]': String1To255Schema })

export type Attributes = typeof AttributesSchema.infer

export const FoundByKeyValueSchema = type({
  'KeyName?': type(NameSchema).and(
    type('unknown').describe('A searchable identifier of a customer profile.'),
  ),
  'Values?': type(RequestValueListSchema).and(type('unknown').describe('A list of key values.')),
}).describe(
  'A data type pair that consists of a <code>KeyName</code> and <code>Values</code> list that were used to find a profile returned in response to a <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request. ',
)

export type FoundByKeyValue = typeof FoundByKeyValueSchema.infer

export const FoundByListSchema = type(type(FoundByKeyValueSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type FoundByList = typeof FoundByListSchema.infer

export const ProfileSchema = type({
  'ProfileId?': type(UuidSchema).and(
    type('unknown').describe('The unique identifier of a customer profile.'),
  ),
  'AccountNumber?': type(String1To255Schema).and(
    type('unknown').describe('A unique account number that you have given to the customer.'),
  ),
  'AdditionalInformation?': type(String1To1000Schema).and(
    type('unknown').describe('Any additional information relevant to the customer’s profile.'),
  ),
  'PartyType?': type(PartyTypeSchema).and(
    type('unknown').describe('The type of profile used to describe the customer.'),
  ),
  'BusinessName?': type(String1To255Schema).and(
    type('unknown').describe('The name of the customer’s business.'),
  ),
  'FirstName?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s first name.'),
  ),
  'MiddleName?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s middle name.'),
  ),
  'LastName?': type(String1To255Schema).and(type('unknown').describe('The customer’s last name.')),
  'BirthDate?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s birth date. '),
  ),
  'Gender?': type(GenderSchema).and(
    type('unknown').describe('The gender with which the customer identifies. '),
  ),
  'PhoneNumber?': type(String1To255Schema).and(
    type('unknown').describe(
      "The customer's phone number, which has not been specified as a mobile, home, or business number.",
    ),
  ),
  'MobilePhoneNumber?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s mobile phone number.'),
  ),
  'HomePhoneNumber?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s home phone number.'),
  ),
  'BusinessPhoneNumber?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s home phone number.'),
  ),
  'EmailAddress?': type(String1To255Schema).and(
    type('unknown').describe(
      'The customer’s email address, which has not been specified as a personal or business address. ',
    ),
  ),
  'PersonalEmailAddress?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s personal email address.'),
  ),
  'BusinessEmailAddress?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s business email address.'),
  ),
  'Address?': type(AddressSchema).and(
    type('unknown').describe(
      'A generic address associated with the customer that is not mailing, shipping, or billing.',
    ),
  ),
  'ShippingAddress?': type(AddressSchema).and(
    type('unknown').describe('The customer’s shipping address.'),
  ),
  'MailingAddress?': type(AddressSchema).and(
    type('unknown').describe('The customer’s mailing address.'),
  ),
  'BillingAddress?': type(AddressSchema).and(
    type('unknown').describe('The customer’s billing address.'),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe('A key value pair of attributes of a customer profile.'),
  ),
  'FoundByItems?': type(FoundByListSchema).and(
    type('unknown').describe(
      '<p>A list of items used to find a profile returned in a <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> response. An item is a key-value(s) pair that matches an attribute in the profile.</p> <p>If the optional <code>AdditionalSearchKeys</code> parameter was included in the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request, the <code>FoundByItems</code> list should be interpreted based on the <code>LogicalOperator</code> used in the request:</p> <ul> <li> <p> <code>AND</code> - The profile included in the response matched all of the search keys specified in the request. The <code>FoundByItems</code> will include all of the key-value(s) pairs that were specified in the request (as this is a requirement of <code>AND</code> search logic).</p> </li> <li> <p> <code>OR</code> - The profile included in the response matched at least one of the search keys specified in the request. The <code>FoundByItems</code> will include each of the key-value(s) pairs that the profile was found by.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if the <code>LogicalOperator</code> parameter is not included in the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request.</p>',
    ),
  ),
  'PartyTypeString?': type(String1To255Schema).and(
    type('unknown').describe('An alternative to PartyType which accepts any string as input.'),
  ),
  'GenderString?': type(String1To255Schema).and(
    type('unknown').describe('An alternative to Gender which accepts any string as input.'),
  ),
}).describe('The standard profile of a customer.')

export type Profile = typeof ProfileSchema.infer

export const ProfileListSchema = type(ProfileSchema).array()

export type ProfileList = typeof ProfileListSchema.infer

export const SearchProfilesResponseSchema = type({
  'Items?': type(ProfileListSchema).and(
    type('unknown').describe('The list of Profiles matching the search criteria.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('The pagination token from the previous SearchProfiles API call.'),
  ),
})

export type SearchProfilesResponse = typeof SearchProfilesResponseSchema.infer

export const AdditionalSearchKeySchema = type({
  KeyName: type(NameSchema).and(
    type('unknown').describe('A searchable identifier of a customer profile.'),
  ),
  Values: type(RequestValueListSchema).and(type('unknown').describe('A list of key values.')),
}).describe(
  'A data type pair that consists of a <code>KeyName</code> and <code>Values</code> list that is used in conjunction with the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html#customerprofiles-SearchProfiles-request-KeyName">KeyName</a> and <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html#customerprofiles-SearchProfiles-request-Values">Values</a> parameters to search for profiles using the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> API.',
)

export type AdditionalSearchKey = typeof AdditionalSearchKeySchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateDomainResponseSchema = type({
  DomainName: type(NameSchema).and(type('unknown').describe('The unique name of the domain.')),
  'DefaultExpirationDays?': type(ExpirationDaysIntegerSchema).and(
    type('unknown').describe(
      'The default number of days until the data within the domain expires.',
    ),
  ),
  'DefaultEncryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
    ),
  ),
  'DeadLetterQueueUrl?': type(SqsQueueUrlSchema).and(
    type('unknown').describe(
      'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
    ),
  ),
  'Matching?': type(MatchingResponseSchema).and(
    type('unknown').describe(
      '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
    ),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was created.'),
  ),
  LastUpdatedAt: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the domain was most recently edited.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type UpdateDomainResponse = typeof UpdateDomainResponseSchema.infer

export const UpdateProfileResponseSchema = type({
  ProfileId: type(UuidSchema).and(
    type('unknown').describe('The unique identifier of a customer profile.'),
  ),
})

export type UpdateProfileResponse = typeof UpdateProfileResponseSchema.infer

export const String0To255Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type String0To255 = typeof String0To255Schema.infer

export const AddProfileKeyRequestSchema = type({
  ProfileId: type(UuidSchema).and(
    type('unknown').describe('The unique identifier of a customer profile.'),
  ),
  KeyName: type(NameSchema).and(
    type('unknown').describe(
      'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
    ),
  ),
  Values: type(RequestValueListSchema).and(type('unknown').describe('A list of key values.')),
})

export type AddProfileKeyRequest = typeof AddProfileKeyRequestSchema.infer

export const MatchingRequestSchema = type({
  Enabled: type(OptionalBooleanSchema).and(
    type('unknown').describe('The flag that enables the matching process of duplicate profiles.'),
  ),
  'JobSchedule?': type(JobScheduleSchema).and(
    type('unknown').describe(
      'The day and time when do you want to start the Identity Resolution Job every week.',
    ),
  ),
  'AutoMerging?': type(AutoMergingSchema).and(
    type('unknown').describe('Configuration information about the auto-merging process.'),
  ),
  'ExportingConfig?': type(ExportingConfigSchema).and(
    type('unknown').describe(
      'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
    ),
  ),
}).describe('The flag that enables the matching process of duplicate profiles.')

export type MatchingRequest = typeof MatchingRequestSchema.infer

export const CreateDomainRequestSchema = type({
  DefaultExpirationDays: type(ExpirationDaysIntegerSchema).and(
    type('unknown').describe(
      'The default number of days until the data within the domain expires.',
    ),
  ),
  'DefaultEncryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
    ),
  ),
  'DeadLetterQueueUrl?': type(SqsQueueUrlSchema).and(
    type('unknown').describe(
      'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
    ),
  ),
  'Matching?': type(MatchingRequestSchema).and(
    type('unknown').describe(
      '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type CreateDomainRequest = typeof CreateDomainRequestSchema.infer

export const IntegrationConfigSchema = type({
  'AppflowIntegration?': type(AppflowIntegrationSchema).and(
    type('unknown').describe(
      'Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.',
    ),
  ),
}).describe('Configuration data for integration workflow.')

export type IntegrationConfig = typeof IntegrationConfigSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:aws:iam:.*:[0-9]+:.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const CreateIntegrationWorkflowRequestSchema = type({
  WorkflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe(
      'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
    ),
  ),
  IntegrationConfig: type(IntegrationConfigSchema).and(
    type('unknown').describe('Configuration data for integration workflow.'),
  ),
  ObjectTypeName: type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type CreateIntegrationWorkflowRequest = typeof CreateIntegrationWorkflowRequestSchema.infer

export const CreateProfileRequestSchema = type({
  'AccountNumber?': type(String1To255Schema).and(
    type('unknown').describe('A unique account number that you have given to the customer.'),
  ),
  'AdditionalInformation?': type(String1To1000Schema).and(
    type('unknown').describe('Any additional information relevant to the customer’s profile.'),
  ),
  'PartyType?': type(PartyTypeSchema).and(
    type('unknown').describe('The type of profile used to describe the customer.'),
  ),
  'BusinessName?': type(String1To255Schema).and(
    type('unknown').describe('The name of the customer’s business.'),
  ),
  'FirstName?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s first name.'),
  ),
  'MiddleName?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s middle name.'),
  ),
  'LastName?': type(String1To255Schema).and(type('unknown').describe('The customer’s last name.')),
  'BirthDate?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s birth date. '),
  ),
  'Gender?': type(GenderSchema).and(
    type('unknown').describe('The gender with which the customer identifies. '),
  ),
  'PhoneNumber?': type(String1To255Schema).and(
    type('unknown').describe(
      'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
    ),
  ),
  'MobilePhoneNumber?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s mobile phone number.'),
  ),
  'HomePhoneNumber?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s home phone number.'),
  ),
  'BusinessPhoneNumber?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s business phone number.'),
  ),
  'EmailAddress?': type(String1To255Schema).and(
    type('unknown').describe(
      'The customer’s email address, which has not been specified as a personal or business address. ',
    ),
  ),
  'PersonalEmailAddress?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s personal email address.'),
  ),
  'BusinessEmailAddress?': type(String1To255Schema).and(
    type('unknown').describe('The customer’s business email address.'),
  ),
  'Address?': type(AddressSchema).and(
    type('unknown').describe(
      'A generic address associated with the customer that is not mailing, shipping, or billing.',
    ),
  ),
  'ShippingAddress?': type(AddressSchema).and(
    type('unknown').describe('The customer’s shipping address.'),
  ),
  'MailingAddress?': type(AddressSchema).and(
    type('unknown').describe('The customer’s mailing address.'),
  ),
  'BillingAddress?': type(AddressSchema).and(
    type('unknown').describe('The customer’s billing address.'),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe('A key value pair of attributes of a customer profile.'),
  ),
  'PartyTypeString?': type(String1To255Schema).and(
    type('unknown').describe(
      'An alternative to <code>PartyType</code> which accepts any string as input.',
    ),
  ),
  'GenderString?': type(String1To255Schema).and(
    type('unknown').describe(
      'An alternative to <code>Gender</code> which accepts any string as input.',
    ),
  ),
})

export type CreateProfileRequest = typeof CreateProfileRequestSchema.infer

export const DeleteDomainRequestSchema = type({})

export type DeleteDomainRequest = typeof DeleteDomainRequestSchema.infer

export const DeleteIntegrationRequestSchema = type({
  Uri: type(String1To255Schema).and(
    type('unknown').describe('The URI of the S3 bucket or any other type of data source.'),
  ),
})

export type DeleteIntegrationRequest = typeof DeleteIntegrationRequestSchema.infer

export const DeleteProfileKeyRequestSchema = type({
  ProfileId: type(UuidSchema).and(
    type('unknown').describe('The unique identifier of a customer profile.'),
  ),
  KeyName: type(NameSchema).and(
    type('unknown').describe('A searchable identifier of a customer profile.'),
  ),
  Values: type(RequestValueListSchema).and(type('unknown').describe('A list of key values.')),
})

export type DeleteProfileKeyRequest = typeof DeleteProfileKeyRequestSchema.infer

export const DeleteProfileObjectRequestSchema = type({
  ProfileId: type(UuidSchema).and(
    type('unknown').describe('The unique identifier of a customer profile.'),
  ),
  ProfileObjectUniqueKey: type(String1To255Schema).and(
    type('unknown').describe(
      'The unique identifier of the profile object generated by the service.',
    ),
  ),
  ObjectTypeName: type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
})

export type DeleteProfileObjectRequest = typeof DeleteProfileObjectRequestSchema.infer

export const DeleteProfileObjectTypeRequestSchema = type({})

export type DeleteProfileObjectTypeRequest = typeof DeleteProfileObjectTypeRequestSchema.infer

export const DeleteProfileRequestSchema = type({
  ProfileId: type(UuidSchema).and(
    type('unknown').describe('The unique identifier of a customer profile.'),
  ),
})

export type DeleteProfileRequest = typeof DeleteProfileRequestSchema.infer

export const DeleteWorkflowRequestSchema = type({})

export type DeleteWorkflowRequest = typeof DeleteWorkflowRequestSchema.infer

export const FieldSourceProfileIdsSchema = type({
  'AccountNumber?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the account number field to be merged. '),
  ),
  'AdditionalInformation?': type(UuidSchema).and(
    type('unknown').describe(
      'A unique identifier for the additional information field to be merged.',
    ),
  ),
  'PartyType?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the party type field to be merged.'),
  ),
  'BusinessName?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the business name field to be merged.'),
  ),
  'FirstName?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the first name field to be merged.'),
  ),
  'MiddleName?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the middle name field to be merged.'),
  ),
  'LastName?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the last name field to be merged.'),
  ),
  'BirthDate?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the birthdate field to be merged.'),
  ),
  'Gender?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the gender field to be merged.'),
  ),
  'PhoneNumber?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the phone number field to be merged.'),
  ),
  'MobilePhoneNumber?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the mobile phone number field to be merged.'),
  ),
  'HomePhoneNumber?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the home phone number field to be merged.'),
  ),
  'BusinessPhoneNumber?': type(UuidSchema).and(
    type('unknown').describe(
      'A unique identifier for the business phone number field to be merged.',
    ),
  ),
  'EmailAddress?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the email address field to be merged.'),
  ),
  'PersonalEmailAddress?': type(UuidSchema).and(
    type('unknown').describe(
      'A unique identifier for the personal email address field to be merged.',
    ),
  ),
  'BusinessEmailAddress?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the party type field to be merged.'),
  ),
  'Address?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the party type field to be merged.'),
  ),
  'ShippingAddress?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the shipping address field to be merged.'),
  ),
  'MailingAddress?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the mailing address field to be merged.'),
  ),
  'BillingAddress?': type(UuidSchema).and(
    type('unknown').describe('A unique identifier for the billing type field to be merged.'),
  ),
  'Attributes?': type(AttributeSourceIdMapSchema).and(
    type('unknown').describe('A unique identifier for the attributes field to be merged.'),
  ),
}).describe('A duplicate customer profile that is to be merged into a main profile. ')

export type FieldSourceProfileIds = typeof FieldSourceProfileIdsSchema.infer

export const GetAutoMergingPreviewRequestSchema = type({
  Consolidation: type(ConsolidationSchema).and(
    type('unknown').describe('A list of matching attributes that represent matching criteria.'),
  ),
  ConflictResolution: type(ConflictResolutionSchema).and(
    type('unknown').describe(
      'How the auto-merging process should resolve conflicts between different profiles.',
    ),
  ),
  'MinAllowedConfidenceScoreForMerging?': type(Double0To1Schema).and(
    type('unknown').describe(
      'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
    ),
  ),
})

export type GetAutoMergingPreviewRequest = typeof GetAutoMergingPreviewRequestSchema.infer

export const GetDomainRequestSchema = type({})

export type GetDomainRequest = typeof GetDomainRequestSchema.infer

export const GetIdentityResolutionJobRequestSchema = type({})

export type GetIdentityResolutionJobRequest = typeof GetIdentityResolutionJobRequestSchema.infer

export const GetIntegrationRequestSchema = type({
  Uri: type(String1To255Schema).and(
    type('unknown').describe('The URI of the S3 bucket or any other type of data source.'),
  ),
})

export type GetIntegrationRequest = typeof GetIntegrationRequestSchema.infer

export const MaxSize100Schema = type('number.integer >= 1 & number.integer <= 100')

export type MaxSize100 = typeof MaxSize100Schema.infer

export const GetMatchesRequestSchema = type({})

export type GetMatchesRequest = typeof GetMatchesRequestSchema.infer

export const GetProfileObjectTypeRequestSchema = type({})

export type GetProfileObjectTypeRequest = typeof GetProfileObjectTypeRequestSchema.infer

export const GetProfileObjectTypeTemplateRequestSchema = type({})

export type GetProfileObjectTypeTemplateRequest =
  typeof GetProfileObjectTypeTemplateRequestSchema.infer

export const GetWorkflowRequestSchema = type({})

export type GetWorkflowRequest = typeof GetWorkflowRequestSchema.infer

export const GetWorkflowStepsRequestSchema = type({})

export type GetWorkflowStepsRequest = typeof GetWorkflowStepsRequestSchema.infer

export const ListAccountIntegrationsRequestSchema = type({
  Uri: type(String1To255Schema).and(
    type('unknown').describe('The URI of the S3 bucket or any other type of data source.'),
  ),
})

export type ListAccountIntegrationsRequest = typeof ListAccountIntegrationsRequestSchema.infer

export const ListDomainsRequestSchema = type({})

export type ListDomainsRequest = typeof ListDomainsRequestSchema.infer

export const ListIdentityResolutionJobsRequestSchema = type({})

export type ListIdentityResolutionJobsRequest = typeof ListIdentityResolutionJobsRequestSchema.infer

export const ListIntegrationsRequestSchema = type({})

export type ListIntegrationsRequest = typeof ListIntegrationsRequestSchema.infer

export const ListProfileObjectTypeTemplatesRequestSchema = type({})

export type ListProfileObjectTypeTemplatesRequest =
  typeof ListProfileObjectTypeTemplatesRequestSchema.infer

export const ListProfileObjectTypesRequestSchema = type({})

export type ListProfileObjectTypesRequest = typeof ListProfileObjectTypesRequestSchema.infer

export const ObjectFilterSchema = type({
  KeyName: type(NameSchema).and(
    type('unknown').describe(
      'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
    ),
  ),
  Values: type(RequestValueListSchema).and(type('unknown').describe('A list of key values.')),
}).describe(
  'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
)

export type ObjectFilter = typeof ObjectFilterSchema.infer

export const ListProfileObjectsRequestSchema = type({
  ObjectTypeName: type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
  ProfileId: type(UuidSchema).and(
    type('unknown').describe('The unique identifier of a customer profile.'),
  ),
  'ObjectFilter?': type(ObjectFilterSchema).and(
    type('unknown').describe(
      'Applies a filter to the response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
    ),
  ),
})

export type ListProfileObjectsRequest = typeof ListProfileObjectsRequestSchema.infer

export const TagArnSchema = type('string')
  .and(/^arn:[a-z0-9]{1,10}:profile/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagArn = typeof TagArnSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListWorkflowsRequestSchema = type({
  'WorkflowType?': type(WorkflowTypeSchema).and(
    type('unknown').describe(
      'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
    ),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('Status of workflow execution.')),
  'QueryStartDate?': type(TimestampSchema).and(
    type('unknown').describe('Retrieve workflows started after timestamp.'),
  ),
  'QueryEndDate?': type(TimestampSchema).and(
    type('unknown').describe('Retrieve workflows ended after timestamp.'),
  ),
})

export type ListWorkflowsRequest = typeof ListWorkflowsRequestSchema.infer

export const ProfileIdToBeMergedListSchema = type(type(UuidSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type ProfileIdToBeMergedList = typeof ProfileIdToBeMergedListSchema.infer

export const MergeProfilesRequestSchema = type({
  MainProfileId: type(UuidSchema).and(
    type('unknown').describe('The identifier of the profile to be taken.'),
  ),
  ProfileIdsToBeMerged: type(ProfileIdToBeMergedListSchema).and(
    type('unknown').describe('The identifier of the profile to be merged into MainProfileId.'),
  ),
  'FieldSourceProfileIds?': type(FieldSourceProfileIdsSchema).and(
    type('unknown').describe(
      'The identifiers of the fields in the profile that has the information you want to apply to the merge. For example, say you want to merge EmailAddress from Profile1 into MainProfile. This would be the identifier of the EmailAddress field in Profile1. ',
    ),
  ),
})

export type MergeProfilesRequest = typeof MergeProfilesRequestSchema.infer

export const OperatorPropertiesKeysSchema = type(
  "'VALUE' | 'VALUES' | 'DATA_TYPE' | 'UPPER_BOUND' | 'LOWER_BOUND' | 'SOURCE_DATA_TYPE' | 'DESTINATION_DATA_TYPE' | 'VALIDATION_ACTION' | 'MASK_VALUE' | 'MASK_LENGTH' | 'TRUNCATE_LENGTH' | 'MATH_OPERATION_FIELDS_ORDER' | 'CONCAT_FORMAT' | 'SUBFIELD_CATEGORY_MAP'",
)

export type OperatorPropertiesKeys = typeof OperatorPropertiesKeysSchema.infer

export const PutIntegrationRequestSchema = type({
  'Uri?': type(String1To255Schema).and(
    type('unknown').describe('The URI of the S3 bucket or any other type of data source.'),
  ),
  'ObjectTypeName?': type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
  'FlowDefinition?': type(FlowDefinitionSchema).and(
    type('unknown').describe(
      'The configuration that controls how Customer Profiles retrieves data from the source.',
    ),
  ),
  'ObjectTypeNames?': type(ObjectTypeNamesSchema).and(
    type('unknown').describe(
      'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
    ),
  ),
})

export type PutIntegrationRequest = typeof PutIntegrationRequestSchema.infer

export const PutProfileObjectRequestSchema = type({
  ObjectTypeName: type(TypeNameSchema).and(
    type('unknown').describe('The name of the profile object type.'),
  ),
  Object: type(StringifiedJsonSchema).and(
    type('unknown').describe('A string that is serialized from a JSON object.'),
  ),
})

export type PutProfileObjectRequest = typeof PutProfileObjectRequestSchema.infer

export const PutProfileObjectTypeRequestSchema = type({
  Description: type(TextSchema).and(
    type('unknown').describe('Description of the profile object type.'),
  ),
  'TemplateId?': type(NameSchema).and(
    type('unknown').describe(
      'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
    ),
  ),
  'ExpirationDays?': type(ExpirationDaysIntegerSchema).and(
    type('unknown').describe('The number of days until the data in the object expires.'),
  ),
  'EncryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
    ),
  ),
  'AllowProfileCreation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
    ),
  ),
  'SourceLastUpdatedTimestampFormat?': type(String1To255Schema).and(
    type('unknown').describe(
      'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
    ),
  ),
  'Fields?': type(FieldMapSchema).and(
    type('unknown').describe('A map of the name and ObjectType field.'),
  ),
  'Keys?': type(KeyMapSchema).and(
    type('unknown').describe('A list of unique keys that can be used to map data to the profile.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type PutProfileObjectTypeRequest = typeof PutProfileObjectTypeRequestSchema.infer

export const AdditionalSearchKeysListSchema = type(type(AdditionalSearchKeySchema).array()).and(
  type('1 <= unknown[] <= 4'),
)

export type AdditionalSearchKeysList = typeof AdditionalSearchKeysListSchema.infer

export const LogicalOperatorSchema = type("'AND' | 'OR'")

export type LogicalOperator = typeof LogicalOperatorSchema.infer

export const SearchProfilesRequestSchema = type({
  KeyName: type(NameSchema).and(
    type('unknown').describe(
      'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
    ),
  ),
  Values: type(RequestValueListSchema).and(type('unknown').describe('A list of key values.')),
  'AdditionalSearchKeys?': type(AdditionalSearchKeysListSchema).and(
    type('unknown').describe(
      'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
    ),
  ),
  'LogicalOperator?': type(LogicalOperatorSchema).and(
    type('unknown').describe(
      '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
    ),
  ),
})

export type SearchProfilesRequest = typeof SearchProfilesRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAddressSchema = type({
  'Address1?': type(String0To255Schema).and(
    type('unknown').describe('The first line of a customer address.'),
  ),
  'Address2?': type(String0To255Schema).and(
    type('unknown').describe('The second line of a customer address.'),
  ),
  'Address3?': type(String0To255Schema).and(
    type('unknown').describe('The third line of a customer address.'),
  ),
  'Address4?': type(String0To255Schema).and(
    type('unknown').describe('The fourth line of a customer address.'),
  ),
  'City?': type(String0To255Schema).and(
    type('unknown').describe('The city in which a customer lives.'),
  ),
  'County?': type(String0To255Schema).and(
    type('unknown').describe('The county in which a customer lives.'),
  ),
  'State?': type(String0To255Schema).and(
    type('unknown').describe('The state in which a customer lives.'),
  ),
  'Province?': type(String0To255Schema).and(
    type('unknown').describe('The province in which a customer lives.'),
  ),
  'Country?': type(String0To255Schema).and(
    type('unknown').describe('The country in which a customer lives.'),
  ),
  'PostalCode?': type(String0To255Schema).and(
    type('unknown').describe('The postal code of a customer address.'),
  ),
}).describe('Updates associated with the address properties of a customer profile.')

export type UpdateAddress = typeof UpdateAddressSchema.infer

export const UpdateAttributesSchema = type({ '[string]': String0To255Schema })

export type UpdateAttributes = typeof UpdateAttributesSchema.infer

export const UpdateDomainRequestSchema = type({
  'DefaultExpirationDays?': type(ExpirationDaysIntegerSchema).and(
    type('unknown').describe(
      'The default number of days until the data within the domain expires.',
    ),
  ),
  'DefaultEncryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
    ),
  ),
  'DeadLetterQueueUrl?': type(SqsQueueUrlSchema).and(
    type('unknown').describe(
      'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
    ),
  ),
  'Matching?': type(MatchingRequestSchema).and(
    type('unknown').describe(
      '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags used to organize, track, or control access for this resource.',
    ),
  ),
})

export type UpdateDomainRequest = typeof UpdateDomainRequestSchema.infer

export const String0To1000Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type String0To1000 = typeof String0To1000Schema.infer

export const UpdateProfileRequestSchema = type({
  ProfileId: type(UuidSchema).and(
    type('unknown').describe('The unique identifier of a customer profile.'),
  ),
  'AdditionalInformation?': type(String0To1000Schema).and(
    type('unknown').describe('Any additional information relevant to the customer’s profile.'),
  ),
  'AccountNumber?': type(String0To255Schema).and(
    type('unknown').describe('A unique account number that you have given to the customer.'),
  ),
  'PartyType?': type(PartyTypeSchema).and(
    type('unknown').describe('The type of profile used to describe the customer.'),
  ),
  'BusinessName?': type(String0To255Schema).and(
    type('unknown').describe('The name of the customer’s business.'),
  ),
  'FirstName?': type(String0To255Schema).and(
    type('unknown').describe('The customer’s first name.'),
  ),
  'MiddleName?': type(String0To255Schema).and(
    type('unknown').describe('The customer’s middle name.'),
  ),
  'LastName?': type(String0To255Schema).and(type('unknown').describe('The customer’s last name.')),
  'BirthDate?': type(String0To255Schema).and(
    type('unknown').describe('The customer’s birth date. '),
  ),
  'Gender?': type(GenderSchema).and(
    type('unknown').describe('The gender with which the customer identifies. '),
  ),
  'PhoneNumber?': type(String0To255Schema).and(
    type('unknown').describe(
      'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
    ),
  ),
  'MobilePhoneNumber?': type(String0To255Schema).and(
    type('unknown').describe('The customer’s mobile phone number.'),
  ),
  'HomePhoneNumber?': type(String0To255Schema).and(
    type('unknown').describe('The customer’s home phone number.'),
  ),
  'BusinessPhoneNumber?': type(String0To255Schema).and(
    type('unknown').describe('The customer’s business phone number.'),
  ),
  'EmailAddress?': type(String0To255Schema).and(
    type('unknown').describe(
      'The customer’s email address, which has not been specified as a personal or business address. ',
    ),
  ),
  'PersonalEmailAddress?': type(String0To255Schema).and(
    type('unknown').describe('The customer’s personal email address.'),
  ),
  'BusinessEmailAddress?': type(String0To255Schema).and(
    type('unknown').describe('The customer’s business email address.'),
  ),
  'Address?': type(UpdateAddressSchema).and(
    type('unknown').describe(
      'A generic address associated with the customer that is not mailing, shipping, or billing.',
    ),
  ),
  'ShippingAddress?': type(UpdateAddressSchema).and(
    type('unknown').describe('The customer’s shipping address.'),
  ),
  'MailingAddress?': type(UpdateAddressSchema).and(
    type('unknown').describe('The customer’s mailing address.'),
  ),
  'BillingAddress?': type(UpdateAddressSchema).and(
    type('unknown').describe('The customer’s billing address.'),
  ),
  'Attributes?': type(UpdateAttributesSchema).and(
    type('unknown').describe('A key value pair of attributes of a customer profile.'),
  ),
  'PartyTypeString?': type(String0To255Schema).and(
    type('unknown').describe(
      'An alternative to <code>PartyType</code> which accepts any string as input.',
    ),
  ),
  'GenderString?': type(String0To255Schema).and(
    type('unknown').describe(
      'An alternative to <code>Gender</code> which accepts any string as input.',
    ),
  ),
})

export type UpdateProfileRequest = typeof UpdateProfileRequestSchema.infer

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

export const postDomainsDomainNameProfilesKeysHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      ProfileId: type('string')
        .and(/[a-f0-9]{32}/)
        .describe('The unique identifier of a customer profile.'),
      KeyName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
        ),
      Values: type(String1To255Schema).array().describe('A list of key values.'),
    })['~standard'],
  },
  response: { '~standard': AddProfileKeyResponseSchema['~standard'] },
})

export const getDomainsDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  response: { '~standard': GetDomainResponseSchema['~standard'] },
})

export const putDomainsDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      'DefaultExpirationDays?': type('number.integer >= 1 & number.integer <= 1098').describe(
        'The default number of days until the data within the domain expires.',
      ),
      'DefaultEncryptionKey?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
        ),
      'DeadLetterQueueUrl?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        ),
      'Matching?': type({
        'Enabled?': type(OptionalBooleanSchema).and(
          type('unknown').describe(
            'The flag that enables the matching process of duplicate profiles.',
          ),
        ),
        'JobSchedule?': type(JobScheduleSchema).and(
          type('unknown').describe(
            'The day and time when do you want to start the Identity Resolution Job every week.',
          ),
        ),
        'AutoMerging?': type(AutoMergingSchema).and(
          type('unknown').describe('Configuration information about the auto-merging process.'),
        ),
        'ExportingConfig?': type(ExportingConfigSchema).and(
          type('unknown').describe(
            'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
          ),
        ),
      }).describe('The flag that enables the matching process of duplicate profiles.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateDomainResponseSchema['~standard'] },
})

export const postDomainsDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      DefaultExpirationDays: type('number.integer >= 1 & number.integer <= 1098').describe(
        'The default number of days until the data within the domain expires.',
      ),
      'DefaultEncryptionKey?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        ),
      'DeadLetterQueueUrl?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        ),
      'Matching?': type({
        'Enabled?': type(OptionalBooleanSchema).and(
          type('unknown').describe(
            'The flag that enables the matching process of duplicate profiles.',
          ),
        ),
        'JobSchedule?': type(JobScheduleSchema).and(
          type('unknown').describe(
            'The day and time when do you want to start the Identity Resolution Job every week.',
          ),
        ),
        'AutoMerging?': type(AutoMergingSchema).and(
          type('unknown').describe('Configuration information about the auto-merging process.'),
        ),
        'ExportingConfig?': type(ExportingConfigSchema).and(
          type('unknown').describe(
            'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
          ),
        ),
      }).describe('The flag that enables the matching process of duplicate profiles.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateDomainResponseSchema['~standard'] },
})

export const deleteDomainsDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  response: { '~standard': DeleteDomainResponseSchema['~standard'] },
})

export const postDomainsDomainNameWorkflowsIntegrationsHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      WorkflowType: type("'APPFLOW_INTEGRATION'").describe(
        'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
      ),
      IntegrationConfig: type({
        'AppflowIntegration?': type(AppflowIntegrationSchema).and(
          type('unknown').describe(
            'Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.',
          ),
        ),
      }).describe('Configuration data for integration workflow.'),
      ObjectTypeName: type('string')
        .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the profile object type.'),
      RoleArn: type('string')
        .and(/arn:aws:iam:.*:[0-9]+:.*/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateIntegrationWorkflowResponseSchema['~standard'] },
})

export const putDomainsDomainNameProfilesHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      ProfileId: type('string')
        .and(/[a-f0-9]{32}/)
        .describe('The unique identifier of a customer profile.'),
      'AdditionalInformation?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Any additional information relevant to the customer’s profile.'),
      'AccountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A unique account number that you have given to the customer.'),
      'PartyType?': type("'INDIVIDUAL' | 'BUSINESS' | 'OTHER'").describe(
        'The type of profile used to describe the customer.',
      ),
      'BusinessName?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the customer’s business.'),
      'FirstName?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s first name.'),
      'MiddleName?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s middle name.'),
      'LastName?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s last name.'),
      'BirthDate?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s birth date. '),
      'Gender?': type("'MALE' | 'FEMALE' | 'UNSPECIFIED'").describe(
        'The gender with which the customer identifies. ',
      ),
      'PhoneNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        ),
      'MobilePhoneNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s mobile phone number.'),
      'HomePhoneNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s home phone number.'),
      'BusinessPhoneNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s business phone number.'),
      'EmailAddress?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The customer’s email address, which has not been specified as a personal or business address. ',
        ),
      'PersonalEmailAddress?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s personal email address.'),
      'BusinessEmailAddress?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s business email address.'),
      'Address?': type({
        'Address1?': type(String0To255Schema).and(
          type('unknown').describe('The first line of a customer address.'),
        ),
        'Address2?': type(String0To255Schema).and(
          type('unknown').describe('The second line of a customer address.'),
        ),
        'Address3?': type(String0To255Schema).and(
          type('unknown').describe('The third line of a customer address.'),
        ),
        'Address4?': type(String0To255Schema).and(
          type('unknown').describe('The fourth line of a customer address.'),
        ),
        'City?': type(String0To255Schema).and(
          type('unknown').describe('The city in which a customer lives.'),
        ),
        'County?': type(String0To255Schema).and(
          type('unknown').describe('The county in which a customer lives.'),
        ),
        'State?': type(String0To255Schema).and(
          type('unknown').describe('The state in which a customer lives.'),
        ),
        'Province?': type(String0To255Schema).and(
          type('unknown').describe('The province in which a customer lives.'),
        ),
        'Country?': type(String0To255Schema).and(
          type('unknown').describe('The country in which a customer lives.'),
        ),
        'PostalCode?': type(String0To255Schema).and(
          type('unknown').describe('The postal code of a customer address.'),
        ),
      }).describe('Updates associated with the address properties of a customer profile.'),
      'ShippingAddress?': type({
        'Address1?': type(String0To255Schema).and(
          type('unknown').describe('The first line of a customer address.'),
        ),
        'Address2?': type(String0To255Schema).and(
          type('unknown').describe('The second line of a customer address.'),
        ),
        'Address3?': type(String0To255Schema).and(
          type('unknown').describe('The third line of a customer address.'),
        ),
        'Address4?': type(String0To255Schema).and(
          type('unknown').describe('The fourth line of a customer address.'),
        ),
        'City?': type(String0To255Schema).and(
          type('unknown').describe('The city in which a customer lives.'),
        ),
        'County?': type(String0To255Schema).and(
          type('unknown').describe('The county in which a customer lives.'),
        ),
        'State?': type(String0To255Schema).and(
          type('unknown').describe('The state in which a customer lives.'),
        ),
        'Province?': type(String0To255Schema).and(
          type('unknown').describe('The province in which a customer lives.'),
        ),
        'Country?': type(String0To255Schema).and(
          type('unknown').describe('The country in which a customer lives.'),
        ),
        'PostalCode?': type(String0To255Schema).and(
          type('unknown').describe('The postal code of a customer address.'),
        ),
      }).describe('Updates associated with the address properties of a customer profile.'),
      'MailingAddress?': type({
        'Address1?': type(String0To255Schema).and(
          type('unknown').describe('The first line of a customer address.'),
        ),
        'Address2?': type(String0To255Schema).and(
          type('unknown').describe('The second line of a customer address.'),
        ),
        'Address3?': type(String0To255Schema).and(
          type('unknown').describe('The third line of a customer address.'),
        ),
        'Address4?': type(String0To255Schema).and(
          type('unknown').describe('The fourth line of a customer address.'),
        ),
        'City?': type(String0To255Schema).and(
          type('unknown').describe('The city in which a customer lives.'),
        ),
        'County?': type(String0To255Schema).and(
          type('unknown').describe('The county in which a customer lives.'),
        ),
        'State?': type(String0To255Schema).and(
          type('unknown').describe('The state in which a customer lives.'),
        ),
        'Province?': type(String0To255Schema).and(
          type('unknown').describe('The province in which a customer lives.'),
        ),
        'Country?': type(String0To255Schema).and(
          type('unknown').describe('The country in which a customer lives.'),
        ),
        'PostalCode?': type(String0To255Schema).and(
          type('unknown').describe('The postal code of a customer address.'),
        ),
      }).describe('Updates associated with the address properties of a customer profile.'),
      'BillingAddress?': type({
        'Address1?': type(String0To255Schema).and(
          type('unknown').describe('The first line of a customer address.'),
        ),
        'Address2?': type(String0To255Schema).and(
          type('unknown').describe('The second line of a customer address.'),
        ),
        'Address3?': type(String0To255Schema).and(
          type('unknown').describe('The third line of a customer address.'),
        ),
        'Address4?': type(String0To255Schema).and(
          type('unknown').describe('The fourth line of a customer address.'),
        ),
        'City?': type(String0To255Schema).and(
          type('unknown').describe('The city in which a customer lives.'),
        ),
        'County?': type(String0To255Schema).and(
          type('unknown').describe('The county in which a customer lives.'),
        ),
        'State?': type(String0To255Schema).and(
          type('unknown').describe('The state in which a customer lives.'),
        ),
        'Province?': type(String0To255Schema).and(
          type('unknown').describe('The province in which a customer lives.'),
        ),
        'Country?': type(String0To255Schema).and(
          type('unknown').describe('The country in which a customer lives.'),
        ),
        'PostalCode?': type(String0To255Schema).and(
          type('unknown').describe('The postal code of a customer address.'),
        ),
      }).describe('Updates associated with the address properties of a customer profile.'),
      'Attributes?': type({ '[string]': String0To255Schema }).describe(
        'A key value pair of attributes of a customer profile.',
      ),
      'PartyTypeString?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('An alternative to <code>PartyType</code> which accepts any string as input.'),
      'GenderString?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('An alternative to <code>Gender</code> which accepts any string as input.'),
    })['~standard'],
  },
  response: { '~standard': UpdateProfileResponseSchema['~standard'] },
})

export const postDomainsDomainNameProfilesHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      'AccountNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A unique account number that you have given to the customer.'),
      'AdditionalInformation?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Any additional information relevant to the customer’s profile.'),
      'PartyType?': type("'INDIVIDUAL' | 'BUSINESS' | 'OTHER'").describe(
        'The type of profile used to describe the customer.',
      ),
      'BusinessName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the customer’s business.'),
      'FirstName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s first name.'),
      'MiddleName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s middle name.'),
      'LastName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s last name.'),
      'BirthDate?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s birth date. '),
      'Gender?': type("'MALE' | 'FEMALE' | 'UNSPECIFIED'").describe(
        'The gender with which the customer identifies. ',
      ),
      'PhoneNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        ),
      'MobilePhoneNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s mobile phone number.'),
      'HomePhoneNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s home phone number.'),
      'BusinessPhoneNumber?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s business phone number.'),
      'EmailAddress?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The customer’s email address, which has not been specified as a personal or business address. ',
        ),
      'PersonalEmailAddress?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s personal email address.'),
      'BusinessEmailAddress?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The customer’s business email address.'),
      'Address?': type({
        'Address1?': type(String1To255Schema).and(
          type('unknown').describe('The first line of a customer address.'),
        ),
        'Address2?': type(String1To255Schema).and(
          type('unknown').describe('The second line of a customer address.'),
        ),
        'Address3?': type(String1To255Schema).and(
          type('unknown').describe('The third line of a customer address.'),
        ),
        'Address4?': type(String1To255Schema).and(
          type('unknown').describe('The fourth line of a customer address.'),
        ),
        'City?': type(String1To255Schema).and(
          type('unknown').describe('The city in which a customer lives.'),
        ),
        'County?': type(String1To255Schema).and(
          type('unknown').describe('The county in which a customer lives.'),
        ),
        'State?': type(String1To255Schema).and(
          type('unknown').describe('The state in which a customer lives.'),
        ),
        'Province?': type(String1To255Schema).and(
          type('unknown').describe('The province in which a customer lives.'),
        ),
        'Country?': type(String1To255Schema).and(
          type('unknown').describe('The country in which a customer lives.'),
        ),
        'PostalCode?': type(String1To255Schema).and(
          type('unknown').describe('The postal code of a customer address.'),
        ),
      }).describe(
        'A generic address associated with the customer that is not mailing, shipping, or billing.',
      ),
      'ShippingAddress?': type({
        'Address1?': type(String1To255Schema).and(
          type('unknown').describe('The first line of a customer address.'),
        ),
        'Address2?': type(String1To255Schema).and(
          type('unknown').describe('The second line of a customer address.'),
        ),
        'Address3?': type(String1To255Schema).and(
          type('unknown').describe('The third line of a customer address.'),
        ),
        'Address4?': type(String1To255Schema).and(
          type('unknown').describe('The fourth line of a customer address.'),
        ),
        'City?': type(String1To255Schema).and(
          type('unknown').describe('The city in which a customer lives.'),
        ),
        'County?': type(String1To255Schema).and(
          type('unknown').describe('The county in which a customer lives.'),
        ),
        'State?': type(String1To255Schema).and(
          type('unknown').describe('The state in which a customer lives.'),
        ),
        'Province?': type(String1To255Schema).and(
          type('unknown').describe('The province in which a customer lives.'),
        ),
        'Country?': type(String1To255Schema).and(
          type('unknown').describe('The country in which a customer lives.'),
        ),
        'PostalCode?': type(String1To255Schema).and(
          type('unknown').describe('The postal code of a customer address.'),
        ),
      }).describe(
        'A generic address associated with the customer that is not mailing, shipping, or billing.',
      ),
      'MailingAddress?': type({
        'Address1?': type(String1To255Schema).and(
          type('unknown').describe('The first line of a customer address.'),
        ),
        'Address2?': type(String1To255Schema).and(
          type('unknown').describe('The second line of a customer address.'),
        ),
        'Address3?': type(String1To255Schema).and(
          type('unknown').describe('The third line of a customer address.'),
        ),
        'Address4?': type(String1To255Schema).and(
          type('unknown').describe('The fourth line of a customer address.'),
        ),
        'City?': type(String1To255Schema).and(
          type('unknown').describe('The city in which a customer lives.'),
        ),
        'County?': type(String1To255Schema).and(
          type('unknown').describe('The county in which a customer lives.'),
        ),
        'State?': type(String1To255Schema).and(
          type('unknown').describe('The state in which a customer lives.'),
        ),
        'Province?': type(String1To255Schema).and(
          type('unknown').describe('The province in which a customer lives.'),
        ),
        'Country?': type(String1To255Schema).and(
          type('unknown').describe('The country in which a customer lives.'),
        ),
        'PostalCode?': type(String1To255Schema).and(
          type('unknown').describe('The postal code of a customer address.'),
        ),
      }).describe(
        'A generic address associated with the customer that is not mailing, shipping, or billing.',
      ),
      'BillingAddress?': type({
        'Address1?': type(String1To255Schema).and(
          type('unknown').describe('The first line of a customer address.'),
        ),
        'Address2?': type(String1To255Schema).and(
          type('unknown').describe('The second line of a customer address.'),
        ),
        'Address3?': type(String1To255Schema).and(
          type('unknown').describe('The third line of a customer address.'),
        ),
        'Address4?': type(String1To255Schema).and(
          type('unknown').describe('The fourth line of a customer address.'),
        ),
        'City?': type(String1To255Schema).and(
          type('unknown').describe('The city in which a customer lives.'),
        ),
        'County?': type(String1To255Schema).and(
          type('unknown').describe('The county in which a customer lives.'),
        ),
        'State?': type(String1To255Schema).and(
          type('unknown').describe('The state in which a customer lives.'),
        ),
        'Province?': type(String1To255Schema).and(
          type('unknown').describe('The province in which a customer lives.'),
        ),
        'Country?': type(String1To255Schema).and(
          type('unknown').describe('The country in which a customer lives.'),
        ),
        'PostalCode?': type(String1To255Schema).and(
          type('unknown').describe('The postal code of a customer address.'),
        ),
      }).describe(
        'A generic address associated with the customer that is not mailing, shipping, or billing.',
      ),
      'Attributes?': type({ '[string]': String1To255Schema }).describe(
        'A key value pair of attributes of a customer profile.',
      ),
      'PartyTypeString?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('An alternative to <code>PartyType</code> which accepts any string as input.'),
      'GenderString?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('An alternative to <code>Gender</code> which accepts any string as input.'),
    })['~standard'],
  },
  response: { '~standard': CreateProfileResponseSchema['~standard'] },
})

export const postDomainsDomainNameIntegrationsDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      Uri: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The URI of the S3 bucket or any other type of data source.'),
    })['~standard'],
  },
  response: { '~standard': DeleteIntegrationResponseSchema['~standard'] },
})

export const postDomainsDomainNameProfilesDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      ProfileId: type('string')
        .and(/[a-f0-9]{32}/)
        .describe('The unique identifier of a customer profile.'),
    })['~standard'],
  },
  response: { '~standard': DeleteProfileResponseSchema['~standard'] },
})

export const postDomainsDomainNameProfilesKeysDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      ProfileId: type('string')
        .and(/[a-f0-9]{32}/)
        .describe('The unique identifier of a customer profile.'),
      KeyName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A searchable identifier of a customer profile.'),
      Values: type(String1To255Schema).array().describe('A list of key values.'),
    })['~standard'],
  },
  response: { '~standard': DeleteProfileKeyResponseSchema['~standard'] },
})

export const postDomainsDomainNameProfilesObjectsDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      ProfileId: type('string')
        .and(/[a-f0-9]{32}/)
        .describe('The unique identifier of a customer profile.'),
      ProfileObjectUniqueKey: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The unique identifier of the profile object generated by the service.'),
      ObjectTypeName: type('string')
        .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the profile object type.'),
    })['~standard'],
  },
  response: { '~standard': DeleteProfileObjectResponseSchema['~standard'] },
})

export const getDomainsDomainNameObjectTypesObjectTypeNameHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      ObjectTypeName: type('string')
        .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': GetProfileObjectTypeResponseSchema['~standard'] },
})

export const putDomainsDomainNameObjectTypesObjectTypeNameHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      ObjectTypeName: type('string')
        .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  json: {
    '~standard': type({
      Description: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of the profile object type.'),
      'TemplateId?': type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
        ),
      'ExpirationDays?': type('number.integer >= 1 & number.integer <= 1098').describe(
        'The number of days until the data in the object expires.',
      ),
      'EncryptionKey?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        ),
      'AllowProfileCreation?': type('boolean').describe(
        'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
      ),
      'SourceLastUpdatedTimestampFormat?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
        ),
      'Fields?': type({ '[string]': ObjectTypeFieldSchema }).describe(
        'A map of the name and ObjectType field.',
      ),
      'Keys?': type({ '[string]': ObjectTypeKeyListSchema }).describe(
        'A list of unique keys that can be used to map data to the profile.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutProfileObjectTypeResponseSchema['~standard'] },
})

export const deleteDomainsDomainNameObjectTypesObjectTypeNameHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      ObjectTypeName: type('string')
        .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': DeleteProfileObjectTypeResponseSchema['~standard'] },
})

export const getDomainsDomainNameWorkflowsWorkflowIdHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      WorkflowId: type('string').and(/[a-f0-9]{32}/),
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
  response: { '~standard': GetWorkflowResponseSchema['~standard'] },
})

export const deleteDomainsDomainNameWorkflowsWorkflowIdHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      WorkflowId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': DeleteWorkflowResponseSchema['~standard'] },
})

export const postDomainsDomainNameIdentityResolutionJobsAutoMergingPreviewHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      Consolidation: type({
        'MatchingAttributesList?': type(MatchingAttributesListSchema).and(
          type('unknown').describe('A list of matching criteria.'),
        ),
      }).describe('The matching criteria to be used during the auto-merging process. '),
      ConflictResolution: type({
        'ConflictResolvingModel?': type(ConflictResolvingModelSchema).and(
          type('unknown').describe(
            '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
          ),
        ),
        'SourceName?': type(String1To255Schema).and(
          type('unknown').describe(
            'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
          ),
        ),
      }).describe(
        'How the auto-merging process should resolve conflicts between different profiles.',
      ),
      'MinAllowedConfidenceScoreForMerging?': type('number >= 0 & number <= 1').describe(
        'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetAutoMergingPreviewResponseSchema['~standard'] },
})

export const getDomainsDomainNameIdentityResolutionJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      JobId: type('string').and(/[a-f0-9]{32}/),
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
  response: { '~standard': GetIdentityResolutionJobResponseSchema['~standard'] },
})

export const getDomainsDomainNameIntegrationsHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'include-hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  response: { '~standard': ListIntegrationsResponseSchema['~standard'] },
})

export const putDomainsDomainNameIntegrationsHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      'Uri?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The URI of the S3 bucket or any other type of data source.'),
      'ObjectTypeName?': type('string')
        .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the profile object type.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource.',
      ),
      'FlowDefinition?': type({
        'Description?': type(FlowDescriptionSchema).and(
          type('unknown').describe('A description of the flow you want to create.'),
        ),
        'FlowName?': type(FlowNameSchema).and(
          type('unknown').describe(
            'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
          ),
        ),
        'KmsArn?': type(KmsArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
          ),
        ),
        'SourceFlowConfig?': type(SourceFlowConfigSchema).and(
          type('unknown').describe(
            'The configuration that controls how Customer Profiles retrieves data from the source.',
          ),
        ),
        'Tasks?': type(TasksSchema).and(
          type('unknown').describe(
            'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
          ),
        ),
        'TriggerConfig?': type(TriggerConfigSchema).and(
          type('unknown').describe(
            'The trigger settings that determine how and when the flow runs.',
          ),
        ),
      }).describe(
        'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
      ),
      'ObjectTypeNames?': type({ '[string]': TypeNameSchema }).describe(
        'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutIntegrationResponseSchema['~standard'] },
})

export const postDomainsDomainNameIntegrationsHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      Uri: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The URI of the S3 bucket or any other type of data source.'),
    })['~standard'],
  },
  response: { '~standard': GetIntegrationResponseSchema['~standard'] },
})

export const getDomainsDomainNameMatchesHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': GetMatchesResponseSchema['~standard'] },
})

export const getDomainsDomainNameWorkflowsWorkflowIdStepsHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      WorkflowId: type('string').and(/[a-f0-9]{32}/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': GetWorkflowStepsResponseSchema['~standard'] },
})

export const getDomainsHandler = defineHandler({
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListDomainsResponseSchema['~standard'] },
})

export const getDomainsDomainNameIdentityResolutionJobsHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListIdentityResolutionJobsResponseSchema['~standard'] },
})

export const getDomainsDomainNameObjectTypesHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListProfileObjectTypesResponseSchema['~standard'] },
})

export const putDomainsDomainNameProfilesObjectsHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      ObjectTypeName: type('string')
        .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the profile object type.'),
      Object: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 256000 || ctx.mustBe('at most 256000 characters'),
        )
        .describe('A string that is serialized from a JSON object.'),
    })['~standard'],
  },
  response: { '~standard': PutProfileObjectResponseSchema['~standard'] },
})

export const postDomainsDomainNameProfilesObjectsHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  json: {
    '~standard': type({
      ObjectTypeName: type('string')
        .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the profile object type.'),
      ProfileId: type('string')
        .and(/[a-f0-9]{32}/)
        .describe('The unique identifier of a customer profile.'),
      'ObjectFilter?': type({
        'KeyName?': type(NameSchema).and(
          type('unknown').describe(
            'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
          ),
        ),
        'Values?': type(RequestValueListSchema).and(
          type('unknown').describe('A list of key values.'),
        ),
      }).describe(
        'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListProfileObjectsResponseSchema['~standard'] },
})

export const postDomainsDomainNameWorkflowsHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  json: {
    '~standard': type({
      'WorkflowType?': type("'APPFLOW_INTEGRATION'").describe(
        'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
      ),
      'Status?': type(
        "'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETE' | 'FAILED' | 'SPLIT' | 'RETRY' | 'CANCELLED'",
      ).describe('Status of workflow execution.'),
      'QueryStartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Retrieve workflows started after timestamp.'),
      'QueryEndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Retrieve workflows ended after timestamp.'),
    })['~standard'],
  },
  response: { '~standard': ListWorkflowsResponseSchema['~standard'] },
})

export const postDomainsDomainNameProfilesObjectsMergeHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  json: {
    '~standard': type({
      MainProfileId: type('string')
        .and(/[a-f0-9]{32}/)
        .describe('The identifier of the profile to be taken.'),
      ProfileIdsToBeMerged: type(type(UuidSchema).array())
        .and(type('1 <= unknown[] <= 20'))
        .describe('The identifier of the profile to be merged into MainProfileId.'),
      'FieldSourceProfileIds?': type({
        'AccountNumber?': type(UuidSchema).and(
          type('unknown').describe(
            'A unique identifier for the account number field to be merged. ',
          ),
        ),
        'AdditionalInformation?': type(UuidSchema).and(
          type('unknown').describe(
            'A unique identifier for the additional information field to be merged.',
          ),
        ),
        'PartyType?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the party type field to be merged.'),
        ),
        'BusinessName?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the business name field to be merged.'),
        ),
        'FirstName?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the first name field to be merged.'),
        ),
        'MiddleName?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the middle name field to be merged.'),
        ),
        'LastName?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the last name field to be merged.'),
        ),
        'BirthDate?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the birthdate field to be merged.'),
        ),
        'Gender?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the gender field to be merged.'),
        ),
        'PhoneNumber?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the phone number field to be merged.'),
        ),
        'MobilePhoneNumber?': type(UuidSchema).and(
          type('unknown').describe(
            'A unique identifier for the mobile phone number field to be merged.',
          ),
        ),
        'HomePhoneNumber?': type(UuidSchema).and(
          type('unknown').describe(
            'A unique identifier for the home phone number field to be merged.',
          ),
        ),
        'BusinessPhoneNumber?': type(UuidSchema).and(
          type('unknown').describe(
            'A unique identifier for the business phone number field to be merged.',
          ),
        ),
        'EmailAddress?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the email address field to be merged.'),
        ),
        'PersonalEmailAddress?': type(UuidSchema).and(
          type('unknown').describe(
            'A unique identifier for the personal email address field to be merged.',
          ),
        ),
        'BusinessEmailAddress?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the party type field to be merged.'),
        ),
        'Address?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the party type field to be merged.'),
        ),
        'ShippingAddress?': type(UuidSchema).and(
          type('unknown').describe(
            'A unique identifier for the shipping address field to be merged.',
          ),
        ),
        'MailingAddress?': type(UuidSchema).and(
          type('unknown').describe(
            'A unique identifier for the mailing address field to be merged.',
          ),
        ),
        'BillingAddress?': type(UuidSchema).and(
          type('unknown').describe('A unique identifier for the billing type field to be merged.'),
        ),
        'Attributes?': type(AttributeSourceIdMapSchema).and(
          type('unknown').describe('A unique identifier for the attributes field to be merged.'),
        ),
      }).describe('A duplicate customer profile that is to be merged into a main profile. '),
    })['~standard'],
  },
  response: { '~standard': MergeProfilesResponseSchema['~standard'] },
})

export const postDomainsDomainNameProfilesSearchHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  json: {
    '~standard': type({
      KeyName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
        ),
      Values: type(String1To255Schema).array().describe('A list of key values.'),
      'AdditionalSearchKeys?': type(type(AdditionalSearchKeySchema).array())
        .and(type('1 <= unknown[] <= 4'))
        .describe(
          'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
        ),
      'LogicalOperator?': type("'AND' | 'OR'").describe(
        '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': SearchProfilesResponseSchema['~standard'] },
})

export const getTemplatesTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      TemplateId: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  response: { '~standard': GetProfileObjectTypeTemplateResponseSchema['~standard'] },
})

export const getTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListProfileObjectTypeTemplatesResponseSchema['~standard'] },
})

export const postIntegrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'next-token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'include-hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  json: {
    '~standard': type({
      Uri: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The URI of the S3 bucket or any other type of data source.'),
    })['~standard'],
  },
  response: { '~standard': ListAccountIntegrationsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:[a-z0-9]{1,10}:profile/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:[a-z0-9]{1,10}:profile/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:[a-z0-9]{1,10}:profile/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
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
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
