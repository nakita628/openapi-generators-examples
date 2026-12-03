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

export const NameSchema = Type.String({
  ref: 'name',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 64,
})

export type Name = Static<typeof NameSchema>

export const String1To255Schema = Type.String({ ref: 'string1To255', minLength: 1, maxLength: 255 })

export type String1To255 = Static<typeof String1To255Schema>

export const RequestValueListSchema = Type.Array(String1To255Schema, { ref: 'requestValueList' })

export type RequestValueList = Static<typeof RequestValueListSchema>

export const AddProfileKeyResponseSchema = Type.Object(
  {
    KeyName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'A searchable identifier of a customer profile.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([RequestValueListSchema, Type.Any({ description: 'A list of key values.' })]),
    ),
  },
  { ref: 'AddProfileKeyResponse' },
)

export type AddProfileKeyResponse = Static<typeof AddProfileKeyResponseSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ExpirationDaysIntegerSchema = Type.Integer({
  ref: 'expirationDaysInteger',
  minimum: 1,
  maximum: 1098,
})

export type ExpirationDaysInteger = Static<typeof ExpirationDaysIntegerSchema>

export const EncryptionKeySchema = Type.String({
  ref: 'encryptionKey',
  minLength: 0,
  maxLength: 255,
})

export type EncryptionKey = Static<typeof EncryptionKeySchema>

export const SqsQueueUrlSchema = Type.String({ ref: 'sqsQueueUrl', minLength: 0, maxLength: 255 })

export type SqsQueueUrl = Static<typeof SqsQueueUrlSchema>

export const OptionalBooleanSchema = Type.Boolean({ ref: 'optionalBoolean' })

export type OptionalBoolean = Static<typeof OptionalBooleanSchema>

export const JobScheduleDayOfTheWeekSchema = Type.Union(
  [
    Type.Literal('SUNDAY'),
    Type.Literal('MONDAY'),
    Type.Literal('TUESDAY'),
    Type.Literal('WEDNESDAY'),
    Type.Literal('THURSDAY'),
    Type.Literal('FRIDAY'),
    Type.Literal('SATURDAY'),
  ],
  { ref: 'JobScheduleDayOfTheWeek' },
)

export type JobScheduleDayOfTheWeek = Static<typeof JobScheduleDayOfTheWeekSchema>

export const JobScheduleTimeSchema = Type.String({
  ref: 'JobScheduleTime',
  pattern: '^([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$',
  minLength: 3,
  maxLength: 5,
})

export type JobScheduleTime = Static<typeof JobScheduleTimeSchema>

export const JobScheduleSchema = Type.Object(
  {
    DayOfTheWeek: Type.Intersect([
      JobScheduleDayOfTheWeekSchema,
      Type.Any({ description: 'The day when the Identity Resolution Job should run every week.' }),
    ]),
    Time: Type.Intersect([
      JobScheduleTimeSchema,
      Type.Any({ description: 'The time when the Identity Resolution Job should run every week.' }),
    ]),
  },
  {
    ref: 'JobSchedule',
    description:
      'The day and time when do you want to start the Identity Resolution Job every week.',
  },
)

export type JobSchedule = Static<typeof JobScheduleSchema>

export const MatchingAttributesSchema = Type.Array(String1To255Schema, {
  ref: 'MatchingAttributes',
  minItems: 1,
  maxItems: 20,
})

export type MatchingAttributes = Static<typeof MatchingAttributesSchema>

export const MatchingAttributesListSchema = Type.Array(MatchingAttributesSchema, {
  ref: 'MatchingAttributesList',
  minItems: 1,
  maxItems: 10,
})

export type MatchingAttributesList = Static<typeof MatchingAttributesListSchema>

export const ConsolidationSchema = Type.Object(
  {
    MatchingAttributesList: Type.Intersect([
      MatchingAttributesListSchema,
      Type.Any({ description: 'A list of matching criteria.' }),
    ]),
  },
  {
    ref: 'Consolidation',
    description: 'The matching criteria to be used during the auto-merging process. ',
  },
)

export type Consolidation = Static<typeof ConsolidationSchema>

export const ConflictResolvingModelSchema = Type.Union(
  [Type.Literal('RECENCY'), Type.Literal('SOURCE')],
  { ref: 'ConflictResolvingModel' },
)

export type ConflictResolvingModel = Static<typeof ConflictResolvingModelSchema>

export const ConflictResolutionSchema = Type.Object(
  {
    ConflictResolvingModel: Type.Intersect([
      ConflictResolvingModelSchema,
      Type.Any({
        description:
          '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
      }),
    ]),
    SourceName: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConflictResolution',
    description:
      'How the auto-merging process should resolve conflicts between different profiles.',
  },
)

export type ConflictResolution = Static<typeof ConflictResolutionSchema>

export const Double0To1Schema = Type.Number({ ref: 'Double0To1', minimum: 0, maximum: 1 })

export type Double0To1 = Static<typeof Double0To1Schema>

export const AutoMergingSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      OptionalBooleanSchema,
      Type.Any({ description: 'The flag that enables the auto-merging of duplicate profiles.' }),
    ]),
    Consolidation: Type.Optional(
      Type.Intersect([
        ConsolidationSchema,
        Type.Any({
          description:
            'A list of matching attributes that represent matching criteria. If two profiles meet at least one of the requirements in the matching attributes list, they will be merged.',
        }),
      ]),
    ),
    ConflictResolution: Type.Optional(
      Type.Intersect([
        ConflictResolutionSchema,
        Type.Any({
          description:
            'How the auto-merging process should resolve conflicts between different profiles. For example, if Profile A and Profile B have the same <code>FirstName</code> and <code>LastName</code> (and that is the matching criteria), which <code>EmailAddress</code> should be used? ',
        }),
      ]),
    ),
    MinAllowedConfidenceScoreForMerging: Type.Optional(
      Type.Intersect([
        Double0To1Schema,
        Type.Any({
          description:
            'A number between 0 and 1 that represents the minimum confidence score required for profiles within a matching group to be merged during the auto-merge process. A higher score means higher similarity required to merge profiles. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoMerging',
    description: 'Configuration settings for how to perform the auto-merging of profiles.',
  },
)

export type AutoMerging = Static<typeof AutoMergingSchema>

export const S3BucketNameSchema = Type.String({
  ref: 's3BucketName',
  pattern: '^[a-z0-9.-]+$',
  minLength: 3,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3KeyNameCustomerOutputConfigSchema = Type.String({
  ref: 's3KeyNameCustomerOutputConfig',
  pattern: '.*',
  minLength: 1,
  maxLength: 800,
})

export type S3KeyNameCustomerOutputConfig = Static<typeof S3KeyNameCustomerOutputConfigSchema>

export const S3ExportingConfigSchema = Type.Object(
  {
    S3BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({
        description: 'The name of the S3 bucket where Identity Resolution Jobs write result files.',
      }),
    ]),
    S3KeyName: Type.Optional(
      Type.Intersect([
        S3KeyNameCustomerOutputConfigSchema,
        Type.Any({
          description:
            'The S3 key name of the location where Identity Resolution Jobs write result files.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3ExportingConfig',
    description:
      'Configuration information about the S3 bucket where Identity Resolution Jobs write result files.',
  },
)

export type S3ExportingConfig = Static<typeof S3ExportingConfigSchema>

export const ExportingConfigSchema = Type.Object(
  {
    S3Exporting: Type.Optional(
      Type.Intersect([
        S3ExportingConfigSchema,
        Type.Any({
          description: 'The S3 location where Identity Resolution Jobs write result files.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportingConfig',
    description:
      '<p>Configuration information about the S3 bucket where Identity Resolution Jobs writes result files. </p> <note> <p>You need to give Customer Profiles service principal write permission to your S3 bucket. Otherwise, you\'ll get an exception in the API response. For an example policy, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/cross-service-confused-deputy-prevention.html#customer-profiles-cross-service">Amazon Connect Customer Profiles cross-service confused deputy prevention</a>. </p> </note>',
  },
)

export type ExportingConfig = Static<typeof ExportingConfigSchema>

export const MatchingResponseSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        OptionalBooleanSchema,
        Type.Any({
          description: 'The flag that enables the matching process of duplicate profiles.',
        }),
      ]),
    ),
    JobSchedule: Type.Optional(
      Type.Intersect([
        JobScheduleSchema,
        Type.Any({
          description:
            'The day and time when do you want to start the Identity Resolution Job every week.',
        }),
      ]),
    ),
    AutoMerging: Type.Optional(
      Type.Intersect([
        AutoMergingSchema,
        Type.Any({ description: 'Configuration information about the auto-merging process.' }),
      ]),
    ),
    ExportingConfig: Type.Optional(
      Type.Intersect([
        ExportingConfigSchema,
        Type.Any({
          description:
            'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'MatchingResponse',
    description: 'The flag that enables the matching process of duplicate profiles.',
  },
)

export type MatchingResponse = Static<typeof MatchingResponseSchema>

export const TimestampSchema = Type.String({ ref: 'timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const CreateDomainResponseSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name of the domain.' }),
    ]),
    DefaultExpirationDays: Type.Intersect([
      ExpirationDaysIntegerSchema,
      Type.Any({
        description: 'The default number of days until the data within the domain expires.',
      }),
    ]),
    DefaultEncryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        }),
      ]),
    ),
    DeadLetterQueueUrl: Type.Optional(
      Type.Intersect([
        SqsQueueUrlSchema,
        Type.Any({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
        }),
      ]),
    ),
    Matching: Type.Optional(
      Type.Intersect([
        MatchingResponseSchema,
        Type.Any({
          description:
            '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        }),
      ]),
    ),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was created.' }),
    ]),
    LastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was most recently edited.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDomainResponse' },
)

export type CreateDomainResponse = Static<typeof CreateDomainResponseSchema>

export const UuidSchema = Type.String({ ref: 'uuid', pattern: '[a-f0-9]{32}' })

export type Uuid = Static<typeof UuidSchema>

export const CreateIntegrationWorkflowResponseSchema = Type.Object(
  {
    WorkflowId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'Unique identifier for the workflow.' }),
    ]),
    Message: Type.Intersect([
      String1To255Schema,
      Type.Any({ description: 'A message indicating create request was received.' }),
    ]),
  },
  { ref: 'CreateIntegrationWorkflowResponse' },
)

export type CreateIntegrationWorkflowResponse = Static<
  typeof CreateIntegrationWorkflowResponseSchema
>

export const FlowDescriptionSchema = Type.String({
  ref: 'FlowDescription',
  pattern: '[\\w!@#\\-.?,\\s]*',
  maxLength: 2048,
})

export type FlowDescription = Static<typeof FlowDescriptionSchema>

export const FlowNameSchema = Type.String({
  ref: 'FlowName',
  pattern: '[a-zA-Z0-9][\\w!@#.-]+',
  maxLength: 256,
})

export type FlowName = Static<typeof FlowNameSchema>

export const KmsArnSchema = Type.String({
  ref: 'KmsArn',
  pattern: 'arn:aws:kms:.*:[0-9]+:.*',
  minLength: 20,
  maxLength: 2048,
})

export type KmsArn = Static<typeof KmsArnSchema>

export const ConnectorProfileNameSchema = Type.String({
  ref: 'ConnectorProfileName',
  pattern: '[\\w/!@#+=.-]+',
  maxLength: 256,
})

export type ConnectorProfileName = Static<typeof ConnectorProfileNameSchema>

export const SourceConnectorTypeSchema = Type.Union(
  [
    Type.Literal('Salesforce'),
    Type.Literal('Marketo'),
    Type.Literal('Zendesk'),
    Type.Literal('Servicenow'),
    Type.Literal('S3'),
  ],
  { ref: 'SourceConnectorType' },
)

export type SourceConnectorType = Static<typeof SourceConnectorTypeSchema>

export const DatetimeTypeFieldNameSchema = Type.String({
  ref: 'DatetimeTypeFieldName',
  pattern: '.*',
  maxLength: 256,
})

export type DatetimeTypeFieldName = Static<typeof DatetimeTypeFieldNameSchema>

export const IncrementalPullConfigSchema = Type.Object(
  {
    DatetimeTypeFieldName: Type.Optional(
      Type.Intersect([
        DatetimeTypeFieldNameSchema,
        Type.Any({
          description:
            'A field that specifies the date time or timestamp field as the criteria to use when importing incremental records from the source.',
        }),
      ]),
    ),
  },
  {
    ref: 'IncrementalPullConfig',
    description:
      'Specifies the configuration used when importing incremental records from the source.',
  },
)

export type IncrementalPullConfig = Static<typeof IncrementalPullConfigSchema>

export const ObjectSchema = Type.String({ ref: 'Object', pattern: '\\S+', maxLength: 512 })

export type Object = Static<typeof ObjectSchema>

export const MarketoSourcePropertiesSchema = Type.Object(
  {
    Object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: 'The object specified in the Marketo flow source.' }),
    ]),
  },
  {
    ref: 'MarketoSourceProperties',
    description: 'The properties that are applied when Marketo is being used as a source.',
  },
)

export type MarketoSourceProperties = Static<typeof MarketoSourcePropertiesSchema>

export const BucketNameSchema = Type.String({
  ref: 'BucketName',
  pattern: '\\S+',
  minLength: 3,
  maxLength: 63,
})

export type BucketName = Static<typeof BucketNameSchema>

export const BucketPrefixSchema = Type.String({
  ref: 'BucketPrefix',
  pattern: '.*',
  maxLength: 512,
})

export type BucketPrefix = Static<typeof BucketPrefixSchema>

export const S3SourcePropertiesSchema = Type.Object(
  {
    BucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The Amazon S3 bucket name where the source files are stored.' }),
    ]),
    BucketPrefix: Type.Optional(
      Type.Intersect([
        BucketPrefixSchema,
        Type.Any({
          description:
            'The object key for the Amazon S3 bucket in which the source files are stored.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3SourceProperties',
    description: 'The properties that are applied when Amazon S3 is being used as the flow source.',
  },
)

export type S3SourceProperties = Static<typeof S3SourcePropertiesSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const SalesforceSourcePropertiesSchema = Type.Object(
  {
    Object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: 'The object specified in the Salesforce flow source.' }),
    ]),
    EnableDynamicFieldUpdate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The flag that enables dynamic fetching of new (recently added) fields in the Salesforce objects while running a flow.',
        }),
      ]),
    ),
    IncludeDeletedRecords: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether Amazon AppFlow includes deleted files in the flow run.',
        }),
      ]),
    ),
  },
  {
    ref: 'SalesforceSourceProperties',
    description: 'The properties that are applied when Salesforce is being used as a source.',
  },
)

export type SalesforceSourceProperties = Static<typeof SalesforceSourcePropertiesSchema>

export const ServiceNowSourcePropertiesSchema = Type.Object(
  {
    Object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: 'The object specified in the ServiceNow flow source.' }),
    ]),
  },
  {
    ref: 'ServiceNowSourceProperties',
    description: 'The properties that are applied when ServiceNow is being used as a source.',
  },
)

export type ServiceNowSourceProperties = Static<typeof ServiceNowSourcePropertiesSchema>

export const ZendeskSourcePropertiesSchema = Type.Object(
  {
    Object: Type.Intersect([
      ObjectSchema,
      Type.Any({ description: 'The object specified in the Zendesk flow source.' }),
    ]),
  },
  {
    ref: 'ZendeskSourceProperties',
    description: 'The properties that are applied when using Zendesk as a flow source.',
  },
)

export type ZendeskSourceProperties = Static<typeof ZendeskSourcePropertiesSchema>

export const SourceConnectorPropertiesSchema = Type.Object(
  {
    Marketo: Type.Optional(
      Type.Intersect([
        MarketoSourcePropertiesSchema,
        Type.Any({
          description: 'The properties that are applied when Marketo is being used as a source.',
        }),
      ]),
    ),
    S3: Type.Optional(
      Type.Intersect([
        S3SourcePropertiesSchema,
        Type.Any({
          description:
            'The properties that are applied when Amazon S3 is being used as the flow source.',
        }),
      ]),
    ),
    Salesforce: Type.Optional(
      Type.Intersect([
        SalesforceSourcePropertiesSchema,
        Type.Any({
          description: 'The properties that are applied when Salesforce is being used as a source.',
        }),
      ]),
    ),
    ServiceNow: Type.Optional(
      Type.Intersect([
        ServiceNowSourcePropertiesSchema,
        Type.Any({
          description: 'The properties that are applied when ServiceNow is being used as a source.',
        }),
      ]),
    ),
    Zendesk: Type.Optional(
      Type.Intersect([
        ZendeskSourcePropertiesSchema,
        Type.Any({
          description: 'The properties that are applied when using Zendesk as a flow source.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceConnectorProperties',
    description:
      'Specifies the information that is required to query a particular Amazon AppFlow connector. Customer Profiles supports Salesforce, Zendesk, Marketo, ServiceNow and Amazon S3.',
  },
)

export type SourceConnectorProperties = Static<typeof SourceConnectorPropertiesSchema>

export const SourceFlowConfigSchema = Type.Object(
  {
    ConnectorProfileName: Type.Optional(
      Type.Intersect([
        ConnectorProfileNameSchema,
        Type.Any({
          description:
            'The name of the AppFlow connector profile. This name must be unique for each connector profile in the AWS account.',
        }),
      ]),
    ),
    ConnectorType: Type.Intersect([
      SourceConnectorTypeSchema,
      Type.Any({ description: 'The type of connector, such as Salesforce, Marketo, and so on.' }),
    ]),
    IncrementalPullConfig: Type.Optional(
      Type.Intersect([
        IncrementalPullConfigSchema,
        Type.Any({
          description:
            'Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull.',
        }),
      ]),
    ),
    SourceConnectorProperties: Type.Intersect([
      SourceConnectorPropertiesSchema,
      Type.Any({
        description:
          'Specifies the information that is required to query a particular source connector.',
      }),
    ]),
  },
  {
    ref: 'SourceFlowConfig',
    description:
      'Contains information about the configuration of the source connector used in the flow.',
  },
)

export type SourceFlowConfig = Static<typeof SourceFlowConfigSchema>

export const MarketoConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('BETWEEN'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'MarketoConnectorOperator' },
)

export type MarketoConnectorOperator = Static<typeof MarketoConnectorOperatorSchema>

export const S3ConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NOT_EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'S3ConnectorOperator' },
)

export type S3ConnectorOperator = Static<typeof S3ConnectorOperatorSchema>

export const SalesforceConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('LESS_THAN'),
    Type.Literal('CONTAINS'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NOT_EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'SalesforceConnectorOperator' },
)

export type SalesforceConnectorOperator = Static<typeof SalesforceConnectorOperatorSchema>

export const ServiceNowConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('CONTAINS'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('BETWEEN'),
    Type.Literal('LESS_THAN_OR_EQUAL_TO'),
    Type.Literal('GREATER_THAN_OR_EQUAL_TO'),
    Type.Literal('EQUAL_TO'),
    Type.Literal('NOT_EQUAL_TO'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'ServiceNowConnectorOperator' },
)

export type ServiceNowConnectorOperator = Static<typeof ServiceNowConnectorOperatorSchema>

export const ZendeskConnectorOperatorSchema = Type.Union(
  [
    Type.Literal('PROJECTION'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('ADDITION'),
    Type.Literal('MULTIPLICATION'),
    Type.Literal('DIVISION'),
    Type.Literal('SUBTRACTION'),
    Type.Literal('MASK_ALL'),
    Type.Literal('MASK_FIRST_N'),
    Type.Literal('MASK_LAST_N'),
    Type.Literal('VALIDATE_NON_NULL'),
    Type.Literal('VALIDATE_NON_ZERO'),
    Type.Literal('VALIDATE_NON_NEGATIVE'),
    Type.Literal('VALIDATE_NUMERIC'),
    Type.Literal('NO_OP'),
  ],
  { ref: 'ZendeskConnectorOperator' },
)

export type ZendeskConnectorOperator = Static<typeof ZendeskConnectorOperatorSchema>

export const ConnectorOperatorSchema = Type.Object(
  {
    Marketo: Type.Optional(
      Type.Intersect([
        MarketoConnectorOperatorSchema,
        Type.Any({
          description: 'The operation to be performed on the provided Marketo source fields.',
        }),
      ]),
    ),
    S3: Type.Optional(
      Type.Intersect([
        S3ConnectorOperatorSchema,
        Type.Any({
          description: 'The operation to be performed on the provided Amazon S3 source fields.',
        }),
      ]),
    ),
    Salesforce: Type.Optional(
      Type.Intersect([
        SalesforceConnectorOperatorSchema,
        Type.Any({
          description: 'The operation to be performed on the provided Salesforce source fields.',
        }),
      ]),
    ),
    ServiceNow: Type.Optional(
      Type.Intersect([
        ServiceNowConnectorOperatorSchema,
        Type.Any({
          description: 'The operation to be performed on the provided ServiceNow source fields.',
        }),
      ]),
    ),
    Zendesk: Type.Optional(
      Type.Intersect([
        ZendeskConnectorOperatorSchema,
        Type.Any({
          description: 'The operation to be performed on the provided Zendesk source fields.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorOperator',
    description: 'The operation to be performed on the provided source fields.',
  },
)

export type ConnectorOperator = Static<typeof ConnectorOperatorSchema>

export const DestinationFieldSchema = Type.String({
  ref: 'DestinationField',
  pattern: '.*',
  maxLength: 256,
})

export type DestinationField = Static<typeof DestinationFieldSchema>

export const StringTo2048Schema = Type.String({
  ref: 'stringTo2048',
  pattern: '.*',
  maxLength: 2048,
})

export type StringTo2048 = Static<typeof StringTo2048Schema>

export const SourceFieldsSchema = Type.Array(StringTo2048Schema, { ref: 'SourceFields' })

export type SourceFields = Static<typeof SourceFieldsSchema>

export const PropertySchema = Type.String({ ref: 'Property', pattern: '.+', maxLength: 2048 })

export type Property = Static<typeof PropertySchema>

export const TaskPropertiesMapSchema = Type.Record(Type.String(), PropertySchema, {
  ref: 'TaskPropertiesMap',
})

export type TaskPropertiesMap = Static<typeof TaskPropertiesMapSchema>

export const TaskTypeSchema = Type.Union(
  [
    Type.Literal('Arithmetic'),
    Type.Literal('Filter'),
    Type.Literal('Map'),
    Type.Literal('Mask'),
    Type.Literal('Merge'),
    Type.Literal('Truncate'),
    Type.Literal('Validate'),
  ],
  { ref: 'TaskType' },
)

export type TaskType = Static<typeof TaskTypeSchema>

export const TaskSchema = Type.Object(
  {
    ConnectorOperator: Type.Optional(
      Type.Intersect([
        ConnectorOperatorSchema,
        Type.Any({ description: 'The operation to be performed on the provided source fields.' }),
      ]),
    ),
    DestinationField: Type.Optional(
      Type.Intersect([
        DestinationFieldSchema,
        Type.Any({
          description:
            'A field in a destination connector, or a field value against which Amazon AppFlow validates a source field.',
        }),
      ]),
    ),
    SourceFields: Type.Intersect([
      SourceFieldsSchema,
      Type.Any({ description: 'The source fields to which a particular task is applied.' }),
    ]),
    TaskProperties: Type.Optional(
      Type.Intersect([
        TaskPropertiesMapSchema,
        Type.Any({
          description:
            'A map used to store task-related information. The service looks for particular information based on the TaskType.',
        }),
      ]),
    ),
    TaskType: Type.Intersect([
      TaskTypeSchema,
      Type.Any({
        description: 'Specifies the particular task implementation that Amazon AppFlow performs.',
      }),
    ]),
  },
  {
    ref: 'Task',
    description:
      'A class for modeling different type of tasks. Task implementation varies based on the TaskType.',
  },
)

export type Task = Static<typeof TaskSchema>

export const TasksSchema = Type.Array(TaskSchema, { ref: 'Tasks' })

export type Tasks = Static<typeof TasksSchema>

export const TriggerTypeSchema = Type.Union(
  [Type.Literal('Scheduled'), Type.Literal('Event'), Type.Literal('OnDemand')],
  { ref: 'TriggerType' },
)

export type TriggerType = Static<typeof TriggerTypeSchema>

export const ScheduleExpressionSchema = Type.String({
  ref: 'ScheduleExpression',
  pattern: '.*',
  maxLength: 256,
})

export type ScheduleExpression = Static<typeof ScheduleExpressionSchema>

export const DataPullModeSchema = Type.Union(
  [Type.Literal('Incremental'), Type.Literal('Complete')],
  { ref: 'DataPullMode' },
)

export type DataPullMode = Static<typeof DataPullModeSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const TimezoneSchema = Type.String({ ref: 'Timezone', pattern: '.*', maxLength: 256 })

export type Timezone = Static<typeof TimezoneSchema>

export const ScheduleOffsetSchema = Type.Integer({
  ref: 'ScheduleOffset',
  minimum: 0,
  maximum: 36000,
})

export type ScheduleOffset = Static<typeof ScheduleOffsetSchema>

export const ScheduledTriggerPropertiesSchema = Type.Object(
  {
    ScheduleExpression: Type.Intersect([
      ScheduleExpressionSchema,
      Type.Any({
        description:
          'The scheduling expression that determines the rate at which the schedule will run, for example rate (5 minutes).',
      }),
    ]),
    DataPullMode: Type.Optional(
      Type.Intersect([
        DataPullModeSchema,
        Type.Any({
          description:
            'Specifies whether a scheduled flow has an incremental data transfer or a complete data transfer for each flow run.',
        }),
      ]),
    ),
    ScheduleStartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'Specifies the scheduled start time for a scheduled-trigger flow.',
        }),
      ]),
    ),
    ScheduleEndTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'Specifies the scheduled end time for a scheduled-trigger flow.' }),
      ]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        TimezoneSchema,
        Type.Any({
          description:
            'Specifies the time zone used when referring to the date and time of a scheduled-triggered flow, such as America/New_York.',
        }),
      ]),
    ),
    ScheduleOffset: Type.Optional(
      Type.Intersect([
        ScheduleOffsetSchema,
        Type.Any({
          description:
            'Specifies the optional offset that is added to the time interval for a schedule-triggered flow.',
        }),
      ]),
    ),
    FirstExecutionFrom: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'Specifies the date range for the records to import from the connector in the first flow run.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduledTriggerProperties',
    description:
      'Specifies the configuration details of a scheduled-trigger flow that you define. Currently, these settings only apply to the scheduled-trigger type.',
  },
)

export type ScheduledTriggerProperties = Static<typeof ScheduledTriggerPropertiesSchema>

export const TriggerPropertiesSchema = Type.Object(
  {
    Scheduled: Type.Optional(
      Type.Intersect([
        ScheduledTriggerPropertiesSchema,
        Type.Any({
          description:
            'Specifies the configuration details of a schedule-triggered flow that you define.',
        }),
      ]),
    ),
  },
  {
    ref: 'TriggerProperties',
    description:
      'Specifies the configuration details that control the trigger for a flow. Currently, these settings only apply to the Scheduled trigger type.',
  },
)

export type TriggerProperties = Static<typeof TriggerPropertiesSchema>

export const TriggerConfigSchema = Type.Object(
  {
    TriggerType: Type.Intersect([
      TriggerTypeSchema,
      Type.Any({
        description: 'Specifies the type of flow trigger. It can be OnDemand, Scheduled, or Event.',
      }),
    ]),
    TriggerProperties: Type.Optional(
      Type.Intersect([
        TriggerPropertiesSchema,
        Type.Any({
          description:
            'Specifies the configuration details of a schedule-triggered flow that you define. Currently, these settings only apply to the Scheduled trigger type.',
        }),
      ]),
    ),
  },
  {
    ref: 'TriggerConfig',
    description:
      'The trigger settings that determine how and when Amazon AppFlow runs the specified flow.',
  },
)

export type TriggerConfig = Static<typeof TriggerConfigSchema>

export const FlowDefinitionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        FlowDescriptionSchema,
        Type.Any({ description: 'A description of the flow you want to create.' }),
      ]),
    ),
    FlowName: Type.Intersect([
      FlowNameSchema,
      Type.Any({
        description:
          'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
      }),
    ]),
    KmsArn: Type.Intersect([
      KmsArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
      }),
    ]),
    SourceFlowConfig: Type.Intersect([
      SourceFlowConfigSchema,
      Type.Any({
        description:
          'The configuration that controls how Customer Profiles retrieves data from the source.',
      }),
    ]),
    Tasks: Type.Intersect([
      TasksSchema,
      Type.Any({
        description:
          'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
      }),
    ]),
    TriggerConfig: Type.Intersect([
      TriggerConfigSchema,
      Type.Any({ description: 'The trigger settings that determine how and when the flow runs.' }),
    ]),
  },
  {
    ref: 'FlowDefinition',
    description:
      'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
  },
)

export type FlowDefinition = Static<typeof FlowDefinitionSchema>

export const BatchSchema = Type.Object(
  {
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Start time of batch to split ingestion.' }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'End time of batch to split ingestion.' }),
    ]),
  },
  {
    ref: 'Batch',
    description:
      'Batch defines the boundaries for ingestion for each step in <code>APPFLOW_INTEGRATION</code> workflow. <code>APPFLOW_INTEGRATION</code> workflow splits ingestion based on these boundaries.',
  },
)

export type Batch = Static<typeof BatchSchema>

export const BatchesSchema = Type.Array(BatchSchema, { ref: 'Batches' })

export type Batches = Static<typeof BatchesSchema>

export const AppflowIntegrationSchema = Type.Object(
  {
    FlowDefinition: FlowDefinitionSchema,
    Batches: Type.Optional(
      Type.Intersect([
        BatchesSchema,
        Type.Any({ description: 'Batches in workflow of type <code>APPFLOW_INTEGRATION</code>.' }),
      ]),
    ),
  },
  {
    ref: 'AppflowIntegration',
    description: 'Details for workflow of type <code>APPFLOW_INTEGRATION</code>.',
  },
)

export type AppflowIntegration = Static<typeof AppflowIntegrationSchema>

export const CreateProfileResponseSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The unique identifier of a customer profile.' }),
    ]),
  },
  { ref: 'CreateProfileResponse' },
)

export type CreateProfileResponse = Static<typeof CreateProfileResponseSchema>

export const MessageSchema = Type.String({ ref: 'message' })

export type Message = Static<typeof MessageSchema>

export const DeleteDomainResponseSchema = Type.Object(
  {
    Message: Type.Intersect([
      MessageSchema,
      Type.Any({ description: 'A message that indicates the delete request is done.' }),
    ]),
  },
  { ref: 'DeleteDomainResponse' },
)

export type DeleteDomainResponse = Static<typeof DeleteDomainResponseSchema>

export const DeleteIntegrationResponseSchema = Type.Object(
  {
    Message: Type.Intersect([
      MessageSchema,
      Type.Any({ description: 'A message that indicates the delete request is done.' }),
    ]),
  },
  { ref: 'DeleteIntegrationResponse' },
)

export type DeleteIntegrationResponse = Static<typeof DeleteIntegrationResponseSchema>

export const DeleteProfileResponseSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'A message that indicates the delete request is done.' }),
      ]),
    ),
  },
  { ref: 'DeleteProfileResponse' },
)

export type DeleteProfileResponse = Static<typeof DeleteProfileResponseSchema>

export const DeleteProfileKeyResponseSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'A message that indicates the delete request is done.' }),
      ]),
    ),
  },
  { ref: 'DeleteProfileKeyResponse' },
)

export type DeleteProfileKeyResponse = Static<typeof DeleteProfileKeyResponseSchema>

export const DeleteProfileObjectResponseSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'A message that indicates the delete request is done.' }),
      ]),
    ),
  },
  { ref: 'DeleteProfileObjectResponse' },
)

export type DeleteProfileObjectResponse = Static<typeof DeleteProfileObjectResponseSchema>

export const DeleteProfileObjectTypeResponseSchema = Type.Object(
  {
    Message: Type.Intersect([
      MessageSchema,
      Type.Any({ description: 'A message that indicates the delete request is done.' }),
    ]),
  },
  { ref: 'DeleteProfileObjectTypeResponse' },
)

export type DeleteProfileObjectTypeResponse = Static<typeof DeleteProfileObjectTypeResponseSchema>

export const DeleteWorkflowResponseSchema = Type.Object({}, { ref: 'DeleteWorkflowResponse' })

export type DeleteWorkflowResponse = Static<typeof DeleteWorkflowResponseSchema>

export const LongSchema = Type.Integer({ ref: 'long' })

export type Long = Static<typeof LongSchema>

export const GetAutoMergingPreviewResponseSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name of the domain.' }),
    ]),
    NumberOfMatchesInSample: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of match groups in the domain that have been reviewed in this preview dry run.',
        }),
      ]),
    ),
    NumberOfProfilesInSample: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of profiles found in this preview dry run.' }),
      ]),
    ),
    NumberOfProfilesWillBeMerged: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The number of profiles that would be merged if this wasn't a preview dry run.",
        }),
      ]),
    ),
  },
  { ref: 'GetAutoMergingPreviewResponse' },
)

export type GetAutoMergingPreviewResponse = Static<typeof GetAutoMergingPreviewResponseSchema>

export const DomainStatsSchema = Type.Object(
  {
    ProfileCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total number of profiles currently in the domain.' }),
      ]),
    ),
    MeteringProfileCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of profiles that you are currently paying for in the domain. If you have more than 100 objects associated with a single profile, that profile counts as two profiles. If you have more than 200 objects, that profile counts as three, and so on.',
        }),
      ]),
    ),
    ObjectCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total number of objects in domain.' }),
      ]),
    ),
    TotalSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total size, in bytes, of all objects in the domain.' }),
      ]),
    ),
  },
  { ref: 'DomainStats', description: 'Usage-specific statistics about the domain.' },
)

export type DomainStats = Static<typeof DomainStatsSchema>

export const GetDomainResponseSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name of the domain.' }),
    ]),
    DefaultExpirationDays: Type.Optional(
      Type.Intersect([
        ExpirationDaysIntegerSchema,
        Type.Any({
          description: 'The default number of days until the data within the domain expires.',
        }),
      ]),
    ),
    DefaultEncryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        }),
      ]),
    ),
    DeadLetterQueueUrl: Type.Optional(
      Type.Intersect([
        SqsQueueUrlSchema,
        Type.Any({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
        }),
      ]),
    ),
    Stats: Type.Optional(
      Type.Intersect([
        DomainStatsSchema,
        Type.Any({ description: 'Usage-specific statistics about the domain.' }),
      ]),
    ),
    Matching: Type.Optional(
      Type.Intersect([
        MatchingResponseSchema,
        Type.Any({
          description:
            '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        }),
      ]),
    ),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was created.' }),
    ]),
    LastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was most recently edited.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'GetDomainResponse' },
)

export type GetDomainResponse = Static<typeof GetDomainResponseSchema>

export const IdentityResolutionJobStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('PREPROCESSING'),
    Type.Literal('FIND_MATCHING'),
    Type.Literal('MERGING'),
    Type.Literal('COMPLETED'),
    Type.Literal('PARTIAL_SUCCESS'),
    Type.Literal('FAILED'),
  ],
  { ref: 'IdentityResolutionJobStatus' },
)

export type IdentityResolutionJobStatus = Static<typeof IdentityResolutionJobStatusSchema>

export const S3KeyNameSchema = Type.String({
  ref: 's3KeyName',
  pattern: '.*',
  minLength: 1,
  maxLength: 1024,
})

export type S3KeyName = Static<typeof S3KeyNameSchema>

export const S3ExportingLocationSchema = Type.Object(
  {
    S3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({
          description:
            'The name of the S3 bucket name where Identity Resolution Jobs write result files.',
        }),
      ]),
    ),
    S3KeyName: Type.Optional(
      Type.Intersect([
        S3KeyNameSchema,
        Type.Any({
          description:
            'The S3 key name of the location where Identity Resolution Jobs write result files.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3ExportingLocation',
    description: 'The S3 location where Identity Resolution Jobs write result files.',
  },
)

export type S3ExportingLocation = Static<typeof S3ExportingLocationSchema>

export const ExportingLocationSchema = Type.Object(
  {
    S3Exporting: Type.Optional(
      Type.Intersect([
        S3ExportingLocationSchema,
        Type.Any({
          description:
            'Information about the S3 location where Identity Resolution Jobs write result files.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportingLocation',
    description: 'The S3 location where Identity Resolution Jobs write result files.',
  },
)

export type ExportingLocation = Static<typeof ExportingLocationSchema>

export const JobStatsSchema = Type.Object(
  {
    NumberOfProfilesReviewed: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The number of profiles reviewed.' })]),
    ),
    NumberOfMatchesFound: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The number of matches found.' })]),
    ),
    NumberOfMergesDone: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The number of merges completed.' })]),
    ),
  },
  { ref: 'JobStats', description: 'Statistics about the Identity Resolution Job.' },
)

export type JobStats = Static<typeof JobStatsSchema>

export const GetIdentityResolutionJobResponseSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The unique name of the domain.' })]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'The unique identifier of the Identity Resolution Job.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        IdentityResolutionJobStatusSchema,
        Type.Any({
          description:
            "<p>The status of the Identity Resolution Job.</p> <ul> <li> <p> <code>PENDING</code>: The Identity Resolution Job is scheduled but has not started yet. If you turn off the Identity Resolution feature in your domain, jobs in the <code>PENDING</code> state are deleted.</p> </li> <li> <p> <code>PREPROCESSING</code>: The Identity Resolution Job is loading your data.</p> </li> <li> <p> <code>FIND_MATCHING</code>: The Identity Resolution Job is using the machine learning model to identify profiles that belong to the same matching group.</p> </li> <li> <p> <code>MERGING</code>: The Identity Resolution Job is merging duplicate profiles.</p> </li> <li> <p> <code>COMPLETED</code>: The Identity Resolution Job completed successfully.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: There's a system error and not all of the data is merged. The Identity Resolution Job writes a message indicating the source of the problem.</p> </li> <li> <p> <code>FAILED</code>: The Identity Resolution Job did not merge any data. It writes a message indicating the source of the problem.</p> </li> </ul>",
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringTo2048Schema,
        Type.Any({
          description:
            'The error messages that are generated when the Identity Resolution Job runs.',
        }),
      ]),
    ),
    JobStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp of when the Identity Resolution Job was started or will be started.',
        }),
      ]),
    ),
    JobEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp of when the Identity Resolution Job was completed.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp of when the Identity Resolution Job was most recently edited.',
        }),
      ]),
    ),
    JobExpirationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the Identity Resolution Job will expire.' }),
      ]),
    ),
    AutoMerging: Type.Optional(
      Type.Intersect([
        AutoMergingSchema,
        Type.Any({
          description: 'Configuration settings for how to perform the auto-merging of profiles.',
        }),
      ]),
    ),
    ExportingLocation: Type.Optional(
      Type.Intersect([
        ExportingLocationSchema,
        Type.Any({
          description: 'The S3 location where the Identity Resolution Job writes result files.',
        }),
      ]),
    ),
    JobStats: Type.Optional(
      Type.Intersect([
        JobStatsSchema,
        Type.Any({ description: 'Statistics about the Identity Resolution Job.' }),
      ]),
    ),
  },
  { ref: 'GetIdentityResolutionJobResponse' },
)

export type GetIdentityResolutionJobResponse = Static<typeof GetIdentityResolutionJobResponseSchema>

export const TypeNameSchema = Type.String({
  ref: 'typeName',
  pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
  minLength: 1,
  maxLength: 255,
})

export type TypeName = Static<typeof TypeNameSchema>

export const ObjectTypeNamesSchema = Type.Record(Type.String(), TypeNameSchema, {
  ref: 'ObjectTypeNames',
})

export type ObjectTypeNames = Static<typeof ObjectTypeNamesSchema>

export const GetIntegrationResponseSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name of the domain.' }),
    ]),
    Uri: Type.Intersect([
      String1To255Schema,
      Type.Any({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    ]),
    ObjectTypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({ description: 'The name of the profile object type.' }),
      ]),
    ),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was created.' }),
    ]),
    LastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was most recently edited.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
    ObjectTypeNames: Type.Optional(
      Type.Intersect([
        ObjectTypeNamesSchema,
        Type.Any({
          description:
            'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        }),
      ]),
    ),
    WorkflowId: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'Unique identifier for the workflow.' }),
      ]),
    ),
    IsUnstructured: Type.Optional(
      Type.Intersect([
        OptionalBooleanSchema,
        Type.Any({
          description:
            "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
        }),
      ]),
    ),
  },
  { ref: 'GetIntegrationResponse' },
)

export type GetIntegrationResponse = Static<typeof GetIntegrationResponseSchema>

export const TokenSchema = Type.String({ ref: 'token', minLength: 1, maxLength: 1024 })

export type Token = Static<typeof TokenSchema>

export const MatchesNumberSchema = Type.Integer({ ref: 'matchesNumber', minimum: 0 })

export type MatchesNumber = Static<typeof MatchesNumberSchema>

export const ProfileIdListSchema = Type.Array(UuidSchema, { ref: 'ProfileIdList' })

export type ProfileIdList = Static<typeof ProfileIdListSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const MatchItemSchema = Type.Object(
  {
    MatchId: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The unique identifiers for this group of profiles that match.' }),
      ]),
    ),
    ProfileIds: Type.Optional(
      Type.Intersect([
        ProfileIdListSchema,
        Type.Any({ description: 'A list of identifiers for profiles that match.' }),
      ]),
    ),
    ConfidenceScore: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'A number between 0 and 1, where a higher score means higher similarity. Examining match confidence scores lets you distinguish between groups of similar records in which the system is highly confident (which you may decide to merge), groups of similar records about which the system is uncertain (which you may decide to have reviewed by a human), and groups of similar records that the system deems to be unlikely (which you may decide to reject). Given confidence scores vary as per the data input, it should not be used an absolute measure of matching quality.',
        }),
      ]),
    ),
  },
  { ref: 'MatchItem', description: 'The Match group object.' },
)

export type MatchItem = Static<typeof MatchItemSchema>

export const MatchesListSchema = Type.Array(MatchItemSchema, { ref: 'MatchesList' })

export type MatchesList = Static<typeof MatchesListSchema>

export const GetMatchesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    MatchGenerationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp this version of Match Result generated.' }),
      ]),
    ),
    PotentialMatches: Type.Optional(
      Type.Intersect([
        MatchesNumberSchema,
        Type.Any({ description: 'The number of potential matches found.' }),
      ]),
    ),
    Matches: Type.Optional(
      Type.Intersect([
        MatchesListSchema,
        Type.Any({ description: 'The list of matched profiles for this instance.' }),
      ]),
    ),
  },
  { ref: 'GetMatchesResponse' },
)

export type GetMatchesResponse = Static<typeof GetMatchesResponseSchema>

export const TextSchema = Type.String({ ref: 'text', minLength: 1, maxLength: 1000 })

export type Text = Static<typeof TextSchema>

export const FieldContentTypeSchema = Type.Union(
  [
    Type.Literal('STRING'),
    Type.Literal('NUMBER'),
    Type.Literal('PHONE_NUMBER'),
    Type.Literal('EMAIL_ADDRESS'),
    Type.Literal('NAME'),
  ],
  { ref: 'FieldContentType' },
)

export type FieldContentType = Static<typeof FieldContentTypeSchema>

export const ObjectTypeFieldSchema = Type.Object(
  {
    Source: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({
          description:
            'A field of a ProfileObject. For example: _source.FirstName, where “_source” is a ProfileObjectType of a Zendesk user and “FirstName” is a field in that ObjectType.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({
          description:
            'The location of the data in the standard ProfileObject model. For example: _profile.Address.PostalCode.',
        }),
      ]),
    ),
    ContentType: Type.Optional(
      Type.Intersect([
        FieldContentTypeSchema,
        Type.Any({
          description:
            'The content type of the field. Used for determining equality when searching.',
        }),
      ]),
    ),
  },
  { ref: 'ObjectTypeField', description: 'Represents a field in a ProfileObjectType.' },
)

export type ObjectTypeField = Static<typeof ObjectTypeFieldSchema>

export const FieldMapSchema = Type.Record(Type.String(), ObjectTypeFieldSchema, { ref: 'FieldMap' })

export type FieldMap = Static<typeof FieldMapSchema>

export const StandardIdentifierSchema = Type.Union(
  [
    Type.Literal('PROFILE'),
    Type.Literal('ASSET'),
    Type.Literal('CASE'),
    Type.Literal('UNIQUE'),
    Type.Literal('SECONDARY'),
    Type.Literal('LOOKUP_ONLY'),
    Type.Literal('NEW_ONLY'),
    Type.Literal('ORDER'),
  ],
  { ref: 'StandardIdentifier' },
)

export type StandardIdentifier = Static<typeof StandardIdentifierSchema>

export const StandardIdentifierListSchema = Type.Array(StandardIdentifierSchema, {
  ref: 'StandardIdentifierList',
})

export type StandardIdentifierList = Static<typeof StandardIdentifierListSchema>

export const FieldNameListSchema = Type.Array(NameSchema, { ref: 'FieldNameList' })

export type FieldNameList = Static<typeof FieldNameListSchema>

export const ObjectTypeKeySchema = Type.Object(
  {
    StandardIdentifiers: Type.Optional(
      Type.Intersect([
        StandardIdentifierListSchema,
        Type.Any({
          description:
            'The types of keys that a ProfileObject can have. Each ProfileObject can have only 1 UNIQUE key but multiple PROFILE keys. PROFILE, ASSET, CASE, or ORDER means that this key can be used to tie an object to a PROFILE, ASSET, CASE, or ORDER respectively. UNIQUE means that it can be used to uniquely identify an object. If a key a is marked as SECONDARY, it will be used to search for profiles after all other PROFILE keys have been searched. A LOOKUP_ONLY key is only used to match a profile but is not persisted to be used for searching of the profile. A NEW_ONLY key is only used if the profile does not already exist before the object is ingested, otherwise it is only used for matching objects to profiles.',
        }),
      ]),
    ),
    FieldNames: Type.Optional(
      Type.Intersect([
        FieldNameListSchema,
        Type.Any({ description: 'The reference for the key name of the fields map.' }),
      ]),
    ),
  },
  {
    ref: 'ObjectTypeKey',
    description:
      'An object that defines the Key element of a ProfileObject. A Key is a special element that can be used to search for a customer profile.',
  },
)

export type ObjectTypeKey = Static<typeof ObjectTypeKeySchema>

export const ObjectTypeKeyListSchema = Type.Array(ObjectTypeKeySchema, { ref: 'ObjectTypeKeyList' })

export type ObjectTypeKeyList = Static<typeof ObjectTypeKeyListSchema>

export const KeyMapSchema = Type.Record(Type.String(), ObjectTypeKeyListSchema, { ref: 'KeyMap' })

export type KeyMap = Static<typeof KeyMapSchema>

export const GetProfileObjectTypeResponseSchema = Type.Object(
  {
    ObjectTypeName: Type.Intersect([
      TypeNameSchema,
      Type.Any({ description: 'The name of the profile object type.' }),
    ]),
    Description: Type.Intersect([
      TextSchema,
      Type.Any({ description: 'The description of the profile object type.' }),
    ]),
    TemplateId: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'A unique identifier for the object template.' }),
      ]),
    ),
    ExpirationDays: Type.Optional(
      Type.Intersect([
        ExpirationDaysIntegerSchema,
        Type.Any({ description: 'The number of days until the data in the object expires.' }),
      ]),
    ),
    EncryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        }),
      ]),
    ),
    AllowProfileCreation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        }),
      ]),
    ),
    SourceLastUpdatedTimestampFormat: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up.',
        }),
      ]),
    ),
    Fields: Type.Optional(
      Type.Intersect([
        FieldMapSchema,
        Type.Any({ description: 'A map of the name and ObjectType field.' }),
      ]),
    ),
    Keys: Type.Optional(
      Type.Intersect([
        KeyMapSchema,
        Type.Any({
          description: 'A list of unique keys that can be used to map data to the profile.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the domain was created.' }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the domain was most recently edited.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'GetProfileObjectTypeResponse' },
)

export type GetProfileObjectTypeResponse = Static<typeof GetProfileObjectTypeResponseSchema>

export const GetProfileObjectTypeTemplateResponseSchema = Type.Object(
  {
    TemplateId: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'A unique identifier for the object template.' }),
      ]),
    ),
    SourceName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the source of the object template.' }),
      ]),
    ),
    SourceObject: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The source of the object template.' })]),
    ),
    AllowProfileCreation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        }),
      ]),
    ),
    SourceLastUpdatedTimestampFormat: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up.',
        }),
      ]),
    ),
    Fields: Type.Optional(
      Type.Intersect([
        FieldMapSchema,
        Type.Any({ description: 'A map of the name and ObjectType field.' }),
      ]),
    ),
    Keys: Type.Optional(
      Type.Intersect([
        KeyMapSchema,
        Type.Any({
          description: 'A list of unique keys that can be used to map data to the profile.',
        }),
      ]),
    ),
  },
  { ref: 'GetProfileObjectTypeTemplateResponse' },
)

export type GetProfileObjectTypeTemplateResponse = Static<
  typeof GetProfileObjectTypeTemplateResponseSchema
>

export const WorkflowTypeSchema = Type.Literal('APPFLOW_INTEGRATION', { ref: 'WorkflowType' })

export type WorkflowType = Static<typeof WorkflowTypeSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('NOT_STARTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETE'),
    Type.Literal('FAILED'),
    Type.Literal('SPLIT'),
    Type.Literal('RETRY'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const AppflowIntegrationWorkflowAttributesSchema = Type.Object(
  {
    SourceConnectorType: Type.Intersect([
      SourceConnectorTypeSchema,
      Type.Any({
        description:
          'Specifies the source connector type, such as Salesforce, ServiceNow, and Marketo. Indicates source of ingestion.',
      }),
    ]),
    ConnectorProfileName: Type.Intersect([
      ConnectorProfileNameSchema,
      Type.Any({ description: 'The name of the AppFlow connector profile used for ingestion.' }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
        }),
      ]),
    ),
  },
  {
    ref: 'AppflowIntegrationWorkflowAttributes',
    description:
      'Structure holding all <code>APPFLOW_INTEGRATION</code> specific workflow attributes.',
  },
)

export type AppflowIntegrationWorkflowAttributes = Static<
  typeof AppflowIntegrationWorkflowAttributesSchema
>

export const WorkflowAttributesSchema = Type.Object(
  {
    AppflowIntegration: Type.Optional(
      Type.Intersect([
        AppflowIntegrationWorkflowAttributesSchema,
        Type.Any({
          description: 'Workflow attributes specific to <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
      ]),
    ),
  },
  { ref: 'WorkflowAttributes', description: 'Structure to hold workflow attributes.' },
)

export type WorkflowAttributes = Static<typeof WorkflowAttributesSchema>

export const AppflowIntegrationWorkflowMetricsSchema = Type.Object(
  {
    RecordsProcessed: Type.Intersect([
      LongSchema,
      Type.Any({
        description: 'Number of records processed in <code>APPFLOW_INTEGRATION</code> workflow.',
      }),
    ]),
    StepsCompleted: Type.Intersect([
      LongSchema,
      Type.Any({
        description: 'Total steps completed in <code>APPFLOW_INTEGRATION</code> workflow.',
      }),
    ]),
    TotalSteps: Type.Intersect([
      LongSchema,
      Type.Any({ description: 'Total steps in <code>APPFLOW_INTEGRATION</code> workflow.' }),
    ]),
  },
  {
    ref: 'AppflowIntegrationWorkflowMetrics',
    description:
      'Workflow specific execution metrics for <code>APPFLOW_INTEGRATION</code> workflow.',
  },
)

export type AppflowIntegrationWorkflowMetrics = Static<
  typeof AppflowIntegrationWorkflowMetricsSchema
>

export const WorkflowMetricsSchema = Type.Object(
  {
    AppflowIntegration: Type.Optional(
      Type.Intersect([
        AppflowIntegrationWorkflowMetricsSchema,
        Type.Any({
          description: 'Workflow execution metrics for <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
      ]),
    ),
  },
  { ref: 'WorkflowMetrics', description: 'Generic object containing workflow execution metrics.' },
)

export type WorkflowMetrics = Static<typeof WorkflowMetricsSchema>

export const GetWorkflowResponseSchema = Type.Object(
  {
    WorkflowId: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'Unique identifier for the workflow.' }),
      ]),
    ),
    WorkflowType: Type.Optional(
      Type.Intersect([
        WorkflowTypeSchema,
        Type.Any({
          description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'Status of workflow execution.' })]),
    ),
    ErrorDescription: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'Workflow error messages during execution (if any).' }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp that represents when workflow execution started.' }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp that represents when workflow execution last updated.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        WorkflowAttributesSchema,
        Type.Any({ description: 'Attributes provided for workflow execution.' }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        WorkflowMetricsSchema,
        Type.Any({ description: 'Workflow specific execution metrics.' }),
      ]),
    ),
  },
  { ref: 'GetWorkflowResponse' },
)

export type GetWorkflowResponse = Static<typeof GetWorkflowResponseSchema>

export const AppflowIntegrationWorkflowStepSchema = Type.Object(
  {
    FlowName: Type.Intersect([
      FlowNameSchema,
      Type.Any({
        description:
          'Name of the flow created during execution of workflow step. <code>APPFLOW_INTEGRATION</code> workflow type creates an appflow flow during workflow step execution on the customers behalf.',
      }),
    ]),
    Status: Type.Intersect([
      StatusSchema,
      Type.Any({
        description: 'Workflow step status for <code>APPFLOW_INTEGRATION</code> workflow.',
      }),
    ]),
    ExecutionMessage: Type.Intersect([
      String1To255Schema,
      Type.Any({
        description:
          'Message indicating execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
      }),
    ]),
    RecordsProcessed: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'Total number of records processed during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
      }),
    ]),
    BatchRecordsStartTime: Type.Intersect([
      String1To255Schema,
      Type.Any({
        description:
          'Start datetime of records pulled in batch during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
      }),
    ]),
    BatchRecordsEndTime: Type.Intersect([
      String1To255Schema,
      Type.Any({
        description:
          'End datetime of records pulled in batch during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
      }),
    ]),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'Creation timestamp of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
      }),
    ]),
    LastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'Last updated timestamp for workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
      }),
    ]),
  },
  {
    ref: 'AppflowIntegrationWorkflowStep',
    description: 'Workflow step details for <code>APPFLOW_INTEGRATION</code> workflow.',
  },
)

export type AppflowIntegrationWorkflowStep = Static<typeof AppflowIntegrationWorkflowStepSchema>

export const WorkflowStepItemSchema = Type.Object(
  {
    AppflowIntegration: Type.Optional(
      Type.Intersect([
        AppflowIntegrationWorkflowStepSchema,
        Type.Any({
          description:
            'Workflow step information specific to <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
      ]),
    ),
  },
  { ref: 'WorkflowStepItem', description: 'List containing steps in workflow.' },
)

export type WorkflowStepItem = Static<typeof WorkflowStepItemSchema>

export const WorkflowStepsListSchema = Type.Array(WorkflowStepItemSchema, {
  ref: 'WorkflowStepsList',
})

export type WorkflowStepsList = Static<typeof WorkflowStepsListSchema>

export const GetWorkflowStepsResponseSchema = Type.Object(
  {
    WorkflowId: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'Unique identifier for the workflow.' }),
      ]),
    ),
    WorkflowType: Type.Optional(
      Type.Intersect([
        WorkflowTypeSchema,
        Type.Any({
          description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        }),
      ]),
    ),
    Items: Type.Optional(
      Type.Intersect([
        WorkflowStepsListSchema,
        Type.Any({ description: 'List containing workflow step details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkflowStepsResponse' },
)

export type GetWorkflowStepsResponse = Static<typeof GetWorkflowStepsResponseSchema>

export const ListIntegrationItemSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name of the domain.' }),
    ]),
    Uri: Type.Intersect([
      String1To255Schema,
      Type.Any({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    ]),
    ObjectTypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({ description: 'The name of the profile object type.' }),
      ]),
    ),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was created.' }),
    ]),
    LastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was most recently edited.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
    ObjectTypeNames: Type.Optional(
      Type.Intersect([
        ObjectTypeNamesSchema,
        Type.Any({
          description:
            'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        }),
      ]),
    ),
    WorkflowId: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'Unique identifier for the workflow.' }),
      ]),
    ),
    IsUnstructured: Type.Optional(
      Type.Intersect([
        OptionalBooleanSchema,
        Type.Any({
          description:
            "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
        }),
      ]),
    ),
  },
  { ref: 'ListIntegrationItem', description: 'An integration in list of integrations.' },
)

export type ListIntegrationItem = Static<typeof ListIntegrationItemSchema>

export const IntegrationListSchema = Type.Array(ListIntegrationItemSchema, {
  ref: 'IntegrationList',
})

export type IntegrationList = Static<typeof IntegrationListSchema>

export const ListAccountIntegrationsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        IntegrationListSchema,
        Type.Any({ description: 'The list of ListAccountIntegration instances.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'The pagination token from the previous ListAccountIntegrations API call.',
        }),
      ]),
    ),
  },
  { ref: 'ListAccountIntegrationsResponse' },
)

export type ListAccountIntegrationsResponse = Static<typeof ListAccountIntegrationsResponseSchema>

export const ListDomainItemSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name of the domain.' }),
    ]),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was created.' }),
    ]),
    LastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was most recently edited.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListDomainItem', description: 'An object in a list that represents a domain.' },
)

export type ListDomainItem = Static<typeof ListDomainItemSchema>

export const DomainListSchema = Type.Array(ListDomainItemSchema, { ref: 'DomainList' })

export type DomainList = Static<typeof DomainListSchema>

export const ListDomainsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        DomainListSchema,
        Type.Any({ description: 'The list of ListDomains instances.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'The pagination token from the previous ListDomains API call.' }),
      ]),
    ),
  },
  { ref: 'ListDomainsResponse' },
)

export type ListDomainsResponse = Static<typeof ListDomainsResponseSchema>

export const IdentityResolutionJobSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The unique name of the domain.' })]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'The unique identifier of the Identity Resolution Job.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        IdentityResolutionJobStatusSchema,
        Type.Any({
          description:
            "<p>The status of the Identity Resolution Job.</p> <ul> <li> <p> <code>PENDING</code>: The Identity Resolution Job is scheduled but has not started yet. If you turn off the Identity Resolution feature in your domain, jobs in the <code>PENDING</code> state are deleted.</p> </li> <li> <p> <code>PREPROCESSING</code>: The Identity Resolution Job is loading your data.</p> </li> <li> <p> <code>FIND_MATCHING</code>: The Identity Resolution Job is using the machine learning model to identify profiles that belong to the same matching group.</p> </li> <li> <p> <code>MERGING</code>: The Identity Resolution Job is merging duplicate profiles.</p> </li> <li> <p> <code>COMPLETED</code>: The Identity Resolution Job completed successfully.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: There's a system error and not all of the data is merged. The Identity Resolution Job writes a message indicating the source of the problem.</p> </li> <li> <p> <code>FAILED</code>: The Identity Resolution Job did not merge any data. It writes a message indicating the source of the problem.</p> </li> </ul>",
        }),
      ]),
    ),
    JobStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the job was started or will be started.' }),
      ]),
    ),
    JobEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the job was completed.' }),
      ]),
    ),
    JobStats: Type.Optional(
      Type.Intersect([
        JobStatsSchema,
        Type.Any({ description: 'Statistics about an Identity Resolution Job.' }),
      ]),
    ),
    ExportingLocation: Type.Optional(
      Type.Intersect([
        ExportingLocationSchema,
        Type.Any({
          description: 'The S3 location where the Identity Resolution Job writes result files.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringTo2048Schema,
        Type.Any({
          description:
            'The error messages that are generated when the Identity Resolution Job runs.',
        }),
      ]),
    ),
  },
  { ref: 'IdentityResolutionJob', description: 'Information about the Identity Resolution Job.' },
)

export type IdentityResolutionJob = Static<typeof IdentityResolutionJobSchema>

export const IdentityResolutionJobsListSchema = Type.Array(IdentityResolutionJobSchema, {
  ref: 'IdentityResolutionJobsList',
})

export type IdentityResolutionJobsList = Static<typeof IdentityResolutionJobsListSchema>

export const ListIdentityResolutionJobsResponseSchema = Type.Object(
  {
    IdentityResolutionJobsList: Type.Optional(
      Type.Intersect([
        IdentityResolutionJobsListSchema,
        Type.Any({ description: 'A list of Identity Resolution Jobs.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListIdentityResolutionJobsResponse' },
)

export type ListIdentityResolutionJobsResponse = Static<
  typeof ListIdentityResolutionJobsResponseSchema
>

export const ListIntegrationsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        IntegrationListSchema,
        Type.Any({ description: 'The list of ListIntegrations instances.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'The pagination token from the previous ListIntegrations API call.',
        }),
      ]),
    ),
  },
  { ref: 'ListIntegrationsResponse' },
)

export type ListIntegrationsResponse = Static<typeof ListIntegrationsResponseSchema>

export const ListProfileObjectTypeTemplateItemSchema = Type.Object(
  {
    TemplateId: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'A unique identifier for the object template.' }),
      ]),
    ),
    SourceName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the source of the object template.' }),
      ]),
    ),
    SourceObject: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The source of the object template.' })]),
    ),
  },
  {
    ref: 'ListProfileObjectTypeTemplateItem',
    description: 'A ProfileObjectTypeTemplate in a list of ProfileObjectTypeTemplates.',
  },
)

export type ListProfileObjectTypeTemplateItem = Static<
  typeof ListProfileObjectTypeTemplateItemSchema
>

export const ProfileObjectTypeTemplateListSchema = Type.Array(
  ListProfileObjectTypeTemplateItemSchema,
  { ref: 'ProfileObjectTypeTemplateList' },
)

export type ProfileObjectTypeTemplateList = Static<typeof ProfileObjectTypeTemplateListSchema>

export const ListProfileObjectTypeTemplatesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ProfileObjectTypeTemplateListSchema,
        Type.Any({ description: 'The list of ListProfileObjectType template instances.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'The pagination token from the previous ListObjectTypeTemplates API call. ',
        }),
      ]),
    ),
  },
  { ref: 'ListProfileObjectTypeTemplatesResponse' },
)

export type ListProfileObjectTypeTemplatesResponse = Static<
  typeof ListProfileObjectTypeTemplatesResponseSchema
>

export const ListProfileObjectTypeItemSchema = Type.Object(
  {
    ObjectTypeName: Type.Intersect([
      TypeNameSchema,
      Type.Any({ description: 'The name of the profile object type.' }),
    ]),
    Description: Type.Intersect([
      TextSchema,
      Type.Any({ description: 'Description of the profile object type.' }),
    ]),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the domain was created.' }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the domain was most recently edited.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListProfileObjectTypeItem', description: 'A ProfileObjectType instance.' },
)

export type ListProfileObjectTypeItem = Static<typeof ListProfileObjectTypeItemSchema>

export const ProfileObjectTypeListSchema = Type.Array(ListProfileObjectTypeItemSchema, {
  ref: 'ProfileObjectTypeList',
})

export type ProfileObjectTypeList = Static<typeof ProfileObjectTypeListSchema>

export const ListProfileObjectTypesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ProfileObjectTypeListSchema,
        Type.Any({ description: 'The list of ListProfileObjectTypes instances.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListProfileObjectTypesResponse' },
)

export type ListProfileObjectTypesResponse = Static<typeof ListProfileObjectTypesResponseSchema>

export const StringifiedJsonSchema = Type.String({
  ref: 'stringifiedJson',
  minLength: 1,
  maxLength: 256000,
})

export type StringifiedJson = Static<typeof StringifiedJsonSchema>

export const ListProfileObjectsItemSchema = Type.Object(
  {
    ObjectTypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({
          description:
            'Specifies the kind of object being added to a profile, such as "Salesforce-Account."',
        }),
      ]),
    ),
    ProfileObjectUniqueKey: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description: 'The unique identifier of the ProfileObject generated by the service.',
        }),
      ]),
    ),
    Object: Type.Optional(
      Type.Intersect([
        StringifiedJsonSchema,
        Type.Any({
          description: 'A JSON representation of a ProfileObject that belongs to a profile.',
        }),
      ]),
    ),
  },
  { ref: 'ListProfileObjectsItem', description: 'A ProfileObject in a list of ProfileObjects.' },
)

export type ListProfileObjectsItem = Static<typeof ListProfileObjectsItemSchema>

export const ProfileObjectListSchema = Type.Array(ListProfileObjectsItemSchema, {
  ref: 'ProfileObjectList',
})

export type ProfileObjectList = Static<typeof ProfileObjectListSchema>

export const ListProfileObjectsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ProfileObjectListSchema,
        Type.Any({ description: 'The list of ListProfileObject instances.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'The pagination token from the previous call to ListProfileObjects.',
        }),
      ]),
    ),
  },
  { ref: 'ListProfileObjectsResponse' },
)

export type ListProfileObjectsResponse = Static<typeof ListProfileObjectsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListWorkflowsItemSchema = Type.Object(
  {
    WorkflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({
        description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
      }),
    ]),
    WorkflowId: Type.Intersect([
      String1To255Schema,
      Type.Any({ description: 'Unique identifier for the workflow.' }),
    ]),
    Status: Type.Intersect([
      StatusSchema,
      Type.Any({ description: 'Status of workflow execution.' }),
    ]),
    StatusDescription: Type.Intersect([
      String1To255Schema,
      Type.Any({ description: 'Description for workflow execution status.' }),
    ]),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Creation timestamp for workflow.' }),
    ]),
    LastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Last updated timestamp for workflow.' }),
    ]),
  },
  { ref: 'ListWorkflowsItem', description: 'A workflow in list of workflows.' },
)

export type ListWorkflowsItem = Static<typeof ListWorkflowsItemSchema>

export const WorkflowListSchema = Type.Array(ListWorkflowsItemSchema, { ref: 'WorkflowList' })

export type WorkflowList = Static<typeof WorkflowListSchema>

export const ListWorkflowsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        WorkflowListSchema,
        Type.Any({ description: 'List containing workflow details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListWorkflowsResponse' },
)

export type ListWorkflowsResponse = Static<typeof ListWorkflowsResponseSchema>

export const MergeProfilesResponseSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'A message that indicates the merge request is complete.' }),
      ]),
    ),
  },
  { ref: 'MergeProfilesResponse' },
)

export type MergeProfilesResponse = Static<typeof MergeProfilesResponseSchema>

export const AttributeSourceIdMapSchema = Type.Record(Type.String(), UuidSchema, {
  ref: 'AttributeSourceIdMap',
})

export type AttributeSourceIdMap = Static<typeof AttributeSourceIdMapSchema>

export const PutIntegrationResponseSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name of the domain.' }),
    ]),
    Uri: Type.Intersect([
      String1To255Schema,
      Type.Any({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    ]),
    ObjectTypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({ description: 'The name of the profile object type.' }),
      ]),
    ),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was created.' }),
    ]),
    LastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was most recently edited.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
    ObjectTypeNames: Type.Optional(
      Type.Intersect([
        ObjectTypeNamesSchema,
        Type.Any({
          description:
            'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        }),
      ]),
    ),
    WorkflowId: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'Unique identifier for the workflow.' }),
      ]),
    ),
    IsUnstructured: Type.Optional(
      Type.Intersect([
        OptionalBooleanSchema,
        Type.Any({
          description:
            "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
        }),
      ]),
    ),
  },
  { ref: 'PutIntegrationResponse' },
)

export type PutIntegrationResponse = Static<typeof PutIntegrationResponseSchema>

export const PutProfileObjectResponseSchema = Type.Object(
  {
    ProfileObjectUniqueKey: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description: 'The unique identifier of the profile object generated by the service.',
        }),
      ]),
    ),
  },
  { ref: 'PutProfileObjectResponse' },
)

export type PutProfileObjectResponse = Static<typeof PutProfileObjectResponseSchema>

export const PutProfileObjectTypeResponseSchema = Type.Object(
  {
    ObjectTypeName: Type.Intersect([
      TypeNameSchema,
      Type.Any({ description: 'The name of the profile object type.' }),
    ]),
    Description: Type.Intersect([
      TextSchema,
      Type.Any({ description: 'Description of the profile object type.' }),
    ]),
    TemplateId: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'A unique identifier for the object template.' }),
      ]),
    ),
    ExpirationDays: Type.Optional(
      Type.Intersect([
        ExpirationDaysIntegerSchema,
        Type.Any({ description: 'The number of days until the data in the object expires.' }),
      ]),
    ),
    EncryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        }),
      ]),
    ),
    AllowProfileCreation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        }),
      ]),
    ),
    SourceLastUpdatedTimestampFormat: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up in fields that were parsed using <a href="https://docs.oracle.com/javase/10/docs/api/java/text/SimpleDateFormat.html">SimpleDateFormat</a>. If you have <code>sourceLastUpdatedTimestamp</code> in your field, you must set up <code>sourceLastUpdatedTimestampFormat</code>.',
        }),
      ]),
    ),
    Fields: Type.Optional(
      Type.Intersect([
        FieldMapSchema,
        Type.Any({ description: 'A map of the name and ObjectType field.' }),
      ]),
    ),
    Keys: Type.Optional(
      Type.Intersect([
        KeyMapSchema,
        Type.Any({
          description: 'A list of unique keys that can be used to map data to the profile.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the domain was created.' }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the domain was most recently edited.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'PutProfileObjectTypeResponse' },
)

export type PutProfileObjectTypeResponse = Static<typeof PutProfileObjectTypeResponseSchema>

export const String1To1000Schema = Type.String({
  ref: 'string1To1000',
  minLength: 1,
  maxLength: 1000,
})

export type String1To1000 = Static<typeof String1To1000Schema>

export const PartyTypeSchema = Type.Union(
  [Type.Literal('INDIVIDUAL'), Type.Literal('BUSINESS'), Type.Literal('OTHER')],
  { ref: 'PartyType', deprecated: true },
)

export type PartyType = Static<typeof PartyTypeSchema>

export const GenderSchema = Type.Union(
  [Type.Literal('MALE'), Type.Literal('FEMALE'), Type.Literal('UNSPECIFIED')],
  { ref: 'Gender', deprecated: true },
)

export type Gender = Static<typeof GenderSchema>

export const AddressSchema = Type.Object(
  {
    Address1: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The first line of a customer address.' }),
      ]),
    ),
    Address2: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The second line of a customer address.' }),
      ]),
    ),
    Address3: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The third line of a customer address.' }),
      ]),
    ),
    Address4: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The fourth line of a customer address.' }),
      ]),
    ),
    City: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The city in which a customer lives.' }),
      ]),
    ),
    County: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The county in which a customer lives.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The state in which a customer lives.' }),
      ]),
    ),
    Province: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The province in which a customer lives.' }),
      ]),
    ),
    Country: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The country in which a customer lives.' }),
      ]),
    ),
    PostalCode: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The postal code of a customer address.' }),
      ]),
    ),
  },
  {
    ref: 'Address',
    description:
      'A generic address associated with the customer that is not mailing, shipping, or billing.',
  },
)

export type Address = Static<typeof AddressSchema>

export const AttributesSchema = Type.Record(Type.String(), String1To255Schema, {
  ref: 'Attributes',
})

export type Attributes = Static<typeof AttributesSchema>

export const FoundByKeyValueSchema = Type.Object(
  {
    KeyName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'A searchable identifier of a customer profile.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([RequestValueListSchema, Type.Any({ description: 'A list of key values.' })]),
    ),
  },
  {
    ref: 'FoundByKeyValue',
    description:
      'A data type pair that consists of a <code>KeyName</code> and <code>Values</code> list that were used to find a profile returned in response to a <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request. ',
  },
)

export type FoundByKeyValue = Static<typeof FoundByKeyValueSchema>

export const FoundByListSchema = Type.Array(FoundByKeyValueSchema, {
  ref: 'foundByList',
  minItems: 1,
  maxItems: 5,
})

export type FoundByList = Static<typeof FoundByListSchema>

export const ProfileSchema = Type.Object(
  {
    ProfileId: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'The unique identifier of a customer profile.' }),
      ]),
    ),
    AccountNumber: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'A unique account number that you have given to the customer.' }),
      ]),
    ),
    AdditionalInformation: Type.Optional(
      Type.Intersect([
        String1To1000Schema,
        Type.Any({ description: 'Any additional information relevant to the customer’s profile.' }),
      ]),
    ),
    PartyType: Type.Optional(
      Type.Intersect([
        PartyTypeSchema,
        Type.Any({ description: 'The type of profile used to describe the customer.' }),
      ]),
    ),
    BusinessName: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The name of the customer’s business.' }),
      ]),
    ),
    FirstName: Type.Optional(
      Type.Intersect([String1To255Schema, Type.Any({ description: 'The customer’s first name.' })]),
    ),
    MiddleName: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s middle name.' }),
      ]),
    ),
    LastName: Type.Optional(
      Type.Intersect([String1To255Schema, Type.Any({ description: 'The customer’s last name.' })]),
    ),
    BirthDate: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s birth date. ' }),
      ]),
    ),
    Gender: Type.Optional(
      Type.Intersect([
        GenderSchema,
        Type.Any({ description: 'The gender with which the customer identifies. ' }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            "The customer's phone number, which has not been specified as a mobile, home, or business number.",
        }),
      ]),
    ),
    MobilePhoneNumber: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s mobile phone number.' }),
      ]),
    ),
    HomePhoneNumber: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s home phone number.' }),
      ]),
    ),
    BusinessPhoneNumber: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s home phone number.' }),
      ]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            'The customer’s email address, which has not been specified as a personal or business address. ',
        }),
      ]),
    ),
    PersonalEmailAddress: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s personal email address.' }),
      ]),
    ),
    BusinessEmailAddress: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s business email address.' }),
      ]),
    ),
    Address: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        }),
      ]),
    ),
    ShippingAddress: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({ description: 'The customer’s shipping address.' }),
      ]),
    ),
    MailingAddress: Type.Optional(
      Type.Intersect([AddressSchema, Type.Any({ description: 'The customer’s mailing address.' })]),
    ),
    BillingAddress: Type.Optional(
      Type.Intersect([AddressSchema, Type.Any({ description: 'The customer’s billing address.' })]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({ description: 'A key value pair of attributes of a customer profile.' }),
      ]),
    ),
    FoundByItems: Type.Optional(
      Type.Intersect([
        FoundByListSchema,
        Type.Any({
          description:
            '<p>A list of items used to find a profile returned in a <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> response. An item is a key-value(s) pair that matches an attribute in the profile.</p> <p>If the optional <code>AdditionalSearchKeys</code> parameter was included in the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request, the <code>FoundByItems</code> list should be interpreted based on the <code>LogicalOperator</code> used in the request:</p> <ul> <li> <p> <code>AND</code> - The profile included in the response matched all of the search keys specified in the request. The <code>FoundByItems</code> will include all of the key-value(s) pairs that were specified in the request (as this is a requirement of <code>AND</code> search logic).</p> </li> <li> <p> <code>OR</code> - The profile included in the response matched at least one of the search keys specified in the request. The <code>FoundByItems</code> will include each of the key-value(s) pairs that the profile was found by.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if the <code>LogicalOperator</code> parameter is not included in the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request.</p>',
        }),
      ]),
    ),
    PartyTypeString: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'An alternative to PartyType which accepts any string as input.' }),
      ]),
    ),
    GenderString: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'An alternative to Gender which accepts any string as input.' }),
      ]),
    ),
  },
  { ref: 'Profile', description: 'The standard profile of a customer.' },
)

export type Profile = Static<typeof ProfileSchema>

export const ProfileListSchema = Type.Array(ProfileSchema, { ref: 'ProfileList' })

export type ProfileList = Static<typeof ProfileListSchema>

export const SearchProfilesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ProfileListSchema,
        Type.Any({ description: 'The list of Profiles matching the search criteria.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'The pagination token from the previous SearchProfiles API call.',
        }),
      ]),
    ),
  },
  { ref: 'SearchProfilesResponse' },
)

export type SearchProfilesResponse = Static<typeof SearchProfilesResponseSchema>

export const AdditionalSearchKeySchema = Type.Object(
  {
    KeyName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A searchable identifier of a customer profile.' }),
    ]),
    Values: Type.Intersect([
      RequestValueListSchema,
      Type.Any({ description: 'A list of key values.' }),
    ]),
  },
  {
    ref: 'AdditionalSearchKey',
    description:
      'A data type pair that consists of a <code>KeyName</code> and <code>Values</code> list that is used in conjunction with the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html#customerprofiles-SearchProfiles-request-KeyName">KeyName</a> and <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html#customerprofiles-SearchProfiles-request-Values">Values</a> parameters to search for profiles using the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> API.',
  },
)

export type AdditionalSearchKey = Static<typeof AdditionalSearchKeySchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateDomainResponseSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name of the domain.' }),
    ]),
    DefaultExpirationDays: Type.Optional(
      Type.Intersect([
        ExpirationDaysIntegerSchema,
        Type.Any({
          description: 'The default number of days until the data within the domain expires.',
        }),
      ]),
    ),
    DefaultEncryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        }),
      ]),
    ),
    DeadLetterQueueUrl: Type.Optional(
      Type.Intersect([
        SqsQueueUrlSchema,
        Type.Any({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
        }),
      ]),
    ),
    Matching: Type.Optional(
      Type.Intersect([
        MatchingResponseSchema,
        Type.Any({
          description:
            '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        }),
      ]),
    ),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was created.' }),
    ]),
    LastUpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp of when the domain was most recently edited.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDomainResponse' },
)

export type UpdateDomainResponse = Static<typeof UpdateDomainResponseSchema>

export const UpdateProfileResponseSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The unique identifier of a customer profile.' }),
    ]),
  },
  { ref: 'UpdateProfileResponse' },
)

export type UpdateProfileResponse = Static<typeof UpdateProfileResponseSchema>

export const String0To255Schema = Type.String({ ref: 'string0To255', minLength: 0, maxLength: 255 })

export type String0To255 = Static<typeof String0To255Schema>

export const AddProfileKeyRequestSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The unique identifier of a customer profile.' }),
    ]),
    KeyName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
      }),
    ]),
    Values: Type.Intersect([
      RequestValueListSchema,
      Type.Any({ description: 'A list of key values.' }),
    ]),
  },
  { ref: 'AddProfileKeyRequest' },
)

export type AddProfileKeyRequest = Static<typeof AddProfileKeyRequestSchema>

export const MatchingRequestSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      OptionalBooleanSchema,
      Type.Any({
        description: 'The flag that enables the matching process of duplicate profiles.',
      }),
    ]),
    JobSchedule: Type.Optional(
      Type.Intersect([
        JobScheduleSchema,
        Type.Any({
          description:
            'The day and time when do you want to start the Identity Resolution Job every week.',
        }),
      ]),
    ),
    AutoMerging: Type.Optional(
      Type.Intersect([
        AutoMergingSchema,
        Type.Any({ description: 'Configuration information about the auto-merging process.' }),
      ]),
    ),
    ExportingConfig: Type.Optional(
      Type.Intersect([
        ExportingConfigSchema,
        Type.Any({
          description:
            'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'MatchingRequest',
    description: 'The flag that enables the matching process of duplicate profiles.',
  },
)

export type MatchingRequest = Static<typeof MatchingRequestSchema>

export const CreateDomainRequestSchema = Type.Object(
  {
    DefaultExpirationDays: Type.Intersect([
      ExpirationDaysIntegerSchema,
      Type.Any({
        description: 'The default number of days until the data within the domain expires.',
      }),
    ]),
    DefaultEncryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        }),
      ]),
    ),
    DeadLetterQueueUrl: Type.Optional(
      Type.Intersect([
        SqsQueueUrlSchema,
        Type.Any({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        }),
      ]),
    ),
    Matching: Type.Optional(
      Type.Intersect([
        MatchingRequestSchema,
        Type.Any({
          description:
            '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDomainRequest' },
)

export type CreateDomainRequest = Static<typeof CreateDomainRequestSchema>

export const IntegrationConfigSchema = Type.Object(
  {
    AppflowIntegration: Type.Optional(
      Type.Intersect([
        AppflowIntegrationSchema,
        Type.Any({
          description: 'Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.',
        }),
      ]),
    ),
  },
  { ref: 'IntegrationConfig', description: 'Configuration data for integration workflow.' },
)

export type IntegrationConfig = Static<typeof IntegrationConfigSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:aws:iam:.*:[0-9]+:.*',
  maxLength: 512,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const CreateIntegrationWorkflowRequestSchema = Type.Object(
  {
    WorkflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({
        description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
      }),
    ]),
    IntegrationConfig: Type.Intersect([
      IntegrationConfigSchema,
      Type.Any({ description: 'Configuration data for integration workflow.' }),
    ]),
    ObjectTypeName: Type.Intersect([
      TypeNameSchema,
      Type.Any({ description: 'The name of the profile object type.' }),
    ]),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIntegrationWorkflowRequest' },
)

export type CreateIntegrationWorkflowRequest = Static<typeof CreateIntegrationWorkflowRequestSchema>

export const CreateProfileRequestSchema = Type.Object(
  {
    AccountNumber: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'A unique account number that you have given to the customer.' }),
      ]),
    ),
    AdditionalInformation: Type.Optional(
      Type.Intersect([
        String1To1000Schema,
        Type.Any({ description: 'Any additional information relevant to the customer’s profile.' }),
      ]),
    ),
    PartyType: Type.Optional(
      Type.Intersect([
        PartyTypeSchema,
        Type.Any({ description: 'The type of profile used to describe the customer.' }),
      ]),
    ),
    BusinessName: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The name of the customer’s business.' }),
      ]),
    ),
    FirstName: Type.Optional(
      Type.Intersect([String1To255Schema, Type.Any({ description: 'The customer’s first name.' })]),
    ),
    MiddleName: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s middle name.' }),
      ]),
    ),
    LastName: Type.Optional(
      Type.Intersect([String1To255Schema, Type.Any({ description: 'The customer’s last name.' })]),
    ),
    BirthDate: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s birth date. ' }),
      ]),
    ),
    Gender: Type.Optional(
      Type.Intersect([
        GenderSchema,
        Type.Any({ description: 'The gender with which the customer identifies. ' }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        }),
      ]),
    ),
    MobilePhoneNumber: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s mobile phone number.' }),
      ]),
    ),
    HomePhoneNumber: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s home phone number.' }),
      ]),
    ),
    BusinessPhoneNumber: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s business phone number.' }),
      ]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            'The customer’s email address, which has not been specified as a personal or business address. ',
        }),
      ]),
    ),
    PersonalEmailAddress: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s personal email address.' }),
      ]),
    ),
    BusinessEmailAddress: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The customer’s business email address.' }),
      ]),
    ),
    Address: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        }),
      ]),
    ),
    ShippingAddress: Type.Optional(
      Type.Intersect([
        AddressSchema,
        Type.Any({ description: 'The customer’s shipping address.' }),
      ]),
    ),
    MailingAddress: Type.Optional(
      Type.Intersect([AddressSchema, Type.Any({ description: 'The customer’s mailing address.' })]),
    ),
    BillingAddress: Type.Optional(
      Type.Intersect([AddressSchema, Type.Any({ description: 'The customer’s billing address.' })]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({ description: 'A key value pair of attributes of a customer profile.' }),
      ]),
    ),
    PartyTypeString: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            'An alternative to <code>PartyType</code> which accepts any string as input.',
        }),
      ]),
    ),
    GenderString: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description: 'An alternative to <code>Gender</code> which accepts any string as input.',
        }),
      ]),
    ),
  },
  { ref: 'CreateProfileRequest' },
)

export type CreateProfileRequest = Static<typeof CreateProfileRequestSchema>

export const DeleteDomainRequestSchema = Type.Object({}, { ref: 'DeleteDomainRequest' })

export type DeleteDomainRequest = Static<typeof DeleteDomainRequestSchema>

export const DeleteIntegrationRequestSchema = Type.Object(
  {
    Uri: Type.Intersect([
      String1To255Schema,
      Type.Any({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    ]),
  },
  { ref: 'DeleteIntegrationRequest' },
)

export type DeleteIntegrationRequest = Static<typeof DeleteIntegrationRequestSchema>

export const DeleteProfileKeyRequestSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The unique identifier of a customer profile.' }),
    ]),
    KeyName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A searchable identifier of a customer profile.' }),
    ]),
    Values: Type.Intersect([
      RequestValueListSchema,
      Type.Any({ description: 'A list of key values.' }),
    ]),
  },
  { ref: 'DeleteProfileKeyRequest' },
)

export type DeleteProfileKeyRequest = Static<typeof DeleteProfileKeyRequestSchema>

export const DeleteProfileObjectRequestSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The unique identifier of a customer profile.' }),
    ]),
    ProfileObjectUniqueKey: Type.Intersect([
      String1To255Schema,
      Type.Any({
        description: 'The unique identifier of the profile object generated by the service.',
      }),
    ]),
    ObjectTypeName: Type.Intersect([
      TypeNameSchema,
      Type.Any({ description: 'The name of the profile object type.' }),
    ]),
  },
  { ref: 'DeleteProfileObjectRequest' },
)

export type DeleteProfileObjectRequest = Static<typeof DeleteProfileObjectRequestSchema>

export const DeleteProfileObjectTypeRequestSchema = Type.Object(
  {},
  { ref: 'DeleteProfileObjectTypeRequest' },
)

export type DeleteProfileObjectTypeRequest = Static<typeof DeleteProfileObjectTypeRequestSchema>

export const DeleteProfileRequestSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The unique identifier of a customer profile.' }),
    ]),
  },
  { ref: 'DeleteProfileRequest' },
)

export type DeleteProfileRequest = Static<typeof DeleteProfileRequestSchema>

export const DeleteWorkflowRequestSchema = Type.Object({}, { ref: 'DeleteWorkflowRequest' })

export type DeleteWorkflowRequest = Static<typeof DeleteWorkflowRequestSchema>

export const FieldSourceProfileIdsSchema = Type.Object(
  {
    AccountNumber: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({
          description: 'A unique identifier for the account number field to be merged. ',
        }),
      ]),
    ),
    AdditionalInformation: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({
          description: 'A unique identifier for the additional information field to be merged.',
        }),
      ]),
    ),
    PartyType: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the party type field to be merged.' }),
      ]),
    ),
    BusinessName: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the business name field to be merged.' }),
      ]),
    ),
    FirstName: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the first name field to be merged.' }),
      ]),
    ),
    MiddleName: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the middle name field to be merged.' }),
      ]),
    ),
    LastName: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the last name field to be merged.' }),
      ]),
    ),
    BirthDate: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the birthdate field to be merged.' }),
      ]),
    ),
    Gender: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the gender field to be merged.' }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the phone number field to be merged.' }),
      ]),
    ),
    MobilePhoneNumber: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({
          description: 'A unique identifier for the mobile phone number field to be merged.',
        }),
      ]),
    ),
    HomePhoneNumber: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({
          description: 'A unique identifier for the home phone number field to be merged.',
        }),
      ]),
    ),
    BusinessPhoneNumber: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({
          description: 'A unique identifier for the business phone number field to be merged.',
        }),
      ]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the email address field to be merged.' }),
      ]),
    ),
    PersonalEmailAddress: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({
          description: 'A unique identifier for the personal email address field to be merged.',
        }),
      ]),
    ),
    BusinessEmailAddress: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the party type field to be merged.' }),
      ]),
    ),
    Address: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the party type field to be merged.' }),
      ]),
    ),
    ShippingAddress: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({
          description: 'A unique identifier for the shipping address field to be merged.',
        }),
      ]),
    ),
    MailingAddress: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({
          description: 'A unique identifier for the mailing address field to be merged.',
        }),
      ]),
    ),
    BillingAddress: Type.Optional(
      Type.Intersect([
        UuidSchema,
        Type.Any({ description: 'A unique identifier for the billing type field to be merged.' }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeSourceIdMapSchema,
        Type.Any({ description: 'A unique identifier for the attributes field to be merged.' }),
      ]),
    ),
  },
  {
    ref: 'FieldSourceProfileIds',
    description: 'A duplicate customer profile that is to be merged into a main profile. ',
  },
)

export type FieldSourceProfileIds = Static<typeof FieldSourceProfileIdsSchema>

export const GetAutoMergingPreviewRequestSchema = Type.Object(
  {
    Consolidation: Type.Intersect([
      ConsolidationSchema,
      Type.Any({ description: 'A list of matching attributes that represent matching criteria.' }),
    ]),
    ConflictResolution: Type.Intersect([
      ConflictResolutionSchema,
      Type.Any({
        description:
          'How the auto-merging process should resolve conflicts between different profiles.',
      }),
    ]),
    MinAllowedConfidenceScoreForMerging: Type.Optional(
      Type.Intersect([
        Double0To1Schema,
        Type.Any({
          description:
            'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
        }),
      ]),
    ),
  },
  { ref: 'GetAutoMergingPreviewRequest' },
)

export type GetAutoMergingPreviewRequest = Static<typeof GetAutoMergingPreviewRequestSchema>

export const GetDomainRequestSchema = Type.Object({}, { ref: 'GetDomainRequest' })

export type GetDomainRequest = Static<typeof GetDomainRequestSchema>

export const GetIdentityResolutionJobRequestSchema = Type.Object(
  {},
  { ref: 'GetIdentityResolutionJobRequest' },
)

export type GetIdentityResolutionJobRequest = Static<typeof GetIdentityResolutionJobRequestSchema>

export const GetIntegrationRequestSchema = Type.Object(
  {
    Uri: Type.Intersect([
      String1To255Schema,
      Type.Any({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    ]),
  },
  { ref: 'GetIntegrationRequest' },
)

export type GetIntegrationRequest = Static<typeof GetIntegrationRequestSchema>

export const MaxSize100Schema = Type.Integer({ ref: 'maxSize100', minimum: 1, maximum: 100 })

export type MaxSize100 = Static<typeof MaxSize100Schema>

export const GetMatchesRequestSchema = Type.Object({}, { ref: 'GetMatchesRequest' })

export type GetMatchesRequest = Static<typeof GetMatchesRequestSchema>

export const GetProfileObjectTypeRequestSchema = Type.Object(
  {},
  { ref: 'GetProfileObjectTypeRequest' },
)

export type GetProfileObjectTypeRequest = Static<typeof GetProfileObjectTypeRequestSchema>

export const GetProfileObjectTypeTemplateRequestSchema = Type.Object(
  {},
  { ref: 'GetProfileObjectTypeTemplateRequest' },
)

export type GetProfileObjectTypeTemplateRequest = Static<
  typeof GetProfileObjectTypeTemplateRequestSchema
>

export const GetWorkflowRequestSchema = Type.Object({}, { ref: 'GetWorkflowRequest' })

export type GetWorkflowRequest = Static<typeof GetWorkflowRequestSchema>

export const GetWorkflowStepsRequestSchema = Type.Object({}, { ref: 'GetWorkflowStepsRequest' })

export type GetWorkflowStepsRequest = Static<typeof GetWorkflowStepsRequestSchema>

export const ListAccountIntegrationsRequestSchema = Type.Object(
  {
    Uri: Type.Intersect([
      String1To255Schema,
      Type.Any({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    ]),
  },
  { ref: 'ListAccountIntegrationsRequest' },
)

export type ListAccountIntegrationsRequest = Static<typeof ListAccountIntegrationsRequestSchema>

export const ListDomainsRequestSchema = Type.Object({}, { ref: 'ListDomainsRequest' })

export type ListDomainsRequest = Static<typeof ListDomainsRequestSchema>

export const ListIdentityResolutionJobsRequestSchema = Type.Object(
  {},
  { ref: 'ListIdentityResolutionJobsRequest' },
)

export type ListIdentityResolutionJobsRequest = Static<
  typeof ListIdentityResolutionJobsRequestSchema
>

export const ListIntegrationsRequestSchema = Type.Object({}, { ref: 'ListIntegrationsRequest' })

export type ListIntegrationsRequest = Static<typeof ListIntegrationsRequestSchema>

export const ListProfileObjectTypeTemplatesRequestSchema = Type.Object(
  {},
  { ref: 'ListProfileObjectTypeTemplatesRequest' },
)

export type ListProfileObjectTypeTemplatesRequest = Static<
  typeof ListProfileObjectTypeTemplatesRequestSchema
>

export const ListProfileObjectTypesRequestSchema = Type.Object(
  {},
  { ref: 'ListProfileObjectTypesRequest' },
)

export type ListProfileObjectTypesRequest = Static<typeof ListProfileObjectTypesRequestSchema>

export const ObjectFilterSchema = Type.Object(
  {
    KeyName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
      }),
    ]),
    Values: Type.Intersect([
      RequestValueListSchema,
      Type.Any({ description: 'A list of key values.' }),
    ]),
  },
  {
    ref: 'ObjectFilter',
    description:
      'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
  },
)

export type ObjectFilter = Static<typeof ObjectFilterSchema>

export const ListProfileObjectsRequestSchema = Type.Object(
  {
    ObjectTypeName: Type.Intersect([
      TypeNameSchema,
      Type.Any({ description: 'The name of the profile object type.' }),
    ]),
    ProfileId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The unique identifier of a customer profile.' }),
    ]),
    ObjectFilter: Type.Optional(
      Type.Intersect([
        ObjectFilterSchema,
        Type.Any({
          description:
            'Applies a filter to the response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
        }),
      ]),
    ),
  },
  { ref: 'ListProfileObjectsRequest' },
)

export type ListProfileObjectsRequest = Static<typeof ListProfileObjectsRequestSchema>

export const TagArnSchema = Type.String({
  ref: 'TagArn',
  pattern: '^arn:[a-z0-9]{1,10}:profile',
  maxLength: 256,
})

export type TagArn = Static<typeof TagArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListWorkflowsRequestSchema = Type.Object(
  {
    WorkflowType: Type.Optional(
      Type.Intersect([
        WorkflowTypeSchema,
        Type.Any({
          description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'Status of workflow execution.' })]),
    ),
    QueryStartDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Retrieve workflows started after timestamp.' }),
      ]),
    ),
    QueryEndDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Retrieve workflows ended after timestamp.' }),
      ]),
    ),
  },
  { ref: 'ListWorkflowsRequest' },
)

export type ListWorkflowsRequest = Static<typeof ListWorkflowsRequestSchema>

export const ProfileIdToBeMergedListSchema = Type.Array(UuidSchema, {
  ref: 'ProfileIdToBeMergedList',
  minItems: 1,
  maxItems: 20,
})

export type ProfileIdToBeMergedList = Static<typeof ProfileIdToBeMergedListSchema>

export const MergeProfilesRequestSchema = Type.Object(
  {
    MainProfileId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The identifier of the profile to be taken.' }),
    ]),
    ProfileIdsToBeMerged: Type.Intersect([
      ProfileIdToBeMergedListSchema,
      Type.Any({ description: 'The identifier of the profile to be merged into MainProfileId.' }),
    ]),
    FieldSourceProfileIds: Type.Optional(
      Type.Intersect([
        FieldSourceProfileIdsSchema,
        Type.Any({
          description:
            'The identifiers of the fields in the profile that has the information you want to apply to the merge. For example, say you want to merge EmailAddress from Profile1 into MainProfile. This would be the identifier of the EmailAddress field in Profile1. ',
        }),
      ]),
    ),
  },
  { ref: 'MergeProfilesRequest' },
)

export type MergeProfilesRequest = Static<typeof MergeProfilesRequestSchema>

export const OperatorPropertiesKeysSchema = Type.Union(
  [
    Type.Literal('VALUE'),
    Type.Literal('VALUES'),
    Type.Literal('DATA_TYPE'),
    Type.Literal('UPPER_BOUND'),
    Type.Literal('LOWER_BOUND'),
    Type.Literal('SOURCE_DATA_TYPE'),
    Type.Literal('DESTINATION_DATA_TYPE'),
    Type.Literal('VALIDATION_ACTION'),
    Type.Literal('MASK_VALUE'),
    Type.Literal('MASK_LENGTH'),
    Type.Literal('TRUNCATE_LENGTH'),
    Type.Literal('MATH_OPERATION_FIELDS_ORDER'),
    Type.Literal('CONCAT_FORMAT'),
    Type.Literal('SUBFIELD_CATEGORY_MAP'),
  ],
  { ref: 'OperatorPropertiesKeys' },
)

export type OperatorPropertiesKeys = Static<typeof OperatorPropertiesKeysSchema>

export const PutIntegrationRequestSchema = Type.Object(
  {
    Uri: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({ description: 'The URI of the S3 bucket or any other type of data source.' }),
      ]),
    ),
    ObjectTypeName: Type.Optional(
      Type.Intersect([
        TypeNameSchema,
        Type.Any({ description: 'The name of the profile object type.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
    FlowDefinition: Type.Optional(
      Type.Intersect([
        FlowDefinitionSchema,
        Type.Any({
          description:
            'The configuration that controls how Customer Profiles retrieves data from the source.',
        }),
      ]),
    ),
    ObjectTypeNames: Type.Optional(
      Type.Intersect([
        ObjectTypeNamesSchema,
        Type.Any({
          description:
            'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        }),
      ]),
    ),
  },
  { ref: 'PutIntegrationRequest' },
)

export type PutIntegrationRequest = Static<typeof PutIntegrationRequestSchema>

export const PutProfileObjectRequestSchema = Type.Object(
  {
    ObjectTypeName: Type.Intersect([
      TypeNameSchema,
      Type.Any({ description: 'The name of the profile object type.' }),
    ]),
    Object: Type.Intersect([
      StringifiedJsonSchema,
      Type.Any({ description: 'A string that is serialized from a JSON object.' }),
    ]),
  },
  { ref: 'PutProfileObjectRequest' },
)

export type PutProfileObjectRequest = Static<typeof PutProfileObjectRequestSchema>

export const PutProfileObjectTypeRequestSchema = Type.Object(
  {
    Description: Type.Intersect([
      TextSchema,
      Type.Any({ description: 'Description of the profile object type.' }),
    ]),
    TemplateId: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
        }),
      ]),
    ),
    ExpirationDays: Type.Optional(
      Type.Intersect([
        ExpirationDaysIntegerSchema,
        Type.Any({ description: 'The number of days until the data in the object expires.' }),
      ]),
    ),
    EncryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        }),
      ]),
    ),
    AllowProfileCreation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        }),
      ]),
    ),
    SourceLastUpdatedTimestampFormat: Type.Optional(
      Type.Intersect([
        String1To255Schema,
        Type.Any({
          description:
            'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
        }),
      ]),
    ),
    Fields: Type.Optional(
      Type.Intersect([
        FieldMapSchema,
        Type.Any({ description: 'A map of the name and ObjectType field.' }),
      ]),
    ),
    Keys: Type.Optional(
      Type.Intersect([
        KeyMapSchema,
        Type.Any({
          description: 'A list of unique keys that can be used to map data to the profile.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'PutProfileObjectTypeRequest' },
)

export type PutProfileObjectTypeRequest = Static<typeof PutProfileObjectTypeRequestSchema>

export const AdditionalSearchKeysListSchema = Type.Array(AdditionalSearchKeySchema, {
  ref: 'additionalSearchKeysList',
  minItems: 1,
  maxItems: 4,
})

export type AdditionalSearchKeysList = Static<typeof AdditionalSearchKeysListSchema>

export const LogicalOperatorSchema = Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
  ref: 'logicalOperator',
})

export type LogicalOperator = Static<typeof LogicalOperatorSchema>

export const SearchProfilesRequestSchema = Type.Object(
  {
    KeyName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
      }),
    ]),
    Values: Type.Intersect([
      RequestValueListSchema,
      Type.Any({ description: 'A list of key values.' }),
    ]),
    AdditionalSearchKeys: Type.Optional(
      Type.Intersect([
        AdditionalSearchKeysListSchema,
        Type.Any({
          description:
            'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
        }),
      ]),
    ),
    LogicalOperator: Type.Optional(
      Type.Intersect([
        LogicalOperatorSchema,
        Type.Any({
          description:
            '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'SearchProfilesRequest' },
)

export type SearchProfilesRequest = Static<typeof SearchProfilesRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description: 'The tags used to organize, track, or control access for this resource.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAddressSchema = Type.Object(
  {
    Address1: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The first line of a customer address.' }),
      ]),
    ),
    Address2: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The second line of a customer address.' }),
      ]),
    ),
    Address3: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The third line of a customer address.' }),
      ]),
    ),
    Address4: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The fourth line of a customer address.' }),
      ]),
    ),
    City: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The city in which a customer lives.' }),
      ]),
    ),
    County: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The county in which a customer lives.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The state in which a customer lives.' }),
      ]),
    ),
    Province: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The province in which a customer lives.' }),
      ]),
    ),
    Country: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The country in which a customer lives.' }),
      ]),
    ),
    PostalCode: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The postal code of a customer address.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateAddress',
    description: 'Updates associated with the address properties of a customer profile.',
  },
)

export type UpdateAddress = Static<typeof UpdateAddressSchema>

export const UpdateAttributesSchema = Type.Record(Type.String(), String0To255Schema, {
  ref: 'UpdateAttributes',
})

export type UpdateAttributes = Static<typeof UpdateAttributesSchema>

export const UpdateDomainRequestSchema = Type.Object(
  {
    DefaultExpirationDays: Type.Optional(
      Type.Intersect([
        ExpirationDaysIntegerSchema,
        Type.Any({
          description: 'The default number of days until the data within the domain expires.',
        }),
      ]),
    ),
    DefaultEncryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
        }),
      ]),
    ),
    DeadLetterQueueUrl: Type.Optional(
      Type.Intersect([
        SqsQueueUrlSchema,
        Type.Any({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        }),
      ]),
    ),
    Matching: Type.Optional(
      Type.Intersect([
        MatchingRequestSchema,
        Type.Any({
          description:
            '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDomainRequest' },
)

export type UpdateDomainRequest = Static<typeof UpdateDomainRequestSchema>

export const String0To1000Schema = Type.String({
  ref: 'string0To1000',
  minLength: 0,
  maxLength: 1000,
})

export type String0To1000 = Static<typeof String0To1000Schema>

export const UpdateProfileRequestSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      UuidSchema,
      Type.Any({ description: 'The unique identifier of a customer profile.' }),
    ]),
    AdditionalInformation: Type.Optional(
      Type.Intersect([
        String0To1000Schema,
        Type.Any({ description: 'Any additional information relevant to the customer’s profile.' }),
      ]),
    ),
    AccountNumber: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'A unique account number that you have given to the customer.' }),
      ]),
    ),
    PartyType: Type.Optional(
      Type.Intersect([
        PartyTypeSchema,
        Type.Any({ description: 'The type of profile used to describe the customer.' }),
      ]),
    ),
    BusinessName: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The name of the customer’s business.' }),
      ]),
    ),
    FirstName: Type.Optional(
      Type.Intersect([String0To255Schema, Type.Any({ description: 'The customer’s first name.' })]),
    ),
    MiddleName: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The customer’s middle name.' }),
      ]),
    ),
    LastName: Type.Optional(
      Type.Intersect([String0To255Schema, Type.Any({ description: 'The customer’s last name.' })]),
    ),
    BirthDate: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The customer’s birth date. ' }),
      ]),
    ),
    Gender: Type.Optional(
      Type.Intersect([
        GenderSchema,
        Type.Any({ description: 'The gender with which the customer identifies. ' }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({
          description:
            'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        }),
      ]),
    ),
    MobilePhoneNumber: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The customer’s mobile phone number.' }),
      ]),
    ),
    HomePhoneNumber: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The customer’s home phone number.' }),
      ]),
    ),
    BusinessPhoneNumber: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The customer’s business phone number.' }),
      ]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({
          description:
            'The customer’s email address, which has not been specified as a personal or business address. ',
        }),
      ]),
    ),
    PersonalEmailAddress: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The customer’s personal email address.' }),
      ]),
    ),
    BusinessEmailAddress: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({ description: 'The customer’s business email address.' }),
      ]),
    ),
    Address: Type.Optional(
      Type.Intersect([
        UpdateAddressSchema,
        Type.Any({
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        }),
      ]),
    ),
    ShippingAddress: Type.Optional(
      Type.Intersect([
        UpdateAddressSchema,
        Type.Any({ description: 'The customer’s shipping address.' }),
      ]),
    ),
    MailingAddress: Type.Optional(
      Type.Intersect([
        UpdateAddressSchema,
        Type.Any({ description: 'The customer’s mailing address.' }),
      ]),
    ),
    BillingAddress: Type.Optional(
      Type.Intersect([
        UpdateAddressSchema,
        Type.Any({ description: 'The customer’s billing address.' }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        UpdateAttributesSchema,
        Type.Any({ description: 'A key value pair of attributes of a customer profile.' }),
      ]),
    ),
    PartyTypeString: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({
          description:
            'An alternative to <code>PartyType</code> which accepts any string as input.',
        }),
      ]),
    ),
    GenderString: Type.Optional(
      Type.Intersect([
        String0To255Schema,
        Type.Any({
          description: 'An alternative to <code>Gender</code> which accepts any string as input.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateProfileRequest' },
)

export type UpdateProfileRequest = Static<typeof UpdateProfileRequestSchema>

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
