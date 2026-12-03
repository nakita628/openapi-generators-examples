import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type Name = v.InferOutput<typeof NameSchema>

export const String1To255Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type String1To255 = v.InferOutput<typeof String1To255Schema>

export const RequestValueListSchema = v.array(String1To255Schema)

export type RequestValueList = v.InferOutput<typeof RequestValueListSchema>

export const AddProfileKeyResponseSchema = v.partial(
  v.object({
    KeyName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A searchable identifier of a customer profile.')),
    ]),
    Values: v.intersect([
      RequestValueListSchema,
      v.pipe(v.any(), v.description('A list of key values.')),
    ]),
  }),
)

export type AddProfileKeyResponse = v.InferOutput<typeof AddProfileKeyResponseSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ExpirationDaysIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1098),
)

export type ExpirationDaysInteger = v.InferOutput<typeof ExpirationDaysIntegerSchema>

export const EncryptionKeySchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))

export type EncryptionKey = v.InferOutput<typeof EncryptionKeySchema>

export const SqsQueueUrlSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))

export type SqsQueueUrl = v.InferOutput<typeof SqsQueueUrlSchema>

export const OptionalBooleanSchema = v.boolean()

export type OptionalBoolean = v.InferOutput<typeof OptionalBooleanSchema>

export const JobScheduleDayOfTheWeekSchema = v.picklist([
  'SUNDAY',
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
])

export type JobScheduleDayOfTheWeek = v.InferOutput<typeof JobScheduleDayOfTheWeekSchema>

export const JobScheduleTimeSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/),
  v.minCodePoints(3),
  v.maxCodePoints(5),
)

export type JobScheduleTime = v.InferOutput<typeof JobScheduleTimeSchema>

export const JobScheduleSchema = v.pipe(
  v.object({
    DayOfTheWeek: v.intersect([
      JobScheduleDayOfTheWeekSchema,
      v.pipe(
        v.any(),
        v.description('The day when the Identity Resolution Job should run every week.'),
      ),
    ]),
    Time: v.intersect([
      JobScheduleTimeSchema,
      v.pipe(
        v.any(),
        v.description('The time when the Identity Resolution Job should run every week.'),
      ),
    ]),
  }),
  v.description(
    'The day and time when do you want to start the Identity Resolution Job every week.',
  ),
)

export type JobSchedule = v.InferOutput<typeof JobScheduleSchema>

export const MatchingAttributesSchema = v.pipe(
  v.array(String1To255Schema),
  v.minLength(1),
  v.maxLength(20),
)

export type MatchingAttributes = v.InferOutput<typeof MatchingAttributesSchema>

export const MatchingAttributesListSchema = v.pipe(
  v.array(MatchingAttributesSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type MatchingAttributesList = v.InferOutput<typeof MatchingAttributesListSchema>

export const ConsolidationSchema = v.pipe(
  v.object({
    MatchingAttributesList: v.intersect([
      MatchingAttributesListSchema,
      v.pipe(v.any(), v.description('A list of matching criteria.')),
    ]),
  }),
  v.description('The matching criteria to be used during the auto-merging process. '),
)

export type Consolidation = v.InferOutput<typeof ConsolidationSchema>

export const ConflictResolvingModelSchema = v.picklist(['RECENCY', 'SOURCE'])

export type ConflictResolvingModel = v.InferOutput<typeof ConflictResolvingModelSchema>

export const ConflictResolutionSchema = v.pipe(
  v.object({
    ConflictResolvingModel: v.intersect([
      ConflictResolvingModelSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
        ),
      ),
    ]),
    SourceName: v.optional(
      v.intersect([
        String1To255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'How the auto-merging process should resolve conflicts between different profiles.',
  ),
)

export type ConflictResolution = v.InferOutput<typeof ConflictResolutionSchema>

export const Double0To1Schema = v.pipe(v.number(), v.minValue(0), v.maxValue(1))

export type Double0To1 = v.InferOutput<typeof Double0To1Schema>

export const AutoMergingSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      OptionalBooleanSchema,
      v.pipe(
        v.any(),
        v.description('The flag that enables the auto-merging of duplicate profiles.'),
      ),
    ]),
    Consolidation: v.optional(
      v.intersect([
        ConsolidationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of matching attributes that represent matching criteria. If two profiles meet at least one of the requirements in the matching attributes list, they will be merged.',
          ),
        ),
      ]),
    ),
    ConflictResolution: v.optional(
      v.intersect([
        ConflictResolutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'How the auto-merging process should resolve conflicts between different profiles. For example, if Profile A and Profile B have the same <code>FirstName</code> and <code>LastName</code> (and that is the matching criteria), which <code>EmailAddress</code> should be used? ',
          ),
        ),
      ]),
    ),
    MinAllowedConfidenceScoreForMerging: v.optional(
      v.intersect([
        Double0To1Schema,
        v.pipe(
          v.any(),
          v.description(
            'A number between 0 and 1 that represents the minimum confidence score required for profiles within a matching group to be merged during the auto-merge process. A higher score means higher similarity required to merge profiles. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('Configuration settings for how to perform the auto-merging of profiles.'),
)

export type AutoMerging = v.InferOutput<typeof AutoMergingSchema>

export const S3BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9.-]+$/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3KeyNameCustomerOutputConfigSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(800),
)

export type S3KeyNameCustomerOutputConfig = v.InferOutput<
  typeof S3KeyNameCustomerOutputConfigSchema
>

export const S3ExportingConfigSchema = v.pipe(
  v.object({
    S3BucketName: v.intersect([
      S3BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the S3 bucket where Identity Resolution Jobs write result files.',
        ),
      ),
    ]),
    S3KeyName: v.optional(
      v.intersect([
        S3KeyNameCustomerOutputConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 key name of the location where Identity Resolution Jobs write result files.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Configuration information about the S3 bucket where Identity Resolution Jobs write result files.',
  ),
)

export type S3ExportingConfig = v.InferOutput<typeof S3ExportingConfigSchema>

export const ExportingConfigSchema = v.pipe(
  v.partial(
    v.object({
      S3Exporting: v.intersect([
        S3ExportingConfigSchema,
        v.pipe(
          v.any(),
          v.description('The S3 location where Identity Resolution Jobs write result files.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Configuration information about the S3 bucket where Identity Resolution Jobs writes result files. </p> <note> <p>You need to give Customer Profiles service principal write permission to your S3 bucket. Otherwise, you\'ll get an exception in the API response. For an example policy, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/cross-service-confused-deputy-prevention.html#customer-profiles-cross-service">Amazon Connect Customer Profiles cross-service confused deputy prevention</a>. </p> </note>',
  ),
)

export type ExportingConfig = v.InferOutput<typeof ExportingConfigSchema>

export const MatchingResponseSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        OptionalBooleanSchema,
        v.pipe(
          v.any(),
          v.description('The flag that enables the matching process of duplicate profiles.'),
        ),
      ]),
      JobSchedule: v.intersect([
        JobScheduleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day and time when do you want to start the Identity Resolution Job every week.',
          ),
        ),
      ]),
      AutoMerging: v.intersect([
        AutoMergingSchema,
        v.pipe(v.any(), v.description('Configuration information about the auto-merging process.')),
      ]),
      ExportingConfig: v.intersect([
        ExportingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The flag that enables the matching process of duplicate profiles.'),
)

export type MatchingResponse = v.InferOutput<typeof MatchingResponseSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const CreateDomainResponseSchema = v.object({
  DomainName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The unique name of the domain.')),
  ]),
  DefaultExpirationDays: v.intersect([
    ExpirationDaysIntegerSchema,
    v.pipe(
      v.any(),
      v.description('The default number of days until the data within the domain expires.'),
    ),
  ]),
  DefaultEncryptionKey: v.optional(
    v.intersect([
      EncryptionKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        ),
      ),
    ]),
  ),
  DeadLetterQueueUrl: v.optional(
    v.intersect([
      SqsQueueUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
        ),
      ),
    ]),
  ),
  Matching: v.optional(
    v.intersect([
      MatchingResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        ),
      ),
    ]),
  ),
  CreatedAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The timestamp of when the domain was created.')),
  ]),
  LastUpdatedAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The timestamp of when the domain was most recently edited.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  ),
})

export type CreateDomainResponse = v.InferOutput<typeof CreateDomainResponseSchema>

export const UuidSchema = v.pipe(v.string(), v.regex(/[a-f0-9]{32}/))

export type Uuid = v.InferOutput<typeof UuidSchema>

export const CreateIntegrationWorkflowResponseSchema = v.object({
  WorkflowId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('Unique identifier for the workflow.')),
  ]),
  Message: v.intersect([
    String1To255Schema,
    v.pipe(v.any(), v.description('A message indicating create request was received.')),
  ]),
})

export type CreateIntegrationWorkflowResponse = v.InferOutput<
  typeof CreateIntegrationWorkflowResponseSchema
>

export const FlowDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\w!@#\-.?,\s]*/),
  v.maxCodePoints(2048),
)

export type FlowDescription = v.InferOutput<typeof FlowDescriptionSchema>

export const FlowNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9][\w!@#.-]+/),
  v.maxCodePoints(256),
)

export type FlowName = v.InferOutput<typeof FlowNameSchema>

export const KmsArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:kms:.*:[0-9]+:.*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type KmsArn = v.InferOutput<typeof KmsArnSchema>

export const ConnectorProfileNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w\/!@#+=.-]+/),
  v.maxCodePoints(256),
)

export type ConnectorProfileName = v.InferOutput<typeof ConnectorProfileNameSchema>

export const SourceConnectorTypeSchema = v.picklist([
  'Salesforce',
  'Marketo',
  'Zendesk',
  'Servicenow',
  'S3',
])

export type SourceConnectorType = v.InferOutput<typeof SourceConnectorTypeSchema>

export const DatetimeTypeFieldNameSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type DatetimeTypeFieldName = v.InferOutput<typeof DatetimeTypeFieldNameSchema>

export const IncrementalPullConfigSchema = v.pipe(
  v.partial(
    v.object({
      DatetimeTypeFieldName: v.intersect([
        DatetimeTypeFieldNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A field that specifies the date time or timestamp field as the criteria to use when importing incremental records from the source.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the configuration used when importing incremental records from the source.',
  ),
)

export type IncrementalPullConfig = v.InferOutput<typeof IncrementalPullConfigSchema>

export const ObjectSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(512))

export type Object = v.InferOutput<typeof ObjectSchema>

export const MarketoSourcePropertiesSchema = v.pipe(
  v.object({
    Object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description('The object specified in the Marketo flow source.')),
    ]),
  }),
  v.description('The properties that are applied when Marketo is being used as a source.'),
)

export type MarketoSourceProperties = v.InferOutput<typeof MarketoSourcePropertiesSchema>

export const BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const BucketPrefixSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(512))

export type BucketPrefix = v.InferOutput<typeof BucketPrefixSchema>

export const S3SourcePropertiesSchema = v.pipe(
  v.object({
    BucketName: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon S3 bucket name where the source files are stored.'),
      ),
    ]),
    BucketPrefix: v.optional(
      v.intersect([
        BucketPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object key for the Amazon S3 bucket in which the source files are stored.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The properties that are applied when Amazon S3 is being used as the flow source.'),
)

export type S3SourceProperties = v.InferOutput<typeof S3SourcePropertiesSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const SalesforceSourcePropertiesSchema = v.pipe(
  v.object({
    Object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description('The object specified in the Salesforce flow source.')),
    ]),
    EnableDynamicFieldUpdate: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The flag that enables dynamic fetching of new (recently added) fields in the Salesforce objects while running a flow.',
          ),
        ),
      ]),
    ),
    IncludeDeletedRecords: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether Amazon AppFlow includes deleted files in the flow run.'),
        ),
      ]),
    ),
  }),
  v.description('The properties that are applied when Salesforce is being used as a source.'),
)

export type SalesforceSourceProperties = v.InferOutput<typeof SalesforceSourcePropertiesSchema>

export const ServiceNowSourcePropertiesSchema = v.pipe(
  v.object({
    Object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description('The object specified in the ServiceNow flow source.')),
    ]),
  }),
  v.description('The properties that are applied when ServiceNow is being used as a source.'),
)

export type ServiceNowSourceProperties = v.InferOutput<typeof ServiceNowSourcePropertiesSchema>

export const ZendeskSourcePropertiesSchema = v.pipe(
  v.object({
    Object: v.intersect([
      ObjectSchema,
      v.pipe(v.any(), v.description('The object specified in the Zendesk flow source.')),
    ]),
  }),
  v.description('The properties that are applied when using Zendesk as a flow source.'),
)

export type ZendeskSourceProperties = v.InferOutput<typeof ZendeskSourcePropertiesSchema>

export const SourceConnectorPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      Marketo: v.intersect([
        MarketoSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description('The properties that are applied when Marketo is being used as a source.'),
        ),
      ]),
      S3: v.intersect([
        S3SourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The properties that are applied when Amazon S3 is being used as the flow source.',
          ),
        ),
      ]),
      Salesforce: v.intersect([
        SalesforceSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The properties that are applied when Salesforce is being used as a source.',
          ),
        ),
      ]),
      ServiceNow: v.intersect([
        ServiceNowSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The properties that are applied when ServiceNow is being used as a source.',
          ),
        ),
      ]),
      Zendesk: v.intersect([
        ZendeskSourcePropertiesSchema,
        v.pipe(
          v.any(),
          v.description('The properties that are applied when using Zendesk as a flow source.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the information that is required to query a particular Amazon AppFlow connector. Customer Profiles supports Salesforce, Zendesk, Marketo, ServiceNow and Amazon S3.',
  ),
)

export type SourceConnectorProperties = v.InferOutput<typeof SourceConnectorPropertiesSchema>

export const SourceFlowConfigSchema = v.pipe(
  v.object({
    ConnectorProfileName: v.optional(
      v.intersect([
        ConnectorProfileNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the AppFlow connector profile. This name must be unique for each connector profile in the AWS account.',
          ),
        ),
      ]),
    ),
    ConnectorType: v.intersect([
      SourceConnectorTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of connector, such as Salesforce, Marketo, and so on.'),
      ),
    ]),
    IncrementalPullConfig: v.optional(
      v.intersect([
        IncrementalPullConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull.',
          ),
        ),
      ]),
    ),
    SourceConnectorProperties: v.intersect([
      SourceConnectorPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the information that is required to query a particular source connector.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains information about the configuration of the source connector used in the flow.',
  ),
)

export type SourceFlowConfig = v.InferOutput<typeof SourceFlowConfigSchema>

export const MarketoConnectorOperatorSchema = v.picklist([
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
])

export type MarketoConnectorOperator = v.InferOutput<typeof MarketoConnectorOperatorSchema>

export const S3ConnectorOperatorSchema = v.picklist([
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
])

export type S3ConnectorOperator = v.InferOutput<typeof S3ConnectorOperatorSchema>

export const SalesforceConnectorOperatorSchema = v.picklist([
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
])

export type SalesforceConnectorOperator = v.InferOutput<typeof SalesforceConnectorOperatorSchema>

export const ServiceNowConnectorOperatorSchema = v.picklist([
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
])

export type ServiceNowConnectorOperator = v.InferOutput<typeof ServiceNowConnectorOperatorSchema>

export const ZendeskConnectorOperatorSchema = v.picklist([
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
])

export type ZendeskConnectorOperator = v.InferOutput<typeof ZendeskConnectorOperatorSchema>

export const ConnectorOperatorSchema = v.pipe(
  v.partial(
    v.object({
      Marketo: v.intersect([
        MarketoConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description('The operation to be performed on the provided Marketo source fields.'),
        ),
      ]),
      S3: v.intersect([
        S3ConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description('The operation to be performed on the provided Amazon S3 source fields.'),
        ),
      ]),
      Salesforce: v.intersect([
        SalesforceConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description('The operation to be performed on the provided Salesforce source fields.'),
        ),
      ]),
      ServiceNow: v.intersect([
        ServiceNowConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description('The operation to be performed on the provided ServiceNow source fields.'),
        ),
      ]),
      Zendesk: v.intersect([
        ZendeskConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description('The operation to be performed on the provided Zendesk source fields.'),
        ),
      ]),
    }),
  ),
  v.description('The operation to be performed on the provided source fields.'),
)

export type ConnectorOperator = v.InferOutput<typeof ConnectorOperatorSchema>

export const DestinationFieldSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type DestinationField = v.InferOutput<typeof DestinationFieldSchema>

export const StringTo2048Schema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(2048))

export type StringTo2048 = v.InferOutput<typeof StringTo2048Schema>

export const SourceFieldsSchema = v.array(StringTo2048Schema)

export type SourceFields = v.InferOutput<typeof SourceFieldsSchema>

export const PropertySchema = v.pipe(v.string(), v.regex(/.+/), v.maxCodePoints(2048))

export type Property = v.InferOutput<typeof PropertySchema>

export const TaskPropertiesMapSchema = v.record(v.string(), PropertySchema)

export type TaskPropertiesMap = v.InferOutput<typeof TaskPropertiesMapSchema>

export const TaskTypeSchema = v.picklist([
  'Arithmetic',
  'Filter',
  'Map',
  'Mask',
  'Merge',
  'Truncate',
  'Validate',
])

export type TaskType = v.InferOutput<typeof TaskTypeSchema>

export const TaskSchema = v.pipe(
  v.object({
    ConnectorOperator: v.optional(
      v.intersect([
        ConnectorOperatorSchema,
        v.pipe(
          v.any(),
          v.description('The operation to be performed on the provided source fields.'),
        ),
      ]),
    ),
    DestinationField: v.optional(
      v.intersect([
        DestinationFieldSchema,
        v.pipe(
          v.any(),
          v.description(
            'A field in a destination connector, or a field value against which Amazon AppFlow validates a source field.',
          ),
        ),
      ]),
    ),
    SourceFields: v.intersect([
      SourceFieldsSchema,
      v.pipe(v.any(), v.description('The source fields to which a particular task is applied.')),
    ]),
    TaskProperties: v.optional(
      v.intersect([
        TaskPropertiesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map used to store task-related information. The service looks for particular information based on the TaskType.',
          ),
        ),
      ]),
    ),
    TaskType: v.intersect([
      TaskTypeSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the particular task implementation that Amazon AppFlow performs.'),
      ),
    ]),
  }),
  v.description(
    'A class for modeling different type of tasks. Task implementation varies based on the TaskType.',
  ),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TasksSchema = v.array(TaskSchema)

export type Tasks = v.InferOutput<typeof TasksSchema>

export const TriggerTypeSchema = v.picklist(['Scheduled', 'Event', 'OnDemand'])

export type TriggerType = v.InferOutput<typeof TriggerTypeSchema>

export const ScheduleExpressionSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type ScheduleExpression = v.InferOutput<typeof ScheduleExpressionSchema>

export const DataPullModeSchema = v.picklist(['Incremental', 'Complete'])

export type DataPullMode = v.InferOutput<typeof DataPullModeSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const TimezoneSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const ScheduleOffsetSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(36000),
)

export type ScheduleOffset = v.InferOutput<typeof ScheduleOffsetSchema>

export const ScheduledTriggerPropertiesSchema = v.pipe(
  v.object({
    ScheduleExpression: v.intersect([
      ScheduleExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scheduling expression that determines the rate at which the schedule will run, for example rate (5 minutes).',
        ),
      ),
    ]),
    DataPullMode: v.optional(
      v.intersect([
        DataPullModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether a scheduled flow has an incremental data transfer or a complete data transfer for each flow run.',
          ),
        ),
      ]),
    ),
    ScheduleStartTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the scheduled start time for a scheduled-trigger flow.'),
        ),
      ]),
    ),
    ScheduleEndTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the scheduled end time for a scheduled-trigger flow.'),
        ),
      ]),
    ),
    Timezone: v.optional(
      v.intersect([
        TimezoneSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time zone used when referring to the date and time of a scheduled-triggered flow, such as America/New_York.',
          ),
        ),
      ]),
    ),
    ScheduleOffset: v.optional(
      v.intersect([
        ScheduleOffsetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the optional offset that is added to the time interval for a schedule-triggered flow.',
          ),
        ),
      ]),
    ),
    FirstExecutionFrom: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the date range for the records to import from the connector in the first flow run.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies the configuration details of a scheduled-trigger flow that you define. Currently, these settings only apply to the scheduled-trigger type.',
  ),
)

export type ScheduledTriggerProperties = v.InferOutput<typeof ScheduledTriggerPropertiesSchema>

export const TriggerPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      Scheduled: v.intersect([
        ScheduledTriggerPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the configuration details of a schedule-triggered flow that you define.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the configuration details that control the trigger for a flow. Currently, these settings only apply to the Scheduled trigger type.',
  ),
)

export type TriggerProperties = v.InferOutput<typeof TriggerPropertiesSchema>

export const TriggerConfigSchema = v.pipe(
  v.object({
    TriggerType: v.intersect([
      TriggerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the type of flow trigger. It can be OnDemand, Scheduled, or Event.',
        ),
      ),
    ]),
    TriggerProperties: v.optional(
      v.intersect([
        TriggerPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the configuration details of a schedule-triggered flow that you define. Currently, these settings only apply to the Scheduled trigger type.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The trigger settings that determine how and when Amazon AppFlow runs the specified flow.',
  ),
)

export type TriggerConfig = v.InferOutput<typeof TriggerConfigSchema>

export const FlowDefinitionSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        FlowDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the flow you want to create.')),
      ]),
    ),
    FlowName: v.intersect([
      FlowNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
        ),
      ),
    ]),
    KmsArn: v.intersect([
      KmsArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
        ),
      ),
    ]),
    SourceFlowConfig: v.intersect([
      SourceFlowConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration that controls how Customer Profiles retrieves data from the source.',
        ),
      ),
    ]),
    Tasks: v.intersect([
      TasksSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
        ),
      ),
    ]),
    TriggerConfig: v.intersect([
      TriggerConfigSchema,
      v.pipe(
        v.any(),
        v.description('The trigger settings that determine how and when the flow runs.'),
      ),
    ]),
  }),
  v.description(
    'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
  ),
)

export type FlowDefinition = v.InferOutput<typeof FlowDefinitionSchema>

export const BatchSchema = v.pipe(
  v.object({
    StartTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Start time of batch to split ingestion.')),
    ]),
    EndTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('End time of batch to split ingestion.')),
    ]),
  }),
  v.description(
    'Batch defines the boundaries for ingestion for each step in <code>APPFLOW_INTEGRATION</code> workflow. <code>APPFLOW_INTEGRATION</code> workflow splits ingestion based on these boundaries.',
  ),
)

export type Batch = v.InferOutput<typeof BatchSchema>

export const BatchesSchema = v.array(BatchSchema)

export type Batches = v.InferOutput<typeof BatchesSchema>

export const AppflowIntegrationSchema = v.pipe(
  v.object({
    FlowDefinition: FlowDefinitionSchema,
    Batches: v.optional(
      v.intersect([
        BatchesSchema,
        v.pipe(
          v.any(),
          v.description('Batches in workflow of type <code>APPFLOW_INTEGRATION</code>.'),
        ),
      ]),
    ),
  }),
  v.description('Details for workflow of type <code>APPFLOW_INTEGRATION</code>.'),
)

export type AppflowIntegration = v.InferOutput<typeof AppflowIntegrationSchema>

export const CreateProfileResponseSchema = v.object({
  ProfileId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('The unique identifier of a customer profile.')),
  ]),
})

export type CreateProfileResponse = v.InferOutput<typeof CreateProfileResponseSchema>

export const MessageSchema = v.string()

export type Message = v.InferOutput<typeof MessageSchema>

export const DeleteDomainResponseSchema = v.object({
  Message: v.intersect([
    MessageSchema,
    v.pipe(v.any(), v.description('A message that indicates the delete request is done.')),
  ]),
})

export type DeleteDomainResponse = v.InferOutput<typeof DeleteDomainResponseSchema>

export const DeleteIntegrationResponseSchema = v.object({
  Message: v.intersect([
    MessageSchema,
    v.pipe(v.any(), v.description('A message that indicates the delete request is done.')),
  ]),
})

export type DeleteIntegrationResponse = v.InferOutput<typeof DeleteIntegrationResponseSchema>

export const DeleteProfileResponseSchema = v.partial(
  v.object({
    Message: v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('A message that indicates the delete request is done.')),
    ]),
  }),
)

export type DeleteProfileResponse = v.InferOutput<typeof DeleteProfileResponseSchema>

export const DeleteProfileKeyResponseSchema = v.partial(
  v.object({
    Message: v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('A message that indicates the delete request is done.')),
    ]),
  }),
)

export type DeleteProfileKeyResponse = v.InferOutput<typeof DeleteProfileKeyResponseSchema>

export const DeleteProfileObjectResponseSchema = v.partial(
  v.object({
    Message: v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('A message that indicates the delete request is done.')),
    ]),
  }),
)

export type DeleteProfileObjectResponse = v.InferOutput<typeof DeleteProfileObjectResponseSchema>

export const DeleteProfileObjectTypeResponseSchema = v.object({
  Message: v.intersect([
    MessageSchema,
    v.pipe(v.any(), v.description('A message that indicates the delete request is done.')),
  ]),
})

export type DeleteProfileObjectTypeResponse = v.InferOutput<
  typeof DeleteProfileObjectTypeResponseSchema
>

export const DeleteWorkflowResponseSchema = v.partial(v.object({}))

export type DeleteWorkflowResponse = v.InferOutput<typeof DeleteWorkflowResponseSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const GetAutoMergingPreviewResponseSchema = v.object({
  DomainName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The unique name of the domain.')),
  ]),
  NumberOfMatchesInSample: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of match groups in the domain that have been reviewed in this preview dry run.',
        ),
      ),
    ]),
  ),
  NumberOfProfilesInSample: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The number of profiles found in this preview dry run.')),
    ]),
  ),
  NumberOfProfilesWillBeMerged: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of profiles that would be merged if this wasn't a preview dry run.",
        ),
      ),
    ]),
  ),
})

export type GetAutoMergingPreviewResponse = v.InferOutput<
  typeof GetAutoMergingPreviewResponseSchema
>

export const DomainStatsSchema = v.pipe(
  v.partial(
    v.object({
      ProfileCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total number of profiles currently in the domain.')),
      ]),
      MeteringProfileCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of profiles that you are currently paying for in the domain. If you have more than 100 objects associated with a single profile, that profile counts as two profiles. If you have more than 200 objects, that profile counts as three, and so on.',
          ),
        ),
      ]),
      ObjectCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total number of objects in domain.')),
      ]),
      TotalSize: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total size, in bytes, of all objects in the domain.')),
      ]),
    }),
  ),
  v.description('Usage-specific statistics about the domain.'),
)

export type DomainStats = v.InferOutput<typeof DomainStatsSchema>

export const GetDomainResponseSchema = v.object({
  DomainName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The unique name of the domain.')),
  ]),
  DefaultExpirationDays: v.optional(
    v.intersect([
      ExpirationDaysIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The default number of days until the data within the domain expires.'),
      ),
    ]),
  ),
  DefaultEncryptionKey: v.optional(
    v.intersect([
      EncryptionKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        ),
      ),
    ]),
  ),
  DeadLetterQueueUrl: v.optional(
    v.intersect([
      SqsQueueUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
        ),
      ),
    ]),
  ),
  Stats: v.optional(
    v.intersect([
      DomainStatsSchema,
      v.pipe(v.any(), v.description('Usage-specific statistics about the domain.')),
    ]),
  ),
  Matching: v.optional(
    v.intersect([
      MatchingResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        ),
      ),
    ]),
  ),
  CreatedAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The timestamp of when the domain was created.')),
  ]),
  LastUpdatedAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The timestamp of when the domain was most recently edited.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  ),
})

export type GetDomainResponse = v.InferOutput<typeof GetDomainResponseSchema>

export const IdentityResolutionJobStatusSchema = v.picklist([
  'PENDING',
  'PREPROCESSING',
  'FIND_MATCHING',
  'MERGING',
  'COMPLETED',
  'PARTIAL_SUCCESS',
  'FAILED',
])

export type IdentityResolutionJobStatus = v.InferOutput<typeof IdentityResolutionJobStatusSchema>

export const S3KeyNameSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3KeyName = v.InferOutput<typeof S3KeyNameSchema>

export const S3ExportingLocationSchema = v.pipe(
  v.partial(
    v.object({
      S3BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the S3 bucket name where Identity Resolution Jobs write result files.',
          ),
        ),
      ]),
      S3KeyName: v.intersect([
        S3KeyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 key name of the location where Identity Resolution Jobs write result files.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The S3 location where Identity Resolution Jobs write result files.'),
)

export type S3ExportingLocation = v.InferOutput<typeof S3ExportingLocationSchema>

export const ExportingLocationSchema = v.pipe(
  v.partial(
    v.object({
      S3Exporting: v.intersect([
        S3ExportingLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the S3 location where Identity Resolution Jobs write result files.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The S3 location where Identity Resolution Jobs write result files.'),
)

export type ExportingLocation = v.InferOutput<typeof ExportingLocationSchema>

export const JobStatsSchema = v.pipe(
  v.partial(
    v.object({
      NumberOfProfilesReviewed: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of profiles reviewed.')),
      ]),
      NumberOfMatchesFound: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of matches found.')),
      ]),
      NumberOfMergesDone: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of merges completed.')),
      ]),
    }),
  ),
  v.description('Statistics about the Identity Resolution Job.'),
)

export type JobStats = v.InferOutput<typeof JobStatsSchema>

export const GetIdentityResolutionJobResponseSchema = v.partial(
  v.object({
    DomainName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The unique name of the domain.')),
    ]),
    JobId: v.intersect([
      UuidSchema,
      v.pipe(v.any(), v.description('The unique identifier of the Identity Resolution Job.')),
    ]),
    Status: v.intersect([
      IdentityResolutionJobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the Identity Resolution Job.</p> <ul> <li> <p> <code>PENDING</code>: The Identity Resolution Job is scheduled but has not started yet. If you turn off the Identity Resolution feature in your domain, jobs in the <code>PENDING</code> state are deleted.</p> </li> <li> <p> <code>PREPROCESSING</code>: The Identity Resolution Job is loading your data.</p> </li> <li> <p> <code>FIND_MATCHING</code>: The Identity Resolution Job is using the machine learning model to identify profiles that belong to the same matching group.</p> </li> <li> <p> <code>MERGING</code>: The Identity Resolution Job is merging duplicate profiles.</p> </li> <li> <p> <code>COMPLETED</code>: The Identity Resolution Job completed successfully.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: There's a system error and not all of the data is merged. The Identity Resolution Job writes a message indicating the source of the problem.</p> </li> <li> <p> <code>FAILED</code>: The Identity Resolution Job did not merge any data. It writes a message indicating the source of the problem.</p> </li> </ul>",
        ),
      ),
    ]),
    Message: v.intersect([
      StringTo2048Schema,
      v.pipe(
        v.any(),
        v.description(
          'The error messages that are generated when the Identity Resolution Job runs.',
        ),
      ),
    ]),
    JobStartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp of when the Identity Resolution Job was started or will be started.',
        ),
      ),
    ]),
    JobEndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp of when the Identity Resolution Job was completed.'),
      ),
    ]),
    LastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp of when the Identity Resolution Job was most recently edited.',
        ),
      ),
    ]),
    JobExpirationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp of when the Identity Resolution Job will expire.'),
      ),
    ]),
    AutoMerging: v.intersect([
      AutoMergingSchema,
      v.pipe(
        v.any(),
        v.description('Configuration settings for how to perform the auto-merging of profiles.'),
      ),
    ]),
    ExportingLocation: v.intersect([
      ExportingLocationSchema,
      v.pipe(
        v.any(),
        v.description('The S3 location where the Identity Resolution Job writes result files.'),
      ),
    ]),
    JobStats: v.intersect([
      JobStatsSchema,
      v.pipe(v.any(), v.description('Statistics about the Identity Resolution Job.')),
    ]),
  }),
)

export type GetIdentityResolutionJobResponse = v.InferOutput<
  typeof GetIdentityResolutionJobResponseSchema
>

export const TypeNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type TypeName = v.InferOutput<typeof TypeNameSchema>

export const ObjectTypeNamesSchema = v.record(v.string(), TypeNameSchema)

export type ObjectTypeNames = v.InferOutput<typeof ObjectTypeNamesSchema>

export const GetIntegrationResponseSchema = v.object({
  DomainName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The unique name of the domain.')),
  ]),
  Uri: v.intersect([
    String1To255Schema,
    v.pipe(v.any(), v.description('The URI of the S3 bucket or any other type of data source.')),
  ]),
  ObjectTypeName: v.optional(
    v.intersect([
      TypeNameSchema,
      v.pipe(v.any(), v.description('The name of the profile object type.')),
    ]),
  ),
  CreatedAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The timestamp of when the domain was created.')),
  ]),
  LastUpdatedAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The timestamp of when the domain was most recently edited.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  ),
  ObjectTypeNames: v.optional(
    v.intersect([
      ObjectTypeNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        ),
      ),
    ]),
  ),
  WorkflowId: v.optional(
    v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('Unique identifier for the workflow.')),
    ]),
  ),
  IsUnstructured: v.optional(
    v.intersect([
      OptionalBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
        ),
      ),
    ]),
  ),
})

export type GetIntegrationResponse = v.InferOutput<typeof GetIntegrationResponseSchema>

export const TokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Token = v.InferOutput<typeof TokenSchema>

export const MatchesNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type MatchesNumber = v.InferOutput<typeof MatchesNumberSchema>

export const ProfileIdListSchema = v.array(UuidSchema)

export type ProfileIdList = v.InferOutput<typeof ProfileIdListSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const MatchItemSchema = v.pipe(
  v.partial(
    v.object({
      MatchId: v.intersect([
        String1To255Schema,
        v.pipe(
          v.any(),
          v.description('The unique identifiers for this group of profiles that match.'),
        ),
      ]),
      ProfileIds: v.intersect([
        ProfileIdListSchema,
        v.pipe(v.any(), v.description('A list of identifiers for profiles that match.')),
      ]),
      ConfidenceScore: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A number between 0 and 1, where a higher score means higher similarity. Examining match confidence scores lets you distinguish between groups of similar records in which the system is highly confident (which you may decide to merge), groups of similar records about which the system is uncertain (which you may decide to have reviewed by a human), and groups of similar records that the system deems to be unlikely (which you may decide to reject). Given confidence scores vary as per the data input, it should not be used an absolute measure of matching quality.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The Match group object.'),
)

export type MatchItem = v.InferOutput<typeof MatchItemSchema>

export const MatchesListSchema = v.array(MatchItemSchema)

export type MatchesList = v.InferOutput<typeof MatchesListSchema>

export const GetMatchesResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
    MatchGenerationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp this version of Match Result generated.')),
    ]),
    PotentialMatches: v.intersect([
      MatchesNumberSchema,
      v.pipe(v.any(), v.description('The number of potential matches found.')),
    ]),
    Matches: v.intersect([
      MatchesListSchema,
      v.pipe(v.any(), v.description('The list of matched profiles for this instance.')),
    ]),
  }),
)

export type GetMatchesResponse = v.InferOutput<typeof GetMatchesResponseSchema>

export const TextSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type Text = v.InferOutput<typeof TextSchema>

export const FieldContentTypeSchema = v.picklist([
  'STRING',
  'NUMBER',
  'PHONE_NUMBER',
  'EMAIL_ADDRESS',
  'NAME',
])

export type FieldContentType = v.InferOutput<typeof FieldContentTypeSchema>

export const ObjectTypeFieldSchema = v.pipe(
  v.partial(
    v.object({
      Source: v.intersect([
        TextSchema,
        v.pipe(
          v.any(),
          v.description(
            'A field of a ProfileObject. For example: _source.FirstName, where “_source” is a ProfileObjectType of a Zendesk user and “FirstName” is a field in that ObjectType.',
          ),
        ),
      ]),
      Target: v.intersect([
        TextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the data in the standard ProfileObject model. For example: _profile.Address.PostalCode.',
          ),
        ),
      ]),
      ContentType: v.intersect([
        FieldContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content type of the field. Used for determining equality when searching.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a field in a ProfileObjectType.'),
)

export type ObjectTypeField = v.InferOutput<typeof ObjectTypeFieldSchema>

export const FieldMapSchema = v.record(v.string(), ObjectTypeFieldSchema)

export type FieldMap = v.InferOutput<typeof FieldMapSchema>

export const StandardIdentifierSchema = v.picklist([
  'PROFILE',
  'ASSET',
  'CASE',
  'UNIQUE',
  'SECONDARY',
  'LOOKUP_ONLY',
  'NEW_ONLY',
  'ORDER',
])

export type StandardIdentifier = v.InferOutput<typeof StandardIdentifierSchema>

export const StandardIdentifierListSchema = v.array(StandardIdentifierSchema)

export type StandardIdentifierList = v.InferOutput<typeof StandardIdentifierListSchema>

export const FieldNameListSchema = v.array(NameSchema)

export type FieldNameList = v.InferOutput<typeof FieldNameListSchema>

export const ObjectTypeKeySchema = v.pipe(
  v.partial(
    v.object({
      StandardIdentifiers: v.intersect([
        StandardIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The types of keys that a ProfileObject can have. Each ProfileObject can have only 1 UNIQUE key but multiple PROFILE keys. PROFILE, ASSET, CASE, or ORDER means that this key can be used to tie an object to a PROFILE, ASSET, CASE, or ORDER respectively. UNIQUE means that it can be used to uniquely identify an object. If a key a is marked as SECONDARY, it will be used to search for profiles after all other PROFILE keys have been searched. A LOOKUP_ONLY key is only used to match a profile but is not persisted to be used for searching of the profile. A NEW_ONLY key is only used if the profile does not already exist before the object is ingested, otherwise it is only used for matching objects to profiles.',
          ),
        ),
      ]),
      FieldNames: v.intersect([
        FieldNameListSchema,
        v.pipe(v.any(), v.description('The reference for the key name of the fields map.')),
      ]),
    }),
  ),
  v.description(
    'An object that defines the Key element of a ProfileObject. A Key is a special element that can be used to search for a customer profile.',
  ),
)

export type ObjectTypeKey = v.InferOutput<typeof ObjectTypeKeySchema>

export const ObjectTypeKeyListSchema = v.array(ObjectTypeKeySchema)

export type ObjectTypeKeyList = v.InferOutput<typeof ObjectTypeKeyListSchema>

export const KeyMapSchema = v.record(v.string(), ObjectTypeKeyListSchema)

export type KeyMap = v.InferOutput<typeof KeyMapSchema>

export const GetProfileObjectTypeResponseSchema = v.object({
  ObjectTypeName: v.intersect([
    TypeNameSchema,
    v.pipe(v.any(), v.description('The name of the profile object type.')),
  ]),
  Description: v.intersect([
    TextSchema,
    v.pipe(v.any(), v.description('The description of the profile object type.')),
  ]),
  TemplateId: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A unique identifier for the object template.')),
    ]),
  ),
  ExpirationDays: v.optional(
    v.intersect([
      ExpirationDaysIntegerSchema,
      v.pipe(v.any(), v.description('The number of days until the data in the object expires.')),
    ]),
  ),
  EncryptionKey: v.optional(
    v.intersect([
      EncryptionKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        ),
      ),
    ]),
  ),
  AllowProfileCreation: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        ),
      ),
    ]),
  ),
  SourceLastUpdatedTimestampFormat: v.optional(
    v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up.',
        ),
      ),
    ]),
  ),
  Fields: v.optional(
    v.intersect([
      FieldMapSchema,
      v.pipe(v.any(), v.description('A map of the name and ObjectType field.')),
    ]),
  ),
  Keys: v.optional(
    v.intersect([
      KeyMapSchema,
      v.pipe(
        v.any(),
        v.description('A list of unique keys that can be used to map data to the profile.'),
      ),
    ]),
  ),
  CreatedAt: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of when the domain was created.')),
    ]),
  ),
  LastUpdatedAt: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of when the domain was most recently edited.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  ),
})

export type GetProfileObjectTypeResponse = v.InferOutput<typeof GetProfileObjectTypeResponseSchema>

export const GetProfileObjectTypeTemplateResponseSchema = v.partial(
  v.object({
    TemplateId: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A unique identifier for the object template.')),
    ]),
    SourceName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the source of the object template.')),
    ]),
    SourceObject: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The source of the object template.')),
    ]),
    AllowProfileCreation: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        ),
      ),
    ]),
    SourceLastUpdatedTimestampFormat: v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up.',
        ),
      ),
    ]),
    Fields: v.intersect([
      FieldMapSchema,
      v.pipe(v.any(), v.description('A map of the name and ObjectType field.')),
    ]),
    Keys: v.intersect([
      KeyMapSchema,
      v.pipe(
        v.any(),
        v.description('A list of unique keys that can be used to map data to the profile.'),
      ),
    ]),
  }),
)

export type GetProfileObjectTypeTemplateResponse = v.InferOutput<
  typeof GetProfileObjectTypeTemplateResponseSchema
>

export const WorkflowTypeSchema = v.literal('APPFLOW_INTEGRATION')

export type WorkflowType = v.InferOutput<typeof WorkflowTypeSchema>

export const StatusSchema = v.picklist([
  'NOT_STARTED',
  'IN_PROGRESS',
  'COMPLETE',
  'FAILED',
  'SPLIT',
  'RETRY',
  'CANCELLED',
])

export type Status = v.InferOutput<typeof StatusSchema>

export const AppflowIntegrationWorkflowAttributesSchema = v.pipe(
  v.object({
    SourceConnectorType: v.intersect([
      SourceConnectorTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the source connector type, such as Salesforce, ServiceNow, and Marketo. Indicates source of ingestion.',
        ),
      ),
    ]),
    ConnectorProfileName: v.intersect([
      ConnectorProfileNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the AppFlow connector profile used for ingestion.'),
      ),
    ]),
    RoleArn: v.optional(
      v.intersect([
        String1To255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Structure holding all <code>APPFLOW_INTEGRATION</code> specific workflow attributes.',
  ),
)

export type AppflowIntegrationWorkflowAttributes = v.InferOutput<
  typeof AppflowIntegrationWorkflowAttributesSchema
>

export const WorkflowAttributesSchema = v.pipe(
  v.partial(
    v.object({
      AppflowIntegration: v.intersect([
        AppflowIntegrationWorkflowAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Workflow attributes specific to <code>APPFLOW_INTEGRATION</code> workflow.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Structure to hold workflow attributes.'),
)

export type WorkflowAttributes = v.InferOutput<typeof WorkflowAttributesSchema>

export const AppflowIntegrationWorkflowMetricsSchema = v.pipe(
  v.object({
    RecordsProcessed: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description('Number of records processed in <code>APPFLOW_INTEGRATION</code> workflow.'),
      ),
    ]),
    StepsCompleted: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description('Total steps completed in <code>APPFLOW_INTEGRATION</code> workflow.'),
      ),
    ]),
    TotalSteps: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('Total steps in <code>APPFLOW_INTEGRATION</code> workflow.')),
    ]),
  }),
  v.description(
    'Workflow specific execution metrics for <code>APPFLOW_INTEGRATION</code> workflow.',
  ),
)

export type AppflowIntegrationWorkflowMetrics = v.InferOutput<
  typeof AppflowIntegrationWorkflowMetricsSchema
>

export const WorkflowMetricsSchema = v.pipe(
  v.partial(
    v.object({
      AppflowIntegration: v.intersect([
        AppflowIntegrationWorkflowMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Workflow execution metrics for <code>APPFLOW_INTEGRATION</code> workflow.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Generic object containing workflow execution metrics.'),
)

export type WorkflowMetrics = v.InferOutput<typeof WorkflowMetricsSchema>

export const GetWorkflowResponseSchema = v.partial(
  v.object({
    WorkflowId: v.intersect([
      UuidSchema,
      v.pipe(v.any(), v.description('Unique identifier for the workflow.')),
    ]),
    WorkflowType: v.intersect([
      WorkflowTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
      ),
    ]),
    Status: v.intersect([
      StatusSchema,
      v.pipe(v.any(), v.description('Status of workflow execution.')),
    ]),
    ErrorDescription: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('Workflow error messages during execution (if any).')),
    ]),
    StartDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that represents when workflow execution started.'),
      ),
    ]),
    LastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that represents when workflow execution last updated.'),
      ),
    ]),
    Attributes: v.intersect([
      WorkflowAttributesSchema,
      v.pipe(v.any(), v.description('Attributes provided for workflow execution.')),
    ]),
    Metrics: v.intersect([
      WorkflowMetricsSchema,
      v.pipe(v.any(), v.description('Workflow specific execution metrics.')),
    ]),
  }),
)

export type GetWorkflowResponse = v.InferOutput<typeof GetWorkflowResponseSchema>

export const AppflowIntegrationWorkflowStepSchema = v.pipe(
  v.object({
    FlowName: v.intersect([
      FlowNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of the flow created during execution of workflow step. <code>APPFLOW_INTEGRATION</code> workflow type creates an appflow flow during workflow step execution on the customers behalf.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusSchema,
      v.pipe(
        v.any(),
        v.description('Workflow step status for <code>APPFLOW_INTEGRATION</code> workflow.'),
      ),
    ]),
    ExecutionMessage: v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'Message indicating execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        ),
      ),
    ]),
    RecordsProcessed: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Total number of records processed during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        ),
      ),
    ]),
    BatchRecordsStartTime: v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'Start datetime of records pulled in batch during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        ),
      ),
    ]),
    BatchRecordsEndTime: v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'End datetime of records pulled in batch during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        ),
      ),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Creation timestamp of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        ),
      ),
    ]),
    LastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Last updated timestamp for workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        ),
      ),
    ]),
  }),
  v.description('Workflow step details for <code>APPFLOW_INTEGRATION</code> workflow.'),
)

export type AppflowIntegrationWorkflowStep = v.InferOutput<
  typeof AppflowIntegrationWorkflowStepSchema
>

export const WorkflowStepItemSchema = v.pipe(
  v.partial(
    v.object({
      AppflowIntegration: v.intersect([
        AppflowIntegrationWorkflowStepSchema,
        v.pipe(
          v.any(),
          v.description(
            'Workflow step information specific to <code>APPFLOW_INTEGRATION</code> workflow.',
          ),
        ),
      ]),
    }),
  ),
  v.description('List containing steps in workflow.'),
)

export type WorkflowStepItem = v.InferOutput<typeof WorkflowStepItemSchema>

export const WorkflowStepsListSchema = v.array(WorkflowStepItemSchema)

export type WorkflowStepsList = v.InferOutput<typeof WorkflowStepsListSchema>

export const GetWorkflowStepsResponseSchema = v.partial(
  v.object({
    WorkflowId: v.intersect([
      UuidSchema,
      v.pipe(v.any(), v.description('Unique identifier for the workflow.')),
    ]),
    WorkflowType: v.intersect([
      WorkflowTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
      ),
    ]),
    Items: v.intersect([
      WorkflowStepsListSchema,
      v.pipe(v.any(), v.description('List containing workflow step details.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type GetWorkflowStepsResponse = v.InferOutput<typeof GetWorkflowStepsResponseSchema>

export const ListIntegrationItemSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The unique name of the domain.')),
    ]),
    Uri: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The URI of the S3 bucket or any other type of data source.')),
    ]),
    ObjectTypeName: v.optional(
      v.intersect([
        TypeNameSchema,
        v.pipe(v.any(), v.description('The name of the profile object type.')),
      ]),
    ),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of when the domain was created.')),
    ]),
    LastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of when the domain was most recently edited.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('The tags used to organize, track, or control access for this resource.'),
        ),
      ]),
    ),
    ObjectTypeNames: v.optional(
      v.intersect([
        ObjectTypeNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
          ),
        ),
      ]),
    ),
    WorkflowId: v.optional(
      v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('Unique identifier for the workflow.')),
      ]),
    ),
    IsUnstructured: v.optional(
      v.intersect([
        OptionalBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
          ),
        ),
      ]),
    ),
  }),
  v.description('An integration in list of integrations.'),
)

export type ListIntegrationItem = v.InferOutput<typeof ListIntegrationItemSchema>

export const IntegrationListSchema = v.array(ListIntegrationItemSchema)

export type IntegrationList = v.InferOutput<typeof IntegrationListSchema>

export const ListAccountIntegrationsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      IntegrationListSchema,
      v.pipe(v.any(), v.description('The list of ListAccountIntegration instances.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token from the previous ListAccountIntegrations API call.'),
      ),
    ]),
  }),
)

export type ListAccountIntegrationsResponse = v.InferOutput<
  typeof ListAccountIntegrationsResponseSchema
>

export const ListDomainItemSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The unique name of the domain.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of when the domain was created.')),
    ]),
    LastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of when the domain was most recently edited.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('The tags used to organize, track, or control access for this resource.'),
        ),
      ]),
    ),
  }),
  v.description('An object in a list that represents a domain.'),
)

export type ListDomainItem = v.InferOutput<typeof ListDomainItemSchema>

export const DomainListSchema = v.array(ListDomainItemSchema)

export type DomainList = v.InferOutput<typeof DomainListSchema>

export const ListDomainsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      DomainListSchema,
      v.pipe(v.any(), v.description('The list of ListDomains instances.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token from the previous ListDomains API call.'),
      ),
    ]),
  }),
)

export type ListDomainsResponse = v.InferOutput<typeof ListDomainsResponseSchema>

export const IdentityResolutionJobSchema = v.pipe(
  v.partial(
    v.object({
      DomainName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The unique name of the domain.')),
      ]),
      JobId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('The unique identifier of the Identity Resolution Job.')),
      ]),
      Status: v.intersect([
        IdentityResolutionJobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the Identity Resolution Job.</p> <ul> <li> <p> <code>PENDING</code>: The Identity Resolution Job is scheduled but has not started yet. If you turn off the Identity Resolution feature in your domain, jobs in the <code>PENDING</code> state are deleted.</p> </li> <li> <p> <code>PREPROCESSING</code>: The Identity Resolution Job is loading your data.</p> </li> <li> <p> <code>FIND_MATCHING</code>: The Identity Resolution Job is using the machine learning model to identify profiles that belong to the same matching group.</p> </li> <li> <p> <code>MERGING</code>: The Identity Resolution Job is merging duplicate profiles.</p> </li> <li> <p> <code>COMPLETED</code>: The Identity Resolution Job completed successfully.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: There's a system error and not all of the data is merged. The Identity Resolution Job writes a message indicating the source of the problem.</p> </li> <li> <p> <code>FAILED</code>: The Identity Resolution Job did not merge any data. It writes a message indicating the source of the problem.</p> </li> </ul>",
          ),
        ),
      ]),
      JobStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of when the job was started or will be started.'),
        ),
      ]),
      JobEndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp of when the job was completed.')),
      ]),
      JobStats: v.intersect([
        JobStatsSchema,
        v.pipe(v.any(), v.description('Statistics about an Identity Resolution Job.')),
      ]),
      ExportingLocation: v.intersect([
        ExportingLocationSchema,
        v.pipe(
          v.any(),
          v.description('The S3 location where the Identity Resolution Job writes result files.'),
        ),
      ]),
      Message: v.intersect([
        StringTo2048Schema,
        v.pipe(
          v.any(),
          v.description(
            'The error messages that are generated when the Identity Resolution Job runs.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the Identity Resolution Job.'),
)

export type IdentityResolutionJob = v.InferOutput<typeof IdentityResolutionJobSchema>

export const IdentityResolutionJobsListSchema = v.array(IdentityResolutionJobSchema)

export type IdentityResolutionJobsList = v.InferOutput<typeof IdentityResolutionJobsListSchema>

export const ListIdentityResolutionJobsResponseSchema = v.partial(
  v.object({
    IdentityResolutionJobsList: v.intersect([
      IdentityResolutionJobsListSchema,
      v.pipe(v.any(), v.description('A list of Identity Resolution Jobs.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListIdentityResolutionJobsResponse = v.InferOutput<
  typeof ListIdentityResolutionJobsResponseSchema
>

export const ListIntegrationsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      IntegrationListSchema,
      v.pipe(v.any(), v.description('The list of ListIntegrations instances.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token from the previous ListIntegrations API call.'),
      ),
    ]),
  }),
)

export type ListIntegrationsResponse = v.InferOutput<typeof ListIntegrationsResponseSchema>

export const ListProfileObjectTypeTemplateItemSchema = v.pipe(
  v.partial(
    v.object({
      TemplateId: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('A unique identifier for the object template.')),
      ]),
      SourceName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the source of the object template.')),
      ]),
      SourceObject: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The source of the object template.')),
      ]),
    }),
  ),
  v.description('A ProfileObjectTypeTemplate in a list of ProfileObjectTypeTemplates.'),
)

export type ListProfileObjectTypeTemplateItem = v.InferOutput<
  typeof ListProfileObjectTypeTemplateItemSchema
>

export const ProfileObjectTypeTemplateListSchema = v.array(ListProfileObjectTypeTemplateItemSchema)

export type ProfileObjectTypeTemplateList = v.InferOutput<
  typeof ProfileObjectTypeTemplateListSchema
>

export const ListProfileObjectTypeTemplatesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ProfileObjectTypeTemplateListSchema,
      v.pipe(v.any(), v.description('The list of ListProfileObjectType template instances.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token from the previous ListObjectTypeTemplates API call. '),
      ),
    ]),
  }),
)

export type ListProfileObjectTypeTemplatesResponse = v.InferOutput<
  typeof ListProfileObjectTypeTemplatesResponseSchema
>

export const ListProfileObjectTypeItemSchema = v.pipe(
  v.object({
    ObjectTypeName: v.intersect([
      TypeNameSchema,
      v.pipe(v.any(), v.description('The name of the profile object type.')),
    ]),
    Description: v.intersect([
      TextSchema,
      v.pipe(v.any(), v.description('Description of the profile object type.')),
    ]),
    CreatedAt: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp of when the domain was created.')),
      ]),
    ),
    LastUpdatedAt: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of when the domain was most recently edited.'),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('The tags used to organize, track, or control access for this resource.'),
        ),
      ]),
    ),
  }),
  v.description('A ProfileObjectType instance.'),
)

export type ListProfileObjectTypeItem = v.InferOutput<typeof ListProfileObjectTypeItemSchema>

export const ProfileObjectTypeListSchema = v.array(ListProfileObjectTypeItemSchema)

export type ProfileObjectTypeList = v.InferOutput<typeof ProfileObjectTypeListSchema>

export const ListProfileObjectTypesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ProfileObjectTypeListSchema,
      v.pipe(v.any(), v.description('The list of ListProfileObjectTypes instances.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListProfileObjectTypesResponse = v.InferOutput<
  typeof ListProfileObjectTypesResponseSchema
>

export const StringifiedJsonSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256000))

export type StringifiedJson = v.InferOutput<typeof StringifiedJsonSchema>

export const ListProfileObjectsItemSchema = v.pipe(
  v.partial(
    v.object({
      ObjectTypeName: v.intersect([
        TypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the kind of object being added to a profile, such as "Salesforce-Account."',
          ),
        ),
      ]),
      ProfileObjectUniqueKey: v.intersect([
        String1To255Schema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the ProfileObject generated by the service.'),
        ),
      ]),
      Object: v.intersect([
        StringifiedJsonSchema,
        v.pipe(
          v.any(),
          v.description('A JSON representation of a ProfileObject that belongs to a profile.'),
        ),
      ]),
    }),
  ),
  v.description('A ProfileObject in a list of ProfileObjects.'),
)

export type ListProfileObjectsItem = v.InferOutput<typeof ListProfileObjectsItemSchema>

export const ProfileObjectListSchema = v.array(ListProfileObjectsItemSchema)

export type ProfileObjectList = v.InferOutput<typeof ProfileObjectListSchema>

export const ListProfileObjectsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ProfileObjectListSchema,
      v.pipe(v.any(), v.description('The list of ListProfileObject instances.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token from the previous call to ListProfileObjects.'),
      ),
    ]),
  }),
)

export type ListProfileObjectsResponse = v.InferOutput<typeof ListProfileObjectsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListWorkflowsItemSchema = v.pipe(
  v.object({
    WorkflowType: v.intersect([
      WorkflowTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
      ),
    ]),
    WorkflowId: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('Unique identifier for the workflow.')),
    ]),
    Status: v.intersect([
      StatusSchema,
      v.pipe(v.any(), v.description('Status of workflow execution.')),
    ]),
    StatusDescription: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('Description for workflow execution status.')),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Creation timestamp for workflow.')),
    ]),
    LastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Last updated timestamp for workflow.')),
    ]),
  }),
  v.description('A workflow in list of workflows.'),
)

export type ListWorkflowsItem = v.InferOutput<typeof ListWorkflowsItemSchema>

export const WorkflowListSchema = v.array(ListWorkflowsItemSchema)

export type WorkflowList = v.InferOutput<typeof WorkflowListSchema>

export const ListWorkflowsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      WorkflowListSchema,
      v.pipe(v.any(), v.description('List containing workflow details.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the token for the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListWorkflowsResponse = v.InferOutput<typeof ListWorkflowsResponseSchema>

export const MergeProfilesResponseSchema = v.partial(
  v.object({
    Message: v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('A message that indicates the merge request is complete.')),
    ]),
  }),
)

export type MergeProfilesResponse = v.InferOutput<typeof MergeProfilesResponseSchema>

export const AttributeSourceIdMapSchema = v.record(v.string(), UuidSchema)

export type AttributeSourceIdMap = v.InferOutput<typeof AttributeSourceIdMapSchema>

export const PutIntegrationResponseSchema = v.object({
  DomainName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The unique name of the domain.')),
  ]),
  Uri: v.intersect([
    String1To255Schema,
    v.pipe(v.any(), v.description('The URI of the S3 bucket or any other type of data source.')),
  ]),
  ObjectTypeName: v.optional(
    v.intersect([
      TypeNameSchema,
      v.pipe(v.any(), v.description('The name of the profile object type.')),
    ]),
  ),
  CreatedAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The timestamp of when the domain was created.')),
  ]),
  LastUpdatedAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The timestamp of when the domain was most recently edited.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  ),
  ObjectTypeNames: v.optional(
    v.intersect([
      ObjectTypeNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        ),
      ),
    ]),
  ),
  WorkflowId: v.optional(
    v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('Unique identifier for the workflow.')),
    ]),
  ),
  IsUnstructured: v.optional(
    v.intersect([
      OptionalBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
        ),
      ),
    ]),
  ),
})

export type PutIntegrationResponse = v.InferOutput<typeof PutIntegrationResponseSchema>

export const PutProfileObjectResponseSchema = v.partial(
  v.object({
    ProfileObjectUniqueKey: v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description('The unique identifier of the profile object generated by the service.'),
      ),
    ]),
  }),
)

export type PutProfileObjectResponse = v.InferOutput<typeof PutProfileObjectResponseSchema>

export const PutProfileObjectTypeResponseSchema = v.object({
  ObjectTypeName: v.intersect([
    TypeNameSchema,
    v.pipe(v.any(), v.description('The name of the profile object type.')),
  ]),
  Description: v.intersect([
    TextSchema,
    v.pipe(v.any(), v.description('Description of the profile object type.')),
  ]),
  TemplateId: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A unique identifier for the object template.')),
    ]),
  ),
  ExpirationDays: v.optional(
    v.intersect([
      ExpirationDaysIntegerSchema,
      v.pipe(v.any(), v.description('The number of days until the data in the object expires.')),
    ]),
  ),
  EncryptionKey: v.optional(
    v.intersect([
      EncryptionKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        ),
      ),
    ]),
  ),
  AllowProfileCreation: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        ),
      ),
    ]),
  ),
  SourceLastUpdatedTimestampFormat: v.optional(
    v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up in fields that were parsed using <a href="https://docs.oracle.com/javase/10/docs/api/java/text/SimpleDateFormat.html">SimpleDateFormat</a>. If you have <code>sourceLastUpdatedTimestamp</code> in your field, you must set up <code>sourceLastUpdatedTimestampFormat</code>.',
        ),
      ),
    ]),
  ),
  Fields: v.optional(
    v.intersect([
      FieldMapSchema,
      v.pipe(v.any(), v.description('A map of the name and ObjectType field.')),
    ]),
  ),
  Keys: v.optional(
    v.intersect([
      KeyMapSchema,
      v.pipe(
        v.any(),
        v.description('A list of unique keys that can be used to map data to the profile.'),
      ),
    ]),
  ),
  CreatedAt: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of when the domain was created.')),
    ]),
  ),
  LastUpdatedAt: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The timestamp of when the domain was most recently edited.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  ),
})

export type PutProfileObjectTypeResponse = v.InferOutput<typeof PutProfileObjectTypeResponseSchema>

export const String1To1000Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type String1To1000 = v.InferOutput<typeof String1To1000Schema>

export const PartyTypeSchema = v.pipe(
  v.picklist(['INDIVIDUAL', 'BUSINESS', 'OTHER']),
  v.metadata({ deprecated: true }),
)

export type PartyType = v.InferOutput<typeof PartyTypeSchema>

export const GenderSchema = v.pipe(
  v.picklist(['MALE', 'FEMALE', 'UNSPECIFIED']),
  v.metadata({ deprecated: true }),
)

export type Gender = v.InferOutput<typeof GenderSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      Address1: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The first line of a customer address.')),
      ]),
      Address2: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The second line of a customer address.')),
      ]),
      Address3: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The third line of a customer address.')),
      ]),
      Address4: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The fourth line of a customer address.')),
      ]),
      City: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The city in which a customer lives.')),
      ]),
      County: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The county in which a customer lives.')),
      ]),
      State: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The state in which a customer lives.')),
      ]),
      Province: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The province in which a customer lives.')),
      ]),
      Country: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The country in which a customer lives.')),
      ]),
      PostalCode: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The postal code of a customer address.')),
      ]),
    }),
  ),
  v.description(
    'A generic address associated with the customer that is not mailing, shipping, or billing.',
  ),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AttributesSchema = v.record(v.string(), String1To255Schema)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const FoundByKeyValueSchema = v.pipe(
  v.partial(
    v.object({
      KeyName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('A searchable identifier of a customer profile.')),
      ]),
      Values: v.intersect([
        RequestValueListSchema,
        v.pipe(v.any(), v.description('A list of key values.')),
      ]),
    }),
  ),
  v.description(
    'A data type pair that consists of a <code>KeyName</code> and <code>Values</code> list that were used to find a profile returned in response to a <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request. ',
  ),
)

export type FoundByKeyValue = v.InferOutput<typeof FoundByKeyValueSchema>

export const FoundByListSchema = v.pipe(
  v.array(FoundByKeyValueSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type FoundByList = v.InferOutput<typeof FoundByListSchema>

export const ProfileSchema = v.pipe(
  v.partial(
    v.object({
      ProfileId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('The unique identifier of a customer profile.')),
      ]),
      AccountNumber: v.intersect([
        String1To255Schema,
        v.pipe(
          v.any(),
          v.description('A unique account number that you have given to the customer.'),
        ),
      ]),
      AdditionalInformation: v.intersect([
        String1To1000Schema,
        v.pipe(
          v.any(),
          v.description('Any additional information relevant to the customer’s profile.'),
        ),
      ]),
      PartyType: v.intersect([
        PartyTypeSchema,
        v.pipe(v.any(), v.description('The type of profile used to describe the customer.')),
      ]),
      BusinessName: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The name of the customer’s business.')),
      ]),
      FirstName: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The customer’s first name.')),
      ]),
      MiddleName: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The customer’s middle name.')),
      ]),
      LastName: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The customer’s last name.')),
      ]),
      BirthDate: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The customer’s birth date. ')),
      ]),
      Gender: v.intersect([
        GenderSchema,
        v.pipe(v.any(), v.description('The gender with which the customer identifies. ')),
      ]),
      PhoneNumber: v.intersect([
        String1To255Schema,
        v.pipe(
          v.any(),
          v.description(
            "The customer's phone number, which has not been specified as a mobile, home, or business number.",
          ),
        ),
      ]),
      MobilePhoneNumber: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The customer’s mobile phone number.')),
      ]),
      HomePhoneNumber: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The customer’s home phone number.')),
      ]),
      BusinessPhoneNumber: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The customer’s home phone number.')),
      ]),
      EmailAddress: v.intersect([
        String1To255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The customer’s email address, which has not been specified as a personal or business address. ',
          ),
        ),
      ]),
      PersonalEmailAddress: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The customer’s personal email address.')),
      ]),
      BusinessEmailAddress: v.intersect([
        String1To255Schema,
        v.pipe(v.any(), v.description('The customer’s business email address.')),
      ]),
      Address: v.intersect([
        AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
          ),
        ),
      ]),
      ShippingAddress: v.intersect([
        AddressSchema,
        v.pipe(v.any(), v.description('The customer’s shipping address.')),
      ]),
      MailingAddress: v.intersect([
        AddressSchema,
        v.pipe(v.any(), v.description('The customer’s mailing address.')),
      ]),
      BillingAddress: v.intersect([
        AddressSchema,
        v.pipe(v.any(), v.description('The customer’s billing address.')),
      ]),
      Attributes: v.intersect([
        AttributesSchema,
        v.pipe(v.any(), v.description('A key value pair of attributes of a customer profile.')),
      ]),
      FoundByItems: v.intersect([
        FoundByListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of items used to find a profile returned in a <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> response. An item is a key-value(s) pair that matches an attribute in the profile.</p> <p>If the optional <code>AdditionalSearchKeys</code> parameter was included in the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request, the <code>FoundByItems</code> list should be interpreted based on the <code>LogicalOperator</code> used in the request:</p> <ul> <li> <p> <code>AND</code> - The profile included in the response matched all of the search keys specified in the request. The <code>FoundByItems</code> will include all of the key-value(s) pairs that were specified in the request (as this is a requirement of <code>AND</code> search logic).</p> </li> <li> <p> <code>OR</code> - The profile included in the response matched at least one of the search keys specified in the request. The <code>FoundByItems</code> will include each of the key-value(s) pairs that the profile was found by.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if the <code>LogicalOperator</code> parameter is not included in the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request.</p>',
          ),
        ),
      ]),
      PartyTypeString: v.intersect([
        String1To255Schema,
        v.pipe(
          v.any(),
          v.description('An alternative to PartyType which accepts any string as input.'),
        ),
      ]),
      GenderString: v.intersect([
        String1To255Schema,
        v.pipe(
          v.any(),
          v.description('An alternative to Gender which accepts any string as input.'),
        ),
      ]),
    }),
  ),
  v.description('The standard profile of a customer.'),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const ProfileListSchema = v.array(ProfileSchema)

export type ProfileList = v.InferOutput<typeof ProfileListSchema>

export const SearchProfilesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ProfileListSchema,
      v.pipe(v.any(), v.description('The list of Profiles matching the search criteria.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('The pagination token from the previous SearchProfiles API call.'),
      ),
    ]),
  }),
)

export type SearchProfilesResponse = v.InferOutput<typeof SearchProfilesResponseSchema>

export const AdditionalSearchKeySchema = v.pipe(
  v.object({
    KeyName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A searchable identifier of a customer profile.')),
    ]),
    Values: v.intersect([
      RequestValueListSchema,
      v.pipe(v.any(), v.description('A list of key values.')),
    ]),
  }),
  v.description(
    'A data type pair that consists of a <code>KeyName</code> and <code>Values</code> list that is used in conjunction with the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html#customerprofiles-SearchProfiles-request-KeyName">KeyName</a> and <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html#customerprofiles-SearchProfiles-request-Values">Values</a> parameters to search for profiles using the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> API.',
  ),
)

export type AdditionalSearchKey = v.InferOutput<typeof AdditionalSearchKeySchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateDomainResponseSchema = v.object({
  DomainName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The unique name of the domain.')),
  ]),
  DefaultExpirationDays: v.optional(
    v.intersect([
      ExpirationDaysIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The default number of days until the data within the domain expires.'),
      ),
    ]),
  ),
  DefaultEncryptionKey: v.optional(
    v.intersect([
      EncryptionKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        ),
      ),
    ]),
  ),
  DeadLetterQueueUrl: v.optional(
    v.intersect([
      SqsQueueUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
        ),
      ),
    ]),
  ),
  Matching: v.optional(
    v.intersect([
      MatchingResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        ),
      ),
    ]),
  ),
  CreatedAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The timestamp of when the domain was created.')),
  ]),
  LastUpdatedAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The timestamp of when the domain was most recently edited.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  ),
})

export type UpdateDomainResponse = v.InferOutput<typeof UpdateDomainResponseSchema>

export const UpdateProfileResponseSchema = v.object({
  ProfileId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('The unique identifier of a customer profile.')),
  ]),
})

export type UpdateProfileResponse = v.InferOutput<typeof UpdateProfileResponseSchema>

export const String0To255Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))

export type String0To255 = v.InferOutput<typeof String0To255Schema>

export const AddProfileKeyRequestSchema = v.object({
  ProfileId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('The unique identifier of a customer profile.')),
  ]),
  KeyName: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
      ),
    ),
  ]),
  Values: v.intersect([
    RequestValueListSchema,
    v.pipe(v.any(), v.description('A list of key values.')),
  ]),
})

export type AddProfileKeyRequest = v.InferOutput<typeof AddProfileKeyRequestSchema>

export const MatchingRequestSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      OptionalBooleanSchema,
      v.pipe(
        v.any(),
        v.description('The flag that enables the matching process of duplicate profiles.'),
      ),
    ]),
    JobSchedule: v.optional(
      v.intersect([
        JobScheduleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day and time when do you want to start the Identity Resolution Job every week.',
          ),
        ),
      ]),
    ),
    AutoMerging: v.optional(
      v.intersect([
        AutoMergingSchema,
        v.pipe(v.any(), v.description('Configuration information about the auto-merging process.')),
      ]),
    ),
    ExportingConfig: v.optional(
      v.intersect([
        ExportingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The flag that enables the matching process of duplicate profiles.'),
)

export type MatchingRequest = v.InferOutput<typeof MatchingRequestSchema>

export const CreateDomainRequestSchema = v.object({
  DefaultExpirationDays: v.intersect([
    ExpirationDaysIntegerSchema,
    v.pipe(
      v.any(),
      v.description('The default number of days until the data within the domain expires.'),
    ),
  ]),
  DefaultEncryptionKey: v.optional(
    v.intersect([
      EncryptionKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        ),
      ),
    ]),
  ),
  DeadLetterQueueUrl: v.optional(
    v.intersect([
      SqsQueueUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        ),
      ),
    ]),
  ),
  Matching: v.optional(
    v.intersect([
      MatchingRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  ),
})

export type CreateDomainRequest = v.InferOutput<typeof CreateDomainRequestSchema>

export const IntegrationConfigSchema = v.pipe(
  v.partial(
    v.object({
      AppflowIntegration: v.intersect([
        AppflowIntegrationSchema,
        v.pipe(
          v.any(),
          v.description('Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.'),
        ),
      ]),
    }),
  ),
  v.description('Configuration data for integration workflow.'),
)

export type IntegrationConfig = v.InferOutput<typeof IntegrationConfigSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:iam:.*:[0-9]+:.*/),
  v.maxCodePoints(512),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const CreateIntegrationWorkflowRequestSchema = v.object({
  WorkflowType: v.intersect([
    WorkflowTypeSchema,
    v.pipe(
      v.any(),
      v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
    ),
  ]),
  IntegrationConfig: v.intersect([
    IntegrationConfigSchema,
    v.pipe(v.any(), v.description('Configuration data for integration workflow.')),
  ]),
  ObjectTypeName: v.intersect([
    TypeNameSchema,
    v.pipe(v.any(), v.description('The name of the profile object type.')),
  ]),
  RoleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  ),
})

export type CreateIntegrationWorkflowRequest = v.InferOutput<
  typeof CreateIntegrationWorkflowRequestSchema
>

export const CreateProfileRequestSchema = v.partial(
  v.object({
    AccountNumber: v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description('A unique account number that you have given to the customer.'),
      ),
    ]),
    AdditionalInformation: v.intersect([
      String1To1000Schema,
      v.pipe(
        v.any(),
        v.description('Any additional information relevant to the customer’s profile.'),
      ),
    ]),
    PartyType: v.intersect([
      PartyTypeSchema,
      v.pipe(v.any(), v.description('The type of profile used to describe the customer.')),
    ]),
    BusinessName: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The name of the customer’s business.')),
    ]),
    FirstName: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The customer’s first name.')),
    ]),
    MiddleName: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The customer’s middle name.')),
    ]),
    LastName: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The customer’s last name.')),
    ]),
    BirthDate: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The customer’s birth date. ')),
    ]),
    Gender: v.intersect([
      GenderSchema,
      v.pipe(v.any(), v.description('The gender with which the customer identifies. ')),
    ]),
    PhoneNumber: v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        ),
      ),
    ]),
    MobilePhoneNumber: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The customer’s mobile phone number.')),
    ]),
    HomePhoneNumber: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The customer’s home phone number.')),
    ]),
    BusinessPhoneNumber: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The customer’s business phone number.')),
    ]),
    EmailAddress: v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The customer’s email address, which has not been specified as a personal or business address. ',
        ),
      ),
    ]),
    PersonalEmailAddress: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The customer’s personal email address.')),
    ]),
    BusinessEmailAddress: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The customer’s business email address.')),
    ]),
    Address: v.intersect([
      AddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'A generic address associated with the customer that is not mailing, shipping, or billing.',
        ),
      ),
    ]),
    ShippingAddress: v.intersect([
      AddressSchema,
      v.pipe(v.any(), v.description('The customer’s shipping address.')),
    ]),
    MailingAddress: v.intersect([
      AddressSchema,
      v.pipe(v.any(), v.description('The customer’s mailing address.')),
    ]),
    BillingAddress: v.intersect([
      AddressSchema,
      v.pipe(v.any(), v.description('The customer’s billing address.')),
    ]),
    Attributes: v.intersect([
      AttributesSchema,
      v.pipe(v.any(), v.description('A key value pair of attributes of a customer profile.')),
    ]),
    PartyTypeString: v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'An alternative to <code>PartyType</code> which accepts any string as input.',
        ),
      ),
    ]),
    GenderString: v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description('An alternative to <code>Gender</code> which accepts any string as input.'),
      ),
    ]),
  }),
)

export type CreateProfileRequest = v.InferOutput<typeof CreateProfileRequestSchema>

export const DeleteDomainRequestSchema = v.partial(v.object({}))

export type DeleteDomainRequest = v.InferOutput<typeof DeleteDomainRequestSchema>

export const DeleteIntegrationRequestSchema = v.object({
  Uri: v.intersect([
    String1To255Schema,
    v.pipe(v.any(), v.description('The URI of the S3 bucket or any other type of data source.')),
  ]),
})

export type DeleteIntegrationRequest = v.InferOutput<typeof DeleteIntegrationRequestSchema>

export const DeleteProfileKeyRequestSchema = v.object({
  ProfileId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('The unique identifier of a customer profile.')),
  ]),
  KeyName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A searchable identifier of a customer profile.')),
  ]),
  Values: v.intersect([
    RequestValueListSchema,
    v.pipe(v.any(), v.description('A list of key values.')),
  ]),
})

export type DeleteProfileKeyRequest = v.InferOutput<typeof DeleteProfileKeyRequestSchema>

export const DeleteProfileObjectRequestSchema = v.object({
  ProfileId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('The unique identifier of a customer profile.')),
  ]),
  ProfileObjectUniqueKey: v.intersect([
    String1To255Schema,
    v.pipe(
      v.any(),
      v.description('The unique identifier of the profile object generated by the service.'),
    ),
  ]),
  ObjectTypeName: v.intersect([
    TypeNameSchema,
    v.pipe(v.any(), v.description('The name of the profile object type.')),
  ]),
})

export type DeleteProfileObjectRequest = v.InferOutput<typeof DeleteProfileObjectRequestSchema>

export const DeleteProfileObjectTypeRequestSchema = v.partial(v.object({}))

export type DeleteProfileObjectTypeRequest = v.InferOutput<
  typeof DeleteProfileObjectTypeRequestSchema
>

export const DeleteProfileRequestSchema = v.object({
  ProfileId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('The unique identifier of a customer profile.')),
  ]),
})

export type DeleteProfileRequest = v.InferOutput<typeof DeleteProfileRequestSchema>

export const DeleteWorkflowRequestSchema = v.partial(v.object({}))

export type DeleteWorkflowRequest = v.InferOutput<typeof DeleteWorkflowRequestSchema>

export const FieldSourceProfileIdsSchema = v.pipe(
  v.partial(
    v.object({
      AccountNumber: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the account number field to be merged. '),
        ),
      ]),
      AdditionalInformation: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the additional information field to be merged.'),
        ),
      ]),
      PartyType: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the party type field to be merged.'),
        ),
      ]),
      BusinessName: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the business name field to be merged.'),
        ),
      ]),
      FirstName: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the first name field to be merged.'),
        ),
      ]),
      MiddleName: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the middle name field to be merged.'),
        ),
      ]),
      LastName: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('A unique identifier for the last name field to be merged.')),
      ]),
      BirthDate: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('A unique identifier for the birthdate field to be merged.')),
      ]),
      Gender: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('A unique identifier for the gender field to be merged.')),
      ]),
      PhoneNumber: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the phone number field to be merged.'),
        ),
      ]),
      MobilePhoneNumber: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the mobile phone number field to be merged.'),
        ),
      ]),
      HomePhoneNumber: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the home phone number field to be merged.'),
        ),
      ]),
      BusinessPhoneNumber: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the business phone number field to be merged.'),
        ),
      ]),
      EmailAddress: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the email address field to be merged.'),
        ),
      ]),
      PersonalEmailAddress: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the personal email address field to be merged.'),
        ),
      ]),
      BusinessEmailAddress: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the party type field to be merged.'),
        ),
      ]),
      Address: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the party type field to be merged.'),
        ),
      ]),
      ShippingAddress: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the shipping address field to be merged.'),
        ),
      ]),
      MailingAddress: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the mailing address field to be merged.'),
        ),
      ]),
      BillingAddress: v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the billing type field to be merged.'),
        ),
      ]),
      Attributes: v.intersect([
        AttributeSourceIdMapSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the attributes field to be merged.'),
        ),
      ]),
    }),
  ),
  v.description('A duplicate customer profile that is to be merged into a main profile. '),
)

export type FieldSourceProfileIds = v.InferOutput<typeof FieldSourceProfileIdsSchema>

export const GetAutoMergingPreviewRequestSchema = v.object({
  Consolidation: v.intersect([
    ConsolidationSchema,
    v.pipe(
      v.any(),
      v.description('A list of matching attributes that represent matching criteria.'),
    ),
  ]),
  ConflictResolution: v.intersect([
    ConflictResolutionSchema,
    v.pipe(
      v.any(),
      v.description(
        'How the auto-merging process should resolve conflicts between different profiles.',
      ),
    ),
  ]),
  MinAllowedConfidenceScoreForMerging: v.optional(
    v.intersect([
      Double0To1Schema,
      v.pipe(
        v.any(),
        v.description(
          'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
        ),
      ),
    ]),
  ),
})

export type GetAutoMergingPreviewRequest = v.InferOutput<typeof GetAutoMergingPreviewRequestSchema>

export const GetDomainRequestSchema = v.partial(v.object({}))

export type GetDomainRequest = v.InferOutput<typeof GetDomainRequestSchema>

export const GetIdentityResolutionJobRequestSchema = v.partial(v.object({}))

export type GetIdentityResolutionJobRequest = v.InferOutput<
  typeof GetIdentityResolutionJobRequestSchema
>

export const GetIntegrationRequestSchema = v.object({
  Uri: v.intersect([
    String1To255Schema,
    v.pipe(v.any(), v.description('The URI of the S3 bucket or any other type of data source.')),
  ]),
})

export type GetIntegrationRequest = v.InferOutput<typeof GetIntegrationRequestSchema>

export const MaxSize100Schema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxSize100 = v.InferOutput<typeof MaxSize100Schema>

export const GetMatchesRequestSchema = v.partial(v.object({}))

export type GetMatchesRequest = v.InferOutput<typeof GetMatchesRequestSchema>

export const GetProfileObjectTypeRequestSchema = v.partial(v.object({}))

export type GetProfileObjectTypeRequest = v.InferOutput<typeof GetProfileObjectTypeRequestSchema>

export const GetProfileObjectTypeTemplateRequestSchema = v.partial(v.object({}))

export type GetProfileObjectTypeTemplateRequest = v.InferOutput<
  typeof GetProfileObjectTypeTemplateRequestSchema
>

export const GetWorkflowRequestSchema = v.partial(v.object({}))

export type GetWorkflowRequest = v.InferOutput<typeof GetWorkflowRequestSchema>

export const GetWorkflowStepsRequestSchema = v.partial(v.object({}))

export type GetWorkflowStepsRequest = v.InferOutput<typeof GetWorkflowStepsRequestSchema>

export const ListAccountIntegrationsRequestSchema = v.object({
  Uri: v.intersect([
    String1To255Schema,
    v.pipe(v.any(), v.description('The URI of the S3 bucket or any other type of data source.')),
  ]),
})

export type ListAccountIntegrationsRequest = v.InferOutput<
  typeof ListAccountIntegrationsRequestSchema
>

export const ListDomainsRequestSchema = v.partial(v.object({}))

export type ListDomainsRequest = v.InferOutput<typeof ListDomainsRequestSchema>

export const ListIdentityResolutionJobsRequestSchema = v.partial(v.object({}))

export type ListIdentityResolutionJobsRequest = v.InferOutput<
  typeof ListIdentityResolutionJobsRequestSchema
>

export const ListIntegrationsRequestSchema = v.partial(v.object({}))

export type ListIntegrationsRequest = v.InferOutput<typeof ListIntegrationsRequestSchema>

export const ListProfileObjectTypeTemplatesRequestSchema = v.partial(v.object({}))

export type ListProfileObjectTypeTemplatesRequest = v.InferOutput<
  typeof ListProfileObjectTypeTemplatesRequestSchema
>

export const ListProfileObjectTypesRequestSchema = v.partial(v.object({}))

export type ListProfileObjectTypesRequest = v.InferOutput<
  typeof ListProfileObjectTypesRequestSchema
>

export const ObjectFilterSchema = v.pipe(
  v.object({
    KeyName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
        ),
      ),
    ]),
    Values: v.intersect([
      RequestValueListSchema,
      v.pipe(v.any(), v.description('A list of key values.')),
    ]),
  }),
  v.description(
    'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
  ),
)

export type ObjectFilter = v.InferOutput<typeof ObjectFilterSchema>

export const ListProfileObjectsRequestSchema = v.object({
  ObjectTypeName: v.intersect([
    TypeNameSchema,
    v.pipe(v.any(), v.description('The name of the profile object type.')),
  ]),
  ProfileId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('The unique identifier of a customer profile.')),
  ]),
  ObjectFilter: v.optional(
    v.intersect([
      ObjectFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Applies a filter to the response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
        ),
      ),
    ]),
  ),
})

export type ListProfileObjectsRequest = v.InferOutput<typeof ListProfileObjectsRequestSchema>

export const TagArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[a-z0-9]{1,10}:profile/),
  v.maxCodePoints(256),
)

export type TagArn = v.InferOutput<typeof TagArnSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListWorkflowsRequestSchema = v.partial(
  v.object({
    WorkflowType: v.intersect([
      WorkflowTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
      ),
    ]),
    Status: v.intersect([
      StatusSchema,
      v.pipe(v.any(), v.description('Status of workflow execution.')),
    ]),
    QueryStartDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Retrieve workflows started after timestamp.')),
    ]),
    QueryEndDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Retrieve workflows ended after timestamp.')),
    ]),
  }),
)

export type ListWorkflowsRequest = v.InferOutput<typeof ListWorkflowsRequestSchema>

export const ProfileIdToBeMergedListSchema = v.pipe(
  v.array(UuidSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type ProfileIdToBeMergedList = v.InferOutput<typeof ProfileIdToBeMergedListSchema>

export const MergeProfilesRequestSchema = v.object({
  MainProfileId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('The identifier of the profile to be taken.')),
  ]),
  ProfileIdsToBeMerged: v.intersect([
    ProfileIdToBeMergedListSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the profile to be merged into MainProfileId.'),
    ),
  ]),
  FieldSourceProfileIds: v.optional(
    v.intersect([
      FieldSourceProfileIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifiers of the fields in the profile that has the information you want to apply to the merge. For example, say you want to merge EmailAddress from Profile1 into MainProfile. This would be the identifier of the EmailAddress field in Profile1. ',
        ),
      ),
    ]),
  ),
})

export type MergeProfilesRequest = v.InferOutput<typeof MergeProfilesRequestSchema>

export const OperatorPropertiesKeysSchema = v.picklist([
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
])

export type OperatorPropertiesKeys = v.InferOutput<typeof OperatorPropertiesKeysSchema>

export const PutIntegrationRequestSchema = v.partial(
  v.object({
    Uri: v.intersect([
      String1To255Schema,
      v.pipe(v.any(), v.description('The URI of the S3 bucket or any other type of data source.')),
    ]),
    ObjectTypeName: v.intersect([
      TypeNameSchema,
      v.pipe(v.any(), v.description('The name of the profile object type.')),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
    FlowDefinition: v.intersect([
      FlowDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration that controls how Customer Profiles retrieves data from the source.',
        ),
      ),
    ]),
    ObjectTypeNames: v.intersect([
      ObjectTypeNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        ),
      ),
    ]),
  }),
)

export type PutIntegrationRequest = v.InferOutput<typeof PutIntegrationRequestSchema>

export const PutProfileObjectRequestSchema = v.object({
  ObjectTypeName: v.intersect([
    TypeNameSchema,
    v.pipe(v.any(), v.description('The name of the profile object type.')),
  ]),
  Object: v.intersect([
    StringifiedJsonSchema,
    v.pipe(v.any(), v.description('A string that is serialized from a JSON object.')),
  ]),
})

export type PutProfileObjectRequest = v.InferOutput<typeof PutProfileObjectRequestSchema>

export const PutProfileObjectTypeRequestSchema = v.object({
  Description: v.intersect([
    TextSchema,
    v.pipe(v.any(), v.description('Description of the profile object type.')),
  ]),
  TemplateId: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
        ),
      ),
    ]),
  ),
  ExpirationDays: v.optional(
    v.intersect([
      ExpirationDaysIntegerSchema,
      v.pipe(v.any(), v.description('The number of days until the data in the object expires.')),
    ]),
  ),
  EncryptionKey: v.optional(
    v.intersect([
      EncryptionKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        ),
      ),
    ]),
  ),
  AllowProfileCreation: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        ),
      ),
    ]),
  ),
  SourceLastUpdatedTimestampFormat: v.optional(
    v.intersect([
      String1To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
        ),
      ),
    ]),
  ),
  Fields: v.optional(
    v.intersect([
      FieldMapSchema,
      v.pipe(v.any(), v.description('A map of the name and ObjectType field.')),
    ]),
  ),
  Keys: v.optional(
    v.intersect([
      KeyMapSchema,
      v.pipe(
        v.any(),
        v.description('A list of unique keys that can be used to map data to the profile.'),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  ),
})

export type PutProfileObjectTypeRequest = v.InferOutput<typeof PutProfileObjectTypeRequestSchema>

export const AdditionalSearchKeysListSchema = v.pipe(
  v.array(AdditionalSearchKeySchema),
  v.minLength(1),
  v.maxLength(4),
)

export type AdditionalSearchKeysList = v.InferOutput<typeof AdditionalSearchKeysListSchema>

export const LogicalOperatorSchema = v.picklist(['AND', 'OR'])

export type LogicalOperator = v.InferOutput<typeof LogicalOperatorSchema>

export const SearchProfilesRequestSchema = v.object({
  KeyName: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
      ),
    ),
  ]),
  Values: v.intersect([
    RequestValueListSchema,
    v.pipe(v.any(), v.description('A list of key values.')),
  ]),
  AdditionalSearchKeys: v.optional(
    v.intersect([
      AdditionalSearchKeysListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
        ),
      ),
    ]),
  ),
  LogicalOperator: v.optional(
    v.intersect([
      LogicalOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
        ),
      ),
    ]),
  ),
})

export type SearchProfilesRequest = v.InferOutput<typeof SearchProfilesRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description('The tags used to organize, track, or control access for this resource.'),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAddressSchema = v.pipe(
  v.partial(
    v.object({
      Address1: v.intersect([
        String0To255Schema,
        v.pipe(v.any(), v.description('The first line of a customer address.')),
      ]),
      Address2: v.intersect([
        String0To255Schema,
        v.pipe(v.any(), v.description('The second line of a customer address.')),
      ]),
      Address3: v.intersect([
        String0To255Schema,
        v.pipe(v.any(), v.description('The third line of a customer address.')),
      ]),
      Address4: v.intersect([
        String0To255Schema,
        v.pipe(v.any(), v.description('The fourth line of a customer address.')),
      ]),
      City: v.intersect([
        String0To255Schema,
        v.pipe(v.any(), v.description('The city in which a customer lives.')),
      ]),
      County: v.intersect([
        String0To255Schema,
        v.pipe(v.any(), v.description('The county in which a customer lives.')),
      ]),
      State: v.intersect([
        String0To255Schema,
        v.pipe(v.any(), v.description('The state in which a customer lives.')),
      ]),
      Province: v.intersect([
        String0To255Schema,
        v.pipe(v.any(), v.description('The province in which a customer lives.')),
      ]),
      Country: v.intersect([
        String0To255Schema,
        v.pipe(v.any(), v.description('The country in which a customer lives.')),
      ]),
      PostalCode: v.intersect([
        String0To255Schema,
        v.pipe(v.any(), v.description('The postal code of a customer address.')),
      ]),
    }),
  ),
  v.description('Updates associated with the address properties of a customer profile.'),
)

export type UpdateAddress = v.InferOutput<typeof UpdateAddressSchema>

export const UpdateAttributesSchema = v.record(v.string(), String0To255Schema)

export type UpdateAttributes = v.InferOutput<typeof UpdateAttributesSchema>

export const UpdateDomainRequestSchema = v.partial(
  v.object({
    DefaultExpirationDays: v.intersect([
      ExpirationDaysIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The default number of days until the data within the domain expires.'),
      ),
    ]),
    DefaultEncryptionKey: v.intersect([
      EncryptionKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
        ),
      ),
    ]),
    DeadLetterQueueUrl: v.intersect([
      SqsQueueUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        ),
      ),
    ]),
    Matching: v.intersect([
      MatchingRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ]),
  }),
)

export type UpdateDomainRequest = v.InferOutput<typeof UpdateDomainRequestSchema>

export const String0To1000Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))

export type String0To1000 = v.InferOutput<typeof String0To1000Schema>

export const UpdateProfileRequestSchema = v.object({
  ProfileId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('The unique identifier of a customer profile.')),
  ]),
  AdditionalInformation: v.optional(
    v.intersect([
      String0To1000Schema,
      v.pipe(
        v.any(),
        v.description('Any additional information relevant to the customer’s profile.'),
      ),
    ]),
  ),
  AccountNumber: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(
        v.any(),
        v.description('A unique account number that you have given to the customer.'),
      ),
    ]),
  ),
  PartyType: v.optional(
    v.intersect([
      PartyTypeSchema,
      v.pipe(v.any(), v.description('The type of profile used to describe the customer.')),
    ]),
  ),
  BusinessName: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(v.any(), v.description('The name of the customer’s business.')),
    ]),
  ),
  FirstName: v.optional(
    v.intersect([String0To255Schema, v.pipe(v.any(), v.description('The customer’s first name.'))]),
  ),
  MiddleName: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(v.any(), v.description('The customer’s middle name.')),
    ]),
  ),
  LastName: v.optional(
    v.intersect([String0To255Schema, v.pipe(v.any(), v.description('The customer’s last name.'))]),
  ),
  BirthDate: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(v.any(), v.description('The customer’s birth date. ')),
    ]),
  ),
  Gender: v.optional(
    v.intersect([
      GenderSchema,
      v.pipe(v.any(), v.description('The gender with which the customer identifies. ')),
    ]),
  ),
  PhoneNumber: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        ),
      ),
    ]),
  ),
  MobilePhoneNumber: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(v.any(), v.description('The customer’s mobile phone number.')),
    ]),
  ),
  HomePhoneNumber: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(v.any(), v.description('The customer’s home phone number.')),
    ]),
  ),
  BusinessPhoneNumber: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(v.any(), v.description('The customer’s business phone number.')),
    ]),
  ),
  EmailAddress: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The customer’s email address, which has not been specified as a personal or business address. ',
        ),
      ),
    ]),
  ),
  PersonalEmailAddress: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(v.any(), v.description('The customer’s personal email address.')),
    ]),
  ),
  BusinessEmailAddress: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(v.any(), v.description('The customer’s business email address.')),
    ]),
  ),
  Address: v.optional(
    v.intersect([
      UpdateAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'A generic address associated with the customer that is not mailing, shipping, or billing.',
        ),
      ),
    ]),
  ),
  ShippingAddress: v.optional(
    v.intersect([
      UpdateAddressSchema,
      v.pipe(v.any(), v.description('The customer’s shipping address.')),
    ]),
  ),
  MailingAddress: v.optional(
    v.intersect([
      UpdateAddressSchema,
      v.pipe(v.any(), v.description('The customer’s mailing address.')),
    ]),
  ),
  BillingAddress: v.optional(
    v.intersect([
      UpdateAddressSchema,
      v.pipe(v.any(), v.description('The customer’s billing address.')),
    ]),
  ),
  Attributes: v.optional(
    v.intersect([
      UpdateAttributesSchema,
      v.pipe(v.any(), v.description('A key value pair of attributes of a customer profile.')),
    ]),
  ),
  PartyTypeString: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(
        v.any(),
        v.description(
          'An alternative to <code>PartyType</code> which accepts any string as input.',
        ),
      ),
    ]),
  ),
  GenderString: v.optional(
    v.intersect([
      String0To255Schema,
      v.pipe(
        v.any(),
        v.description('An alternative to <code>Gender</code> which accepts any string as input.'),
      ),
    ]),
  ),
})

export type UpdateProfileRequest = v.InferOutput<typeof UpdateProfileRequestSchema>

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

export const postDomainsDomainNameProfilesKeysHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    ProfileId: v.pipe(
      v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      v.description('The unique identifier of a customer profile.'),
    ),
    KeyName: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
      ),
    ),
    Values: v.pipe(v.array(String1To255Schema), v.description('A list of key values.')),
  }),
  response: AddProfileKeyResponseSchema,
})

export const getDomainsDomainNameHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  response: GetDomainResponseSchema,
})

export const putDomainsDomainNameHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.partial(
    v.object({
      DefaultExpirationDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1098)),
        v.description('The default number of days until the data within the domain expires.'),
      ),
      DefaultEncryptionKey: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
        ),
      ),
      DeadLetterQueueUrl: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        ),
      ),
      Matching: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              OptionalBooleanSchema,
              v.pipe(
                v.any(),
                v.description('The flag that enables the matching process of duplicate profiles.'),
              ),
            ]),
            JobSchedule: v.intersect([
              JobScheduleSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The day and time when do you want to start the Identity Resolution Job every week.',
                ),
              ),
            ]),
            AutoMerging: v.intersect([
              AutoMergingSchema,
              v.pipe(
                v.any(),
                v.description('Configuration information about the auto-merging process.'),
              ),
            ]),
            ExportingConfig: v.intersect([
              ExportingConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The flag that enables the matching process of duplicate profiles.'),
      ),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    }),
  ),
  response: UpdateDomainResponseSchema,
})

export const postDomainsDomainNameHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    DefaultExpirationDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1098)),
      v.description('The default number of days until the data within the domain expires.'),
    ),
    DefaultEncryptionKey: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        ),
      ),
    ),
    DeadLetterQueueUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        ),
      ),
    ),
    Matching: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              OptionalBooleanSchema,
              v.pipe(
                v.any(),
                v.description('The flag that enables the matching process of duplicate profiles.'),
              ),
            ]),
            JobSchedule: v.intersect([
              JobScheduleSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The day and time when do you want to start the Identity Resolution Job every week.',
                ),
              ),
            ]),
            AutoMerging: v.intersect([
              AutoMergingSchema,
              v.pipe(
                v.any(),
                v.description('Configuration information about the auto-merging process.'),
              ),
            ]),
            ExportingConfig: v.intersect([
              ExportingConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The flag that enables the matching process of duplicate profiles.'),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ),
  }),
  response: CreateDomainResponseSchema,
})

export const deleteDomainsDomainNameHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  response: DeleteDomainResponseSchema,
})

export const postDomainsDomainNameWorkflowsIntegrationsHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    WorkflowType: v.pipe(
      v.literal('APPFLOW_INTEGRATION'),
      v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
    ),
    IntegrationConfig: v.pipe(
      v.partial(
        v.object({
          AppflowIntegration: v.intersect([
            AppflowIntegrationSchema,
            v.pipe(
              v.any(),
              v.description(
                'Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.',
              ),
            ),
          ]),
        }),
      ),
      v.description('Configuration data for integration workflow.'),
    ),
    ObjectTypeName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The name of the profile object type.'),
    ),
    RoleArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:aws:iam:.*:[0-9]+:.*/), v.maxCodePoints(512)),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ),
  }),
  response: CreateIntegrationWorkflowResponseSchema,
})

export const putDomainsDomainNameProfilesHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    ProfileId: v.pipe(
      v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      v.description('The unique identifier of a customer profile.'),
    ),
    AdditionalInformation: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
        v.description('Any additional information relevant to the customer’s profile.'),
      ),
    ),
    AccountNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('A unique account number that you have given to the customer.'),
      ),
    ),
    PartyType: v.optional(
      v.pipe(
        v.picklist(['INDIVIDUAL', 'BUSINESS', 'OTHER']),
        v.description('The type of profile used to describe the customer.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    BusinessName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The name of the customer’s business.'),
      ),
    ),
    FirstName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The customer’s first name.'),
      ),
    ),
    MiddleName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The customer’s middle name.'),
      ),
    ),
    LastName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The customer’s last name.'),
      ),
    ),
    BirthDate: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The customer’s birth date. '),
      ),
    ),
    Gender: v.optional(
      v.pipe(
        v.picklist(['MALE', 'FEMALE', 'UNSPECIFIED']),
        v.description('The gender with which the customer identifies. '),
        v.metadata({ deprecated: true }),
      ),
    ),
    PhoneNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        ),
      ),
    ),
    MobilePhoneNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The customer’s mobile phone number.'),
      ),
    ),
    HomePhoneNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The customer’s home phone number.'),
      ),
    ),
    BusinessPhoneNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The customer’s business phone number.'),
      ),
    ),
    EmailAddress: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          'The customer’s email address, which has not been specified as a personal or business address. ',
        ),
      ),
    ),
    PersonalEmailAddress: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The customer’s personal email address.'),
      ),
    ),
    BusinessEmailAddress: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('The customer’s business email address.'),
      ),
    ),
    Address: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Address1: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The first line of a customer address.')),
            ]),
            Address2: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The second line of a customer address.')),
            ]),
            Address3: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The third line of a customer address.')),
            ]),
            Address4: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The fourth line of a customer address.')),
            ]),
            City: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The city in which a customer lives.')),
            ]),
            County: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The county in which a customer lives.')),
            ]),
            State: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The state in which a customer lives.')),
            ]),
            Province: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The province in which a customer lives.')),
            ]),
            Country: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The country in which a customer lives.')),
            ]),
            PostalCode: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The postal code of a customer address.')),
            ]),
          }),
        ),
        v.description('Updates associated with the address properties of a customer profile.'),
      ),
    ),
    ShippingAddress: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Address1: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The first line of a customer address.')),
            ]),
            Address2: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The second line of a customer address.')),
            ]),
            Address3: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The third line of a customer address.')),
            ]),
            Address4: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The fourth line of a customer address.')),
            ]),
            City: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The city in which a customer lives.')),
            ]),
            County: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The county in which a customer lives.')),
            ]),
            State: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The state in which a customer lives.')),
            ]),
            Province: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The province in which a customer lives.')),
            ]),
            Country: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The country in which a customer lives.')),
            ]),
            PostalCode: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The postal code of a customer address.')),
            ]),
          }),
        ),
        v.description('Updates associated with the address properties of a customer profile.'),
      ),
    ),
    MailingAddress: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Address1: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The first line of a customer address.')),
            ]),
            Address2: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The second line of a customer address.')),
            ]),
            Address3: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The third line of a customer address.')),
            ]),
            Address4: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The fourth line of a customer address.')),
            ]),
            City: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The city in which a customer lives.')),
            ]),
            County: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The county in which a customer lives.')),
            ]),
            State: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The state in which a customer lives.')),
            ]),
            Province: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The province in which a customer lives.')),
            ]),
            Country: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The country in which a customer lives.')),
            ]),
            PostalCode: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The postal code of a customer address.')),
            ]),
          }),
        ),
        v.description('Updates associated with the address properties of a customer profile.'),
      ),
    ),
    BillingAddress: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Address1: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The first line of a customer address.')),
            ]),
            Address2: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The second line of a customer address.')),
            ]),
            Address3: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The third line of a customer address.')),
            ]),
            Address4: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The fourth line of a customer address.')),
            ]),
            City: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The city in which a customer lives.')),
            ]),
            County: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The county in which a customer lives.')),
            ]),
            State: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The state in which a customer lives.')),
            ]),
            Province: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The province in which a customer lives.')),
            ]),
            Country: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The country in which a customer lives.')),
            ]),
            PostalCode: v.intersect([
              String0To255Schema,
              v.pipe(v.any(), v.description('The postal code of a customer address.')),
            ]),
          }),
        ),
        v.description('Updates associated with the address properties of a customer profile.'),
      ),
    ),
    Attributes: v.optional(
      v.pipe(
        v.record(v.string(), String0To255Schema),
        v.description('A key value pair of attributes of a customer profile.'),
      ),
    ),
    PartyTypeString: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          'An alternative to <code>PartyType</code> which accepts any string as input.',
        ),
      ),
    ),
    GenderString: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('An alternative to <code>Gender</code> which accepts any string as input.'),
      ),
    ),
  }),
  response: UpdateProfileResponseSchema,
})

export const postDomainsDomainNameProfilesHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.partial(
    v.object({
      AccountNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('A unique account number that you have given to the customer.'),
      ),
      AdditionalInformation: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
        v.description('Any additional information relevant to the customer’s profile.'),
      ),
      PartyType: v.pipe(
        v.picklist(['INDIVIDUAL', 'BUSINESS', 'OTHER']),
        v.description('The type of profile used to describe the customer.'),
        v.metadata({ deprecated: true }),
      ),
      BusinessName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the customer’s business.'),
      ),
      FirstName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The customer’s first name.'),
      ),
      MiddleName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The customer’s middle name.'),
      ),
      LastName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The customer’s last name.'),
      ),
      BirthDate: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The customer’s birth date. '),
      ),
      Gender: v.pipe(
        v.picklist(['MALE', 'FEMALE', 'UNSPECIFIED']),
        v.description('The gender with which the customer identifies. '),
        v.metadata({ deprecated: true }),
      ),
      PhoneNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        ),
      ),
      MobilePhoneNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The customer’s mobile phone number.'),
      ),
      HomePhoneNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The customer’s home phone number.'),
      ),
      BusinessPhoneNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The customer’s business phone number.'),
      ),
      EmailAddress: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The customer’s email address, which has not been specified as a personal or business address. ',
        ),
      ),
      PersonalEmailAddress: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The customer’s personal email address.'),
      ),
      BusinessEmailAddress: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The customer’s business email address.'),
      ),
      Address: v.pipe(
        v.partial(
          v.object({
            Address1: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The first line of a customer address.')),
            ]),
            Address2: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The second line of a customer address.')),
            ]),
            Address3: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The third line of a customer address.')),
            ]),
            Address4: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The fourth line of a customer address.')),
            ]),
            City: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The city in which a customer lives.')),
            ]),
            County: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The county in which a customer lives.')),
            ]),
            State: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The state in which a customer lives.')),
            ]),
            Province: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The province in which a customer lives.')),
            ]),
            Country: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The country in which a customer lives.')),
            ]),
            PostalCode: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The postal code of a customer address.')),
            ]),
          }),
        ),
        v.description(
          'A generic address associated with the customer that is not mailing, shipping, or billing.',
        ),
      ),
      ShippingAddress: v.pipe(
        v.partial(
          v.object({
            Address1: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The first line of a customer address.')),
            ]),
            Address2: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The second line of a customer address.')),
            ]),
            Address3: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The third line of a customer address.')),
            ]),
            Address4: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The fourth line of a customer address.')),
            ]),
            City: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The city in which a customer lives.')),
            ]),
            County: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The county in which a customer lives.')),
            ]),
            State: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The state in which a customer lives.')),
            ]),
            Province: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The province in which a customer lives.')),
            ]),
            Country: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The country in which a customer lives.')),
            ]),
            PostalCode: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The postal code of a customer address.')),
            ]),
          }),
        ),
        v.description(
          'A generic address associated with the customer that is not mailing, shipping, or billing.',
        ),
      ),
      MailingAddress: v.pipe(
        v.partial(
          v.object({
            Address1: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The first line of a customer address.')),
            ]),
            Address2: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The second line of a customer address.')),
            ]),
            Address3: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The third line of a customer address.')),
            ]),
            Address4: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The fourth line of a customer address.')),
            ]),
            City: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The city in which a customer lives.')),
            ]),
            County: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The county in which a customer lives.')),
            ]),
            State: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The state in which a customer lives.')),
            ]),
            Province: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The province in which a customer lives.')),
            ]),
            Country: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The country in which a customer lives.')),
            ]),
            PostalCode: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The postal code of a customer address.')),
            ]),
          }),
        ),
        v.description(
          'A generic address associated with the customer that is not mailing, shipping, or billing.',
        ),
      ),
      BillingAddress: v.pipe(
        v.partial(
          v.object({
            Address1: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The first line of a customer address.')),
            ]),
            Address2: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The second line of a customer address.')),
            ]),
            Address3: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The third line of a customer address.')),
            ]),
            Address4: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The fourth line of a customer address.')),
            ]),
            City: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The city in which a customer lives.')),
            ]),
            County: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The county in which a customer lives.')),
            ]),
            State: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The state in which a customer lives.')),
            ]),
            Province: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The province in which a customer lives.')),
            ]),
            Country: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The country in which a customer lives.')),
            ]),
            PostalCode: v.intersect([
              String1To255Schema,
              v.pipe(v.any(), v.description('The postal code of a customer address.')),
            ]),
          }),
        ),
        v.description(
          'A generic address associated with the customer that is not mailing, shipping, or billing.',
        ),
      ),
      Attributes: v.pipe(
        v.record(v.string(), String1To255Schema),
        v.description('A key value pair of attributes of a customer profile.'),
      ),
      PartyTypeString: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'An alternative to <code>PartyType</code> which accepts any string as input.',
        ),
      ),
      GenderString: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('An alternative to <code>Gender</code> which accepts any string as input.'),
      ),
    }),
  ),
  response: CreateProfileResponseSchema,
})

export const postDomainsDomainNameIntegrationsDeleteHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    Uri: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The URI of the S3 bucket or any other type of data source.'),
    ),
  }),
  response: DeleteIntegrationResponseSchema,
})

export const postDomainsDomainNameProfilesDeleteHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    ProfileId: v.pipe(
      v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      v.description('The unique identifier of a customer profile.'),
    ),
  }),
  response: DeleteProfileResponseSchema,
})

export const postDomainsDomainNameProfilesKeysDeleteHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    ProfileId: v.pipe(
      v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      v.description('The unique identifier of a customer profile.'),
    ),
    KeyName: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('A searchable identifier of a customer profile.'),
    ),
    Values: v.pipe(v.array(String1To255Schema), v.description('A list of key values.')),
  }),
  response: DeleteProfileKeyResponseSchema,
})

export const postDomainsDomainNameProfilesObjectsDeleteHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    ProfileId: v.pipe(
      v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      v.description('The unique identifier of a customer profile.'),
    ),
    ProfileObjectUniqueKey: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The unique identifier of the profile object generated by the service.'),
    ),
    ObjectTypeName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The name of the profile object type.'),
    ),
  }),
  response: DeleteProfileObjectResponseSchema,
})

export const getDomainsDomainNameObjectTypesObjectTypeNameHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    ObjectTypeName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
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
  response: GetProfileObjectTypeResponseSchema,
})

export const putDomainsDomainNameObjectTypesObjectTypeNameHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    ObjectTypeName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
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
  json: v.object({
    Description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      v.description('Description of the profile object type.'),
    ),
    TemplateId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
        ),
      ),
    ),
    ExpirationDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1098)),
        v.description('The number of days until the data in the object expires.'),
      ),
    ),
    EncryptionKey: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        ),
      ),
    ),
    AllowProfileCreation: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        ),
      ),
    ),
    SourceLastUpdatedTimestampFormat: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
        ),
      ),
    ),
    Fields: v.optional(
      v.pipe(
        v.record(v.string(), ObjectTypeFieldSchema),
        v.description('A map of the name and ObjectType field.'),
      ),
    ),
    Keys: v.optional(
      v.pipe(
        v.record(v.string(), ObjectTypeKeyListSchema),
        v.description('A list of unique keys that can be used to map data to the profile.'),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
    ),
  }),
  response: PutProfileObjectTypeResponseSchema,
})

export const deleteDomainsDomainNameObjectTypesObjectTypeNameHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    ObjectTypeName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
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
  response: DeleteProfileObjectTypeResponseSchema,
})

export const getDomainsDomainNameWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    WorkflowId: v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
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
  response: GetWorkflowResponseSchema,
})

export const deleteDomainsDomainNameWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    WorkflowId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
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
  response: DeleteWorkflowResponseSchema,
})

export const postDomainsDomainNameIdentityResolutionJobsAutoMergingPreviewHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    Consolidation: v.pipe(
      v.partial(
        v.object({
          MatchingAttributesList: v.intersect([
            MatchingAttributesListSchema,
            v.pipe(v.any(), v.description('A list of matching criteria.')),
          ]),
        }),
      ),
      v.description('The matching criteria to be used during the auto-merging process. '),
    ),
    ConflictResolution: v.pipe(
      v.partial(
        v.object({
          ConflictResolvingModel: v.intersect([
            ConflictResolvingModelSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
              ),
            ),
          ]),
          SourceName: v.intersect([
            String1To255Schema,
            v.pipe(
              v.any(),
              v.description(
                'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'How the auto-merging process should resolve conflicts between different profiles.',
      ),
    ),
    MinAllowedConfidenceScoreForMerging: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
        v.description(
          'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
        ),
      ),
    ),
  }),
  response: GetAutoMergingPreviewResponseSchema,
})

export const getDomainsDomainNameIdentityResolutionJobsJobIdHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    JobId: v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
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
  response: GetIdentityResolutionJobResponseSchema,
})

export const getDomainsDomainNameIntegrationsHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      'include-hidden': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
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
  response: ListIntegrationsResponseSchema,
})

export const putDomainsDomainNameIntegrationsHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.partial(
    v.object({
      Uri: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The URI of the S3 bucket or any other type of data source.'),
      ),
      ObjectTypeName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The name of the profile object type.'),
      ),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The tags used to organize, track, or control access for this resource.'),
      ),
      FlowDefinition: v.pipe(
        v.partial(
          v.object({
            Description: v.intersect([
              FlowDescriptionSchema,
              v.pipe(v.any(), v.description('A description of the flow you want to create.')),
            ]),
            FlowName: v.intersect([
              FlowNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
                ),
              ),
            ]),
            KmsArn: v.intersect([
              KmsArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
                ),
              ),
            ]),
            SourceFlowConfig: v.intersect([
              SourceFlowConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The configuration that controls how Customer Profiles retrieves data from the source.',
                ),
              ),
            ]),
            Tasks: v.intersect([
              TasksSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
                ),
              ),
            ]),
            TriggerConfig: v.intersect([
              TriggerConfigSchema,
              v.pipe(
                v.any(),
                v.description('The trigger settings that determine how and when the flow runs.'),
              ),
            ]),
          }),
        ),
        v.description(
          'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
        ),
      ),
      ObjectTypeNames: v.pipe(
        v.record(v.string(), TypeNameSchema),
        v.description(
          'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        ),
      ),
    }),
  ),
  response: PutIntegrationResponseSchema,
})

export const postDomainsDomainNameIntegrationsHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    Uri: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The URI of the S3 bucket or any other type of data source.'),
    ),
  }),
  response: GetIntegrationResponseSchema,
})

export const getDomainsDomainNameMatchesHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: GetMatchesResponseSchema,
})

export const getDomainsDomainNameWorkflowsWorkflowIdStepsHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    WorkflowId: v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
  }),
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: GetWorkflowStepsResponseSchema,
})

export const getDomainsHandler = defineHandler({
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: ListDomainsResponseSchema,
})

export const getDomainsDomainNameIdentityResolutionJobsHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: ListIdentityResolutionJobsResponseSchema,
})

export const getDomainsDomainNameObjectTypesHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: ListProfileObjectTypesResponseSchema,
})

export const putDomainsDomainNameProfilesObjectsHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    ObjectTypeName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The name of the profile object type.'),
    ),
    Object: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256000)),
      v.description('A string that is serialized from a JSON object.'),
    ),
  }),
  response: PutProfileObjectResponseSchema,
})

export const postDomainsDomainNameProfilesObjectsHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  json: v.object({
    ObjectTypeName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The name of the profile object type.'),
    ),
    ProfileId: v.pipe(
      v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      v.description('The unique identifier of a customer profile.'),
    ),
    ObjectFilter: v.optional(
      v.pipe(
        v.partial(
          v.object({
            KeyName: v.intersect([
              NameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
                ),
              ),
            ]),
            Values: v.intersect([
              RequestValueListSchema,
              v.pipe(v.any(), v.description('A list of key values.')),
            ]),
          }),
        ),
        v.description(
          'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
        ),
      ),
    ),
  }),
  response: ListProfileObjectsResponseSchema,
})

export const postDomainsDomainNameWorkflowsHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  json: v.partial(
    v.object({
      WorkflowType: v.pipe(
        v.literal('APPFLOW_INTEGRATION'),
        v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
      ),
      Status: v.pipe(
        v.picklist([
          'NOT_STARTED',
          'IN_PROGRESS',
          'COMPLETE',
          'FAILED',
          'SPLIT',
          'RETRY',
          'CANCELLED',
        ]),
        v.description('Status of workflow execution.'),
      ),
      QueryStartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Retrieve workflows started after timestamp.'),
      ),
      QueryEndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Retrieve workflows ended after timestamp.'),
      ),
    }),
  ),
  response: ListWorkflowsResponseSchema,
})

export const postDomainsDomainNameProfilesObjectsMergeHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  json: v.object({
    MainProfileId: v.pipe(
      v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      v.description('The identifier of the profile to be taken.'),
    ),
    ProfileIdsToBeMerged: v.pipe(
      v.pipe(v.array(UuidSchema), v.minLength(1), v.maxLength(20)),
      v.description('The identifier of the profile to be merged into MainProfileId.'),
    ),
    FieldSourceProfileIds: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AccountNumber: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the account number field to be merged. '),
              ),
            ]),
            AdditionalInformation: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A unique identifier for the additional information field to be merged.',
                ),
              ),
            ]),
            PartyType: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the party type field to be merged.'),
              ),
            ]),
            BusinessName: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the business name field to be merged.'),
              ),
            ]),
            FirstName: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the first name field to be merged.'),
              ),
            ]),
            MiddleName: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the middle name field to be merged.'),
              ),
            ]),
            LastName: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the last name field to be merged.'),
              ),
            ]),
            BirthDate: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the birthdate field to be merged.'),
              ),
            ]),
            Gender: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the gender field to be merged.'),
              ),
            ]),
            PhoneNumber: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the phone number field to be merged.'),
              ),
            ]),
            MobilePhoneNumber: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A unique identifier for the mobile phone number field to be merged.',
                ),
              ),
            ]),
            HomePhoneNumber: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the home phone number field to be merged.'),
              ),
            ]),
            BusinessPhoneNumber: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A unique identifier for the business phone number field to be merged.',
                ),
              ),
            ]),
            EmailAddress: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the email address field to be merged.'),
              ),
            ]),
            PersonalEmailAddress: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A unique identifier for the personal email address field to be merged.',
                ),
              ),
            ]),
            BusinessEmailAddress: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the party type field to be merged.'),
              ),
            ]),
            Address: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the party type field to be merged.'),
              ),
            ]),
            ShippingAddress: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the shipping address field to be merged.'),
              ),
            ]),
            MailingAddress: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the mailing address field to be merged.'),
              ),
            ]),
            BillingAddress: v.intersect([
              UuidSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the billing type field to be merged.'),
              ),
            ]),
            Attributes: v.intersect([
              AttributeSourceIdMapSchema,
              v.pipe(
                v.any(),
                v.description('A unique identifier for the attributes field to be merged.'),
              ),
            ]),
          }),
        ),
        v.description('A duplicate customer profile that is to be merged into a main profile. '),
      ),
    ),
  }),
  response: MergeProfilesResponseSchema,
})

export const postDomainsDomainNameProfilesSearchHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
  }),
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  json: v.object({
    KeyName: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
      ),
    ),
    Values: v.pipe(v.array(String1To255Schema), v.description('A list of key values.')),
    AdditionalSearchKeys: v.optional(
      v.pipe(
        v.pipe(v.array(AdditionalSearchKeySchema), v.minLength(1), v.maxLength(4)),
        v.description(
          'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
        ),
      ),
    ),
    LogicalOperator: v.optional(
      v.pipe(
        v.picklist(['AND', 'OR']),
        v.description(
          '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
        ),
      ),
    ),
  }),
  response: SearchProfilesResponseSchema,
})

export const getTemplatesTemplateIdHandler = defineHandler({
  param: v.object({
    TemplateId: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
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
  response: GetProfileObjectTypeTemplateResponseSchema,
})

export const getTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: ListProfileObjectTypeTemplatesResponseSchema,
})

export const postIntegrationsHandler = defineHandler({
  query: v.partial(
    v.object({
      'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      'include-hidden': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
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
  json: v.object({
    Uri: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The URI of the S3 bucket or any other type of data source.'),
    ),
  }),
  response: ListAccountIntegrationsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/^arn:[a-z0-9]{1,10}:profile/), v.maxCodePoints(256)),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/^arn:[a-z0-9]{1,10}:profile/), v.maxCodePoints(256)),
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
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('The tags used to organize, track, or control access for this resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(v.string(), v.regex(/^arn:[a-z0-9]{1,10}:profile/), v.maxCodePoints(256)),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(50),
    ),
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
  response: UntagResourceResponseSchema,
})
