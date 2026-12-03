import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptInvitationResponseSchema = type({})

export type AcceptInvitationResponse = typeof AcceptInvitationResponseSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampIso8601 = typeof TimestampIso8601Schema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const BatchGetCustomDataIdentifierSummarySchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom data identifier.'),
  ),
  'createdAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
    ),
  ),
  'deleted?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the custom data identifier was deleted. If you delete a custom data identifier, Amazon Macie doesn't delete it permanently. Instead, it soft deletes the identifier.",
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The custom description of the custom data identifier.'),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the custom data identifier.'),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe('The custom name of the custom data identifier.'),
  ),
}).describe('Provides information about a custom data identifier.')

export type BatchGetCustomDataIdentifierSummary =
  typeof BatchGetCustomDataIdentifierSummarySchema.infer

export const ListOfBatchGetCustomDataIdentifierSummarySchema = type(
  BatchGetCustomDataIdentifierSummarySchema,
).array()

export type ListOfBatchGetCustomDataIdentifierSummary =
  typeof ListOfBatchGetCustomDataIdentifierSummarySchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const BatchGetCustomDataIdentifiersResponseSchema = type({
  'customDataIdentifiers?': type(ListOfBatchGetCustomDataIdentifierSummarySchema).and(
    type('unknown').describe(
      'An array of objects, one for each custom data identifier that matches the criteria specified in the request.',
    ),
  ),
  'notFoundIdentifierIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "An array of custom data identifier IDs, one for each custom data identifier that was specified in the request but doesn't correlate to an existing custom data identifier.",
    ),
  ),
})

export type BatchGetCustomDataIdentifiersResponse =
  typeof BatchGetCustomDataIdentifiersResponseSchema.infer

export const StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema = type(
  'string',
)
  .and(/^arn:(aws|aws-cn|aws-us-gov):macie2:[a-z1-9-]{9,20}:\d{12}:allow-list\/[a-z0-9]{22}$/)
  .narrow((data, ctx) => [...data].length >= 71 || ctx.mustBe('at least 71 characters'))
  .narrow((data, ctx) => [...data].length <= 89 || ctx.mustBe('at most 89 characters'))

export type StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922 =
  typeof StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema.infer

export const StringMin22Max22PatternAZ0922Schema = type('string')
  .and(/^[a-z0-9]{22}$/)
  .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))

export type StringMin22Max22PatternAZ0922 = typeof StringMin22Max22PatternAZ0922Schema.infer

export const CreateAllowListResponseSchema = type({
  'arn?': type(StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the allow list.'),
  ),
  'id?': type(StringMin22Max22PatternAZ0922Schema).and(
    type('unknown').describe('The unique identifier for the allow list.'),
  ),
})

export type CreateAllowListResponse = typeof CreateAllowListResponseSchema.infer

export const StringMin1Max512PatternSSSchema = type('string')
  .and(/^[\s\S]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type StringMin1Max512PatternSS = typeof StringMin1Max512PatternSSSchema.infer

export const StringMin3Max255PatternAZaZ093255Schema = type('string')
  .and(/^[A-Za-z0-9.\-_]{3,255}$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type StringMin3Max255PatternAZaZ093255 = typeof StringMin3Max255PatternAZaZ093255Schema.infer

export const StringMin1Max1024PatternSSSchema = type('string')
  .and(/^[\s\S]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type StringMin1Max1024PatternSS = typeof StringMin1Max1024PatternSSSchema.infer

export const S3WordsListSchema = type({
  bucketName: type(StringMin3Max255PatternAZaZ093255Schema).and(
    type('unknown').describe('The full name of the S3 bucket that contains the object.'),
  ),
  objectKey: type(StringMin1Max1024PatternSSSchema).and(
    type('unknown').describe('The full name (key) of the object.'),
  ),
}).describe('Provides information about an S3 object that lists specific text to ignore.')

export type S3WordsList = typeof S3WordsListSchema.infer

export const CreateClassificationJobResponseSchema = type({
  'jobArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the job.'),
  ),
  'jobId?': type(StringSchema).and(type('unknown').describe('The unique identifier for the job.')),
})

export type CreateClassificationJobResponse = typeof CreateClassificationJobResponseSchema.infer

export const JobComparatorSchema = type(
  "'EQ' | 'GT' | 'GTE' | 'LT' | 'LTE' | 'NE' | 'CONTAINS' | 'STARTS_WITH'",
).describe(
  'The operator to use in a condition. Depending on the type of condition, possible values are:',
)

export type JobComparator = typeof JobComparatorSchema.infer

export const SimpleCriterionKeyForJobSchema = type(
  "'ACCOUNT_ID' | 'S3_BUCKET_NAME' | 'S3_BUCKET_EFFECTIVE_PERMISSION' | 'S3_BUCKET_SHARED_ACCESS'",
).describe(
  'The property to use in a condition that determines whether an S3 bucket is included or excluded from a classification job. Valid values are:',
)

export type SimpleCriterionKeyForJob = typeof SimpleCriterionKeyForJobSchema.infer

export const SimpleCriterionForJobSchema = type({
  'comparator?': type(JobComparatorSchema).and(
    type('unknown').describe(
      'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
    ),
  ),
  'key?': type(SimpleCriterionKeyForJobSchema).and(
    type('unknown').describe('The property to use in the condition.'),
  ),
  'values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>An array that lists one or more values to use in the condition. If you specify multiple values, Amazon Macie uses OR logic to join the values. Valid values for each supported property (key) are:</p> <ul><li><p>ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services account that owns the bucket.</p></li> <li><p>S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketpublicaccess-effectivepermission">BucketPublicAccess.effectivePermission</a> property of a bucket.</p></li> <li><p>S3_BUCKET_NAME - A string that represents the name of a bucket.</p></li> <li><p>S3_BUCKET_SHARED_ACCESS - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketmetadata-sharedaccess">BucketMetadata.sharedAccess</a> property of a bucket.</p></li></ul> <p>Values are case sensitive. Also, Macie doesn\'t support use of partial values or wildcard characters in these values.</p>',
    ),
  ),
}).describe(
  'Specifies a property-based condition that determines whether an S3 bucket is included or excluded from a classification job.',
)

export type SimpleCriterionForJob = typeof SimpleCriterionForJobSchema.infer

export const TagCriterionPairForJobSchema = type({
  'key?': type(StringSchema).and(
    type('unknown').describe('The value for the tag key to use in the condition.'),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe('The tag value to use in the condition.'),
  ),
}).describe(
  " <p>Specifies a tag key, a tag value, or a tag key and value (as a pair) to use in a tag-based condition that determines whether an S3 bucket is included or excluded from a classification job. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based conditions.</p>",
)

export type TagCriterionPairForJob = typeof TagCriterionPairForJobSchema.infer

export const ListOfTagCriterionPairForJobSchema = type(TagCriterionPairForJobSchema).array()

export type ListOfTagCriterionPairForJob = typeof ListOfTagCriterionPairForJobSchema.infer

export const TagCriterionForJobSchema = type({
  'comparator?': type(JobComparatorSchema).and(
    type('unknown').describe(
      'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
    ),
  ),
  'tagValues?': type(ListOfTagCriterionPairForJobSchema).and(
    type('unknown').describe(
      'The tag keys, tag values, or tag key and value pairs to use in the condition.',
    ),
  ),
}).describe(
  'Specifies a tag-based condition that determines whether an S3 bucket is included or excluded from a classification job.',
)

export type TagCriterionForJob = typeof TagCriterionForJobSchema.infer

export const CriteriaForJobSchema = type({
  'simpleCriterion?': type(SimpleCriterionForJobSchema).and(
    type('unknown').describe(
      'A property-based condition that defines a property, operator, and one or more values for including or excluding buckets from the job.',
    ),
  ),
  'tagCriterion?': type(TagCriterionForJobSchema).and(
    type('unknown').describe(
      'A tag-based condition that defines an operator and tag keys, tag values, or tag key and value pairs for including or excluding buckets from the job.',
    ),
  ),
}).describe(
  'Specifies a property- or tag-based condition that defines criteria for including or excluding S3 buckets from a classification job.',
)

export type CriteriaForJob = typeof CriteriaForJobSchema.infer

export const ListOfCriteriaForJobSchema = type(CriteriaForJobSchema).array()

export type ListOfCriteriaForJob = typeof ListOfCriteriaForJobSchema.infer

export const CriteriaBlockForJobSchema = type({
  'and?': type(ListOfCriteriaForJobSchema).and(
    type('unknown').describe(
      'An array of conditions, one for each condition that determines which buckets to include or exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
    ),
  ),
}).describe(
  'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 buckets from a classification job.',
)

export type CriteriaBlockForJob = typeof CriteriaBlockForJobSchema.infer

export const S3BucketCriteriaForJobSchema = type({
  'excludes?': type(CriteriaBlockForJobSchema).and(
    type('unknown').describe(
      'The property- and tag-based conditions that determine which buckets to exclude from the job.',
    ),
  ),
  'includes?': type(CriteriaBlockForJobSchema).and(
    type('unknown').describe(
      'The property- and tag-based conditions that determine which buckets to include in the job.',
    ),
  ),
}).describe(
  'Specifies property- and tag-based conditions that define criteria for including or excluding S3 buckets from a classification job. Exclude conditions take precedence over include conditions.',
)

export type S3BucketCriteriaForJob = typeof S3BucketCriteriaForJobSchema.infer

export const S3BucketDefinitionForJobSchema = type({
  accountId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the Amazon Web Services account that owns the buckets.',
    ),
  ),
  buckets: type(ListOfStringSchema).and(
    type('unknown').describe('An array that lists the names of the buckets.'),
  ),
}).describe(
  'Specifies an Amazon Web Services account that owns S3 buckets for a classification job to analyze, and one or more specific buckets to analyze for that account.',
)

export type S3BucketDefinitionForJob = typeof S3BucketDefinitionForJobSchema.infer

export const ListOfS3BucketDefinitionForJobSchema = type(S3BucketDefinitionForJobSchema).array()

export type ListOfS3BucketDefinitionForJob = typeof ListOfS3BucketDefinitionForJobSchema.infer

export const ScopeFilterKeySchema = type(
  "'OBJECT_EXTENSION' | 'OBJECT_LAST_MODIFIED_DATE' | 'OBJECT_SIZE' | 'OBJECT_KEY'",
).describe(
  'The property to use in a condition that determines whether an S3 object is included or excluded from a classification job. Valid values are:',
)

export type ScopeFilterKey = typeof ScopeFilterKeySchema.infer

export const SimpleScopeTermSchema = type({
  'comparator?': type(JobComparatorSchema).and(
    type('unknown').describe(
      '<p>The operator to use in the condition. Valid values for each supported property (key) are:</p> <ul><li><p>OBJECT_EXTENSION - EQ (equals) or NE (not equals)</p></li> <li><p>OBJECT_KEY - STARTS_WITH</p></li> <li><p>OBJECT_LAST_MODIFIED_DATE - Any operator except CONTAINS</p></li> <li><p>OBJECT_SIZE - Any operator except CONTAINS</p></li></ul>',
    ),
  ),
  'key?': type(ScopeFilterKeySchema).and(
    type('unknown').describe('The object property to use in the condition.'),
  ),
  'values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "<p>An array that lists the values to use in the condition. If the value for the key property is OBJECT_EXTENSION or OBJECT_KEY, this array can specify multiple values and Amazon Macie uses OR logic to join the values. Otherwise, this array can specify only one value.</p> <p>Valid values for each supported property (key) are:</p> <ul><li><p>OBJECT_EXTENSION - A string that represents the file name extension of an object. For example: docx or pdf</p></li> <li><p>OBJECT_KEY - A string that represents the key prefix (folder name or path) of an object. For example: logs or awslogs/eventlogs. This value applies a condition to objects whose keys (names) begin with the specified value.</p></li> <li><p>OBJECT_LAST_MODIFIED_DATE - The date and time (in UTC and extended ISO 8601 format) when an object was created or last changed, whichever is latest. For example: 2020-09-28T14:31:13Z</p></li> <li><p>OBJECT_SIZE - An integer that represents the storage size (in bytes) of an object.</p></li></ul> <p>Macie doesn't support use of wildcard characters in these values. Also, string values are case sensitive.</p>",
    ),
  ),
}).describe(
  'Specifies a property-based condition that determines whether an S3 object is included or excluded from a classification job.',
)

export type SimpleScopeTerm = typeof SimpleScopeTermSchema.infer

export const TagValuePairSchema = type({
  'key?': type(StringSchema).and(
    type('unknown').describe('The value for the tag key to use in the condition.'),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe(
      'The tag value, associated with the specified tag key (key), to use in the condition. To specify only a tag key for a condition, specify the tag key for the key property and set this value to an empty string.',
    ),
  ),
}).describe(
  "Specifies a tag key or tag key and value pair to use in a tag-based condition that determines whether an S3 object is included or excluded from a classification job. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based conditions.",
)

export type TagValuePair = typeof TagValuePairSchema.infer

export const ListOfTagValuePairSchema = type(TagValuePairSchema).array()

export type ListOfTagValuePair = typeof ListOfTagValuePairSchema.infer

export const TagTargetSchema = type("'S3_OBJECT'").describe(
  'The type of object to apply a tag-based condition to. Valid values are:',
)

export type TagTarget = typeof TagTargetSchema.infer

export const TagScopeTermSchema = type({
  'comparator?': type(JobComparatorSchema).and(
    type('unknown').describe(
      'The operator to use in the condition. Valid values are EQ (equals) or NE (not equals).',
    ),
  ),
  'key?': type(StringSchema).and(
    type('unknown').describe(
      'The object property to use in the condition. The only valid value is TAG.',
    ),
  ),
  'tagValues?': type(ListOfTagValuePairSchema).and(
    type('unknown').describe(
      'The tag keys or tag key and value pairs to use in the condition. To specify only tag keys in a condition, specify the keys in this array and set the value for each associated tag value to an empty string.',
    ),
  ),
  'target?': type(TagTargetSchema).and(
    type('unknown').describe('The type of object to apply the condition to.'),
  ),
}).describe(
  'Specifies a tag-based condition that determines whether an S3 object is included or excluded from a classification job.',
)

export type TagScopeTerm = typeof TagScopeTermSchema.infer

export const JobScopeTermSchema = type({
  'simpleScopeTerm?': type(SimpleScopeTermSchema).and(
    type('unknown').describe(
      'A property-based condition that defines a property, operator, and one or more values for including or excluding objects from the job.',
    ),
  ),
  'tagScopeTerm?': type(TagScopeTermSchema).and(
    type('unknown').describe(
      'A tag-based condition that defines the operator and tag keys or tag key and value pairs for including or excluding objects from the job.',
    ),
  ),
}).describe(
  'Specifies a property- or tag-based condition that defines criteria for including or excluding S3 objects from a classification job. A JobScopeTerm object can contain only one simpleScopeTerm object or one tagScopeTerm object.',
)

export type JobScopeTerm = typeof JobScopeTermSchema.infer

export const ListOfJobScopeTermSchema = type(JobScopeTermSchema).array()

export type ListOfJobScopeTerm = typeof ListOfJobScopeTermSchema.infer

export const JobScopingBlockSchema = type({
  'and?': type(ListOfJobScopeTermSchema).and(
    type('unknown').describe(
      'An array of conditions, one for each property- or tag-based condition that determines which objects to include or exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
    ),
  ),
}).describe(
  'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 objects from a classification job.',
)

export type JobScopingBlock = typeof JobScopingBlockSchema.infer

export const ScopingSchema = type({
  'excludes?': type(JobScopingBlockSchema).and(
    type('unknown').describe(
      'The property- and tag-based conditions that determine which objects to exclude from the analysis.',
    ),
  ),
  'includes?': type(JobScopingBlockSchema).and(
    type('unknown').describe(
      'The property- and tag-based conditions that determine which objects to include in the analysis.',
    ),
  ),
}).describe(
  'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 objects from a classification job. Exclude conditions take precedence over include conditions.',
)

export type Scoping = typeof ScopingSchema.infer

export const DailyScheduleSchema = type({}).describe(
  'Specifies that a classification job runs once a day, every day. This is an empty object.',
)

export type DailySchedule = typeof DailyScheduleSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const MonthlyScheduleSchema = type({
  'dayOfMonth?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The numeric day of the month when Amazon Macie runs the job. This value can be an integer from 1 through 31.</p> <p>If this value exceeds the number of days in a certain month, Macie doesn't run the job that month. Macie runs the job only during months that have the specified day. For example, if this value is 31 and a month has only 30 days, Macie doesn't run the job that month. To run the job every month, specify a value that's less than 29.</p>",
    ),
  ),
}).describe('Specifies a monthly recurrence pattern for running a classification job.')

export type MonthlySchedule = typeof MonthlyScheduleSchema.infer

export const DayOfWeekSchema = type(
  "'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY'",
)

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const WeeklyScheduleSchema = type({
  'dayOfWeek?': type(DayOfWeekSchema).and(
    type('unknown').describe('The day of the week when Amazon Macie runs the job.'),
  ),
}).describe('Specifies a weekly recurrence pattern for running a classification job.')

export type WeeklySchedule = typeof WeeklyScheduleSchema.infer

export const CreateCustomDataIdentifierResponseSchema = type({
  'customDataIdentifierId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the custom data identifier that was created.',
    ),
  ),
})

export type CreateCustomDataIdentifierResponse =
  typeof CreateCustomDataIdentifierResponseSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const DataIdentifierSeveritySchema = type("'LOW' | 'MEDIUM' | 'HIGH'").describe(
  'The severity of a finding, ranging from LOW, for least severe, to HIGH, for most severe. Valid values are:',
)

export type DataIdentifierSeverity = typeof DataIdentifierSeveritySchema.infer

export const SeverityLevelSchema = type({
  occurrencesThreshold: type(LongSchema).and(
    type('unknown').describe(
      "The minimum number of occurrences of text that must match the custom data identifier's detection criteria in order to produce a finding with the specified severity (severity).",
    ),
  ),
  severity: type(DataIdentifierSeveritySchema).and(
    type('unknown').describe(
      'The severity to assign to a finding: if the number of occurrences is greater than or equal to the specified threshold (occurrencesThreshold); and, if applicable, the number of occurrences is less than the threshold for the next consecutive severity level for the custom data identifier, moving from LOW to HIGH.',
    ),
  ),
}).describe(
  "Specifies a severity level for findings that a custom data identifier produces. A severity level determines which severity is assigned to the findings, based on the number of occurrences of text that matches the custom data identifier's detection criteria.",
)

export type SeverityLevel = typeof SeverityLevelSchema.infer

export const CreateFindingsFilterResponseSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the filter that was created.'),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the filter that was created.'),
  ),
})

export type CreateFindingsFilterResponse = typeof CreateFindingsFilterResponseSchema.infer

export const CriterionAdditionalPropertiesSchema = type({
  'eq?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The value for the property matches (equals) the specified value. If you specify multiple values, Macie uses OR logic to join the values.',
    ),
  ),
  'eqExactMatch?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The value for the property exclusively matches (equals an exact match for) all the specified values. If you specify multiple values, Amazon Macie uses AND logic to join the values.</p> <p>You can use this operator with the following properties: customDataIdentifiers.detections.arn, customDataIdentifiers.detections.name, resourcesAffected.s3Bucket.tags.key, resourcesAffected.s3Bucket.tags.value, resourcesAffected.s3Object.tags.key, resourcesAffected.s3Object.tags.value, sensitiveData.category, and sensitiveData.detections.type.</p>',
    ),
  ),
  'gt?': type(LongSchema).and(
    type('unknown').describe('The value for the property is greater than the specified value.'),
  ),
  'gte?': type(LongSchema).and(
    type('unknown').describe(
      'The value for the property is greater than or equal to the specified value.',
    ),
  ),
  'lt?': type(LongSchema).and(
    type('unknown').describe('The value for the property is less than the specified value.'),
  ),
  'lte?': type(LongSchema).and(
    type('unknown').describe(
      'The value for the property is less than or equal to the specified value.',
    ),
  ),
  'neq?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "The value for the property doesn't match (doesn't equal) the specified value. If you specify multiple values, Macie uses OR logic to join the values.",
    ),
  ),
}).describe(
  'Specifies the operator to use in a property-based condition that filters the results of a query for findings. For detailed information and examples of each operator, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-filter-basics.html">Fundamentals of filtering findings</a> in the <i>Amazon Macie User Guide</i>.',
)

export type CriterionAdditionalProperties = typeof CriterionAdditionalPropertiesSchema.infer

export const CriterionSchema = type({ '[string]': CriterionAdditionalPropertiesSchema }).describe(
  'Specifies a condition that defines a property, operator, and one or more values to filter the results of a query for findings. The number of values depends on the property and operator specified by the condition. For information about defining filter conditions, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-filter-basics.html">Fundamentals of filtering findings</a> in the <i>Amazon Macie User Guide</i>.',
)

export type Criterion = typeof CriterionSchema.infer

export const ErrorCodeSchema = type("'ClientError' | 'InternalError'").describe(
  'The source of an issue or delay. Possible values are:',
)

export type ErrorCode = typeof ErrorCodeSchema.infer

export const UnprocessedAccountSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID for the account that the request applies to.',
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The source of the issue or delay in processing the request.'),
  ),
  'errorMessage?': type(StringSchema).and(
    type('unknown').describe("The reason why the request hasn't been processed."),
  ),
}).describe(
  " <p>Provides information about an account-related request that hasn't been processed.</p>",
)

export type UnprocessedAccount = typeof UnprocessedAccountSchema.infer

export const ListOfUnprocessedAccountSchema = type(UnprocessedAccountSchema).array()

export type ListOfUnprocessedAccount = typeof ListOfUnprocessedAccountSchema.infer

export const CreateInvitationsResponseSchema = type({
  'unprocessedAccounts?': type(ListOfUnprocessedAccountSchema).and(
    type('unknown').describe(
      "An array of objects, one for each account whose invitation hasn't been processed. Each object identifies the account and explains why the invitation hasn't been processed for the account.",
    ),
  ),
})

export type CreateInvitationsResponse = typeof CreateInvitationsResponseSchema.infer

export const CreateMemberResponseSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the account that was associated with the administrator account.',
    ),
  ),
})

export type CreateMemberResponse = typeof CreateMemberResponseSchema.infer

export const CreateSampleFindingsResponseSchema = type({})

export type CreateSampleFindingsResponse = typeof CreateSampleFindingsResponseSchema.infer

export const FindingTypeSchema = type(
  "'SensitiveData:S3Object/Multiple' | 'SensitiveData:S3Object/Financial' | 'SensitiveData:S3Object/Personal' | 'SensitiveData:S3Object/Credentials' | 'SensitiveData:S3Object/CustomIdentifier' | 'Policy:IAMUser/S3BucketPublic' | 'Policy:IAMUser/S3BucketSharedExternally' | 'Policy:IAMUser/S3BucketReplicatedExternally' | 'Policy:IAMUser/S3BucketEncryptionDisabled' | 'Policy:IAMUser/S3BlockPublicAccessDisabled' | 'Policy:IAMUser/S3BucketSharedWithCloudFront'",
).describe(
  'The type of finding. For details about each type, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-types.html">Types of Amazon Macie findings</a> in the <i>Amazon Macie User Guide</i>. Possible values are:',
)

export type FindingType = typeof FindingTypeSchema.infer

export const DeclineInvitationsResponseSchema = type({
  'unprocessedAccounts?': type(ListOfUnprocessedAccountSchema).and(
    type('unknown').describe(
      "An array of objects, one for each account whose invitation hasn't been declined. Each object identifies the account and explains why the request hasn't been processed for that account.",
    ),
  ),
})

export type DeclineInvitationsResponse = typeof DeclineInvitationsResponseSchema.infer

export const DeleteAllowListResponseSchema = type({})

export type DeleteAllowListResponse = typeof DeleteAllowListResponseSchema.infer

export const DeleteCustomDataIdentifierResponseSchema = type({})

export type DeleteCustomDataIdentifierResponse =
  typeof DeleteCustomDataIdentifierResponseSchema.infer

export const DeleteFindingsFilterResponseSchema = type({})

export type DeleteFindingsFilterResponse = typeof DeleteFindingsFilterResponseSchema.infer

export const DeleteInvitationsResponseSchema = type({
  'unprocessedAccounts?': type(ListOfUnprocessedAccountSchema).and(
    type('unknown').describe(
      "An array of objects, one for each account whose invitation hasn't been deleted. Each object identifies the account and explains why the request hasn't been processed for that account.",
    ),
  ),
})

export type DeleteInvitationsResponse = typeof DeleteInvitationsResponseSchema.infer

export const DeleteMemberResponseSchema = type({})

export type DeleteMemberResponse = typeof DeleteMemberResponseSchema.infer

export const AllowsUnencryptedObjectUploadsSchema = type("'TRUE' | 'FALSE' | 'UNKNOWN'")

export type AllowsUnencryptedObjectUploads = typeof AllowsUnencryptedObjectUploadsSchema.infer

export const BucketMetadataErrorCodeSchema = type("'ACCESS_DENIED'").describe(
  "The error code for an error that prevented Amazon Macie from retrieving and processing metadata from Amazon S3 for an S3 bucket and the bucket's objects.",
)

export type BucketMetadataErrorCode = typeof BucketMetadataErrorCodeSchema.infer

export const IsDefinedInJobSchema = type("'TRUE' | 'FALSE' | 'UNKNOWN'")

export type IsDefinedInJob = typeof IsDefinedInJobSchema.infer

export const IsMonitoredByJobSchema = type("'TRUE' | 'FALSE' | 'UNKNOWN'")

export type IsMonitoredByJob = typeof IsMonitoredByJobSchema.infer

export const JobDetailsSchema = type({
  'isDefinedInJob?': type(IsDefinedInJobSchema).and(
    type('unknown').describe(
      "<p>Specifies whether any one-time or recurring jobs are configured to analyze data in the bucket. Possible values are:</p> <ul><li><p>TRUE - The bucket is explicitly included in the bucket definition (S3BucketDefinitionForJob) for one or more jobs and at least one of those jobs has a status other than CANCELLED. Or the bucket matched the bucket criteria (S3BucketCriteriaForJob) for at least one job that previously ran.</p></li> <li><p>FALSE - The bucket isn't explicitly included in the bucket definition (S3BucketDefinitionForJob) for any jobs, all the jobs that explicitly include the bucket in their bucket definitions have a status of CANCELLED, or the bucket didn't match the bucket criteria (S3BucketCriteriaForJob) for any jobs that previously ran.</p></li> <li><p>UNKNOWN - An exception occurred when Amazon Macie attempted to retrieve job data for the bucket.</p></li></ul>",
    ),
  ),
  'isMonitoredByJob?': type(IsMonitoredByJobSchema).and(
    type('unknown').describe(
      "<p>Specifies whether any recurring jobs are configured to analyze data in the bucket. Possible values are:</p> <ul><li><p>TRUE - The bucket is explicitly included in the bucket definition (S3BucketDefinitionForJob) for one or more recurring jobs or the bucket matches the bucket criteria (S3BucketCriteriaForJob) for one or more recurring jobs. At least one of those jobs has a status other than CANCELLED.</p></li> <li><p>FALSE - The bucket isn't explicitly included in the bucket definition (S3BucketDefinitionForJob) for any recurring jobs, the bucket doesn't match the bucket criteria (S3BucketCriteriaForJob) for any recurring jobs, or all the recurring jobs that are configured to analyze data in the bucket have a status of CANCELLED.</p></li> <li><p>UNKNOWN - An exception occurred when Amazon Macie attempted to retrieve job data for the bucket.</p></li></ul>",
    ),
  ),
  'lastJobId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the job that ran most recently and is configured to analyze data in the bucket, either the latest run of a recurring job or the only run of a one-time job.</p> <p>This value is typically null if the value for the isDefinedInJob property is FALSE or UNKNOWN.</p>',
    ),
  ),
  'lastJobRunTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      '<p>The date and time, in UTC and extended ISO 8601 format, when the job (lastJobId) started. If the job is a recurring job, this value indicates when the most recent run started.</p> <p>This value is typically null if the value for the isDefinedInJob property is FALSE or UNKNOWN.</p>',
    ),
  ),
}).describe(
  'Specifies whether any one-time or recurring classification jobs are configured to analyze data in an S3 bucket, and, if so, the details of the job that ran most recently.',
)

export type JobDetails = typeof JobDetailsSchema.infer

export const ObjectCountByEncryptionTypeSchema = type({
  'customerManaged?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of objects that are encrypted with a customer-provided key. The objects use customer-provided server-side encryption (SSE-C).',
    ),
  ),
  'kmsManaged?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of objects that are encrypted with an KMS key, either an Amazon Web Services managed key or a customer managed key. The objects use KMS encryption (SSE-KMS).',
    ),
  ),
  's3Managed?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of objects that are encrypted with an Amazon S3 managed key. The objects use Amazon S3 managed encryption (SSE-S3).',
    ),
  ),
  'unencrypted?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of objects that use client-side encryption or aren't encrypted.",
    ),
  ),
  'unknown?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of objects that Amazon Macie doesn't have current encryption metadata for. Macie can't provide current data about the encryption settings for these objects.",
    ),
  ),
}).describe(
  "Provides information about the number of objects that are in an S3 bucket and use certain types of server-side encryption, use client-side encryption, or aren't encrypted.",
)

export type ObjectCountByEncryptionType = typeof ObjectCountByEncryptionTypeSchema.infer

export const EffectivePermissionSchema = type("'PUBLIC' | 'NOT_PUBLIC' | 'UNKNOWN'")

export type EffectivePermission = typeof EffectivePermissionSchema.infer

export const BlockPublicAccessSchema = type({
  'blockPublicAcls?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon S3 blocks public access control lists (ACLs) for the bucket and objects in the bucket.',
    ),
  ),
  'blockPublicPolicy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon S3 blocks public bucket policies for the bucket.',
    ),
  ),
  'ignorePublicAcls?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon S3 ignores public ACLs for the bucket and objects in the bucket.',
    ),
  ),
  'restrictPublicBuckets?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon S3 restricts public bucket policies for the bucket.',
    ),
  ),
}).describe(
  'Provides information about the block public access settings for an S3 bucket. These settings can apply to a bucket at the account or bucket level. For detailed information about each setting, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html">Blocking public access to your Amazon S3 storage</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
)

export type BlockPublicAccess = typeof BlockPublicAccessSchema.infer

export const AccountLevelPermissionsSchema = type({
  'blockPublicAccess?': type(BlockPublicAccessSchema).and(
    type('unknown').describe(
      'The block public access settings for the Amazon Web Services account that owns the bucket.',
    ),
  ),
}).describe(
  'Provides information about the account-level permissions settings that apply to an S3 bucket.',
)

export type AccountLevelPermissions = typeof AccountLevelPermissionsSchema.infer

export const AccessControlListSchema = type({
  'allowsPublicReadAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the ACL grants the general public with read access permissions for the bucket.',
    ),
  ),
  'allowsPublicWriteAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the ACL grants the general public with write access permissions for the bucket.',
    ),
  ),
}).describe(
  'Provides information about the permissions settings of the bucket-level access control list (ACL) for an S3 bucket.',
)

export type AccessControlList = typeof AccessControlListSchema.infer

export const BucketPolicySchema = type({
  'allowsPublicReadAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the bucket policy allows the general public to have read access to the bucket.',
    ),
  ),
  'allowsPublicWriteAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the bucket policy allows the general public to have write access to the bucket.',
    ),
  ),
}).describe(
  'Provides information about the permissions settings of the bucket policy for an S3 bucket.',
)

export type BucketPolicy = typeof BucketPolicySchema.infer

export const BucketLevelPermissionsSchema = type({
  'accessControlList?': type(AccessControlListSchema).and(
    type('unknown').describe(
      "The permissions settings of the access control list (ACL) for the bucket. This value is null if an ACL hasn't been defined for the bucket.",
    ),
  ),
  'blockPublicAccess?': type(BlockPublicAccessSchema).and(
    type('unknown').describe('The block public access settings for the bucket.'),
  ),
  'bucketPolicy?': type(BucketPolicySchema).and(
    type('unknown').describe(
      "The permissions settings of the bucket policy for the bucket. This value is null if a bucket policy hasn't been defined for the bucket.",
    ),
  ),
}).describe('Provides information about the bucket-level permissions settings for an S3 bucket.')

export type BucketLevelPermissions = typeof BucketLevelPermissionsSchema.infer

export const BucketPermissionConfigurationSchema = type({
  'accountLevelPermissions?': type(AccountLevelPermissionsSchema).and(
    type('unknown').describe('The account-level permissions settings that apply to the bucket.'),
  ),
  'bucketLevelPermissions?': type(BucketLevelPermissionsSchema).and(
    type('unknown').describe('The bucket-level permissions settings for the bucket.'),
  ),
}).describe(
  'Provides information about the account-level and bucket-level permissions settings for an S3 bucket.',
)

export type BucketPermissionConfiguration = typeof BucketPermissionConfigurationSchema.infer

export const BucketPublicAccessSchema = type({
  'effectivePermission?': type(EffectivePermissionSchema).and(
    type('unknown').describe(
      " <p>Specifies whether the bucket is publicly accessible due to the combination of permissions settings that apply to the bucket. Possible values are:</p> <ul><li><p>NOT_PUBLIC - The bucket isn't publicly accessible.</p></li> <li><p>PUBLIC - The bucket is publicly accessible.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket is publicly accessible.</p></li></ul>",
    ),
  ),
  'permissionConfiguration?': type(BucketPermissionConfigurationSchema).and(
    type('unknown').describe(
      'The account-level and bucket-level permissions settings for the bucket.',
    ),
  ),
}).describe(
  'Provides information about the permissions settings that determine whether an S3 bucket is publicly accessible.',
)

export type BucketPublicAccess = typeof BucketPublicAccessSchema.infer

export const ReplicationDetailsSchema = type({
  'replicated?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the bucket is configured to replicate one or more objects to any destination.',
    ),
  ),
  'replicatedExternally?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the bucket is configured to replicate one or more objects to a bucket for an Amazon Web Services account that isn't part of your Amazon Macie organization. An <i>Amazon Macie organization</i> is a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.",
    ),
  ),
  'replicationAccounts?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of Amazon Web Services account IDs, one for each Amazon Web Services account that owns a bucket that the bucket is configured to replicate one or more objects to.',
    ),
  ),
}).describe(
  'Provides information about settings that define whether one or more objects in an S3 bucket are replicated to S3 buckets for other Amazon Web Services accounts and, if so, which accounts.',
)

export type ReplicationDetails = typeof ReplicationDetailsSchema.infer

export const TypeSchema = type("'NONE' | 'AES256' | 'aws:kms'")

export type Type = typeof TypeSchema.infer

export const BucketServerSideEncryptionSchema = type({
  'kmsMasterKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) or unique identifier (key ID) for the KMS key that's used by default to encrypt objects that are added to the bucket. This value is null if the bucket is configured to use an Amazon S3 managed key to encrypt new objects.",
    ),
  ),
  'type?': type(TypeSchema).and(
    type('unknown').describe(
      "<p>The server-side encryption algorithm that's used by default to encrypt objects that are added to the bucket. Possible values are:</p> <ul><li><p>AES256 - New objects are encrypted with an Amazon S3 managed key. They use SSE-S3 encryption.</p></li> <li><p>aws:kms - New objects are encrypted with an KMS key (kmsMasterKeyId), either an Amazon Web Services managed key or a customer managed key. They use SSE-KMS encryption.</p></li> <li><p>NONE - The bucket's default encryption settings don't specify server-side encryption behavior for new objects.</p></li></ul>",
    ),
  ),
}).describe(
  'Provides information about the default server-side encryption settings for an S3 bucket. For detailed information about these settings, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html">Setting default server-side encryption behavior for Amazon S3 buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
)

export type BucketServerSideEncryption = typeof BucketServerSideEncryptionSchema.infer

export const SharedAccessSchema = type("'EXTERNAL' | 'INTERNAL' | 'NOT_SHARED' | 'UNKNOWN'")

export type SharedAccess = typeof SharedAccessSchema.infer

export const KeyValuePairSchema = type({
  'key?': type(StringSchema).and(
    type('unknown').describe(
      'One part of a key-value pair that comprises a tag. A tag key is a general label that acts as a category for more specific tag values.',
    ),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe(
      'One part of a key-value pair that comprises a tag. A tag value acts as a descriptor for a tag key. A tag value can be an empty string.',
    ),
  ),
}).describe(
  'Provides information about the tags that are associated with an S3 bucket or object. Each tag consists of a required tag key and an associated tag value.',
)

export type KeyValuePair = typeof KeyValuePairSchema.infer

export const ListOfKeyValuePairSchema = type(KeyValuePairSchema).array()

export type ListOfKeyValuePair = typeof ListOfKeyValuePairSchema.infer

export const ObjectLevelStatisticsSchema = type({
  'fileType?': type(LongSchema).and(
    type('unknown').describe(
      "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects don't have a file name extension for a supported file or storage format.",
    ),
  ),
  'storageClass?': type(LongSchema).and(
    type('unknown').describe(
      "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects use an unsupported storage class.",
    ),
  ),
  'total?': type(LongSchema).and(
    type('unknown').describe(
      "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects use an unsupported storage class or don't have a file name extension for a supported file or storage format.",
    ),
  ),
}).describe(
  "Provides information about the total storage size (in bytes) or number of objects that Amazon Macie can't analyze in one or more S3 buckets. In a BucketMetadata or MatchingBucket object, this data is for a specific bucket. In a GetBucketStatisticsResponse object, this data is aggregated for all the buckets in the query results. If versioning is enabled for a bucket, storage size values are based on the size of the latest version of each applicable object in the bucket.",
)

export type ObjectLevelStatistics = typeof ObjectLevelStatisticsSchema.infer

export const BucketMetadataSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the Amazon Web Services account that owns the bucket.',
    ),
  ),
  'allowsUnencryptedObjectUploads?': type(AllowsUnencryptedObjectUploadsSchema).and(
    type('unknown').describe(
      "<p>Specifies whether the bucket policy for the bucket requires server-side encryption of objects when objects are added to the bucket. Possible values are:</p> <ul><li><p>FALSE - The bucket policy requires server-side encryption of new objects. PutObject requests must include a valid server-side encryption header.</p></li> <li><p>TRUE - The bucket doesn't have a bucket policy or it has a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, it doesn't require PutObject requests to include a valid server-side encryption header.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket policy requires server-side encryption of new objects.</p></li></ul> <p>Valid server-side encryption headers are: x-amz-server-side-encryption with a value of AES256 or aws:kms, and x-amz-server-side-encryption-customer-algorithm with a value of AES256.</p>",
    ),
  ),
  'bucketArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the bucket.'),
  ),
  'bucketCreatedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when the bucket was created. This value can also indicate when changes such as edits to the bucket's policy were most recently made to the bucket.",
    ),
  ),
  'bucketName?': type(StringSchema).and(type('unknown').describe('The name of the bucket.')),
  'classifiableObjectCount?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
    ),
  ),
  'classifiableSizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of the objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for the bucket, Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
    ),
  ),
  'errorCode?': type(BucketMetadataErrorCodeSchema).and(
    type('unknown').describe(
      "The error code for an error that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. If this value is ACCESS_DENIED, Macie doesn't have permission to retrieve the information. For example, the bucket has a restrictive bucket policy and Amazon S3 denied the request. If this value is null, Macie was able to retrieve and process the information.",
    ),
  ),
  'errorMessage?': type(StringSchema).and(
    type('unknown').describe(
      "A brief description of the error (errorCode) that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. This value is null if Macie was able to retrieve and process the information.",
    ),
  ),
  'jobDetails?': type(JobDetailsSchema).and(
    type('unknown').describe(
      'Specifies whether any one-time or recurring classification jobs are configured to analyze data in the bucket, and, if so, the details of the job that ran most recently.',
    ),
  ),
  'lastAutomatedDiscoveryTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently analyzed data in the bucket while performing automated sensitive data discovery for your account. This value is null if automated sensitive data discovery is currently disabled for your account.',
    ),
  ),
  'lastUpdated?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently retrieved bucket or object metadata from Amazon S3 for the bucket.',
    ),
  ),
  'objectCount?': type(LongSchema).and(
    type('unknown').describe('The total number of objects in the bucket.'),
  ),
  'objectCountByEncryptionType?': type(ObjectCountByEncryptionTypeSchema).and(
    type('unknown').describe(
      "The total number of objects in the bucket, grouped by server-side encryption type. This includes a grouping that reports the total number of objects that aren't encrypted or use client-side encryption.",
    ),
  ),
  'publicAccess?': type(BucketPublicAccessSchema).and(
    type('unknown').describe(
      'Specifies whether the bucket is publicly accessible due to the combination of permissions settings that apply to the bucket, and provides information about those settings.',
    ),
  ),
  'region?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services Region that hosts the bucket.'),
  ),
  'replicationDetails?': type(ReplicationDetailsSchema).and(
    type('unknown').describe(
      'Specifies whether the bucket is configured to replicate one or more objects to buckets for other Amazon Web Services accounts and, if so, which accounts.',
    ),
  ),
  'sensitivityScore?': type(IntegerSchema).and(
    type('unknown').describe(
      'The sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). This value is null if automated sensitive data discovery is currently disabled for your account.',
    ),
  ),
  'serverSideEncryption?': type(BucketServerSideEncryptionSchema).and(
    type('unknown').describe('The default server-side encryption settings for the bucket.'),
  ),
  'sharedAccess?': type(SharedAccessSchema).and(
    type('unknown').describe(
      "<p>Specifies whether the bucket is shared with another Amazon Web Services account, an Amazon CloudFront origin access identity (OAI), or a CloudFront origin access control (OAC). Possible values are:</p> <ul><li><p>EXTERNAL - The bucket is shared with one or more of the following or any combination of the following: a CloudFront OAI, a CloudFront OAC, or an Amazon Web Services account that isn't part of your Amazon Macie organization.</p></li> <li><p>INTERNAL - The bucket is shared with one or more Amazon Web Services accounts that are part of your Amazon Macie organization. It isn't shared with a CloudFront OAI or OAC.</p></li> <li><p>NOT_SHARED - The bucket isn't shared with another Amazon Web Services account, a CloudFront OAI, or a CloudFront OAC.</p></li> <li><p>UNKNOWN - Amazon Macie wasn't able to evaluate the shared access settings for the bucket.</p></li></ul> <p>An <i>Amazon Macie organization</i> is a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.</p>",
    ),
  ),
  'sizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each object in the bucket. This value doesn't reflect the storage size of all versions of each object in the bucket.</p>",
    ),
  ),
  'sizeInBytesCompressed?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
    ),
  ),
  'tags?': type(ListOfKeyValuePairSchema).and(
    type('unknown').describe(
      'An array that specifies the tags (keys and values) that are associated with the bucket.',
    ),
  ),
  'unclassifiableObjectCount?': type(ObjectLevelStatisticsSchema).and(
    type('unknown').describe(
      "The total number of objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
    ),
  ),
  'unclassifiableObjectSizeInBytes?': type(ObjectLevelStatisticsSchema).and(
    type('unknown').describe(
      "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
    ),
  ),
  'versioning?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether versioning is enabled for the bucket.'),
  ),
}).describe(
  '<p>Provides statistical data and other information about an S3 bucket that Amazon Macie monitors and analyzes for your account. By default, object count and storage size values include data for object parts that are the result of incomplete multipart uploads. For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/monitoring-s3-how-it-works.html">How Macie monitors Amazon S3 data security</a> in the <i>Amazon Macie User Guide</i>.</p> <p>If an error occurs when Macie attempts to retrieve and process metadata from Amazon S3 for the bucket or the bucket\'s objects, the value for the versioning property is false and the value for most other properties is null. Key exceptions are accountId, bucketArn, bucketCreatedAt, bucketName, lastUpdated, and region. To identify the cause of the error, refer to the errorCode and errorMessage values.</p>',
)

export type BucketMetadata = typeof BucketMetadataSchema.infer

export const ListOfBucketMetadataSchema = type(BucketMetadataSchema).array()

export type ListOfBucketMetadata = typeof ListOfBucketMetadataSchema.infer

export const DescribeBucketsResponseSchema = type({
  'buckets?': type(ListOfBucketMetadataSchema).and(
    type('unknown').describe(
      'An array of objects, one for each bucket that matches the filter criteria specified in the request.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type DescribeBucketsResponse = typeof DescribeBucketsResponseSchema.infer

export const BucketCriteriaAdditionalPropertiesSchema = type({
  'eq?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The value for the property matches (equals) the specified value. If you specify multiple values, Amazon Macie uses OR logic to join the values.',
    ),
  ),
  'gt?': type(LongSchema).and(
    type('unknown').describe('The value for the property is greater than the specified value.'),
  ),
  'gte?': type(LongSchema).and(
    type('unknown').describe(
      'The value for the property is greater than or equal to the specified value.',
    ),
  ),
  'lt?': type(LongSchema).and(
    type('unknown').describe('The value for the property is less than the specified value.'),
  ),
  'lte?': type(LongSchema).and(
    type('unknown').describe(
      'The value for the property is less than or equal to the specified value.',
    ),
  ),
  'neq?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "The value for the property doesn't match (doesn't equal) the specified value. If you specify multiple values, Amazon Macie uses OR logic to join the values.",
    ),
  ),
  'prefix?': type(StringSchema).and(
    type('unknown').describe('The name of the bucket begins with the specified value.'),
  ),
}).describe(
  'Specifies the operator to use in a property-based condition that filters the results of a query for information about S3 buckets.',
)

export type BucketCriteriaAdditionalProperties =
  typeof BucketCriteriaAdditionalPropertiesSchema.infer

export const OrderBySchema = type("'ASC' | 'DESC'")

export type OrderBy = typeof OrderBySchema.infer

export const JobStatusSchema = type(
  "'RUNNING' | 'PAUSED' | 'CANCELLED' | 'COMPLETE' | 'IDLE' | 'USER_PAUSED'",
).describe('The status of a classification job. Possible values are:')

export type JobStatus = typeof JobStatusSchema.infer

export const JobTypeSchema = type("'ONE_TIME' | 'SCHEDULED'").describe(
  'The schedule for running a classification job. Valid values are:',
)

export type JobType = typeof JobTypeSchema.infer

export const LastRunErrorStatusCodeSchema = type("'NONE' | 'ERROR'").describe(
  'Specifies whether any account- or bucket-level access errors occurred during the run of a one-time classification job or the most recent run of a recurring classification job. Possible values are:',
)

export type LastRunErrorStatusCode = typeof LastRunErrorStatusCodeSchema.infer

export const LastRunErrorStatusSchema = type({
  'code?': type(LastRunErrorStatusCodeSchema).and(
    type('unknown').describe(
      "<p>Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run. Possible values are:</p> <ul><li><p>ERROR - One or more errors occurred. Amazon Macie didn't process all the data specified for the job.</p></li> <li><p>NONE - No errors occurred. Macie processed all the data specified for the job.</p></li></ul>",
    ),
  ),
}).describe(
  'Specifies whether any account- or bucket-level access errors occurred when a classification job ran. For information about using logging data to investigate these errors, see <a href="https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-monitor-cw-logs.html">Monitoring sensitive data discovery jobs</a> in the <i>Amazon Macie User Guide</i>.',
)

export type LastRunErrorStatus = typeof LastRunErrorStatusSchema.infer

export const ManagedDataIdentifierSelectorSchema = type(
  "'ALL' | 'EXCLUDE' | 'INCLUDE' | 'NONE'",
).describe(
  'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
)

export type ManagedDataIdentifierSelector = typeof ManagedDataIdentifierSelectorSchema.infer

export const S3JobDefinitionSchema = type({
  'bucketCriteria?': type(S3BucketCriteriaForJobSchema).and(
    type('unknown').describe(
      "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
    ),
  ),
  'bucketDefinitions?': type(ListOfS3BucketDefinitionForJobSchema).and(
    type('unknown').describe(
      "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
    ),
  ),
  'scoping?': type(ScopingSchema).and(
    type('unknown').describe(
      'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
    ),
  ),
}).describe(
  "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
)

export type S3JobDefinition = typeof S3JobDefinitionSchema.infer

export const JobScheduleFrequencySchema = type({
  'dailySchedule?': type(DailyScheduleSchema).and(
    type('unknown').describe('Specifies a daily recurrence pattern for running the job.'),
  ),
  'monthlySchedule?': type(MonthlyScheduleSchema).and(
    type('unknown').describe('Specifies a monthly recurrence pattern for running the job.'),
  ),
  'weeklySchedule?': type(WeeklyScheduleSchema).and(
    type('unknown').describe('Specifies a weekly recurrence pattern for running the job.'),
  ),
}).describe('Specifies the recurrence pattern for running a classification job.')

export type JobScheduleFrequency = typeof JobScheduleFrequencySchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const StatisticsSchema = type({
  'approximateNumberOfObjectsToProcess?': type(DoubleSchema).and(
    type('unknown').describe(
      'The approximate number of objects that the job has yet to process during its current run.',
    ),
  ),
  'numberOfRuns?': type(DoubleSchema).and(
    type('unknown').describe('The number of times that the job has run.'),
  ),
}).describe('Provides processing statistics for a classification job.')

export type Statistics = typeof StatisticsSchema.infer

export const TagMapSchema = type({ '[string]': StringSchema }).describe(
  'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
)

export type TagMap = typeof TagMapSchema.infer

export const UserPausedDetailsSchema = type({
  'jobExpiresAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when the job or job run will expire and be cancelled if you don't resume it first.",
    ),
  ),
  'jobImminentExpirationHealthEventArn?': type(StringSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the Health event that Amazon Macie sent to notify you of the job or job run's pending expiration and cancellation. This value is null if a job has been paused for less than 23 days.",
    ),
  ),
  'jobPausedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when you paused the job.',
    ),
  ),
}).describe(
  "Provides information about when a classification job was paused. For a one-time job, this object also specifies when the job will expire and be cancelled if it isn't resumed. For a recurring job, this object also specifies when the paused job run will expire and be cancelled if it isn't resumed. This object is present only if a job's current status (jobStatus) is USER_PAUSED. The information in this object applies only to a job that was paused while it had a status of RUNNING.",
)

export type UserPausedDetails = typeof UserPausedDetailsSchema.infer

export const DescribeClassificationJobResponseSchema = type({
  'allowListIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of unique identifiers, one for each allow list that the job uses when it analyzes data.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that was provided to ensure the idempotency of the request to create the job.',
    ),
  ),
  'createdAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the job was created.',
    ),
  ),
  'customDataIdentifierIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of unique identifiers, one for each custom data identifier that the job uses when it analyzes data. This value is null if the job uses only managed data identifiers to analyze data.',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The custom description of the job.'),
  ),
  'initialRun?': type(BooleanSchema).and(
    type('unknown').describe(
      "For a recurring job, specifies whether you configured the job to analyze all existing, eligible objects immediately after the job was created (true). If you configured the job to analyze only those objects that were created or changed after the job was created and before the job's first scheduled run, this value is false. This value is also false for a one-time job.",
    ),
  ),
  'jobArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the job.'),
  ),
  'jobId?': type(StringSchema).and(type('unknown').describe('The unique identifier for the job.')),
  'jobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      "<p>The current status of the job. Possible values are:</p> <ul><li><p>CANCELLED - You cancelled the job or, if it's a one-time job, you paused the job and didn't resume it within 30 days.</p></li> <li><p>COMPLETE - For a one-time job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to recurring jobs.</p></li> <li><p>IDLE - For a recurring job, the previous scheduled run is complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.</p></li> <li><p>PAUSED - Macie started running the job but additional processing would exceed the monthly sensitive data discovery quota for your account or one or more member accounts that the job analyzes data for.</p></li> <li><p>RUNNING - For a one-time job, the job is in progress. For a recurring job, a scheduled run is in progress.</p></li> <li><p>USER_PAUSED - You paused the job. If you paused the job while it had a status of RUNNING and you don't resume it within 30 days of pausing it, the job or job run will expire and be cancelled, depending on the job's type. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
    ),
  ),
  'jobType?': type(JobTypeSchema).and(
    type('unknown').describe(
      '<p>The schedule for running the job. Possible values are:</p> <ul><li><p>ONE_TIME - The job runs only once.</p></li> <li><p>SCHEDULED - The job runs on a daily, weekly, or monthly basis. The scheduleFrequency property indicates the recurrence pattern for the job.</p></li></ul>',
    ),
  ),
  'lastRunErrorStatus?': type(LastRunErrorStatusSchema).and(
    type('unknown').describe(
      "Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run.",
    ),
  ),
  'lastRunTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when the job started. If the job is a recurring job, this value indicates when the most recent run started or, if the job hasn't run yet, when the job was created.",
    ),
  ),
  'managedDataIdentifierIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "An array of unique identifiers, one for each managed data identifier that the job is explicitly configured to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type specified for the job (managedDataIdentifierSelector). This value is null if the job's managed data identifier selection type is ALL or the job uses only custom data identifiers (customDataIdentifierIds) to analyze data.",
    ),
  ),
  'managedDataIdentifierSelector?': type(ManagedDataIdentifierSelectorSchema).and(
    type('unknown').describe(
      "<p>The selection type that determines which managed data identifiers the job uses to analyze data. Possible values are:</p> <ul><li><p>ALL - Use all the managed data identifiers that Amazon Macie provides.</p></li> <li><p>EXCLUDE - Use all the managed data identifiers that Macie provides except the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>INCLUDE - Use only the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>NONE - Don't use any managed data identifiers.</p></li></ul> <p>If this value is null, the job uses all managed data identifiers. If this value is null, ALL, or EXCLUDE for a recurring job, the job also uses new managed data identifiers as they are released.</p>",
    ),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The custom name of the job.')),
  's3JobDefinition?': type(S3JobDefinitionSchema).and(
    type('unknown').describe(
      'The S3 buckets that contain the objects to analyze, and the scope of that analysis.',
    ),
  ),
  'samplingPercentage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The sampling depth, as a percentage, that determines the percentage of eligible objects that the job analyzes.',
    ),
  ),
  'scheduleFrequency?': type(JobScheduleFrequencySchema).and(
    type('unknown').describe(
      'The recurrence pattern for running the job. This value is null if the job is configured to run only once.',
    ),
  ),
  'statistics?': type(StatisticsSchema).and(
    type('unknown').describe(
      "The number of times that the job has run and processing statistics for the job's current run.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map of key-value pairs that specifies which tags (keys and values) are associated with the classification job.',
    ),
  ),
  'userPausedDetails?': type(UserPausedDetailsSchema).and(
    type('unknown').describe(
      "If the current status of the job is USER_PAUSED, specifies when the job was paused and when the job or job run will expire and be cancelled if it isn't resumed. This value is present only if the value for jobStatus is USER_PAUSED.",
    ),
  ),
})

export type DescribeClassificationJobResponse = typeof DescribeClassificationJobResponseSchema.infer

export const DescribeOrganizationConfigurationResponseSchema = type({
  'autoEnable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon Macie is enabled automatically for accounts that are added to the organization.',
    ),
  ),
  'maxAccountLimitReached?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the maximum number of Amazon Macie member accounts are part of the organization.',
    ),
  ),
})

export type DescribeOrganizationConfigurationResponse =
  typeof DescribeOrganizationConfigurationResponseSchema.infer

export const DisableMacieResponseSchema = type({})

export type DisableMacieResponse = typeof DisableMacieResponseSchema.infer

export const DisableOrganizationAdminAccountResponseSchema = type({})

export type DisableOrganizationAdminAccountResponse =
  typeof DisableOrganizationAdminAccountResponseSchema.infer

export const DisassociateFromAdministratorAccountResponseSchema = type({})

export type DisassociateFromAdministratorAccountResponse =
  typeof DisassociateFromAdministratorAccountResponseSchema.infer

export const DisassociateFromMasterAccountResponseSchema = type({})

export type DisassociateFromMasterAccountResponse =
  typeof DisassociateFromMasterAccountResponseSchema.infer

export const DisassociateMemberResponseSchema = type({})

export type DisassociateMemberResponse = typeof DisassociateMemberResponseSchema.infer

export const EnableMacieResponseSchema = type({})

export type EnableMacieResponse = typeof EnableMacieResponseSchema.infer

export const EnableOrganizationAdminAccountResponseSchema = type({})

export type EnableOrganizationAdminAccountResponse =
  typeof EnableOrganizationAdminAccountResponseSchema.infer

export const RelationshipStatusSchema = type(
  "'Enabled' | 'Paused' | 'Invited' | 'Created' | 'Removed' | 'Resigned' | 'EmailVerificationInProgress' | 'EmailVerificationFailed' | 'RegionDisabled' | 'AccountSuspended'",
).describe(
  'The current status of the relationship between an account and an associated Amazon Macie administrator account. Possible values are:',
)

export type RelationshipStatus = typeof RelationshipStatusSchema.infer

export const InvitationSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID for the account that sent the invitation.',
    ),
  ),
  'invitationId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the invitation.'),
  ),
  'invitedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the invitation was sent.',
    ),
  ),
  'relationshipStatus?': type(RelationshipStatusSchema).and(
    type('unknown').describe(
      'The status of the relationship between the account that sent the invitation and the account that received the invitation.',
    ),
  ),
}).describe('Provides information about an Amazon Macie membership invitation.')

export type Invitation = typeof InvitationSchema.infer

export const GetAdministratorAccountResponseSchema = type({
  'administrator?': type(InvitationSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID for the administrator account. If the accounts are associated by an Amazon Macie membership invitation, this object also provides details about the invitation that was sent to establish the relationship between the accounts.',
    ),
  ),
})

export type GetAdministratorAccountResponse = typeof GetAdministratorAccountResponseSchema.infer

export const AllowListCriteriaSchema = type({
  'regex?': type(StringMin1Max512PatternSSSchema).and(
    type('unknown').describe(
      'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
    ),
  ),
  's3WordsList?': type(S3WordsListSchema).and(
    type('unknown').describe(
      'The location and name of the S3 object that lists specific text to ignore.',
    ),
  ),
}).describe(
  "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
)

export type AllowListCriteria = typeof AllowListCriteriaSchema.infer

export const StringMin1Max128PatternSchema = type('string')
  .and(/^.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StringMin1Max128Pattern = typeof StringMin1Max128PatternSchema.infer

export const AllowListStatusCodeSchema = type(
  "'OK' | 'S3_OBJECT_NOT_FOUND' | 'S3_USER_ACCESS_DENIED' | 'S3_OBJECT_ACCESS_DENIED' | 'S3_THROTTLED' | 'S3_OBJECT_OVERSIZE' | 'S3_OBJECT_EMPTY' | 'UNKNOWN_ERROR'",
).describe(
  'Indicates the current status of an allow list. Depending on the type of criteria that the list specifies, possible values are:',
)

export type AllowListStatusCode = typeof AllowListStatusCodeSchema.infer

export const AllowListStatusSchema = type({
  code: type(AllowListStatusCodeSchema).and(
    type('unknown').describe(
      "<p>The current status of the allow list. If the list's criteria specify a regular expression (regex), this value is typically OK. Amazon Macie can compile the expression.</p> <p>If the list's criteria specify an S3 object, possible values are:</p> <ul><li><p>OK - Macie can retrieve and parse the contents of the object.</p></li> <li><p>S3_OBJECT_ACCESS_DENIED - Macie isn't allowed to access the object or the object is encrypted with a customer managed KMS key that Macie isn't allowed to use. Check the bucket policy and other permissions settings for the bucket and the object. If the object is encrypted, also ensure that it's encrypted with a key that Macie is allowed to use.</p></li> <li><p>S3_OBJECT_EMPTY - Macie can retrieve the object but the object doesn't contain any content. Ensure that the object contains the correct entries. Also ensure that the list's criteria specify the correct bucket and object names.</p></li> <li><p>S3_OBJECT_NOT_FOUND - The object doesn't exist in Amazon S3. Ensure that the list's criteria specify the correct bucket and object names.</p></li> <li><p>S3_OBJECT_OVERSIZE - Macie can retrieve the object. However, the object contains too many entries or its storage size exceeds the quota for an allow list. Try breaking the list into multiple files and ensure that each file doesn't exceed any quotas. Then configure list settings in Macie for each file.</p></li> <li><p>S3_THROTTLED - Amazon S3 throttled the request to retrieve the object. Wait a few minutes and then try again.</p></li> <li><p>S3_USER_ACCESS_DENIED - Amazon S3 denied the request to retrieve the object. If the specified object exists, you're not allowed to access it or it's encrypted with an KMS key that you're not allowed to use. Work with your Amazon Web Services administrator to ensure that the list's criteria specify the correct bucket and object names, and you have read access to the bucket and the object. If the object is encrypted, also ensure that it's encrypted with a key that you're allowed to use.</p></li> <li><p>UNKNOWN_ERROR - A transient or internal error occurred when Macie attempted to retrieve or parse the object. Wait a few minutes and then try again. A list can also have this status if it's encrypted with a key that Amazon S3 and Macie can't access or use.</p></li></ul>",
    ),
  ),
  'description?': type(StringMin1Max1024PatternSSSchema).and(
    type('unknown').describe(
      "A brief description of the status of the allow list. Amazon Macie uses this value to provide additional information about an error that occurred when Macie tried to access and use the list's criteria.",
    ),
  ),
}).describe(
  "Provides information about the current status of an allow list, which indicates whether Amazon Macie can access and use the list's criteria.",
)

export type AllowListStatus = typeof AllowListStatusSchema.infer

export const GetAllowListResponseSchema = type({
  'arn?': type(StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the allow list.'),
  ),
  'createdAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the allow list was created in Amazon Macie.',
    ),
  ),
  'criteria?': type(AllowListCriteriaSchema).and(
    type('unknown').describe(
      'The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression (regex) that defines a text pattern to ignore.',
    ),
  ),
  'description?': type(StringMin1Max512PatternSSSchema).and(
    type('unknown').describe('The custom description of the allow list.'),
  ),
  'id?': type(StringMin22Max22PatternAZ0922Schema).and(
    type('unknown').describe('The unique identifier for the allow list.'),
  ),
  'name?': type(StringMin1Max128PatternSchema).and(
    type('unknown').describe('The custom name of the allow list.'),
  ),
  'status?': type(AllowListStatusSchema).and(
    type('unknown').describe(
      "The current status of the allow list, which indicates whether Amazon Macie can access and use the list's criteria.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map of key-value pairs that specifies which tags (keys and values) are associated with the allow list.',
    ),
  ),
  'updatedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when the allow list's settings were most recently changed in Amazon Macie.",
    ),
  ),
})

export type GetAllowListResponse = typeof GetAllowListResponseSchema.infer

export const ClassificationScopeIdSchema = type('string')
  .and(/^[0-9a-z]*$/)
  .describe('The unique identifier the classification scope.')

export type ClassificationScopeId = typeof ClassificationScopeIdSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Specifies a date and time in UTC and extended ISO 8601 format.')

export type Timestamp = typeof TimestampSchema.infer

export const SensitivityInspectionTemplateIdSchema = type('string').describe(
  'The unique identifier for the sensitivity inspection template.',
)

export type SensitivityInspectionTemplateId = typeof SensitivityInspectionTemplateIdSchema.infer

export const AutomatedDiscoveryStatusSchema = type("'ENABLED' | 'DISABLED'").describe(
  'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
)

export type AutomatedDiscoveryStatus = typeof AutomatedDiscoveryStatusSchema.infer

export const GetAutomatedDiscoveryConfigurationResponseSchema = type({
  'classificationScopeId?': type(ClassificationScopeIdSchema).and(
    type('unknown').describe(
      "The unique identifier for the classification scope that's used when performing automated sensitive data discovery for the account. The classification scope specifies S3 buckets to exclude from automated sensitive data discovery.",
    ),
  ),
  'disabledAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was most recently disabled for the account. This value is null if automated sensitive data discovery wasn't enabled and subsequently disabled for the account.",
    ),
  ),
  'firstEnabledAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was initially enabled for the account. This value is null if automated sensitive data discovery has never been enabled for the account.',
    ),
  ),
  'lastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was most recently enabled or disabled for the account.',
    ),
  ),
  'sensitivityInspectionTemplateId?': type(SensitivityInspectionTemplateIdSchema).and(
    type('unknown').describe(
      "The unique identifier for the sensitivity inspection template that's used when performing automated sensitive data discovery for the account. The template specifies which allow lists, custom data identifiers, and managed data identifiers to use when analyzing data.",
    ),
  ),
  'status?': type(AutomatedDiscoveryStatusSchema).and(
    type('unknown').describe(
      "The current status of the automated sensitive data discovery configuration for the account. Possible values are: ENABLED, use the specified settings to perform automated sensitive data discovery activities for the account; and, DISABLED, don't perform automated sensitive data discovery activities for the account.",
    ),
  ),
})

export type GetAutomatedDiscoveryConfigurationResponse =
  typeof GetAutomatedDiscoveryConfigurationResponseSchema.infer

export const BucketCountByEffectivePermissionSchema = type({
  'publiclyAccessible?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of buckets that allow the general public to have read or write access to the bucket.',
    ),
  ),
  'publiclyReadable?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of buckets that allow the general public to have read access to the bucket.',
    ),
  ),
  'publiclyWritable?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of buckets that allow the general public to have write access to the bucket.',
    ),
  ),
  'unknown?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of buckets that Amazon Macie wasn't able to evaluate permissions settings for. Macie can't determine whether these buckets are publicly accessible.",
    ),
  ),
}).describe(
  'Provides information about the number of S3 buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
)

export type BucketCountByEffectivePermission = typeof BucketCountByEffectivePermissionSchema.infer

export const BucketCountByEncryptionTypeSchema = type({
  'kmsManaged?': type(LongSchema).and(
    type('unknown').describe(
      ' <p>The total number of buckets whose default encryption settings are configured to encrypt new objects with an Amazon Web Services managed KMS key or a customer managed KMS key. By default, these buckets encrypt new objects automatically using SSE-KMS encryption.</p>',
    ),
  ),
  's3Managed?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of buckets whose default encryption settings are configured to encrypt new objects with an Amazon S3 managed key. By default, these buckets encrypt new objects automatically using SSE-S3 encryption.',
    ),
  ),
  'unencrypted?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of buckets that don't specify default server-side encryption behavior for new objects. Default encryption settings aren't configured for these buckets.",
    ),
  ),
  'unknown?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of buckets that Amazon Macie doesn't have current encryption metadata for. Macie can't provide current data about the default encryption settings for these buckets.",
    ),
  ),
}).describe(
  'Provides information about the number of S3 buckets whose settings do or don\'t specify default server-side encryption behavior for objects that are added to the buckets. For detailed information about these settings, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html">Setting default server-side encryption behavior for Amazon S3 buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
)

export type BucketCountByEncryptionType = typeof BucketCountByEncryptionTypeSchema.infer

export const BucketCountPolicyAllowsUnencryptedObjectUploadsSchema = type({
  'allowsUnencryptedObjectUploads?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of buckets that don't have a bucket policy or have a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, the policy doesn't require PutObject requests to include a valid server-side encryption header: the x-amz-server-side-encryption header with a value of AES256 or aws:kms, or the x-amz-server-side-encryption-customer-algorithm header with a value of AES256.",
    ),
  ),
  'deniesUnencryptedObjectUploads?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of buckets whose bucket policies require server-side encryption of new objects. PutObject requests for these buckets must include a valid server-side encryption header: the x-amz-server-side-encryption header with a value of AES256 or aws:kms, or the x-amz-server-side-encryption-customer-algorithm header with a value of AES256.',
    ),
  ),
  'unknown?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of buckets that Amazon Macie wasn't able to evaluate server-side encryption requirements for. Macie can't determine whether the bucket policies for these buckets require server-side encryption of new objects.",
    ),
  ),
}).describe(
  "Provides information about the number of S3 buckets whose bucket policies do or don't require server-side encryption of objects when objects are added to the buckets.",
)

export type BucketCountPolicyAllowsUnencryptedObjectUploads =
  typeof BucketCountPolicyAllowsUnencryptedObjectUploadsSchema.infer

export const BucketCountBySharedAccessTypeSchema = type({
  'external?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of buckets that are shared with one or more of the following or any combination of the following: an Amazon CloudFront OAI, a CloudFront OAC, or an Amazon Web Services account that isn't in the same Amazon Macie organization.",
    ),
  ),
  'internal?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of buckets that are shared with one or more Amazon Web Services accounts in the same Amazon Macie organization. These buckets aren't shared with Amazon CloudFront OAIs or OACs.",
    ),
  ),
  'notShared?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of buckets that aren't shared with other Amazon Web Services accounts, Amazon CloudFront OAIs, or CloudFront OACs.",
    ),
  ),
  'unknown?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of buckets that Amazon Macie wasn't able to evaluate shared access settings for. Macie can't determine whether these buckets are shared with other Amazon Web Services accounts, Amazon CloudFront OAIs, or CloudFront OACs.",
    ),
  ),
}).describe(
  "Provides information about the number of S3 buckets that are or aren't shared with other Amazon Web Services accounts, Amazon CloudFront origin access identities (OAIs), or CloudFront origin access controls (OACs). In this data, an <i>Amazon Macie organization</i> is defined as a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.",
)

export type BucketCountBySharedAccessType = typeof BucketCountBySharedAccessTypeSchema.infer

export const SensitivityAggregationsSchema = type({
  'classifiableSizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of all the objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of all applicable objects in the buckets.</p>",
    ),
  ),
  'publiclyAccessibleCount?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
    ),
  ),
  'totalCount?': type(LongSchema).and(type('unknown').describe('The total number of buckets.')),
  'totalSizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each object in the buckets. This value doesn't reflect the storage size of all versions of the objects in the buckets.</p>",
    ),
  ),
}).describe(
  'Provides aggregated statistical data for sensitive data discovery metrics that apply to S3 buckets. Each field contains aggregated data for all the buckets that have a sensitivity score (sensitivityScore) of a specified value or within a specified range (BucketStatisticsBySensitivity). If automated sensitive data discovery is currently disabled for your account, the value for each field is 0.',
)

export type SensitivityAggregations = typeof SensitivityAggregationsSchema.infer

export const BucketStatisticsBySensitivitySchema = type({
  'classificationError?': type(SensitivityAggregationsSchema).and(
    type('unknown').describe(
      'The aggregated statistical data for all buckets that have a sensitivity score of -1.',
    ),
  ),
  'notClassified?': type(SensitivityAggregationsSchema).and(
    type('unknown').describe(
      'The aggregated statistical data for all buckets that have a sensitivity score of 50.',
    ),
  ),
  'notSensitive?': type(SensitivityAggregationsSchema).and(
    type('unknown').describe(
      'The aggregated statistical data for all buckets that have a sensitivity score of 1-49.',
    ),
  ),
  'sensitive?': type(SensitivityAggregationsSchema).and(
    type('unknown').describe(
      'The aggregated statistical data for all buckets that have a sensitivity score of 51-100.',
    ),
  ),
}).describe(
  'Provides aggregated statistical data for sensitive data discovery metrics that apply to S3 buckets, grouped by bucket sensitivity score (sensitivityScore). If automated sensitive data discovery is currently disabled for your account, the value for each metric is 0.',
)

export type BucketStatisticsBySensitivity = typeof BucketStatisticsBySensitivitySchema.infer

export const GetBucketStatisticsResponseSchema = type({
  'bucketCount?': type(LongSchema).and(type('unknown').describe('The total number of buckets.')),
  'bucketCountByEffectivePermission?': type(BucketCountByEffectivePermissionSchema).and(
    type('unknown').describe(
      'The total number of buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
    ),
  ),
  'bucketCountByEncryptionType?': type(BucketCountByEncryptionTypeSchema).and(
    type('unknown').describe(
      "The total number of buckets whose settings do or don't specify default server-side encryption behavior for objects that are added to the buckets.",
    ),
  ),
  'bucketCountByObjectEncryptionRequirement?': type(
    BucketCountPolicyAllowsUnencryptedObjectUploadsSchema,
  ).and(
    type('unknown').describe(
      "The total number of buckets whose bucket policies do or don't require server-side encryption of objects when objects are added to the buckets.",
    ),
  ),
  'bucketCountBySharedAccessType?': type(BucketCountBySharedAccessTypeSchema).and(
    type('unknown').describe(
      "The total number of buckets that are or aren't shared with other Amazon Web Services accounts, Amazon CloudFront origin access identities (OAIs), or CloudFront origin access controls (OACs).",
    ),
  ),
  'bucketStatisticsBySensitivity?': type(BucketStatisticsBySensitivitySchema).and(
    type('unknown').describe(
      'The aggregated sensitive data discovery statistics for the buckets. If automated sensitive data discovery is currently disabled for your account, the value for each statistic is 0.',
    ),
  ),
  'classifiableObjectCount?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
    ),
  ),
  'classifiableSizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of all the objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of all applicable objects in the buckets.</p>",
    ),
  ),
  'lastUpdated?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently retrieved bucket or object metadata from Amazon S3 for the buckets.',
    ),
  ),
  'objectCount?': type(LongSchema).and(
    type('unknown').describe('The total number of objects in the buckets.'),
  ),
  'sizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each object in the buckets. This value doesn't reflect the storage size of all versions of the objects in the buckets.</p>",
    ),
  ),
  'sizeInBytesCompressed?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of the applicable objects in the buckets.</p>",
    ),
  ),
  'unclassifiableObjectCount?': type(ObjectLevelStatisticsSchema).and(
    type('unknown').describe(
      "The total number of objects that Amazon Macie can't analyze in the buckets. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
    ),
  ),
  'unclassifiableObjectSizeInBytes?': type(ObjectLevelStatisticsSchema).and(
    type('unknown').describe(
      "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the buckets. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
    ),
  ),
})

export type GetBucketStatisticsResponse = typeof GetBucketStatisticsResponseSchema.infer

export const S3DestinationSchema = type({
  bucketName: type(StringSchema).and(type('unknown').describe('The name of the bucket.')),
  'keyPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The path prefix to use in the path to the location in the bucket. This prefix specifies where to store classification results in the bucket.',
    ),
  ),
  kmsKeyArn: type(StringSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the customer managed KMS key to use for encryption of the results. This must be the ARN of an existing, symmetric encryption KMS key that's in the same Amazon Web Services Region as the bucket.",
    ),
  ),
}).describe(
  'Specifies an S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
)

export type S3Destination = typeof S3DestinationSchema.infer

export const ClassificationExportConfigurationSchema = type({
  's3Destination?': type(S3DestinationSchema).and(
    type('unknown').describe(
      'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
    ),
  ),
}).describe(
  'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
)

export type ClassificationExportConfiguration = typeof ClassificationExportConfigurationSchema.infer

export const GetClassificationExportConfigurationResponseSchema = type({
  'configuration?': type(ClassificationExportConfigurationSchema).and(
    type('unknown').describe(
      'The location where data classification results are stored, and the encryption settings that are used when storing results in that location.',
    ),
  ),
})

export type GetClassificationExportConfigurationResponse =
  typeof GetClassificationExportConfigurationResponseSchema.infer

export const ClassificationScopeNameSchema = type('string')
  .and(/^[0-9a-zA-Z_\\-]*$/)
  .describe('The name of the classification scope.')

export type ClassificationScopeName = typeof ClassificationScopeNameSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/^[A-Za-z0-9.\-_]{3,255}$/)
  .describe('The name of an S3 bucket.')

export type S3BucketName = typeof S3BucketNameSchema.infer

export const ListOfS3BucketNameSchema = type(S3BucketNameSchema).array()

export type ListOfS3BucketName = typeof ListOfS3BucketNameSchema.infer

export const S3ClassificationScopeExclusionSchema = type({
  bucketNames: type(ListOfS3BucketNameSchema).and(
    type('unknown').describe(
      'An array of strings, one for each S3 bucket that is excluded. Each string is the full name of an excluded bucket.',
    ),
  ),
}).describe(
  'Specifies the names of the S3 buckets that are excluded from automated sensitive data discovery.',
)

export type S3ClassificationScopeExclusion = typeof S3ClassificationScopeExclusionSchema.infer

export const S3ClassificationScopeSchema = type({
  excludes: type(S3ClassificationScopeExclusionSchema).and(
    type('unknown').describe('The S3 buckets that are excluded.'),
  ),
}).describe(
  'Specifies the S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
)

export type S3ClassificationScope = typeof S3ClassificationScopeSchema.infer

export const GetClassificationScopeResponseSchema = type({
  'id?': type(ClassificationScopeIdSchema).and(
    type('unknown').describe('The unique identifier for the classification scope.'),
  ),
  'name?': type(ClassificationScopeNameSchema).and(
    type('unknown').describe(
      'The name of the classification scope: automated-sensitive-data-discovery.',
    ),
  ),
  's3?': type(S3ClassificationScopeSchema).and(
    type('unknown').describe(
      'The S3 buckets that are excluded from automated sensitive data discovery.',
    ),
  ),
})

export type GetClassificationScopeResponse = typeof GetClassificationScopeResponseSchema.infer

export const SeverityLevelListSchema = type(SeverityLevelSchema)
  .array()
  .describe(
    "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
  )

export type SeverityLevelList = typeof SeverityLevelListSchema.infer

export const GetCustomDataIdentifierResponseSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom data identifier.'),
  ),
  'createdAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
    ),
  ),
  'deleted?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the custom data identifier was deleted. If you delete a custom data identifier, Amazon Macie doesn't delete it permanently. Instead, it soft deletes the identifier.",
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The custom description of the custom data identifier.'),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the custom data identifier.'),
  ),
  'ignoreWords?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. Ignore words are case sensitive.',
    ),
  ),
  'keywords?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. Keywords aren't case sensitive.",
    ),
  ),
  'maximumMatchDistance?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. Otherwise, Macie excludes the result.',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe('The custom name of the custom data identifier.'),
  ),
  'regex?': type(StringSchema).and(
    type('unknown').describe(
      'The regular expression (<i>regex</i>) that defines the pattern to match.',
    ),
  ),
  'severityLevels?': type(SeverityLevelListSchema).and(
    type('unknown').describe(
      "Specifies the severity that's assigned to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. By default, Amazon Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie assigns the MEDIUM severity to those findings.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map of key-value pairs that identifies the tags (keys and values) that are associated with the custom data identifier.',
    ),
  ),
})

export type GetCustomDataIdentifierResponse = typeof GetCustomDataIdentifierResponseSchema.infer

export const GroupCountSchema = type({
  'count?': type(LongSchema).and(
    type('unknown').describe('The total number of findings in the group of query results.'),
  ),
  'groupKey?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the property that defines the group in the query results, as specified by the groupBy property in the query request.',
    ),
  ),
}).describe(
  'Provides a group of results for a query that retrieved aggregated statistical data about findings.',
)

export type GroupCount = typeof GroupCountSchema.infer

export const ListOfGroupCountSchema = type(GroupCountSchema).array()

export type ListOfGroupCount = typeof ListOfGroupCountSchema.infer

export const GetFindingStatisticsResponseSchema = type({
  'countsByGroup?': type(ListOfGroupCountSchema).and(
    type('unknown').describe(
      'An array of objects, one for each group of findings that matches the filter criteria specified in the request.',
    ),
  ),
})

export type GetFindingStatisticsResponse = typeof GetFindingStatisticsResponseSchema.infer

export const FindingStatisticsSortAttributeNameSchema = type("'groupKey' | 'count'").describe(
  'The grouping to sort the results by. Valid values are:',
)

export type FindingStatisticsSortAttributeName =
  typeof FindingStatisticsSortAttributeNameSchema.infer

export const FindingCategorySchema = type("'CLASSIFICATION' | 'POLICY'").describe(
  'The category of the finding. Possible values are:',
)

export type FindingCategory = typeof FindingCategorySchema.infer

export const OriginTypeSchema = type(
  "'SENSITIVE_DATA_DISCOVERY_JOB' | 'AUTOMATED_SENSITIVE_DATA_DISCOVERY'",
).describe(
  'Specifies how Amazon Macie found the sensitive data that produced a finding. Possible values are:',
)

export type OriginType = typeof OriginTypeSchema.infer

export const CellSchema = type({
  'cellReference?': type(StringSchema).and(
    type('unknown').describe(
      'The location of the cell, as an absolute cell reference, that contains the sensitive data, for example Sheet2!C5 for cell C5 on Sheet2 in a Microsoft Excel workbook. This value is null for CSV and TSV files.',
    ),
  ),
  'column?': type(LongSchema).and(
    type('unknown').describe(
      'The column number of the column that contains the sensitive data. For a Microsoft Excel workbook, this value correlates to the alphabetical character(s) for a column identifier, for example: 1 for column A, 2 for column B, and so on.',
    ),
  ),
  'columnName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the column that contains the sensitive data, if available.',
    ),
  ),
  'row?': type(LongSchema).and(
    type('unknown').describe('The row number of the row that contains the sensitive data.'),
  ),
}).describe(
  'Specifies the location of an occurrence of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file.',
)

export type Cell = typeof CellSchema.infer

export const CellsSchema = type(CellSchema)
  .array()
  .describe(
    'Specifies the location of occurrences of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file.',
  )

export type Cells = typeof CellsSchema.infer

export const RangeSchema = type({
  'end?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The number of lines from the beginning of the file to the end of the sensitive data.</p> ',
    ),
  ),
  'start?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The number of lines from the beginning of the file to the beginning of the sensitive data.</p> ',
    ),
  ),
  'startColumn?': type(LongSchema).and(
    type('unknown').describe(
      'The number of characters, with spaces and starting from 1, from the beginning of the first line that contains the sensitive data (start) to the beginning of the sensitive data.',
    ),
  ),
}).describe(
  'Specifies the location of an occurrence of sensitive data in an email message or a non-binary text file such as an HTML, TXT, or XML file.',
)

export type Range = typeof RangeSchema.infer

export const RangesSchema = type(RangeSchema)
  .array()
  .describe('Specifies the locations of occurrences of sensitive data in a non-binary text file.')

export type Ranges = typeof RangesSchema.infer

export const PageSchema = type({
  'lineRange?': type(RangeSchema).and(type('unknown').describe(' <p>Reserved for future use.</p>')),
  'offsetRange?': type(RangeSchema).and(
    type('unknown').describe(' <p>Reserved for future use.</p>'),
  ),
  'pageNumber?': type(LongSchema).and(
    type('unknown').describe('The page number of the page that contains the sensitive data.'),
  ),
}).describe(
  'Specifies the location of an occurrence of sensitive data in an Adobe Portable Document Format file.',
)

export type Page = typeof PageSchema.infer

export const PagesSchema = type(PageSchema)
  .array()
  .describe(
    'Specifies the location of occurrences of sensitive data in an Adobe Portable Document Format file.',
  )

export type Pages = typeof PagesSchema.infer

export const RecordSchema = type({
  'jsonPath?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The path, as a JSONPath expression, to the sensitive data. For an Avro object container or Parquet file, this is the path to the field in the record (recordIndex) that contains the data. For a JSON or JSON Lines file, this is the path to the field or array that contains the data. If the data is a value in an array, the path also indicates which value contains the data.</p> <p>If Amazon Macie detects sensitive data in the name of any element in the path, Macie omits this field. If the name of an element exceeds 20 characters, Macie truncates the name by removing characters from the beginning of the name. If the resulting full path exceeds 250 characters, Macie also truncates the path, starting with the first element in the path, until the path contains 250 or fewer characters.</p>',
    ),
  ),
  'recordIndex?': type(LongSchema).and(
    type('unknown').describe(
      'For an Avro object container or Parquet file, the record index, starting from 0, for the record that contains the sensitive data. For a JSON Lines file, the line index, starting from 0, for the line that contains the sensitive data. This value is always 0 for JSON files.',
    ),
  ),
}).describe(
  'Specifies the location of an occurrence of sensitive data in an Apache Avro object container, Apache Parquet file, JSON file, or JSON Lines file.',
)

export type Record = typeof RecordSchema.infer

export const RecordsSchema = type(RecordSchema)
  .array()
  .describe(
    'Specifies the locations of occurrences of sensitive data in an Apache Avro object container or a structured data file.',
  )

export type Records = typeof RecordsSchema.infer

export const OccurrencesSchema = type({
  'cells?': type(CellsSchema).and(
    type('unknown').describe(
      '<p>An array of objects, one for each occurrence of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file. This value is null for all other types of files.</p> <p>Each Cell object specifies a cell or field that contains the sensitive data.</p>',
    ),
  ),
  'lineRanges?': type(RangesSchema).and(
    type('unknown').describe(
      '<p>An array of objects, one for each occurrence of sensitive data in an email message or a non-binary text file such as an HTML, TXT, or XML file. Each Range object specifies a line or inclusive range of lines that contains the sensitive data, and the position of the data on the specified line or lines.</p> <p>This value is often null for file types that are supported by Cell, Page, or Record objects. Exceptions are the location of sensitive data in: unstructured sections of an otherwise structured file, such as a comment in a file; a malformed file that Amazon Macie analyzes as plain text; and, a CSV or TSV file that has any column names that contain sensitive data.</p>',
    ),
  ),
  'offsetRanges?': type(RangesSchema).and(
    type('unknown').describe(' <p>Reserved for future use.</p>'),
  ),
  'pages?': type(PagesSchema).and(
    type('unknown').describe(
      '<p>An array of objects, one for each occurrence of sensitive data in an Adobe Portable Document Format file. This value is null for all other types of files.</p> <p>Each Page object specifies a page that contains the sensitive data.</p>',
    ),
  ),
  'records?': type(RecordsSchema).and(
    type('unknown').describe(
      '<p>An array of objects, one for each occurrence of sensitive data in an Apache Avro object container, Apache Parquet file, JSON file, or JSON Lines file. This value is null for all other types of files.</p> <p>For an Avro object container or Parquet file, each Record object specifies a record index and the path to a field in a record that contains the sensitive data. For a JSON or JSON Lines file, each Record object specifies the path to a field or array that contains the sensitive data. For a JSON Lines file, it also specifies the index of the line that contains the data.</p>',
    ),
  ),
}).describe(
  'Specifies the location of 1-15 occurrences of sensitive data that was detected by a managed data identifier or a custom data identifier and produced a sensitive data finding.',
)

export type Occurrences = typeof OccurrencesSchema.infer

export const CustomDetectionSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the custom data identifier.'),
  ),
  'count?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of occurrences of the sensitive data that the custom data identifier detected.',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe('The name of the custom data identifier.'),
  ),
  'occurrences?': type(OccurrencesSchema).and(
    type('unknown').describe(
      'The location of 1-15 occurrences of the sensitive data that the custom data identifier detected. A finding includes location data for a maximum of 15 occurrences of sensitive data.',
    ),
  ),
}).describe(
  'Provides information about a custom data identifier that produced a sensitive data finding, and the sensitive data that it detected for the finding.',
)

export type CustomDetection = typeof CustomDetectionSchema.infer

export const CustomDetectionsSchema = type(CustomDetectionSchema)
  .array()
  .describe(
    'Provides information about custom data identifiers that produced a sensitive data finding, and the number of occurrences of the data that each identifier detected.',
  )

export type CustomDetections = typeof CustomDetectionsSchema.infer

export const CustomDataIdentifiersSchema = type({
  'detections?': type(CustomDetectionsSchema).and(
    type('unknown').describe(
      'The custom data identifiers that detected the data, and the number of occurrences of the data that each identifier detected.',
    ),
  ),
  'totalCount?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of occurrences of the data that was detected by the custom data identifiers and produced the finding.',
    ),
  ),
}).describe(
  'Provides information about custom data identifiers that produced a sensitive data finding, and the number of occurrences of the data that they detected for the finding.',
)

export type CustomDataIdentifiers = typeof CustomDataIdentifiersSchema.infer

export const SensitiveDataItemCategorySchema = type(
  "'FINANCIAL_INFORMATION' | 'PERSONAL_INFORMATION' | 'CREDENTIALS' | 'CUSTOM_IDENTIFIER'",
).describe(
  'For a finding, the category of sensitive data that was detected and produced the finding. For a managed data identifier, the category of sensitive data that the managed data identifier detects. Possible values are:',
)

export type SensitiveDataItemCategory = typeof SensitiveDataItemCategorySchema.infer

export const DefaultDetectionSchema = type({
  'count?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of occurrences of the type of sensitive data that was detected.',
    ),
  ),
  'occurrences?': type(OccurrencesSchema).and(
    type('unknown').describe(
      'The location of 1-15 occurrences of the sensitive data that was detected. A finding includes location data for a maximum of 15 occurrences of sensitive data.',
    ),
  ),
  'type?': type(StringSchema).and(
    type('unknown').describe(
      'The type of sensitive data that was detected. For example, AWS_CREDENTIALS, PHONE_NUMBER, or ADDRESS.',
    ),
  ),
}).describe(
  'Provides information about a type of sensitive data that was detected by a managed data identifier and produced a sensitive data finding.',
)

export type DefaultDetection = typeof DefaultDetectionSchema.infer

export const DefaultDetectionsSchema = type(DefaultDetectionSchema)
  .array()
  .describe(
    'Provides information about sensitive data that was detected by managed data identifiers and produced a sensitive data finding, and the number of occurrences of each type of sensitive data that was detected.',
  )

export type DefaultDetections = typeof DefaultDetectionsSchema.infer

export const SensitiveDataItemSchema = type({
  'category?': type(SensitiveDataItemCategorySchema).and(
    type('unknown').describe(
      'The category of sensitive data that was detected. For example: CREDENTIALS, for credentials data such as private keys or Amazon Web Services secret access keys; FINANCIAL_INFORMATION, for financial data such as credit card numbers; or, PERSONAL_INFORMATION, for personal health information, such as health insurance identification numbers, or personally identifiable information, such as passport numbers.',
    ),
  ),
  'detections?': type(DefaultDetectionsSchema).and(
    type('unknown').describe(
      'An array of objects, one for each type of sensitive data that was detected. Each object reports the number of occurrences of a specific type of sensitive data that was detected, and the location of up to 15 of those occurrences.',
    ),
  ),
  'totalCount?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of occurrences of the sensitive data that was detected.',
    ),
  ),
}).describe(
  'Provides information about the category, types, and occurrences of sensitive data that produced a sensitive data finding.',
)

export type SensitiveDataItem = typeof SensitiveDataItemSchema.infer

export const SensitiveDataSchema = type(SensitiveDataItemSchema)
  .array()
  .describe(
    'Provides information about the category and number of occurrences of sensitive data that produced a finding.',
  )

export type SensitiveData = typeof SensitiveDataSchema.infer

export const ClassificationResultStatusSchema = type({
  'code?': type(StringSchema).and(
    type('unknown').describe(
      " <p>The status of the finding. Possible values are:</p> <ul><li><p>COMPLETE - Amazon Macie successfully completed its analysis of the S3 object that the finding applies to.</p></li> <li><p>PARTIAL - Macie analyzed only a subset of the data in the S3 object that the finding applies to. For example, the object is an archive file that contains files in an unsupported format.</p></li> <li><p>SKIPPED - Macie wasn't able to analyze the S3 object that the finding applies to. For example, the object is a file that uses an unsupported format.</p></li></ul>",
    ),
  ),
  'reason?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A brief description of the status of the finding. This value is null if the status (code) of the finding is COMPLETE.</p> <p>Amazon Macie uses this value to notify you of any errors, warnings, or considerations that might impact your analysis of the finding and the affected S3 object. Possible values are:</p> <ul><li><p>ARCHIVE_CONTAINS_UNPROCESSED_FILES - The object is an archive file and Macie extracted and analyzed only some or none of the files in the archive. To determine which files Macie analyzed, if any, refer to the corresponding sensitive data discovery result for the finding (ClassificationDetails.detailedResultsLocation).</p></li> <li><p>ARCHIVE_EXCEEDS_SIZE_LIMIT - The object is an archive file whose total storage size exceeds the size quota for this type of archive.</p></li> <li><p>ARCHIVE_NESTING_LEVEL_OVER_LIMIT - The object is an archive file whose nested depth exceeds the quota for the maximum number of nested levels that Macie analyzes for this type of archive.</p></li> <li><p>ARCHIVE_TOTAL_BYTES_EXTRACTED_OVER_LIMIT - The object is an archive file that exceeds the quota for the maximum amount of data that Macie extracts and analyzes for this type of archive.</p></li> <li><p>ARCHIVE_TOTAL_DOCUMENTS_PROCESSED_OVER_LIMIT - The object is an archive file that contains more than the maximum number of files that Macie extracts and analyzes for this type of archive.</p></li> <li><p>FILE_EXCEEDS_SIZE_LIMIT - The storage size of the object exceeds the size quota for this type of file.</p></li> <li><p>INVALID_ENCRYPTION - The object is encrypted using server-side encryption but Macie isn't allowed to use the key. Macie can't decrypt and analyze the object.</p></li> <li><p>INVALID_KMS_KEY - The object is encrypted with an KMS key that was disabled or is being deleted. Macie can't decrypt and analyze the object.</p></li> <li><p>INVALID_OBJECT_STATE - The object doesn't use a supported Amazon S3 storage class.</p></li> <li><p>JSON_NESTING_LEVEL_OVER_LIMIT - The object contains JSON data and the nested depth of the data exceeds the quota for the number of nested levels that Macie analyzes for this type of file.</p></li> <li><p>MALFORMED_FILE - The object is a malformed or corrupted file. An error occurred when Macie attempted to detect the file's type or extract data from the file.</p></li> <li><p>MALFORMED_OR_FILE_SIZE_EXCEEDS_LIMIT - The object is a Microsoft Office file that is malformed or exceeds the size quota for this type of file. If the file is malformed, an error occurred when Macie attempted to extract data from the file.</p></li> <li><p>NO_SUCH_BUCKET_AVAILABLE - The object was in a bucket that was deleted shortly before or when Macie attempted to analyze the object.</p></li> <li><p>OBJECT_VERSION_MISMATCH - The object was changed while Macie was analyzing it.</p></li> <li><p>OOXML_UNCOMPRESSED_RATIO_EXCEEDS_LIMIT - The object is an Office Open XML file whose compression ratio exceeds the compression quota for this type of file.</p></li> <li><p>OOXML_UNCOMPRESSED_SIZE_EXCEEDS_LIMIT - The object is an Office Open XML file that exceeds the size quota for this type of file.</p></li> <li><p>PERMISSION_DENIED - Macie isn't allowed to access the object. The object's permissions settings prevent Macie from analyzing the object.</p></li> <li><p>SOURCE_OBJECT_NO_LONGER_AVAILABLE - The object was deleted shortly before or when Macie attempted to analyze it.</p></li> <li><p>TIME_CUT_OFF_REACHED - Macie started analyzing the object but additional analysis would exceed the time quota for analyzing an object.</p></li> <li><p>UNABLE_TO_PARSE_FILE - The object is a file that contains structured data and an error occurred when Macie attempted to parse the data.</p></li> <li><p>UNSUPPORTED_FILE_TYPE_EXCEPTION - The object is a file that uses an unsupported file or storage format.</p></li></ul> <p>For information about quotas, supported storage classes, and supported file and storage formats, see <a href=\"https://docs.aws.amazon.com/macie/latest/user/macie-quotas.html\">Quotas</a> and <a href=\"https://docs.aws.amazon.com/macie/latest/user/discovery-supported-storage.html\">Supported storage classes and formats</a> in the <i>Amazon Macie User Guide</i>.</p>",
    ),
  ),
}).describe('Provides information about the status of a sensitive data finding.')

export type ClassificationResultStatus = typeof ClassificationResultStatusSchema.infer

export const ClassificationResultSchema = type({
  'additionalOccurrences?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether Amazon Macie detected additional occurrences of sensitive data in the S3 object. A finding includes location data for a maximum of 15 occurrences of sensitive data.</p> <p>This value can help you determine whether to investigate additional occurrences of sensitive data in an object. You can do this by referring to the corresponding sensitive data discovery result for the finding (ClassificationDetails.detailedResultsLocation).</p>',
    ),
  ),
  'customDataIdentifiers?': type(CustomDataIdentifiersSchema).and(
    type('unknown').describe(
      'The custom data identifiers that detected the sensitive data and the number of occurrences of the data that they detected.',
    ),
  ),
  'mimeType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of content, as a MIME type, that the finding applies to. For example, application/gzip, for a GNU Gzip compressed archive file, or application/pdf, for an Adobe Portable Document Format file.',
    ),
  ),
  'sensitiveData?': type(SensitiveDataSchema).and(
    type('unknown').describe(
      'The category, types, and number of occurrences of the sensitive data that produced the finding.',
    ),
  ),
  'sizeClassified?': type(LongSchema).and(
    type('unknown').describe('The total size, in bytes, of the data that the finding applies to.'),
  ),
  'status?': type(ClassificationResultStatusSchema).and(
    type('unknown').describe('The status of the finding.'),
  ),
}).describe(
  'Provides the details of a sensitive data finding, including the types, number of occurrences, and locations of the sensitive data that was detected.',
)

export type ClassificationResult = typeof ClassificationResultSchema.infer

export const ClassificationDetailsSchema = type({
  'detailedResultsLocation?': type(StringSchema).and(
    type('unknown').describe(
      'The path to the folder or file in Amazon S3 that contains the corresponding sensitive data discovery result for the finding. If a finding applies to a large archive or compressed file, this value is the path to a folder. Otherwise, this value is the path to a file.',
    ),
  ),
  'jobArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the classification job that produced the finding. This value is null if the origin of the finding (originType) is AUTOMATED_SENSITIVE_DATA_DISCOVERY.',
    ),
  ),
  'jobId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the classification job that produced the finding. This value is null if the origin of the finding (originType) is AUTOMATED_SENSITIVE_DATA_DISCOVERY.',
    ),
  ),
  'originType?': type(OriginTypeSchema).and(
    type('unknown').describe(
      'Specifies how Amazon Macie found the sensitive data that produced the finding. Possible values are: SENSITIVE_DATA_DISCOVERY_JOB, for a classification job; and, AUTOMATED_SENSITIVE_DATA_DISCOVERY, for automated sensitive data discovery.',
    ),
  ),
  'result?': type(ClassificationResultSchema).and(
    type('unknown').describe('The status and other details of the finding.'),
  ),
}).describe('Provides information about a sensitive data finding and the details of the finding.')

export type ClassificationDetails = typeof ClassificationDetailsSchema.infer

export const FindingActionTypeSchema = type("'AWS_API_CALL'").describe(
  'The type of action that occurred for the resource and produced the policy finding:',
)

export type FindingActionType = typeof FindingActionTypeSchema.infer

export const ApiCallDetailsSchema = type({
  'api?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the operation that was invoked most recently and produced the finding.',
    ),
  ),
  'apiServiceName?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the Amazon Web Service that provides the operation, for example: s3.amazonaws.com.',
    ),
  ),
  'firstSeen?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The first date and time, in UTC and extended ISO 8601 format, when any operation was invoked and produced the finding.',
    ),
  ),
  'lastSeen?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The most recent date and time, in UTC and extended ISO 8601 format, when the specified operation (api) was invoked and produced the finding.',
    ),
  ),
}).describe(
  'Provides information about an API operation that an entity invoked for an affected resource.',
)

export type ApiCallDetails = typeof ApiCallDetailsSchema.infer

export const FindingActionSchema = type({
  'actionType?': type(FindingActionTypeSchema).and(
    type('unknown').describe(
      'The type of action that occurred for the affected resource. This value is typically AWS_API_CALL, which indicates that an entity invoked an API operation for the resource.',
    ),
  ),
  'apiCallDetails?': type(ApiCallDetailsSchema).and(
    type('unknown').describe(
      'The invocation details of the API operation that an entity invoked for the affected resource, if the value for the actionType property is AWS_API_CALL.',
    ),
  ),
}).describe(
  'Provides information about an action that occurred for a resource and produced a policy finding.',
)

export type FindingAction = typeof FindingActionSchema.infer

export const DomainDetailsSchema = type({
  'domainName?': type(StringSchema).and(type('unknown').describe('The name of the domain.')),
}).describe(
  'Provides information about the domain name of the device that an entity used to perform an action on an affected resource.',
)

export type DomainDetails = typeof DomainDetailsSchema.infer

export const IpCitySchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the city.')),
}).describe('Provides information about the city that an IP address originated from.')

export type IpCity = typeof IpCitySchema.infer

export const IpCountrySchema = type({
  'code?': type(StringSchema).and(
    type('unknown').describe(
      'The two-character code, in ISO 3166-1 alpha-2 format, for the country that the IP address originated from. For example, US for the United States.',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe('The name of the country that the IP address originated from.'),
  ),
}).describe('Provides information about the country that an IP address originated from.')

export type IpCountry = typeof IpCountrySchema.infer

export const IpGeoLocationSchema = type({
  'lat?': type(DoubleSchema).and(
    type('unknown').describe(
      'The latitude coordinate of the location, rounded to four decimal places.',
    ),
  ),
  'lon?': type(DoubleSchema).and(
    type('unknown').describe(
      'The longitude coordinate of the location, rounded to four decimal places.',
    ),
  ),
}).describe(
  'Provides geographic coordinates that indicate where a specified IP address originated from.',
)

export type IpGeoLocation = typeof IpGeoLocationSchema.infer

export const IpOwnerSchema = type({
  'asn?': type(StringSchema).and(
    type('unknown').describe(
      'The autonomous system number (ASN) for the autonomous system that included the IP address.',
    ),
  ),
  'asnOrg?': type(StringSchema).and(
    type('unknown').describe(
      "The organization identifier that's associated with the autonomous system number (ASN) for the autonomous system that included the IP address.",
    ),
  ),
  'isp?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the internet service provider (ISP) that owned the IP address.',
    ),
  ),
  'org?': type(StringSchema).and(
    type('unknown').describe('The name of the organization that owned the IP address.'),
  ),
}).describe('Provides information about the registered owner of an IP address.')

export type IpOwner = typeof IpOwnerSchema.infer

export const IpAddressDetailsSchema = type({
  'ipAddressV4?': type(StringSchema).and(
    type('unknown').describe('The Internet Protocol version 4 (IPv4) address of the device.'),
  ),
  'ipCity?': type(IpCitySchema).and(
    type('unknown').describe('The city that the IP address originated from.'),
  ),
  'ipCountry?': type(IpCountrySchema).and(
    type('unknown').describe('The country that the IP address originated from.'),
  ),
  'ipGeoLocation?': type(IpGeoLocationSchema).and(
    type('unknown').describe(
      'The geographic coordinates of the location that the IP address originated from.',
    ),
  ),
  'ipOwner?': type(IpOwnerSchema).and(
    type('unknown').describe('The registered owner of the IP address.'),
  ),
}).describe(
  'Provides information about the IP address of the device that an entity used to perform an action on an affected resource.',
)

export type IpAddressDetails = typeof IpAddressDetailsSchema.infer

export const SessionContextAttributesSchema = type({
  'creationDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and ISO 8601 format, when the credentials were issued.',
    ),
  ),
  'mfaAuthenticated?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the credentials were authenticated with a multi-factor authentication (MFA) device.',
    ),
  ),
}).describe(
  'Provides information about the context in which temporary security credentials were issued to an entity.',
)

export type SessionContextAttributes = typeof SessionContextAttributesSchema.infer

export const SessionIssuerSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
    ),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source account, Identity and Access Management (IAM) user, or role that was used to get the credentials.',
    ),
  ),
  'principalId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the entity that was used to get the credentials.',
    ),
  ),
  'type?': type(StringSchema).and(
    type('unknown').describe(
      'The source of the temporary security credentials, such as Root, IAMUser, or Role.',
    ),
  ),
  'userName?': type(StringSchema).and(
    type('unknown').describe(
      "The name or alias of the user or role that issued the session. This value is null if the credentials were obtained from a root account that doesn't have an alias.",
    ),
  ),
}).describe(
  'Provides information about the source and type of temporary security credentials that were issued to an entity.',
)

export type SessionIssuer = typeof SessionIssuerSchema.infer

export const SessionContextSchema = type({
  'attributes?': type(SessionContextAttributesSchema).and(
    type('unknown').describe(
      'The date and time when the credentials were issued, and whether the credentials were authenticated with a multi-factor authentication (MFA) device.',
    ),
  ),
  'sessionIssuer?': type(SessionIssuerSchema).and(
    type('unknown').describe('The source and type of credentials that were issued to the entity.'),
  ),
}).describe(
  'Provides information about a session that was created for an entity that performed an action by using temporary security credentials.',
)

export type SessionContext = typeof SessionContextSchema.infer

export const AssumedRoleSchema = type({
  'accessKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services access key ID that identifies the credentials.',
    ),
  ),
  'accountId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
    ),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the entity that was used to get the credentials.',
    ),
  ),
  'principalId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the entity that was used to get the credentials.',
    ),
  ),
  'sessionContext?': type(SessionContextSchema).and(
    type('unknown').describe(
      'The details of the session that was created for the credentials, including the entity that issued the session.',
    ),
  ),
}).describe(
  'Provides information about an identity that performed an action on an affected resource by using temporary security credentials. The credentials were obtained using the AssumeRole operation of the Security Token Service (STS) API.',
)

export type AssumedRole = typeof AssumedRoleSchema.infer

export const AwsAccountSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the Amazon Web Services account.'),
  ),
  'principalId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the entity that performed the action.'),
  ),
}).describe(
  'Provides information about an Amazon Web Services account and entity that performed an action on an affected resource. The action was performed using the credentials for an Amazon Web Services account other than your own account.',
)

export type AwsAccount = typeof AwsAccountSchema.infer

export const AwsServiceSchema = type({
  'invokedBy?': type(StringSchema).and(
    type('unknown').describe('The name of the Amazon Web Service that performed the action.'),
  ),
}).describe(
  'Provides information about an Amazon Web Service that performed an action on an affected resource.',
)

export type AwsService = typeof AwsServiceSchema.infer

export const FederatedUserSchema = type({
  'accessKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services access key ID that identifies the credentials.',
    ),
  ),
  'accountId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
    ),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the entity that was used to get the credentials.',
    ),
  ),
  'principalId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the entity that was used to get the credentials.',
    ),
  ),
  'sessionContext?': type(SessionContextSchema).and(
    type('unknown').describe(
      'The details of the session that was created for the credentials, including the entity that issued the session.',
    ),
  ),
}).describe(
  'Provides information about an identity that performed an action on an affected resource by using temporary security credentials. The credentials were obtained using the GetFederationToken operation of the Security Token Service (STS) API.',
)

export type FederatedUser = typeof FederatedUserSchema.infer

export const IamUserSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe(
      "The unique identifier for the Amazon Web Services account that's associated with the IAM user who performed the action.",
    ),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the principal that performed the action. The last section of the ARN contains the name of the user who performed the action.',
    ),
  ),
  'principalId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the IAM user who performed the action.'),
  ),
  'userName?': type(StringSchema).and(
    type('unknown').describe('The username of the IAM user who performed the action.'),
  ),
}).describe(
  'Provides information about an Identity and Access Management (IAM) user who performed an action on an affected resource.',
)

export type IamUser = typeof IamUserSchema.infer

export const UserIdentityRootSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the Amazon Web Services account.'),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the principal that performed the action. The last section of the ARN contains the name of the user or role that performed the action.',
    ),
  ),
  'principalId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the entity that performed the action.'),
  ),
}).describe(
  'Provides information about an Amazon Web Services account and entity that performed an action on an affected resource. The action was performed using the credentials for your Amazon Web Services account.',
)

export type UserIdentityRoot = typeof UserIdentityRootSchema.infer

export const UserIdentityTypeSchema = type(
  "'AssumedRole' | 'IAMUser' | 'FederatedUser' | 'Root' | 'AWSAccount' | 'AWSService'",
).describe(
  'The type of entity that performed the action on the affected resource. Possible values are:',
)

export type UserIdentityType = typeof UserIdentityTypeSchema.infer

export const UserIdentitySchema = type({
  'assumedRole?': type(AssumedRoleSchema).and(
    type('unknown').describe(
      'If the action was performed with temporary security credentials that were obtained using the AssumeRole operation of the Security Token Service (STS) API, the identifiers, session context, and other details about the identity.',
    ),
  ),
  'awsAccount?': type(AwsAccountSchema).and(
    type('unknown').describe(
      'If the action was performed using the credentials for another Amazon Web Services account, the details of that account.',
    ),
  ),
  'awsService?': type(AwsServiceSchema).and(
    type('unknown').describe(
      'If the action was performed by an Amazon Web Services account that belongs to an Amazon Web Service, the name of the service.',
    ),
  ),
  'federatedUser?': type(FederatedUserSchema).and(
    type('unknown').describe(
      'If the action was performed with temporary security credentials that were obtained using the GetFederationToken operation of the Security Token Service (STS) API, the identifiers, session context, and other details about the identity.',
    ),
  ),
  'iamUser?': type(IamUserSchema).and(
    type('unknown').describe(
      'If the action was performed using the credentials for an Identity and Access Management (IAM) user, the name and other details about the user.',
    ),
  ),
  'root?': type(UserIdentityRootSchema).and(
    type('unknown').describe(
      'If the action was performed using the credentials for your Amazon Web Services account, the details of your account.',
    ),
  ),
  'type?': type(UserIdentityTypeSchema).and(
    type('unknown').describe('The type of entity that performed the action.'),
  ),
}).describe(
  'Provides information about the type and other characteristics of an entity that performed an action on an affected resource.',
)

export type UserIdentity = typeof UserIdentitySchema.infer

export const FindingActorSchema = type({
  'domainDetails?': type(DomainDetailsSchema).and(
    type('unknown').describe(
      'The domain name of the device that the entity used to perform the action on the affected resource.',
    ),
  ),
  'ipAddressDetails?': type(IpAddressDetailsSchema).and(
    type('unknown').describe(
      'The IP address of the device that the entity used to perform the action on the affected resource. This object also provides information such as the owner and geographic location for the IP address.',
    ),
  ),
  'userIdentity?': type(UserIdentitySchema).and(
    type('unknown').describe(
      'The type and other characteristics of the entity that performed the action on the affected resource.',
    ),
  ),
}).describe(
  'Provides information about an entity that performed an action that produced a policy finding for a resource.',
)

export type FindingActor = typeof FindingActorSchema.infer

export const PolicyDetailsSchema = type({
  'action?': type(FindingActionSchema).and(
    type('unknown').describe('The action that produced the finding.'),
  ),
  'actor?': type(FindingActorSchema).and(
    type('unknown').describe('The entity that performed the action that produced the finding.'),
  ),
}).describe('Provides the details of a policy finding.')

export type PolicyDetails = typeof PolicyDetailsSchema.infer

export const EncryptionTypeSchema = type("'NONE' | 'AES256' | 'aws:kms' | 'UNKNOWN'").describe(
  'The server-side encryption algorithm that was used to encrypt an S3 object or is used by default to encrypt objects that are added to an S3 bucket. Possible values are:',
)

export type EncryptionType = typeof EncryptionTypeSchema.infer

export const ServerSideEncryptionSchema = type({
  'encryptionType?': type(EncryptionTypeSchema).and(
    type('unknown').describe(
      "The server-side encryption algorithm that's used when storing data in the bucket or object. If default encryption settings aren't configured for the bucket or the object isn't encrypted using server-side encryption, this value is NONE.",
    ),
  ),
  'kmsMasterKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) or unique identifier (key ID) for the KMS key that's used to encrypt data in the bucket or the object. This value is null if an KMS key isn't used to encrypt the data.",
    ),
  ),
}).describe(
  'Provides information about the default server-side encryption settings for an S3 bucket or the encryption settings for an S3 object.',
)

export type ServerSideEncryption = typeof ServerSideEncryptionSchema.infer

export const S3BucketOwnerSchema = type({
  'displayName?': type(StringSchema).and(
    type('unknown').describe('The display name of the account that owns the bucket.'),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe('The canonical user ID for the account that owns the bucket.'),
  ),
}).describe('Provides information about the Amazon Web Services account that owns an S3 bucket.')

export type S3BucketOwner = typeof S3BucketOwnerSchema.infer

export const KeyValuePairListSchema = type(KeyValuePairSchema)
  .array()
  .describe(
    'Provides information about the tags that are associated with an S3 bucket or object. Each tag consists of a required tag key and an associated tag value.',
  )

export type KeyValuePairList = typeof KeyValuePairListSchema.infer

export const S3BucketSchema = type({
  'allowsUnencryptedObjectUploads?': type(AllowsUnencryptedObjectUploadsSchema).and(
    type('unknown').describe(
      "<p>Specifies whether the bucket policy for the bucket requires server-side encryption of objects when objects are added to the bucket. Possible values are:</p> <ul><li><p>FALSE - The bucket policy requires server-side encryption of new objects. PutObject requests must include a valid server-side encryption header.</p></li> <li><p>TRUE - The bucket doesn't have a bucket policy or it has a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, it doesn't require PutObject requests to include a valid server-side encryption header.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket policy requires server-side encryption of new objects.</p></li></ul> <p>Valid server-side encryption headers are: x-amz-server-side-encryption with a value of AES256 or aws:kms, and x-amz-server-side-encryption-customer-algorithm with a value of AES256.</p>",
    ),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the bucket.'),
  ),
  'createdAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when the bucket was created. This value can also indicate when changes such as edits to the bucket's policy were most recently made to the bucket, relative to when the finding was created or last updated.",
    ),
  ),
  'defaultServerSideEncryption?': type(ServerSideEncryptionSchema).and(
    type('unknown').describe('The default server-side encryption settings for the bucket.'),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The name of the bucket.')),
  'owner?': type(S3BucketOwnerSchema).and(
    type('unknown').describe(
      'The display name and canonical user ID for the Amazon Web Services account that owns the bucket.',
    ),
  ),
  'publicAccess?': type(BucketPublicAccessSchema).and(
    type('unknown').describe(
      'The permissions settings that determine whether the bucket is publicly accessible.',
    ),
  ),
  'tags?': type(KeyValuePairListSchema).and(
    type('unknown').describe('The tags that are associated with the bucket.'),
  ),
}).describe('Provides information about the S3 bucket that a finding applies to.')

export type S3Bucket = typeof S3BucketSchema.infer

export const StorageClassSchema = type(
  "'STANDARD' | 'REDUCED_REDUNDANCY' | 'STANDARD_IA' | 'INTELLIGENT_TIERING' | 'DEEP_ARCHIVE' | 'ONEZONE_IA' | 'GLACIER' | 'GLACIER_IR' | 'OUTPOSTS'",
).describe('The storage class of the S3 object. Possible values are:')

export type StorageClass = typeof StorageClassSchema.infer

export const S3ObjectSchema = type({
  'bucketArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the bucket that contains the object.',
    ),
  ),
  'eTag?': type(StringSchema).and(
    type('unknown').describe(
      'The entity tag (ETag) that identifies the affected version of the object. If the object was overwritten or changed after Amazon Macie produced the finding, this value might be different from the current ETag for the object.',
    ),
  ),
  'extension?': type(StringSchema).and(
    type('unknown').describe(
      'The file name extension of the object. If the object doesn\'t have a file name extension, this value is "".',
    ),
  ),
  'key?': type(StringSchema).and(
    type('unknown').describe("The full key (name) that's assigned to the object."),
  ),
  'lastModified?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the object was last modified.',
    ),
  ),
  'path?': type(StringSchema).and(
    type('unknown').describe('The path to the object, including the full key (name).'),
  ),
  'publicAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the object is publicly accessible due to the combination of permissions settings that apply to the object.',
    ),
  ),
  'serverSideEncryption?': type(ServerSideEncryptionSchema).and(
    type('unknown').describe(
      'The type of server-side encryption that was used to encrypt the object.',
    ),
  ),
  'size?': type(LongSchema).and(
    type('unknown').describe('The total storage size, in bytes, of the object.'),
  ),
  'storageClass?': type(StorageClassSchema).and(
    type('unknown').describe('The storage class of the object.'),
  ),
  'tags?': type(KeyValuePairListSchema).and(
    type('unknown').describe('The tags that are associated with the object.'),
  ),
  'versionId?': type(StringSchema).and(
    type('unknown').describe('The identifier for the affected version of the object.'),
  ),
}).describe('Provides information about the S3 object that a finding applies to.')

export type S3Object = typeof S3ObjectSchema.infer

export const ResourcesAffectedSchema = type({
  's3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe('The details of the S3 bucket that the finding applies to.'),
  ),
  's3Object?': type(S3ObjectSchema).and(
    type('unknown').describe('The details of the S3 object that the finding applies to.'),
  ),
}).describe('Provides information about the resources that a finding applies to.')

export type ResourcesAffected = typeof ResourcesAffectedSchema.infer

export const SeverityDescriptionSchema = type("'Low' | 'Medium' | 'High'").describe(
  "The qualitative representation of the finding's severity. Possible values are:",
)

export type SeverityDescription = typeof SeverityDescriptionSchema.infer

export const SeveritySchema = type({
  'description?': type(SeverityDescriptionSchema).and(
    type('unknown').describe(
      "The qualitative representation of the finding's severity, ranging from Low (least severe) to High (most severe).",
    ),
  ),
  'score?': type(LongSchema).and(
    type('unknown').describe(
      "The numerical representation of the finding's severity, ranging from 1 (least severe) to 3 (most severe).",
    ),
  ),
}).describe("Provides the numerical and qualitative representations of a finding's severity.")

export type Severity = typeof SeveritySchema.infer

export const FindingSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the Amazon Web Services account that the finding applies to. This is typically the account that owns the affected resource.',
    ),
  ),
  'archived?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the finding is archived (suppressed).'),
  ),
  'category?': type(FindingCategorySchema).and(
    type('unknown').describe(
      'The category of the finding. Possible values are: CLASSIFICATION, for a sensitive data finding; and, POLICY, for a policy finding.',
    ),
  ),
  'classificationDetails?': type(ClassificationDetailsSchema).and(
    type('unknown').describe(
      'The details of a sensitive data finding. This value is null for a policy finding.',
    ),
  ),
  'count?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of occurrences of the finding. For sensitive data findings, this value is always 1. All sensitive data findings are considered unique.',
    ),
  ),
  'createdAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie created the finding.',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the finding.'),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the finding. This is a random string that Amazon Macie generates and assigns to a finding when it creates the finding.',
    ),
  ),
  'partition?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services partition that Amazon Macie created the finding in.',
    ),
  ),
  'policyDetails?': type(PolicyDetailsSchema).and(
    type('unknown').describe(
      'The details of a policy finding. This value is null for a sensitive data finding.',
    ),
  ),
  'region?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region that Amazon Macie created the finding in.',
    ),
  ),
  'resourcesAffected?': type(ResourcesAffectedSchema).and(
    type('unknown').describe('The resources that the finding applies to.'),
  ),
  'sample?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the finding is a sample finding. A <i>sample finding</i> is a finding that uses example data to demonstrate what a finding might contain.',
    ),
  ),
  'schemaVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the schema that was used to define the data structures in the finding.',
    ),
  ),
  'severity?': type(SeveritySchema).and(
    type('unknown').describe('The severity level and score for the finding.'),
  ),
  'title?': type(StringSchema).and(
    type('unknown').describe('The brief description of the finding.'),
  ),
  'type?': type(FindingTypeSchema).and(type('unknown').describe('The type of the finding.')),
  'updatedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie last updated the finding. For sensitive data findings, this value is the same as the value for the createdAt property. All sensitive data findings are considered new.',
    ),
  ),
}).describe('Provides the details of a finding.')

export type Finding = typeof FindingSchema.infer

export const ListOfFindingSchema = type(FindingSchema).array()

export type ListOfFinding = typeof ListOfFindingSchema.infer

export const GetFindingsResponseSchema = type({
  'findings?': type(ListOfFindingSchema).and(
    type('unknown').describe(
      'An array of objects, one for each finding that matches the criteria specified in the request.',
    ),
  ),
})

export type GetFindingsResponse = typeof GetFindingsResponseSchema.infer

export const FindingsFilterActionSchema = type("'ARCHIVE' | 'NOOP'").describe(
  'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
)

export type FindingsFilterAction = typeof FindingsFilterActionSchema.infer

export const FindingCriteriaSchema = type({
  'criterion?': type(CriterionSchema).and(
    type('unknown').describe(
      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
    ),
  ),
}).describe(
  'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
)

export type FindingCriteria = typeof FindingCriteriaSchema.infer

export const GetFindingsFilterResponseSchema = type({
  'action?': type(FindingsFilterActionSchema).and(
    type('unknown').describe(
      "The action that's performed on findings that match the filter criteria (findingCriteria). Possible values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
    ),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the filter.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The custom description of the filter.'),
  ),
  'findingCriteria?': type(FindingCriteriaSchema).and(
    type('unknown').describe("The criteria that's used to filter findings."),
  ),
  'id?': type(StringSchema).and(type('unknown').describe('The unique identifier for the filter.')),
  'name?': type(StringSchema).and(type('unknown').describe('The custom name of the filter.')),
  'position?': type(IntegerSchema).and(
    type('unknown').describe(
      'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map of key-value pairs that specifies which tags (keys and values) are associated with the filter.',
    ),
  ),
})

export type GetFindingsFilterResponse = typeof GetFindingsFilterResponseSchema.infer

export const SecurityHubConfigurationSchema = type({
  publishClassificationFindings: type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether to publish sensitive data findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all sensitive data findings that weren't suppressed by a findings filter. The default value is false.",
    ),
  ),
  publishPolicyFindings: type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether to publish policy findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all new and updated policy findings that weren't suppressed by a findings filter. The default value is true.",
    ),
  ),
}).describe(
  'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
)

export type SecurityHubConfiguration = typeof SecurityHubConfigurationSchema.infer

export const GetFindingsPublicationConfigurationResponseSchema = type({
  'securityHubConfiguration?': type(SecurityHubConfigurationSchema).and(
    type('unknown').describe(
      'The configuration settings that determine which findings are published to Security Hub.',
    ),
  ),
})

export type GetFindingsPublicationConfigurationResponse =
  typeof GetFindingsPublicationConfigurationResponseSchema.infer

export const GetInvitationsCountResponseSchema = type({
  'invitationsCount?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of invitations that were received by the account, not including the currently accepted invitation.',
    ),
  ),
})

export type GetInvitationsCountResponse = typeof GetInvitationsCountResponseSchema.infer

export const FindingPublishingFrequencySchema = type(
  "'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'SIX_HOURS'",
).describe(
  'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
)

export type FindingPublishingFrequency = typeof FindingPublishingFrequencySchema.infer

export const MacieStatusSchema = type("'PAUSED' | 'ENABLED'").describe(
  'The status of an Amazon Macie account. Valid values are:',
)

export type MacieStatus = typeof MacieStatusSchema.infer

export const GetMacieSessionResponseSchema = type({
  'createdAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie account was created.',
    ),
  ),
  'findingPublishingFrequency?': type(FindingPublishingFrequencySchema).and(
    type('unknown').describe(
      'The frequency with which Amazon Macie publishes updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
    ),
  ),
  'serviceRole?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service-linked role that allows Amazon Macie to monitor and analyze data in Amazon Web Services resources for the account.',
    ),
  ),
  'status?': type(MacieStatusSchema).and(
    type('unknown').describe(
      'The current status of the Amazon Macie account. Possible values are: PAUSED, the account is enabled but all Macie activities are suspended (paused) for the account; and, ENABLED, the account is enabled and all Macie activities are enabled for the account.',
    ),
  ),
  'updatedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the Amazon Macie account.',
    ),
  ),
})

export type GetMacieSessionResponse = typeof GetMacieSessionResponseSchema.infer

export const GetMasterAccountResponseSchema = type({
  'master?': type(InvitationSchema).and(
    type('unknown').describe(
      '(Deprecated) The Amazon Web Services account ID for the administrator account. If the accounts are associated by a Macie membership invitation, this object also provides details about the invitation that was sent to establish the relationship between the accounts.',
    ),
  ),
})

export type GetMasterAccountResponse = typeof GetMasterAccountResponseSchema.infer

export const GetMemberResponseSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID for the account.'),
  ),
  'administratorAccountId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID for the administrator account.'),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the account.'),
  ),
  'email?': type(StringSchema).and(
    type('unknown').describe(
      'The email address for the account. This value is null if the account is associated with the administrator account through Organizations.',
    ),
  ),
  'invitedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when an Amazon Macie membership invitation was last sent to the account. This value is null if a Macie membership invitation hasn't been sent to the account.",
    ),
  ),
  'masterAccountId?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) The Amazon Web Services account ID for the administrator account. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
    ),
  ),
  'relationshipStatus?': type(RelationshipStatusSchema).and(
    type('unknown').describe(
      'The current status of the relationship between the account and the administrator account.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map of key-value pairs that specifies which tags (keys and values) are associated with the account in Amazon Macie.',
    ),
  ),
  'updatedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the relationship between the account and the administrator account.',
    ),
  ),
})

export type GetMemberResponse = typeof GetMemberResponseSchema.infer

export const ResourceStatisticsSchema = type({
  'totalBytesClassified?': type(LongSchema).and(
    type('unknown').describe(
      'The total amount of data, in bytes, that Amazon Macie has analyzed in the bucket.',
    ),
  ),
  'totalDetections?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of occurrences of sensitive data that Amazon Macie has found in the bucket's objects. This includes occurrences that are currently suppressed by the sensitivity scoring settings for the bucket (totalDetectionsSuppressed).",
    ),
  ),
  'totalDetectionsSuppressed?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of occurrences of sensitive data that are currently suppressed by the sensitivity scoring settings for the bucket. These represent occurrences of sensitive data that Amazon Macie found in the bucket's objects, but the occurrences were manually suppressed. By default, suppressed occurrences are excluded from the bucket's sensitivity score.",
    ),
  ),
  'totalItemsClassified?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of objects that Amazon Macie has analyzed in the bucket.',
    ),
  ),
  'totalItemsSensitive?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of the bucket's objects that Amazon Macie has found sensitive data in.",
    ),
  ),
  'totalItemsSkipped?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total number of objects that Amazon Macie hasn't analyzed in the bucket due to an error or issue. For example, the object is a malformed file. This value includes objects that Macie hasn't analyzed for reasons reported by other statistics in the ResourceStatistics object.</p> ",
    ),
  ),
  'totalItemsSkippedInvalidEncryption?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of objects that Amazon Macie hasn't analyzed in the bucket because the objects are encrypted with a key that Macie isn't allowed to use.",
    ),
  ),
  'totalItemsSkippedInvalidKms?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of objects that Amazon Macie hasn't analyzed in the bucket because the objects are encrypted with an KMS key that was disabled or deleted.",
    ),
  ),
  'totalItemsSkippedPermissionDenied?': type(LongSchema).and(
    type('unknown').describe(
      "The total number of objects that Amazon Macie hasn't analyzed in the bucket because Macie isn't allowed to access the objects.",
    ),
  ),
}).describe(
  'Provides statistical data for sensitive data discovery metrics that apply to an S3 bucket that Amazon Macie monitors and analyzes for your account. The statistics capture the results of automated sensitive data discovery activities that Macie has performed for the bucket. The data is available only if automated sensitive data discovery is currently enabled for your account.',
)

export type ResourceStatistics = typeof ResourceStatisticsSchema.infer

export const GetResourceProfileResponseSchema = type({
  'profileUpdatedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently recalculated sensitive data discovery statistics and details for the bucket. If the bucket's sensitivity score is calculated automatically, this includes the score.",
    ),
  ),
  'sensitivityScore?': type(IntegerSchema).and(
    type('unknown').describe(
      'The current sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). By default, this score is calculated automatically based on the amount of data that Amazon Macie has analyzed in the bucket and the amount of sensitive data that Macie has found in the bucket.',
    ),
  ),
  'sensitivityScoreOverridden?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether the bucket's current sensitivity score was set manually. If this value is true, the score was manually changed to 100. If this value is false, the score was calculated automatically by Amazon Macie.",
    ),
  ),
  'statistics?': type(ResourceStatisticsSchema).and(
    type('unknown').describe(
      'The sensitive data discovery statistics for the bucket. The statistics capture the results of automated sensitive data discovery activities that Amazon Macie has performed for the bucket.',
    ),
  ),
})

export type GetResourceProfileResponse = typeof GetResourceProfileResponseSchema.infer

export const StringMin1Max2048Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type StringMin1Max2048 = typeof StringMin1Max2048Schema.infer

export const RevealStatusSchema = type("'ENABLED' | 'DISABLED'").describe(
  'The status of the configuration for retrieving occurrences of sensitive data reported by findings. Valid values are:',
)

export type RevealStatus = typeof RevealStatusSchema.infer

export const RevealConfigurationSchema = type({
  'kmsKeyId?': type(StringMin1Max2048Schema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN), ID, or alias of the KMS key to use to encrypt sensitive data that's retrieved. The key must be an existing, customer managed, symmetric encryption key that's in the same Amazon Web Services Region as the Amazon Macie account.</p> <p>If this value specifies an alias, it must include the following prefix: alias/. If this value specifies a key that's owned by another Amazon Web Services account, it must specify the ARN of the key or the ARN of the key's alias.</p>",
    ),
  ),
  status: type(RevealStatusSchema).and(
    type('unknown').describe(
      'The status of the configuration for the Amazon Macie account. In a request, valid values are: ENABLED, enable the configuration for the account; and, DISABLED, disable the configuration for the account. In a response, possible values are: ENABLED, the configuration is currently enabled for the account; and, DISABLED, the configuration is currently disabled for the account.',
    ),
  ),
}).describe(
  'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
)

export type RevealConfiguration = typeof RevealConfigurationSchema.infer

export const GetRevealConfigurationResponseSchema = type({
  'configuration?': type(RevealConfigurationSchema).and(
    type('unknown').describe(
      'The current configuration settings and the status of the configuration for the account.',
    ),
  ),
})

export type GetRevealConfigurationResponse = typeof GetRevealConfigurationResponseSchema.infer

export const StringMin1Max128Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StringMin1Max128 = typeof StringMin1Max128Schema.infer

export const DetectedDataDetailsSchema = type({
  value: type(StringMin1Max128Schema).and(
    type('unknown').describe(
      'An occurrence of the specified type of sensitive data. Each occurrence can contain 1-128 characters.',
    ),
  ),
}).describe(
  'Specifies 1-10 occurrences of a specific type of sensitive data reported by a finding.',
)

export type DetectedDataDetails = typeof DetectedDataDetailsSchema.infer

export const ListOfDetectedDataDetailsSchema = type(DetectedDataDetailsSchema).array()

export type ListOfDetectedDataDetails = typeof ListOfDetectedDataDetailsSchema.infer

export const SensitiveDataOccurrencesSchema = type({
  '[string]': ListOfDetectedDataDetailsSchema,
}).describe(
  'Specifies a type of sensitive data reported by a finding and provides occurrences of the specified type of sensitive data.',
)

export type SensitiveDataOccurrences = typeof SensitiveDataOccurrencesSchema.infer

export const RevealRequestStatusSchema = type("'SUCCESS' | 'PROCESSING' | 'ERROR'").describe(
  'The status of a request to retrieve occurrences of sensitive data reported by a finding. Possible values are:',
)

export type RevealRequestStatus = typeof RevealRequestStatusSchema.infer

export const GetSensitiveDataOccurrencesResponseSchema = type({
  'error?': type(StringSchema).and(
    type('unknown').describe(
      'If an error occurred when Amazon Macie attempted to retrieve occurrences of sensitive data reported by the finding, a description of the error that occurred. This value is null if the status (status) of the request is PROCESSING or SUCCESS.',
    ),
  ),
  'sensitiveDataOccurrences?': type(SensitiveDataOccurrencesSchema).and(
    type('unknown').describe(
      'A map that specifies 1-100 types of sensitive data reported by the finding and, for each type, 1-10 occurrences of sensitive data.',
    ),
  ),
  'status?': type(RevealRequestStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the request to retrieve occurrences of sensitive data reported by the finding. Possible values are:</p> <ul><li><p>ERROR - An error occurred when Amazon Macie attempted to locate, retrieve, or encrypt the sensitive data. The error value indicates the nature of the error that occurred.</p></li> <li><p>PROCESSING - Macie is processing the request.</p></li> <li><p>SUCCESS - Macie successfully located, retrieved, and encrypted the sensitive data.</p></li></ul>',
    ),
  ),
})

export type GetSensitiveDataOccurrencesResponse =
  typeof GetSensitiveDataOccurrencesResponseSchema.infer

export const UnprocessableEntityExceptionSchema = type('unknown')

export type UnprocessableEntityException = typeof UnprocessableEntityExceptionSchema.infer

export const AvailabilityCodeSchema = type("'AVAILABLE' | 'UNAVAILABLE'").describe(
  'Specifies whether occurrences of sensitive data can be retrieved for a finding. Possible values are:',
)

export type AvailabilityCode = typeof AvailabilityCodeSchema.infer

export const UnavailabilityReasonCodeSchema = type(
  "'OBJECT_EXCEEDS_SIZE_QUOTA' | 'UNSUPPORTED_OBJECT_TYPE' | 'UNSUPPORTED_FINDING_TYPE' | 'INVALID_CLASSIFICATION_RESULT' | 'OBJECT_UNAVAILABLE'",
).describe(
  "Specifies why occurrences of sensitive data can't be retrieved for a finding. Possible values are:",
)

export type UnavailabilityReasonCode = typeof UnavailabilityReasonCodeSchema.infer

export const ListOfUnavailabilityReasonCodeSchema = type(
  type(UnavailabilityReasonCodeSchema).array(),
).and(type('unknown[] >= 0'))

export type ListOfUnavailabilityReasonCode = typeof ListOfUnavailabilityReasonCodeSchema.infer

export const GetSensitiveDataOccurrencesAvailabilityResponseSchema = type({
  'code?': type(AvailabilityCodeSchema).and(
    type('unknown').describe(
      "Specifies whether occurrences of sensitive data can be retrieved for the finding. Possible values are: AVAILABLE, the sensitive data can be retrieved; and, UNAVAILABLE, the sensitive data can't be retrieved. If this value is UNAVAILABLE, the reasons array indicates why the data can't be retrieved.",
    ),
  ),
  'reasons?': type(ListOfUnavailabilityReasonCodeSchema).and(
    type('unknown').describe(
      "<p>Specifies why occurrences of sensitive data can't be retrieved for the finding. Possible values are:</p> <ul><li><p>INVALID_CLASSIFICATION_RESULT - Amazon Macie can't verify the location of the sensitive data to retrieve. There isn't a corresponding sensitive data discovery result for the finding. Or the sensitive data discovery result specified by the ClassificationDetails.detailedResultsLocation field of the finding isn't available, is malformed or corrupted, or uses an unsupported storage format.</p></li> <li><p>OBJECT_EXCEEDS_SIZE_QUOTA - The storage size of the affected S3 object exceeds the size quota for retrieving occurrences of sensitive data.</p></li> <li><p>OBJECT_UNAVAILABLE - The affected S3 object isn't available. The object might have been renamed, moved, or deleted. Or the object was changed after Macie created the finding.</p></li> <li><p>UNSUPPORTED_FINDING_TYPE - The specified finding isn't a sensitive data finding.</p></li> <li><p>UNSUPPORTED_OBJECT_TYPE - The affected S3 object uses a file or storage format that Macie doesn't support for retrieving occurrences of sensitive data.</p></li></ul> <p>This value is null if sensitive data can be retrieved for the finding.</p>",
    ),
  ),
})

export type GetSensitiveDataOccurrencesAvailabilityResponse =
  typeof GetSensitiveDataOccurrencesAvailabilityResponseSchema.infer

export const SensitivityInspectionTemplateExcludesSchema = type({
  'managedDataIdentifierIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
    ),
  ),
}).describe(
  'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
)

export type SensitivityInspectionTemplateExcludes =
  typeof SensitivityInspectionTemplateExcludesSchema.infer

export const SensitivityInspectionTemplateIncludesSchema = type({
  'allowListIds?': type(ListOfStringSchema).and(
    type('unknown').describe('An array of unique identifiers, one for each allow list to include.'),
  ),
  'customDataIdentifierIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of unique identifiers, one for each custom data identifier to include.',
    ),
  ),
  'managedDataIdentifierIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
    ),
  ),
}).describe(
  'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
)

export type SensitivityInspectionTemplateIncludes =
  typeof SensitivityInspectionTemplateIncludesSchema.infer

export const GetSensitivityInspectionTemplateResponseSchema = type({
  'description?': type(StringSchema).and(
    type('unknown').describe('The custom description of the template.'),
  ),
  'excludes?': type(SensitivityInspectionTemplateExcludesSchema).and(
    type('unknown').describe(
      ' <p>The managed data identifiers that are explicitly excluded (not used) when analyzing data.</p>',
    ),
  ),
  'includes?': type(SensitivityInspectionTemplateIncludesSchema).and(
    type('unknown').describe(
      'The allow lists, custom data identifiers, and managed data identifiers that are included (used) when analyzing data.',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe('The name of the template: automated-sensitive-data-discovery.'),
  ),
  'sensitivityInspectionTemplateId?': type(SensitivityInspectionTemplateIdSchema).and(
    type('unknown').describe('The unique identifier for the template.'),
  ),
})

export type GetSensitivityInspectionTemplateResponse =
  typeof GetSensitivityInspectionTemplateResponseSchema.infer

export const CurrencySchema = type("'USD'").describe(
  'The type of currency that the data for an Amazon Macie usage metric is reported in. Possible values are:',
)

export type Currency = typeof CurrencySchema.infer

export const UnitSchema = type("'TERABYTES'")

export type Unit = typeof UnitSchema.infer

export const ServiceLimitSchema = type({
  'isServiceLimited?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the account has met the quota that corresponds to the metric specified by the UsageByAccount.type field in the response.',
    ),
  ),
  'unit?': type(UnitSchema).and(
    type('unknown').describe('The unit of measurement for the value specified by the value field.'),
  ),
  'value?': type(LongSchema).and(
    type('unknown').describe(
      'The value for the metric specified by the UsageByAccount.type field in the response.',
    ),
  ),
}).describe('Specifies a current quota for an Amazon Macie account.')

export type ServiceLimit = typeof ServiceLimitSchema.infer

export const UsageTypeSchema = type(
  "'DATA_INVENTORY_EVALUATION' | 'SENSITIVE_DATA_DISCOVERY' | 'AUTOMATED_SENSITIVE_DATA_DISCOVERY' | 'AUTOMATED_OBJECT_MONITORING'",
).describe('The name of an Amazon Macie usage metric for an account. Possible values are:')

export type UsageType = typeof UsageTypeSchema.infer

export const UsageByAccountSchema = type({
  'currency?': type(CurrencySchema).and(
    type('unknown').describe(
      'The type of currency that the value for the metric (estimatedCost) is reported in.',
    ),
  ),
  'estimatedCost?': type(StringSchema).and(
    type('unknown').describe('The estimated value for the metric.'),
  ),
  'serviceLimit?': type(ServiceLimitSchema).and(
    type('unknown').describe(
      'The current value for the quota that corresponds to the metric specified by the type field.',
    ),
  ),
  'type?': type(UsageTypeSchema).and(
    type('unknown').describe(
      'The name of the metric. Possible values are: AUTOMATED_OBJECT_MONITORING, to monitor S3 objects for automated sensitive data discovery; AUTOMATED_SENSITIVE_DATA_DISCOVERY, to analyze S3 objects for automated sensitive data discovery; DATA_INVENTORY_EVALUATION, to monitor S3 buckets; and, SENSITIVE_DATA_DISCOVERY, to run classification jobs.',
    ),
  ),
}).describe(
  'Provides data for a specific usage metric and the corresponding quota for an Amazon Macie account.',
)

export type UsageByAccount = typeof UsageByAccountSchema.infer

export const ListOfUsageByAccountSchema = type(UsageByAccountSchema).array()

export type ListOfUsageByAccount = typeof ListOfUsageByAccountSchema.infer

export const UsageRecordSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the Amazon Web Services account that the data applies to.',
    ),
  ),
  'automatedDiscoveryFreeTrialStartDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when the free trial of automated sensitive data discovery started for the account. If the account is a member account in an organization, this value is the same as the value for the organization's Amazon Macie administrator account.",
    ),
  ),
  'freeTrialStartDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie free trial started for the account.',
    ),
  ),
  'usage?': type(ListOfUsageByAccountSchema).and(
    type('unknown').describe(
      'An array of objects that contains usage data and quotas for the account. Each object contains the data for a specific usage metric and the corresponding quota.',
    ),
  ),
}).describe('Provides quota and aggregated usage data for an Amazon Macie account.')

export type UsageRecord = typeof UsageRecordSchema.infer

export const ListOfUsageRecordSchema = type(UsageRecordSchema).array()

export type ListOfUsageRecord = typeof ListOfUsageRecordSchema.infer

export const TimeRangeSchema = type("'MONTH_TO_DATE' | 'PAST_30_DAYS'").describe(
  'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
)

export type TimeRange = typeof TimeRangeSchema.infer

export const GetUsageStatisticsResponseSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
  'records?': type(ListOfUsageRecordSchema).and(
    type('unknown').describe(
      'An array of objects that contains the results of the query. Each object contains the data for an account that matches the filter criteria specified in the request.',
    ),
  ),
  'timeRange?': type(TimeRangeSchema).and(
    type('unknown').describe(
      'The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.',
    ),
  ),
})

export type GetUsageStatisticsResponse = typeof GetUsageStatisticsResponseSchema.infer

export const UsageStatisticsFilterComparatorSchema = type(
  "'GT' | 'GTE' | 'LT' | 'LTE' | 'EQ' | 'NE' | 'CONTAINS'",
).describe(
  'The operator to use in a condition that filters the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
)

export type UsageStatisticsFilterComparator = typeof UsageStatisticsFilterComparatorSchema.infer

export const UsageStatisticsFilterKeySchema = type(
  "'accountId' | 'serviceLimit' | 'freeTrialStartDate' | 'total'",
).describe(
  'The field to use in a condition that filters the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
)

export type UsageStatisticsFilterKey = typeof UsageStatisticsFilterKeySchema.infer

export const UsageStatisticsFilterSchema = type({
  'comparator?': type(UsageStatisticsFilterComparatorSchema).and(
    type('unknown').describe(
      'The operator to use in the condition. If the value for the key property is accountId, this value must be CONTAINS. If the value for the key property is any other supported field, this value can be EQ, GT, GTE, LT, LTE, or NE.',
    ),
  ),
  'key?': type(UsageStatisticsFilterKeySchema).and(
    type('unknown').describe('The field to use in the condition.'),
  ),
  'values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>An array that lists values to use in the condition, based on the value for the field specified by the key property. If the value for the key property is accountId, this array can specify multiple values. Otherwise, this array can specify only one value.</p> <p>Valid values for each supported field are:</p> <ul><li><p>accountId - The unique identifier for an Amazon Web Services account.</p></li> <li><p>freeTrialStartDate - The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie free trial started for an account.</p></li> <li><p>serviceLimit - A Boolean (true or false) value that indicates whether an account has reached its monthly quota.</p></li> <li><p>total - A string that represents the current estimated cost for an account.</p></li></ul>',
    ),
  ),
}).describe(
  'Specifies a condition for filtering the results of a query for quota and usage data for one or more Amazon Macie accounts.',
)

export type UsageStatisticsFilter = typeof UsageStatisticsFilterSchema.infer

export const UsageStatisticsSortKeySchema = type(
  "'accountId' | 'total' | 'serviceLimitValue' | 'freeTrialStartDate'",
).describe(
  'The field to use to sort the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
)

export type UsageStatisticsSortKey = typeof UsageStatisticsSortKeySchema.infer

export const UsageTotalSchema = type({
  'currency?': type(CurrencySchema).and(
    type('unknown').describe(
      'The type of currency that the value for the metric (estimatedCost) is reported in.',
    ),
  ),
  'estimatedCost?': type(StringSchema).and(
    type('unknown').describe('The estimated value for the metric.'),
  ),
  'type?': type(UsageTypeSchema).and(
    type('unknown').describe(
      'The name of the metric. Possible values are: AUTOMATED_OBJECT_MONITORING, to monitor S3 objects for automated sensitive data discovery; AUTOMATED_SENSITIVE_DATA_DISCOVERY, to analyze S3 objects for automated sensitive data discovery; DATA_INVENTORY_EVALUATION, to monitor S3 buckets; and, SENSITIVE_DATA_DISCOVERY, to run classification jobs.',
    ),
  ),
}).describe(
  'Provides aggregated data for an Amazon Macie usage metric. The value for the metric reports estimated usage data for an account for the preceding 30 days or the current calendar month to date, depending on the time period (timeRange) specified in the request.',
)

export type UsageTotal = typeof UsageTotalSchema.infer

export const ListOfUsageTotalSchema = type(UsageTotalSchema).array()

export type ListOfUsageTotal = typeof ListOfUsageTotalSchema.infer

export const GetUsageTotalsResponseSchema = type({
  'timeRange?': type(TimeRangeSchema).and(
    type('unknown').describe(
      'The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.',
    ),
  ),
  'usageTotals?': type(ListOfUsageTotalSchema).and(
    type('unknown').describe(
      'An array of objects that contains the results of the query. Each object contains the data for a specific usage metric.',
    ),
  ),
})

export type GetUsageTotalsResponse = typeof GetUsageTotalsResponseSchema.infer

export const AllowListSummarySchema = type({
  'arn?': type(StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the allow list.'),
  ),
  'createdAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the allow list was created in Amazon Macie.',
    ),
  ),
  'description?': type(StringMin1Max512PatternSSSchema).and(
    type('unknown').describe('The custom description of the allow list.'),
  ),
  'id?': type(StringMin22Max22PatternAZ0922Schema).and(
    type('unknown').describe('The unique identifier for the allow list.'),
  ),
  'name?': type(StringMin1Max128PatternSchema).and(
    type('unknown').describe('The custom name of the allow list.'),
  ),
  'updatedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when the allow list's settings were most recently changed in Amazon Macie.",
    ),
  ),
}).describe('Provides a subset of information about an allow list.')

export type AllowListSummary = typeof AllowListSummarySchema.infer

export const ListOfAllowListSummarySchema = type(AllowListSummarySchema).array()

export type ListOfAllowListSummary = typeof ListOfAllowListSummarySchema.infer

export const ListAllowListsResponseSchema = type({
  'allowLists?': type(ListOfAllowListSummarySchema).and(
    type('unknown').describe('An array of objects, one for each allow list.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListAllowListsResponse = typeof ListAllowListsResponseSchema.infer

export const JobSummarySchema = type({
  'bucketCriteria?': type(S3BucketCriteriaForJobSchema).and(
    type('unknown').describe(
      "The property- and tag-based conditions that determine which S3 buckets are included or excluded from the job's analysis. Each time the job runs, the job uses these criteria to determine which buckets to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
    ),
  ),
  'bucketDefinitions?': type(ListOfS3BucketDefinitionForJobSchema).and(
    type('unknown').describe(
      "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets for the job to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
    ),
  ),
  'createdAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the job was created.',
    ),
  ),
  'jobId?': type(StringSchema).and(type('unknown').describe('The unique identifier for the job.')),
  'jobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      "<p>The current status of the job. Possible values are:</p> <ul><li><p>CANCELLED - You cancelled the job or, if it's a one-time job, you paused the job and didn't resume it within 30 days.</p></li> <li><p>COMPLETE - For a one-time job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to recurring jobs.</p></li> <li><p>IDLE - For a recurring job, the previous scheduled run is complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.</p></li> <li><p>PAUSED - Macie started running the job but additional processing would exceed the monthly sensitive data discovery quota for your account or one or more member accounts that the job analyzes data for.</p></li> <li><p>RUNNING - For a one-time job, the job is in progress. For a recurring job, a scheduled run is in progress.</p></li> <li><p>USER_PAUSED - You paused the job. If you paused the job while it had a status of RUNNING and you don't resume it within 30 days of pausing it, the job or job run will expire and be cancelled, depending on the job's type. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
    ),
  ),
  'jobType?': type(JobTypeSchema).and(
    type('unknown').describe(
      '<p>The schedule for running the job. Possible values are:</p> <ul><li><p>ONE_TIME - The job runs only once.</p></li> <li><p>SCHEDULED - The job runs on a daily, weekly, or monthly basis.</p></li></ul>',
    ),
  ),
  'lastRunErrorStatus?': type(LastRunErrorStatusSchema).and(
    type('unknown').describe(
      "Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run.",
    ),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The custom name of the job.')),
  'userPausedDetails?': type(UserPausedDetailsSchema).and(
    type('unknown').describe(
      "If the current status of the job is USER_PAUSED, specifies when the job was paused and when the job or job run will expire and be cancelled if it isn't resumed. This value is present only if the value for jobStatus is USER_PAUSED.",
    ),
  ),
}).describe(
  'Provides information about a classification job, including the current status of the job.',
)

export type JobSummary = typeof JobSummarySchema.infer

export const ListOfJobSummarySchema = type(JobSummarySchema).array()

export type ListOfJobSummary = typeof ListOfJobSummarySchema.infer

export const ListClassificationJobsResponseSchema = type({
  'items?': type(ListOfJobSummarySchema).and(
    type('unknown').describe(
      'An array of objects, one for each job that matches the filter criteria specified in the request.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListClassificationJobsResponse = typeof ListClassificationJobsResponseSchema.infer

export const ListJobsFilterKeySchema = type(
  "'jobType' | 'jobStatus' | 'createdAt' | 'name'",
).describe('The property to use to filter the results. Valid values are:')

export type ListJobsFilterKey = typeof ListJobsFilterKeySchema.infer

export const ListJobsFilterTermSchema = type({
  'comparator?': type(JobComparatorSchema).and(
    type('unknown').describe('The operator to use to filter the results.'),
  ),
  'key?': type(ListJobsFilterKeySchema).and(
    type('unknown').describe('The property to use to filter the results.'),
  ),
  'values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array that lists one or more values to use to filter the results.',
    ),
  ),
}).describe(
  'Specifies a condition that filters the results of a request for information about classification jobs. Each condition consists of a property, an operator, and one or more values.',
)

export type ListJobsFilterTerm = typeof ListJobsFilterTermSchema.infer

export const ListOfListJobsFilterTermSchema = type(ListJobsFilterTermSchema).array()

export type ListOfListJobsFilterTerm = typeof ListOfListJobsFilterTermSchema.infer

export const ListJobsSortAttributeNameSchema = type(
  "'createdAt' | 'jobStatus' | 'name' | 'jobType'",
).describe('The property to sort the results by. Valid values are:')

export type ListJobsSortAttributeName = typeof ListJobsSortAttributeNameSchema.infer

export const ClassificationScopeSummarySchema = type({
  'id?': type(ClassificationScopeIdSchema).and(
    type('unknown').describe('The unique identifier for the classification scope.'),
  ),
  'name?': type(ClassificationScopeNameSchema).and(
    type('unknown').describe(
      'The name of the classification scope: automated-sensitive-data-discovery.',
    ),
  ),
}).describe(
  "Provides information about the classification scope for an Amazon Macie account. Macie uses the scope's settings when it performs automated sensitive data discovery for the account.",
)

export type ClassificationScopeSummary = typeof ClassificationScopeSummarySchema.infer

export const ListOfClassificationScopeSummarySchema = type(ClassificationScopeSummarySchema).array()

export type ListOfClassificationScopeSummary = typeof ListOfClassificationScopeSummarySchema.infer

export const NextTokenSchema = type('string')
  .and(/^.*$/)
  .describe('Specifies which page of results to return in a paginated response.')

export type NextToken = typeof NextTokenSchema.infer

export const ListClassificationScopesResponseSchema = type({
  'classificationScopes?': type(ListOfClassificationScopeSummarySchema).and(
    type('unknown').describe(
      'An array that specifies the unique identifier and name of the classification scope for the account.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListClassificationScopesResponse = typeof ListClassificationScopesResponseSchema.infer

export const CustomDataIdentifierSummarySchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the custom data identifier.'),
  ),
  'createdAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The custom description of the custom data identifier.'),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the custom data identifier.'),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe('The custom name of the custom data identifier.'),
  ),
}).describe('Provides information about a custom data identifier.')

export type CustomDataIdentifierSummary = typeof CustomDataIdentifierSummarySchema.infer

export const ListOfCustomDataIdentifierSummarySchema = type(
  CustomDataIdentifierSummarySchema,
).array()

export type ListOfCustomDataIdentifierSummary = typeof ListOfCustomDataIdentifierSummarySchema.infer

export const ListCustomDataIdentifiersResponseSchema = type({
  'items?': type(ListOfCustomDataIdentifierSummarySchema).and(
    type('unknown').describe('An array of objects, one for each custom data identifier.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListCustomDataIdentifiersResponse = typeof ListCustomDataIdentifiersResponseSchema.infer

export const ListFindingsResponseSchema = type({
  'findingIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of strings, where each string is the unique identifier for a finding that matches the filter criteria specified in the request.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListFindingsResponse = typeof ListFindingsResponseSchema.infer

export const FindingsFilterListItemSchema = type({
  'action?': type(FindingsFilterActionSchema).and(
    type('unknown').describe(
      "The action that's performed on findings that match the filter criteria. Possible values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
    ),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the filter.'),
  ),
  'id?': type(StringSchema).and(type('unknown').describe('The unique identifier for the filter.')),
  'name?': type(StringSchema).and(type('unknown').describe('The custom name of the filter.')),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map of key-value pairs that specifies which tags (keys and values) are associated with the filter.',
    ),
  ),
}).describe('Provides information about a findings filter.')

export type FindingsFilterListItem = typeof FindingsFilterListItemSchema.infer

export const ListOfFindingsFilterListItemSchema = type(FindingsFilterListItemSchema).array()

export type ListOfFindingsFilterListItem = typeof ListOfFindingsFilterListItemSchema.infer

export const ListFindingsFiltersResponseSchema = type({
  'findingsFilterListItems?': type(ListOfFindingsFilterListItemSchema).and(
    type('unknown').describe(
      "An array of objects, one for each filter that's associated with the account.",
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListFindingsFiltersResponse = typeof ListFindingsFiltersResponseSchema.infer

export const ListOfInvitationSchema = type(InvitationSchema).array()

export type ListOfInvitation = typeof ListOfInvitationSchema.infer

export const ListInvitationsResponseSchema = type({
  'invitations?': type(ListOfInvitationSchema).and(
    type('unknown').describe(
      'An array of objects, one for each invitation that was received by the account.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListInvitationsResponse = typeof ListInvitationsResponseSchema.infer

export const ManagedDataIdentifierSummarySchema = type({
  'category?': type(SensitiveDataItemCategorySchema).and(
    type('unknown').describe(
      'The category of sensitive data that the managed data identifier detects: CREDENTIALS, for credentials data such as private keys or Amazon Web Services secret access keys; FINANCIAL_INFORMATION, for financial data such as credit card numbers; or, PERSONAL_INFORMATION, for personal health information, such as health insurance identification numbers, or personally identifiable information, such as passport numbers.',
    ),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the managed data identifier. This is a string that describes the type of sensitive data that the managed data identifier detects. For example: OPENSSH_PRIVATE_KEY for OpenSSH private keys, CREDIT_CARD_NUMBER for credit card numbers, or USA_PASSPORT_NUMBER for US passport numbers.',
    ),
  ),
}).describe(
  'Provides information about a managed data identifier. For additional information, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
)

export type ManagedDataIdentifierSummary = typeof ManagedDataIdentifierSummarySchema.infer

export const ListOfManagedDataIdentifierSummarySchema = type(
  ManagedDataIdentifierSummarySchema,
).array()

export type ListOfManagedDataIdentifierSummary =
  typeof ListOfManagedDataIdentifierSummarySchema.infer

export const ListManagedDataIdentifiersResponseSchema = type({
  'items?': type(ListOfManagedDataIdentifierSummarySchema).and(
    type('unknown').describe('An array of objects, one for each managed data identifier.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListManagedDataIdentifiersResponse =
  typeof ListManagedDataIdentifiersResponseSchema.infer

export const MemberSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID for the account.'),
  ),
  'administratorAccountId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID for the administrator account.'),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the account.'),
  ),
  'email?': type(StringSchema).and(
    type('unknown').describe(
      'The email address for the account. This value is null if the account is associated with the administrator account through Organizations.',
    ),
  ),
  'invitedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      "The date and time, in UTC and extended ISO 8601 format, when an Amazon Macie membership invitation was last sent to the account. This value is null if a Macie membership invitation hasn't been sent to the account.",
    ),
  ),
  'masterAccountId?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) The Amazon Web Services account ID for the administrator account. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
    ),
  ),
  'relationshipStatus?': type(RelationshipStatusSchema).and(
    type('unknown').describe(
      'The current status of the relationship between the account and the administrator account.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map of key-value pairs that specifies which tags (keys and values) are associated with the account in Amazon Macie.',
    ),
  ),
  'updatedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the relationship between the account and the administrator account.',
    ),
  ),
}).describe(
  "Provides information about an account that's associated with an Amazon Macie administrator account.",
)

export type Member = typeof MemberSchema.infer

export const ListOfMemberSchema = type(MemberSchema).array()

export type ListOfMember = typeof ListOfMemberSchema.infer

export const ListMembersResponseSchema = type({
  'members?': type(ListOfMemberSchema).and(
    type('unknown').describe(
      "An array of objects, one for each account that's associated with the administrator account and matches the criteria specified in the request.",
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListMembersResponse = typeof ListMembersResponseSchema.infer

export const AdminStatusSchema = type("'ENABLED' | 'DISABLING_IN_PROGRESS'").describe(
  'The current status of an account as the delegated Amazon Macie administrator account for an organization in Organizations. Possible values are:',
)

export type AdminStatus = typeof AdminStatusSchema.infer

export const AdminAccountSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID for the account.'),
  ),
  'status?': type(AdminStatusSchema).and(
    type('unknown').describe(
      'The current status of the account as the delegated Amazon Macie administrator account for the organization.',
    ),
  ),
}).describe(
  'Provides information about the delegated Amazon Macie administrator account for an organization in Organizations.',
)

export type AdminAccount = typeof AdminAccountSchema.infer

export const ListOfAdminAccountSchema = type(AdminAccountSchema).array()

export type ListOfAdminAccount = typeof ListOfAdminAccountSchema.infer

export const ListOrganizationAdminAccountsResponseSchema = type({
  'adminAccounts?': type(ListOfAdminAccountSchema).and(
    type('unknown').describe(
      'An array of objects, one for each delegated Amazon Macie administrator account for the organization. Only one of these accounts can have a status of ENABLED.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListOrganizationAdminAccountsResponse =
  typeof ListOrganizationAdminAccountsResponseSchema.infer

export const ResourceProfileArtifactSchema = type({
  arn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the object.'),
  ),
  classificationResultStatus: type(StringSchema).and(
    type('unknown').describe(
      "<p>The status of the analysis. Possible values are:</p> <ul><li><p>COMPLETE - Amazon Macie successfully completed its analysis of the object.</p></li> <li><p>PARTIAL - Macie analyzed only a subset of data in the object. For example, the object is an archive file that contains files in an unsupported format.</p></li> <li><p>SKIPPED - Macie wasn't able to analyze the object. For example, the object is a malformed file.</p></li></ul>",
    ),
  ),
  'sensitive?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether Amazon Macie found sensitive data in the object.'),
  ),
}).describe(
  'Provides information about an S3 object that Amazon Macie selected for analysis while performing automated sensitive data discovery for an S3 bucket, and the status and results of the analysis. This information is available only if automated sensitive data discovery is currently enabled for your account.',
)

export type ResourceProfileArtifact = typeof ResourceProfileArtifactSchema.infer

export const ListOfResourceProfileArtifactSchema = type(ResourceProfileArtifactSchema).array()

export type ListOfResourceProfileArtifact = typeof ListOfResourceProfileArtifactSchema.infer

export const ListResourceProfileArtifactsResponseSchema = type({
  'artifacts?': type(ListOfResourceProfileArtifactSchema).and(
    type('unknown').describe(
      '<p>An array of objects, one for each of 1-100 S3 objects that Amazon Macie selected for analysis.</p> <p>If Macie has analyzed more than 100 objects in the bucket, Macie populates the array based on the value for the ResourceProfileArtifact.sensitive field for an object: true (sensitive), followed by false (not sensitive). Macie then populates any remaining items in the array with information about objects where the value for the ResourceProfileArtifact.classificationResultStatus field is SKIPPED.</p>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListResourceProfileArtifactsResponse =
  typeof ListResourceProfileArtifactsResponseSchema.infer

export const DataIdentifierTypeSchema = type("'CUSTOM' | 'MANAGED'").describe(
  'The type of data identifier that detected a specific type of sensitive data in an S3 bucket. Possible values are:',
)

export type DataIdentifierType = typeof DataIdentifierTypeSchema.infer

export const DetectionSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'If the sensitive data was detected by a custom data identifier, the Amazon Resource Name (ARN) of the custom data identifier that detected the data. Otherwise, this value is null.',
    ),
  ),
  'count?': type(LongSchema).and(
    type('unknown').describe('The total number of occurrences of the sensitive data.'),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the custom data identifier or managed data identifier that detected the sensitive data. For additional details about a specified managed data identifier, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the custom data identifier or managed data identifier that detected the sensitive data. For a managed data identifier, this value is the same as the unique identifier (id).',
    ),
  ),
  'suppressed?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether occurrences of this type of sensitive data are excluded (true) or included (false) in the bucket's sensitivity score.",
    ),
  ),
  'type?': type(DataIdentifierTypeSchema).and(
    type('unknown').describe(
      'The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for a custom data identifier; and, MANAGED, for a managed data identifier.',
    ),
  ),
}).describe(
  'Provides information about a type of sensitive data that Amazon Macie found in an S3 bucket while performing automated sensitive data discovery for the bucket. The information also specifies the custom data identifier or managed data identifier that detected the data. This information is available only if automated sensitive data discovery is currently enabled for your account.',
)

export type Detection = typeof DetectionSchema.infer

export const ListOfDetectionSchema = type(DetectionSchema).array()

export type ListOfDetection = typeof ListOfDetectionSchema.infer

export const ListResourceProfileDetectionsResponseSchema = type({
  'detections?': type(ListOfDetectionSchema).and(
    type('unknown').describe(
      'An array of objects, one for each type of sensitive data that Amazon Macie found in the bucket. Each object reports the number of occurrences of the specified type and provides information about the custom data identifier or managed data identifier that detected the data.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListResourceProfileDetectionsResponse =
  typeof ListResourceProfileDetectionsResponseSchema.infer

export const SensitivityInspectionTemplatesEntrySchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the sensitivity inspection template.'),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the sensitivity inspection template: automated-sensitive-data-discovery.',
    ),
  ),
}).describe(
  "Provides information about the sensitivity inspection template for an Amazon Macie account. Macie uses the template's settings when it performs automated sensitive data discovery for the account.",
)

export type SensitivityInspectionTemplatesEntry =
  typeof SensitivityInspectionTemplatesEntrySchema.infer

export const ListOfSensitivityInspectionTemplatesEntrySchema = type(
  SensitivityInspectionTemplatesEntrySchema,
).array()

export type ListOfSensitivityInspectionTemplatesEntry =
  typeof ListOfSensitivityInspectionTemplatesEntrySchema.infer

export const ListSensitivityInspectionTemplatesResponseSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
  'sensitivityInspectionTemplates?': type(ListOfSensitivityInspectionTemplatesEntrySchema).and(
    type('unknown').describe(
      'An array that specifies the unique identifier and name of the sensitivity inspection template for the account.',
    ),
  ),
})

export type ListSensitivityInspectionTemplatesResponse =
  typeof ListSensitivityInspectionTemplatesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A map of key-value pairs that specifies which tags (keys and values) are associated with the resource.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutClassificationExportConfigurationResponseSchema = type({
  'configuration?': type(ClassificationExportConfigurationSchema).and(
    type('unknown').describe(
      'The location where the data classification results are stored, and the encryption settings that are used when storing results in that location.',
    ),
  ),
})

export type PutClassificationExportConfigurationResponse =
  typeof PutClassificationExportConfigurationResponseSchema.infer

export const PutFindingsPublicationConfigurationResponseSchema = type({})

export type PutFindingsPublicationConfigurationResponse =
  typeof PutFindingsPublicationConfigurationResponseSchema.infer

export const MatchingBucketSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the Amazon Web Services account that owns the bucket.',
    ),
  ),
  'bucketName?': type(StringSchema).and(type('unknown').describe('The name of the bucket.')),
  'classifiableObjectCount?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
    ),
  ),
  'classifiableSizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of the objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for the bucket, Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
    ),
  ),
  'errorCode?': type(BucketMetadataErrorCodeSchema).and(
    type('unknown').describe(
      "The error code for an error that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. If this value is ACCESS_DENIED, Macie doesn't have permission to retrieve the information. For example, the bucket has a restrictive bucket policy and Amazon S3 denied the request. If this value is null, Macie was able to retrieve and process the information.",
    ),
  ),
  'errorMessage?': type(StringSchema).and(
    type('unknown').describe(
      "A brief description of the error (errorCode) that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. This value is null if Macie was able to retrieve and process the information.",
    ),
  ),
  'jobDetails?': type(JobDetailsSchema).and(
    type('unknown').describe(
      'Specifies whether any one-time or recurring classification jobs are configured to analyze objects in the bucket, and, if so, the details of the job that ran most recently.',
    ),
  ),
  'lastAutomatedDiscoveryTime?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently analyzed data in the bucket while performing automated sensitive data discovery for your account. This value is null if automated sensitive data discovery is currently disabled for your account.',
    ),
  ),
  'objectCount?': type(LongSchema).and(
    type('unknown').describe('The total number of objects in the bucket.'),
  ),
  'objectCountByEncryptionType?': type(ObjectCountByEncryptionTypeSchema).and(
    type('unknown').describe(
      "The total number of objects in the bucket, grouped by server-side encryption type. This includes a grouping that reports the total number of objects that aren't encrypted or use client-side encryption.",
    ),
  ),
  'sensitivityScore?': type(IntegerSchema).and(
    type('unknown').describe(
      'The current sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). This value is null if automated sensitive data discovery is currently disabled for your account.',
    ),
  ),
  'sizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each object in the bucket. This value doesn't reflect the storage size of all versions of each object in the bucket.</p>",
    ),
  ),
  'sizeInBytesCompressed?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
    ),
  ),
  'unclassifiableObjectCount?': type(ObjectLevelStatisticsSchema).and(
    type('unknown').describe(
      "The total number of objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
    ),
  ),
  'unclassifiableObjectSizeInBytes?': type(ObjectLevelStatisticsSchema).and(
    type('unknown').describe(
      "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
    ),
  ),
}).describe(
  '<p>Provides statistical data and other information about an S3 bucket that Amazon Macie monitors and analyzes for your account. By default, object count and storage size values include data for object parts that are the result of incomplete multipart uploads. For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/monitoring-s3-how-it-works.html">How Macie monitors Amazon S3 data security</a> in the <i>Amazon Macie User Guide</i>.</p> <p>If an error occurs when Macie attempts to retrieve and process information about the bucket or the bucket\'s objects, the value for most of these properties is null. Key exceptions are accountId and bucketName. To identify the cause of the error, refer to the errorCode and errorMessage values.</p>',
)

export type MatchingBucket = typeof MatchingBucketSchema.infer

export const MatchingResourceSchema = type({
  'matchingBucket?': type(MatchingBucketSchema).and(
    type('unknown').describe(
      'The details of an S3 bucket that Amazon Macie monitors and analyzes.',
    ),
  ),
}).describe(
  'Provides statistical data and other information about an Amazon Web Services resource that Amazon Macie monitors and analyzes for your account.',
)

export type MatchingResource = typeof MatchingResourceSchema.infer

export const ListOfMatchingResourceSchema = type(MatchingResourceSchema).array()

export type ListOfMatchingResource = typeof ListOfMatchingResourceSchema.infer

export const SearchResourcesResponseSchema = type({
  'matchingResources?': type(ListOfMatchingResourceSchema).and(
    type('unknown').describe(
      'An array of objects, one for each resource that matches the filter criteria specified in the request.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type SearchResourcesResponse = typeof SearchResourcesResponseSchema.infer

export const SearchResourcesComparatorSchema = type("'EQ' | 'NE'").describe(
  'The operator to use in a condition that filters the results of a query. Valid values are:',
)

export type SearchResourcesComparator = typeof SearchResourcesComparatorSchema.infer

export const SearchResourcesSimpleCriterionKeySchema = type(
  "'ACCOUNT_ID' | 'S3_BUCKET_NAME' | 'S3_BUCKET_EFFECTIVE_PERMISSION' | 'S3_BUCKET_SHARED_ACCESS'",
).describe('The property to use in a condition that filters the query results. Valid values are:')

export type SearchResourcesSimpleCriterionKey = typeof SearchResourcesSimpleCriterionKeySchema.infer

export const SearchResourcesSimpleCriterionSchema = type({
  'comparator?': type(SearchResourcesComparatorSchema).and(
    type('unknown').describe(
      'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
    ),
  ),
  'key?': type(SearchResourcesSimpleCriterionKeySchema).and(
    type('unknown').describe('The property to use in the condition.'),
  ),
  'values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>An array that lists one or more values to use in the condition. If you specify multiple values, Amazon Macie uses OR logic to join the values. Valid values for each supported property (key) are:</p> <ul><li><p>ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services account that owns the resource.</p></li> <li><p>S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketpublicaccess-effectivepermission">BucketPublicAccess.effectivePermission</a> property of an S3 bucket.</p></li> <li><p>S3_BUCKET_NAME - A string that represents the name of an S3 bucket.</p></li> <li><p>S3_BUCKET_SHARED_ACCESS - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketmetadata-sharedaccess">BucketMetadata.sharedAccess</a> property of an S3 bucket.</p></li></ul> <p>Values are case sensitive. Also, Macie doesn\'t support use of partial values or wildcard characters in values.</p>',
    ),
  ),
}).describe(
  'Specifies a property-based filter condition that determines which Amazon Web Services resources are included or excluded from the query results.',
)

export type SearchResourcesSimpleCriterion = typeof SearchResourcesSimpleCriterionSchema.infer

export const SearchResourcesTagCriterionPairSchema = type({
  'key?': type(StringSchema).and(
    type('unknown').describe('The value for the tag key to use in the condition.'),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe('The tag value to use in the condition.'),
  ),
}).describe(
  "Specifies a tag key, a tag value, or a tag key and value (as a pair) to use in a tag-based filter condition for a query. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based filter conditions.",
)

export type SearchResourcesTagCriterionPair = typeof SearchResourcesTagCriterionPairSchema.infer

export const ListOfSearchResourcesTagCriterionPairSchema = type(
  SearchResourcesTagCriterionPairSchema,
).array()

export type ListOfSearchResourcesTagCriterionPair =
  typeof ListOfSearchResourcesTagCriterionPairSchema.infer

export const SearchResourcesTagCriterionSchema = type({
  'comparator?': type(SearchResourcesComparatorSchema).and(
    type('unknown').describe(
      'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
    ),
  ),
  'tagValues?': type(ListOfSearchResourcesTagCriterionPairSchema).and(
    type('unknown').describe(
      'The tag keys, tag values, or tag key and value pairs to use in the condition.',
    ),
  ),
}).describe(
  'Specifies a tag-based filter condition that determines which Amazon Web Services resources are included or excluded from the query results.',
)

export type SearchResourcesTagCriterion = typeof SearchResourcesTagCriterionSchema.infer

export const SearchResourcesCriteriaSchema = type({
  'simpleCriterion?': type(SearchResourcesSimpleCriterionSchema).and(
    type('unknown').describe(
      'A property-based condition that defines a property, operator, and one or more values for including or excluding resources from the results.',
    ),
  ),
  'tagCriterion?': type(SearchResourcesTagCriterionSchema).and(
    type('unknown').describe(
      'A tag-based condition that defines an operator and tag keys, tag values, or tag key and value pairs for including or excluding resources from the results.',
    ),
  ),
}).describe(
  'Specifies a property- or tag-based filter condition for including or excluding Amazon Web Services resources from the query results.',
)

export type SearchResourcesCriteria = typeof SearchResourcesCriteriaSchema.infer

export const ListOfSearchResourcesCriteriaSchema = type(SearchResourcesCriteriaSchema).array()

export type ListOfSearchResourcesCriteria = typeof ListOfSearchResourcesCriteriaSchema.infer

export const SearchResourcesCriteriaBlockSchema = type({
  'and?': type(ListOfSearchResourcesCriteriaSchema).and(
    type('unknown').describe(
      'An array of objects, one for each property- or tag-based condition that includes or excludes resources from the query results. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
    ),
  ),
}).describe(
  'Specifies property- and tag-based conditions that define filter criteria for including or excluding Amazon Web Services resources from the query results.',
)

export type SearchResourcesCriteriaBlock = typeof SearchResourcesCriteriaBlockSchema.infer

export const SearchResourcesSortAttributeNameSchema = type(
  "'ACCOUNT_ID' | 'RESOURCE_NAME' | 'S3_CLASSIFIABLE_OBJECT_COUNT' | 'S3_CLASSIFIABLE_SIZE_IN_BYTES'",
).describe('The property to sort the query results by. Valid values are:')

export type SearchResourcesSortAttributeName = typeof SearchResourcesSortAttributeNameSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TestCustomDataIdentifierResponseSchema = type({
  'matchCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of occurrences of sample text that matched the criteria specified by the custom data identifier.',
    ),
  ),
})

export type TestCustomDataIdentifierResponse = typeof TestCustomDataIdentifierResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateAllowListResponseSchema = type({
  'arn?': type(StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the allow list.'),
  ),
  'id?': type(StringMin22Max22PatternAZ0922Schema).and(
    type('unknown').describe('The unique identifier for the allow list.'),
  ),
})

export type UpdateAllowListResponse = typeof UpdateAllowListResponseSchema.infer

export const UpdateAutomatedDiscoveryConfigurationResponseSchema = type({})

export type UpdateAutomatedDiscoveryConfigurationResponse =
  typeof UpdateAutomatedDiscoveryConfigurationResponseSchema.infer

export const UpdateClassificationJobResponseSchema = type({})

export type UpdateClassificationJobResponse = typeof UpdateClassificationJobResponseSchema.infer

export const UpdateClassificationScopeResponseSchema = type({})

export type UpdateClassificationScopeResponse = typeof UpdateClassificationScopeResponseSchema.infer

export const ClassificationScopeUpdateOperationSchema = type(
  "'ADD' | 'REPLACE' | 'REMOVE'",
).describe(
  'Specifies how to apply changes to the S3 bucket exclusion list defined by the classification scope for an Amazon Macie account. Valid values are:',
)

export type ClassificationScopeUpdateOperation =
  typeof ClassificationScopeUpdateOperationSchema.infer

export const S3ClassificationScopeExclusionUpdateSchema = type({
  bucketNames: type(ListOfS3BucketNameSchema).and(
    type('unknown').describe(
      'Depending on the value specified for the update operation (ClassificationScopeUpdateOperation), an array of strings that: lists the names of buckets to add or remove from the list, or specifies a new set of bucket names that overwrites all existing names in the list. Each string must be the full name of an S3 bucket. Values are case sensitive.',
    ),
  ),
  operation: type(ClassificationScopeUpdateOperationSchema).and(
    type('unknown').describe(
      '<p>Specifies how to apply the changes to the exclusion list. Valid values are:</p> <ul><li><p>ADD - Append the specified bucket names to the current list.</p></li> <li><p>REMOVE - Remove the specified bucket names from the current list.</p></li> <li><p>REPLACE - Overwrite the current list with the specified list of bucket names. If you specify this value, Amazon Macie removes all existing names from the list and adds all the specified names to the list.</p></li></ul>',
    ),
  ),
}).describe(
  'Specifies S3 buckets to add or remove from the exclusion list defined by the classification scope for an Amazon Macie account.',
)

export type S3ClassificationScopeExclusionUpdate =
  typeof S3ClassificationScopeExclusionUpdateSchema.infer

export const UpdateFindingsFilterResponseSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the filter that was updated.'),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the filter that was updated.'),
  ),
})

export type UpdateFindingsFilterResponse = typeof UpdateFindingsFilterResponseSchema.infer

export const UpdateMacieSessionResponseSchema = type({})

export type UpdateMacieSessionResponse = typeof UpdateMacieSessionResponseSchema.infer

export const UpdateMemberSessionResponseSchema = type({})

export type UpdateMemberSessionResponse = typeof UpdateMemberSessionResponseSchema.infer

export const UpdateOrganizationConfigurationResponseSchema = type({})

export type UpdateOrganizationConfigurationResponse =
  typeof UpdateOrganizationConfigurationResponseSchema.infer

export const UpdateResourceProfileResponseSchema = type({})

export type UpdateResourceProfileResponse = typeof UpdateResourceProfileResponseSchema.infer

export const UpdateResourceProfileDetectionsResponseSchema = type({})

export type UpdateResourceProfileDetectionsResponse =
  typeof UpdateResourceProfileDetectionsResponseSchema.infer

export const SuppressDataIdentifierSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the custom data identifier or managed data identifier that detected the type of sensitive data to exclude or include in the score.',
    ),
  ),
  'type?': type(DataIdentifierTypeSchema).and(
    type('unknown').describe(
      'The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for a custom data identifier; and, MANAGED, for a managed data identifier.',
    ),
  ),
}).describe(
  "Specifies a custom data identifier or managed data identifier that detected a type of sensitive data to start excluding or including in an S3 bucket's sensitivity score.",
)

export type SuppressDataIdentifier = typeof SuppressDataIdentifierSchema.infer

export const UpdateRevealConfigurationResponseSchema = type({
  'configuration?': type(RevealConfigurationSchema).and(
    type('unknown').describe(
      'The new configuration settings and the status of the configuration for the account.',
    ),
  ),
})

export type UpdateRevealConfigurationResponse = typeof UpdateRevealConfigurationResponseSchema.infer

export const UpdateSensitivityInspectionTemplateResponseSchema = type({})

export type UpdateSensitivityInspectionTemplateResponse =
  typeof UpdateSensitivityInspectionTemplateResponseSchema.infer

export const AcceptInvitationRequestSchema = type({
  'administratorAccountId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID for the account that sent the invitation.',
    ),
  ),
  invitationId: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the invitation to accept.'),
  ),
  'masterAccount?': type(StringSchema).and(
    type('unknown').describe(
      '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
    ),
  ),
})

export type AcceptInvitationRequest = typeof AcceptInvitationRequestSchema.infer

export const AccountDetailSchema = type({
  accountId: type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID for the account.'),
  ),
  email: type(StringSchema).and(type('unknown').describe('The email address for the account.')),
}).describe(
  'Specifies the details of an account to associate with an Amazon Macie administrator account.',
)

export type AccountDetail = typeof AccountDetailSchema.infer

export const BatchGetCustomDataIdentifiersRequestSchema = type({
  'ids?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
    ),
  ),
})

export type BatchGetCustomDataIdentifiersRequest =
  typeof BatchGetCustomDataIdentifiersRequestSchema.infer

export const BucketCriteriaSchema = type({
  '[string]': BucketCriteriaAdditionalPropertiesSchema,
}).describe(
  'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
)

export type BucketCriteria = typeof BucketCriteriaSchema.infer

export const BucketSortCriteriaSchema = type({
  'attributeName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
    ),
  ),
  'orderBy?': type(OrderBySchema).and(
    type('unknown').describe(
      'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
    ),
  ),
}).describe(
  'Specifies criteria for sorting the results of a query for information about S3 buckets.',
)

export type BucketSortCriteria = typeof BucketSortCriteriaSchema.infer

export const CreateAllowListRequestSchema = type({
  clientToken: type(StringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
    ),
  ),
  criteria: type(AllowListCriteriaSchema).and(
    type('unknown').describe(
      'The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression (regex) that defines a text pattern to ignore.',
    ),
  ),
  'description?': type(StringMin1Max512PatternSSSchema).and(
    type('unknown').describe(
      'A custom description of the allow list. The description can contain as many as 512 characters.',
    ),
  ),
  name: type(StringMin1Max128PatternSchema).and(
    type('unknown').describe(
      'A custom name for the allow list. The name can contain as many as 128 characters.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>A map of key-value pairs that specifies the tags to associate with the allow list.</p> <p>An allow list can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
    ),
  ),
})

export type CreateAllowListRequest = typeof CreateAllowListRequestSchema.infer

export const CreateClassificationJobRequestSchema = type({
  'allowListIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
    ),
  ),
  clientToken: type(StringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
    ),
  ),
  'customDataIdentifierIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe(
      'A custom description of the job. The description can contain as many as 200 characters.',
    ),
  ),
  'initialRun?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
    ),
  ),
  jobType: type(JobTypeSchema).and(
    type('unknown').describe(
      "<p>The schedule for running the job. Valid values are:</p> <ul><li><p>ONE_TIME - Run the job only once. If you specify this value, don't specify a value for the scheduleFrequency property.</p></li> <li><p>SCHEDULED - Run the job on a daily, weekly, or monthly basis. If you specify this value, use the scheduleFrequency property to define the recurrence pattern for the job.</p></li></ul>",
    ),
  ),
  'managedDataIdentifierIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
    ),
  ),
  'managedDataIdentifierSelector?': type(ManagedDataIdentifierSelectorSchema).and(
    type('unknown').describe(
      "<p>The selection type to apply when determining which managed data identifiers the job uses to analyze data. Valid values are:</p> <ul><li><p>ALL - Use all the managed data identifiers that Amazon Macie provides. If you specify this value, don't specify any values for the managedDataIdentifierIds property.</p></li> <li><p>EXCLUDE - Use all the managed data identifiers that Macie provides except the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>INCLUDE - Use only the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>NONE - Don't use any managed data identifiers. If you specify this value, specify at least one custom data identifier for the job (customDataIdentifierIds) and don't specify any values for the managedDataIdentifierIds property.</p></li></ul> <p>If you don't specify a value for this property, the job uses all managed data identifiers. If you don't specify a value for this property or you specify ALL or EXCLUDE for a recurring job, the job also uses new managed data identifiers as they are released.</p>",
    ),
  ),
  name: type(StringSchema).and(
    type('unknown').describe(
      'A custom name for the job. The name can contain as many as 500 characters.',
    ),
  ),
  s3JobDefinition: type(S3JobDefinitionSchema).and(
    type('unknown').describe(
      'The S3 buckets that contain the objects to analyze, and the scope of that analysis.',
    ),
  ),
  'samplingPercentage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
    ),
  ),
  'scheduleFrequency?': type(JobScheduleFrequencySchema).and(
    type('unknown').describe(
      "The recurrence pattern for running the job. To run the job only once, don't specify a value for this property and set the value for the jobType property to ONE_TIME.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>A map of key-value pairs that specifies the tags to associate with the job.</p> <p>A job can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
    ),
  ),
})

export type CreateClassificationJobRequest = typeof CreateClassificationJobRequestSchema.infer

export const CreateCustomDataIdentifierRequestSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
    ),
  ),
  'ignoreWords?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
    ),
  ),
  'keywords?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
    ),
  ),
  'maximumMatchDistance?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
    ),
  ),
  name: type(StringSchema).and(
    type('unknown').describe(
      "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
    ),
  ),
  regex: type(StringSchema).and(
    type('unknown').describe(
      'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
    ),
  ),
  'severityLevels?': type(SeverityLevelListSchema).and(
    type('unknown').describe(
      "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie assigns the MEDIUM severity to those findings.</p>",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>A map of key-value pairs that specifies the tags to associate with the custom data identifier.</p> <p>A custom data identifier can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
    ),
  ),
})

export type CreateCustomDataIdentifierRequest = typeof CreateCustomDataIdentifierRequestSchema.infer

export const CreateFindingsFilterRequestSchema = type({
  action: type(FindingsFilterActionSchema).and(
    type('unknown').describe(
      "The action to perform on findings that match the filter criteria (findingCriteria). Valid values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
    ),
  ),
  findingCriteria: type(FindingCriteriaSchema).and(
    type('unknown').describe('The criteria to use to filter findings.'),
  ),
  name: type(StringSchema).and(
    type('unknown').describe(
      "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
    ),
  ),
  'position?': type(IntegerSchema).and(
    type('unknown').describe(
      'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>A map of key-value pairs that specifies the tags to associate with the filter.</p> <p>A findings filter can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
    ),
  ),
})

export type CreateFindingsFilterRequest = typeof CreateFindingsFilterRequestSchema.infer

export const CreateInvitationsRequestSchema = type({
  accountIds: type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
    ),
  ),
  'disableEmailNotification?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
    ),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe(
      'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
    ),
  ),
})

export type CreateInvitationsRequest = typeof CreateInvitationsRequestSchema.infer

export const CreateMemberRequestSchema = type({
  account: type(AccountDetailSchema).and(
    type('unknown').describe(
      'The details of the account to associate with the administrator account.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>A map of key-value pairs that specifies the tags to associate with the account in Amazon Macie.</p> <p>An account can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
    ),
  ),
})

export type CreateMemberRequest = typeof CreateMemberRequestSchema.infer

export const ListOfFindingTypeSchema = type(FindingTypeSchema).array()

export type ListOfFindingType = typeof ListOfFindingTypeSchema.infer

export const CreateSampleFindingsRequestSchema = type({
  'findingTypes?': type(ListOfFindingTypeSchema).and(
    type('unknown').describe(
      "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
    ),
  ),
})

export type CreateSampleFindingsRequest = typeof CreateSampleFindingsRequestSchema.infer

export const DeclineInvitationsRequestSchema = type({
  accountIds: type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
    ),
  ),
})

export type DeclineInvitationsRequest = typeof DeclineInvitationsRequestSchema.infer

export const DeleteAllowListRequestSchema = type({})

export type DeleteAllowListRequest = typeof DeleteAllowListRequestSchema.infer

export const DeleteCustomDataIdentifierRequestSchema = type({})

export type DeleteCustomDataIdentifierRequest = typeof DeleteCustomDataIdentifierRequestSchema.infer

export const DeleteFindingsFilterRequestSchema = type({})

export type DeleteFindingsFilterRequest = typeof DeleteFindingsFilterRequestSchema.infer

export const DeleteInvitationsRequestSchema = type({
  accountIds: type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
    ),
  ),
})

export type DeleteInvitationsRequest = typeof DeleteInvitationsRequestSchema.infer

export const DeleteMemberRequestSchema = type({})

export type DeleteMemberRequest = typeof DeleteMemberRequestSchema.infer

export const DescribeBucketsRequestSchema = type({
  'criteria?': type(BucketCriteriaSchema).and(
    type('unknown').describe('The criteria to use to filter the query results.'),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of items to include in each page of the response. The default value is 50.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string that specifies which page of results to return in a paginated response.',
    ),
  ),
  'sortCriteria?': type(BucketSortCriteriaSchema).and(
    type('unknown').describe('The criteria to use to sort the query results.'),
  ),
})

export type DescribeBucketsRequest = typeof DescribeBucketsRequestSchema.infer

export const DescribeClassificationJobRequestSchema = type({})

export type DescribeClassificationJobRequest = typeof DescribeClassificationJobRequestSchema.infer

export const DescribeOrganizationConfigurationRequestSchema = type({})

export type DescribeOrganizationConfigurationRequest =
  typeof DescribeOrganizationConfigurationRequestSchema.infer

export const DisableMacieRequestSchema = type({})

export type DisableMacieRequest = typeof DisableMacieRequestSchema.infer

export const DisableOrganizationAdminAccountRequestSchema = type({})

export type DisableOrganizationAdminAccountRequest =
  typeof DisableOrganizationAdminAccountRequestSchema.infer

export const DisassociateFromAdministratorAccountRequestSchema = type({})

export type DisassociateFromAdministratorAccountRequest =
  typeof DisassociateFromAdministratorAccountRequestSchema.infer

export const DisassociateFromMasterAccountRequestSchema = type({})

export type DisassociateFromMasterAccountRequest =
  typeof DisassociateFromMasterAccountRequestSchema.infer

export const DisassociateMemberRequestSchema = type({})

export type DisassociateMemberRequest = typeof DisassociateMemberRequestSchema.infer

export const EnableMacieRequestSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
    ),
  ),
  'findingPublishingFrequency?': type(FindingPublishingFrequencySchema).and(
    type('unknown').describe(
      'Specifies how often to publish updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
    ),
  ),
  'status?': type(MacieStatusSchema).and(
    type('unknown').describe(
      'Specifies the new status for the account. To enable Amazon Macie and start all Macie activities for the account, set this value to ENABLED.',
    ),
  ),
})

export type EnableMacieRequest = typeof EnableMacieRequestSchema.infer

export const EnableOrganizationAdminAccountRequestSchema = type({
  adminAccountId: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
    ),
  ),
})

export type EnableOrganizationAdminAccountRequest =
  typeof EnableOrganizationAdminAccountRequestSchema.infer

export const FindingStatisticsSortCriteriaSchema = type({
  'attributeName?': type(FindingStatisticsSortAttributeNameSchema).and(
    type('unknown').describe(
      'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
    ),
  ),
  'orderBy?': type(OrderBySchema).and(
    type('unknown').describe(
      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
    ),
  ),
}).describe(
  'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
)

export type FindingStatisticsSortCriteria = typeof FindingStatisticsSortCriteriaSchema.infer

export const GetAdministratorAccountRequestSchema = type({})

export type GetAdministratorAccountRequest = typeof GetAdministratorAccountRequestSchema.infer

export const GetAllowListRequestSchema = type({})

export type GetAllowListRequest = typeof GetAllowListRequestSchema.infer

export const GetAutomatedDiscoveryConfigurationRequestSchema = type({})

export type GetAutomatedDiscoveryConfigurationRequest =
  typeof GetAutomatedDiscoveryConfigurationRequestSchema.infer

export const GetBucketStatisticsRequestSchema = type({
  'accountId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the Amazon Web Services account.'),
  ),
})

export type GetBucketStatisticsRequest = typeof GetBucketStatisticsRequestSchema.infer

export const GetClassificationExportConfigurationRequestSchema = type({})

export type GetClassificationExportConfigurationRequest =
  typeof GetClassificationExportConfigurationRequestSchema.infer

export const GetClassificationScopeRequestSchema = type({})

export type GetClassificationScopeRequest = typeof GetClassificationScopeRequestSchema.infer

export const GetCustomDataIdentifierRequestSchema = type({})

export type GetCustomDataIdentifierRequest = typeof GetCustomDataIdentifierRequestSchema.infer

export const GroupBySchema = type(
  "'resourcesAffected.s3Bucket.name' | 'type' | 'classificationDetails.jobId' | 'severity.description'",
)

export type GroupBy = typeof GroupBySchema.infer

export const GetFindingStatisticsRequestSchema = type({
  'findingCriteria?': type(FindingCriteriaSchema).and(
    type('unknown').describe('The criteria to use to filter the query results.'),
  ),
  groupBy: type(GroupBySchema).and(
    type('unknown').describe(
      '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
    ),
  ),
  'size?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of items to include in each page of the response.',
    ),
  ),
  'sortCriteria?': type(FindingStatisticsSortCriteriaSchema).and(
    type('unknown').describe('The criteria to use to sort the query results.'),
  ),
})

export type GetFindingStatisticsRequest = typeof GetFindingStatisticsRequestSchema.infer

export const GetFindingsFilterRequestSchema = type({})

export type GetFindingsFilterRequest = typeof GetFindingsFilterRequestSchema.infer

export const GetFindingsPublicationConfigurationRequestSchema = type({})

export type GetFindingsPublicationConfigurationRequest =
  typeof GetFindingsPublicationConfigurationRequestSchema.infer

export const SortCriteriaSchema = type({
  'attributeName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
    ),
  ),
  'orderBy?': type(OrderBySchema).and(
    type('unknown').describe(
      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
    ),
  ),
}).describe('Specifies criteria for sorting the results of a request for findings.')

export type SortCriteria = typeof SortCriteriaSchema.infer

export const GetFindingsRequestSchema = type({
  findingIds: type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
    ),
  ),
  'sortCriteria?': type(SortCriteriaSchema).and(
    type('unknown').describe('The criteria for sorting the results of the request.'),
  ),
})

export type GetFindingsRequest = typeof GetFindingsRequestSchema.infer

export const GetInvitationsCountRequestSchema = type({})

export type GetInvitationsCountRequest = typeof GetInvitationsCountRequestSchema.infer

export const GetMacieSessionRequestSchema = type({})

export type GetMacieSessionRequest = typeof GetMacieSessionRequestSchema.infer

export const GetMasterAccountRequestSchema = type({})

export type GetMasterAccountRequest = typeof GetMasterAccountRequestSchema.infer

export const GetMemberRequestSchema = type({})

export type GetMemberRequest = typeof GetMemberRequestSchema.infer

export const GetResourceProfileRequestSchema = type({})

export type GetResourceProfileRequest = typeof GetResourceProfileRequestSchema.infer

export const GetRevealConfigurationRequestSchema = type({})

export type GetRevealConfigurationRequest = typeof GetRevealConfigurationRequestSchema.infer

export const GetSensitiveDataOccurrencesAvailabilityRequestSchema = type({})

export type GetSensitiveDataOccurrencesAvailabilityRequest =
  typeof GetSensitiveDataOccurrencesAvailabilityRequestSchema.infer

export const GetSensitiveDataOccurrencesRequestSchema = type({})

export type GetSensitiveDataOccurrencesRequest =
  typeof GetSensitiveDataOccurrencesRequestSchema.infer

export const GetSensitivityInspectionTemplateRequestSchema = type({})

export type GetSensitivityInspectionTemplateRequest =
  typeof GetSensitivityInspectionTemplateRequestSchema.infer

export const ListOfUsageStatisticsFilterSchema = type(UsageStatisticsFilterSchema).array()

export type ListOfUsageStatisticsFilter = typeof ListOfUsageStatisticsFilterSchema.infer

export const UsageStatisticsSortBySchema = type({
  'key?': type(UsageStatisticsSortKeySchema).and(
    type('unknown').describe('The field to sort the results by.'),
  ),
  'orderBy?': type(OrderBySchema).and(
    type('unknown').describe(
      'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
    ),
  ),
}).describe(
  'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
)

export type UsageStatisticsSortBy = typeof UsageStatisticsSortBySchema.infer

export const GetUsageStatisticsRequestSchema = type({
  'filterBy?': type(ListOfUsageStatisticsFilterSchema).and(
    type('unknown').describe(
      'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
    ),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of items to include in each page of the response.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string that specifies which page of results to return in a paginated response.',
    ),
  ),
  'sortBy?': type(UsageStatisticsSortBySchema).and(
    type('unknown').describe('The criteria to use to sort the query results.'),
  ),
  'timeRange?': type(TimeRangeSchema).and(
    type('unknown').describe(
      "The inclusive time period to query usage data for. Valid values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days. If you don't specify a value, Amazon Macie provides usage data for the preceding 30 days.",
    ),
  ),
})

export type GetUsageStatisticsRequest = typeof GetUsageStatisticsRequestSchema.infer

export const GetUsageTotalsRequestSchema = type({})

export type GetUsageTotalsRequest = typeof GetUsageTotalsRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 25')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAllowListsRequestSchema = type({})

export type ListAllowListsRequest = typeof ListAllowListsRequestSchema.infer

export const ListJobsFilterCriteriaSchema = type({
  'excludes?': type(ListOfListJobsFilterTermSchema).and(
    type('unknown').describe(
      'An array of objects, one for each condition that determines which jobs to exclude from the results.',
    ),
  ),
  'includes?': type(ListOfListJobsFilterTermSchema).and(
    type('unknown').describe(
      'An array of objects, one for each condition that determines which jobs to include in the results.',
    ),
  ),
}).describe(
  'Specifies criteria for filtering the results of a request for information about classification jobs.',
)

export type ListJobsFilterCriteria = typeof ListJobsFilterCriteriaSchema.infer

export const ListJobsSortCriteriaSchema = type({
  'attributeName?': type(ListJobsSortAttributeNameSchema).and(
    type('unknown').describe('The property to sort the results by.'),
  ),
  'orderBy?': type(OrderBySchema).and(
    type('unknown').describe(
      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
    ),
  ),
}).describe(
  'Specifies criteria for sorting the results of a request for information about classification jobs.',
)

export type ListJobsSortCriteria = typeof ListJobsSortCriteriaSchema.infer

export const ListClassificationJobsRequestSchema = type({
  'filterCriteria?': type(ListJobsFilterCriteriaSchema).and(
    type('unknown').describe('The criteria to use to filter the results.'),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of items to include in each page of the response.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string that specifies which page of results to return in a paginated response.',
    ),
  ),
  'sortCriteria?': type(ListJobsSortCriteriaSchema).and(
    type('unknown').describe('The criteria to use to sort the results.'),
  ),
})

export type ListClassificationJobsRequest = typeof ListClassificationJobsRequestSchema.infer

export const ListClassificationScopesRequestSchema = type({})

export type ListClassificationScopesRequest = typeof ListClassificationScopesRequestSchema.infer

export const ListCustomDataIdentifiersRequestSchema = type({
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of items to include in each page of the response.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string that specifies which page of results to return in a paginated response.',
    ),
  ),
})

export type ListCustomDataIdentifiersRequest = typeof ListCustomDataIdentifiersRequestSchema.infer

export const ListFindingsFiltersRequestSchema = type({})

export type ListFindingsFiltersRequest = typeof ListFindingsFiltersRequestSchema.infer

export const ListFindingsRequestSchema = type({
  'findingCriteria?': type(FindingCriteriaSchema).and(
    type('unknown').describe('The criteria to use to filter the results.'),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of items to include in each page of the response.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string that specifies which page of results to return in a paginated response.',
    ),
  ),
  'sortCriteria?': type(SortCriteriaSchema).and(
    type('unknown').describe('The criteria to use to sort the results.'),
  ),
})

export type ListFindingsRequest = typeof ListFindingsRequestSchema.infer

export const ListInvitationsRequestSchema = type({})

export type ListInvitationsRequest = typeof ListInvitationsRequestSchema.infer

export const ListManagedDataIdentifiersRequestSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string that specifies which page of results to return in a paginated response.',
    ),
  ),
})

export type ListManagedDataIdentifiersRequest = typeof ListManagedDataIdentifiersRequestSchema.infer

export const ListMembersRequestSchema = type({})

export type ListMembersRequest = typeof ListMembersRequestSchema.infer

export const ListOrganizationAdminAccountsRequestSchema = type({})

export type ListOrganizationAdminAccountsRequest =
  typeof ListOrganizationAdminAccountsRequestSchema.infer

export const ListResourceProfileArtifactsRequestSchema = type({})

export type ListResourceProfileArtifactsRequest =
  typeof ListResourceProfileArtifactsRequestSchema.infer

export const ListResourceProfileDetectionsRequestSchema = type({})

export type ListResourceProfileDetectionsRequest =
  typeof ListResourceProfileDetectionsRequestSchema.infer

export const ListSensitivityInspectionTemplatesRequestSchema = type({})

export type ListSensitivityInspectionTemplatesRequest =
  typeof ListSensitivityInspectionTemplatesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutClassificationExportConfigurationRequestSchema = type({
  configuration: type(ClassificationExportConfigurationSchema).and(
    type('unknown').describe(
      'The location to store data classification results in, and the encryption settings to use when storing results in that location.',
    ),
  ),
})

export type PutClassificationExportConfigurationRequest =
  typeof PutClassificationExportConfigurationRequestSchema.infer

export const PutFindingsPublicationConfigurationRequestSchema = type({
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
    ),
  ),
  'securityHubConfiguration?': type(SecurityHubConfigurationSchema).and(
    type('unknown').describe(
      'The configuration settings that determine which findings to publish to Security Hub.',
    ),
  ),
})

export type PutFindingsPublicationConfigurationRequest =
  typeof PutFindingsPublicationConfigurationRequestSchema.infer

export const S3ClassificationScopeUpdateSchema = type({
  excludes: type(S3ClassificationScopeExclusionUpdateSchema).and(
    type('unknown').describe('The names of the S3 buckets to add or remove from the list.'),
  ),
}).describe(
  'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
)

export type S3ClassificationScopeUpdate = typeof S3ClassificationScopeUpdateSchema.infer

export const SearchResourcesBucketCriteriaSchema = type({
  'excludes?': type(SearchResourcesCriteriaBlockSchema).and(
    type('unknown').describe(
      'The property- and tag-based conditions that determine which buckets to exclude from the results.',
    ),
  ),
  'includes?': type(SearchResourcesCriteriaBlockSchema).and(
    type('unknown').describe(
      'The property- and tag-based conditions that determine which buckets to include in the results.',
    ),
  ),
}).describe(
  'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
)

export type SearchResourcesBucketCriteria = typeof SearchResourcesBucketCriteriaSchema.infer

export const SearchResourcesSortCriteriaSchema = type({
  'attributeName?': type(SearchResourcesSortAttributeNameSchema).and(
    type('unknown').describe('The property to sort the results by.'),
  ),
  'orderBy?': type(OrderBySchema).and(
    type('unknown').describe(
      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
    ),
  ),
}).describe(
  'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
)

export type SearchResourcesSortCriteria = typeof SearchResourcesSortCriteriaSchema.infer

export const SearchResourcesRequestSchema = type({
  'bucketCriteria?': type(SearchResourcesBucketCriteriaSchema).and(
    type('unknown').describe(
      'The filter conditions that determine which S3 buckets to include or exclude from the query results.',
    ),
  ),
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of items to include in each page of the response. The default value is 50.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The nextToken string that specifies which page of results to return in a paginated response.',
    ),
  ),
  'sortCriteria?': type(SearchResourcesSortCriteriaSchema).and(
    type('unknown').describe('The criteria to use to sort the results.'),
  ),
})

export type SearchResourcesRequest = typeof SearchResourcesRequestSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      '<p>A map of key-value pairs that specifies the tags to associate with the resource.</p> <p>A resource can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TestCustomDataIdentifierRequestSchema = type({
  'ignoreWords?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
    ),
  ),
  'keywords?': type(ListOfStringSchema).and(
    type('unknown').describe(
      "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
    ),
  ),
  'maximumMatchDistance?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
    ),
  ),
  regex: type(StringSchema).and(
    type('unknown').describe(
      'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
    ),
  ),
  sampleText: type(StringSchema).and(
    type('unknown').describe(
      'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
    ),
  ),
})

export type TestCustomDataIdentifierRequest = typeof TestCustomDataIdentifierRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAllowListRequestSchema = type({
  criteria: type(AllowListCriteriaSchema).and(
    type('unknown').describe(
      "<p>The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression that defines a text pattern to ignore (regex).</p> <p>You can change a list's underlying criteria, such as the name of the S3 object or the regular expression to use. However, you can't change the type from s3WordsList to regex or the other way around.</p>",
    ),
  ),
  'description?': type(StringMin1Max512PatternSSSchema).and(
    type('unknown').describe(
      'A custom description of the allow list. The description can contain as many as 512 characters.',
    ),
  ),
  name: type(StringMin1Max128PatternSchema).and(
    type('unknown').describe(
      'A custom name for the allow list. The name can contain as many as 128 characters.',
    ),
  ),
})

export type UpdateAllowListRequest = typeof UpdateAllowListRequestSchema.infer

export const UpdateAutomatedDiscoveryConfigurationRequestSchema = type({
  status: type(AutomatedDiscoveryStatusSchema).and(
    type('unknown').describe(
      '<p>The new status of automated sensitive data discovery for the account. Valid values are: ENABLED, start or resume automated sensitive data discovery activities for the account; and, DISABLED, stop performing automated sensitive data discovery activities for the account.</p> <p>When you enable automated sensitive data discovery for the first time, Amazon Macie uses default configuration settings to determine which data sources to analyze and which managed data identifiers to use. To change these settings, use the UpdateClassificationScope and UpdateSensitivityInspectionTemplate operations, respectively. If you change the settings and subsequently disable the configuration, Amazon Macie retains your changes.</p>',
    ),
  ),
})

export type UpdateAutomatedDiscoveryConfigurationRequest =
  typeof UpdateAutomatedDiscoveryConfigurationRequestSchema.infer

export const UpdateClassificationJobRequestSchema = type({
  jobStatus: type(JobStatusSchema).and(
    type('unknown').describe(
      "<p>The new status for the job. Valid values are:</p> <ul><li><p>CANCELLED - Stops the job permanently and cancels it. This value is valid only if the job's current status is IDLE, PAUSED, RUNNING, or USER_PAUSED.</p> <p>If you specify this value and the job's current status is RUNNING, Amazon Macie immediately begins to stop all processing tasks for the job. You can't resume or restart a job after you cancel it.</p></li> <li><p>RUNNING - Resumes the job. This value is valid only if the job's current status is USER_PAUSED.</p> <p>If you paused the job while it was actively running and you specify this value less than 30 days after you paused the job, Macie immediately resumes processing from the point where you paused the job. Otherwise, Macie resumes the job according to the schedule and other settings for the job.</p></li> <li><p>USER_PAUSED - Pauses the job temporarily. This value is valid only if the job's current status is IDLE, PAUSED, or RUNNING. If you specify this value and the job's current status is RUNNING, Macie immediately begins to pause all processing tasks for the job.</p> <p>If you pause a one-time job and you don't resume it within 30 days, the job expires and Macie cancels the job. If you pause a recurring job when its status is RUNNING and you don't resume it within 30 days, the job run expires and Macie cancels the run. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
    ),
  ),
})

export type UpdateClassificationJobRequest = typeof UpdateClassificationJobRequestSchema.infer

export const UpdateClassificationScopeRequestSchema = type({
  's3?': type(S3ClassificationScopeUpdateSchema).and(
    type('unknown').describe(
      'The S3 buckets to add or remove from the exclusion list defined by the classification scope.',
    ),
  ),
})

export type UpdateClassificationScopeRequest = typeof UpdateClassificationScopeRequestSchema.infer

export const UpdateFindingsFilterRequestSchema = type({
  'action?': type(FindingsFilterActionSchema).and(
    type('unknown').describe(
      "The action to perform on findings that match the filter criteria (findingCriteria). Valid values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
    ),
  ),
  'findingCriteria?': type(FindingCriteriaSchema).and(
    type('unknown').describe('The criteria to use to filter findings.'),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
    ),
  ),
  'position?': type(IntegerSchema).and(
    type('unknown').describe(
      'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
    ),
  ),
})

export type UpdateFindingsFilterRequest = typeof UpdateFindingsFilterRequestSchema.infer

export const UpdateMacieSessionRequestSchema = type({
  'findingPublishingFrequency?': type(FindingPublishingFrequencySchema).and(
    type('unknown').describe(
      'Specifies how often to publish updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
    ),
  ),
  'status?': type(MacieStatusSchema).and(
    type('unknown').describe(
      'Specifies a new status for the account. Valid values are: ENABLED, resume all Amazon Macie activities for the account; and, PAUSED, suspend all Macie activities for the account.',
    ),
  ),
})

export type UpdateMacieSessionRequest = typeof UpdateMacieSessionRequestSchema.infer

export const UpdateMemberSessionRequestSchema = type({
  status: type(MacieStatusSchema).and(
    type('unknown').describe(
      'Specifies the new status for the account. Valid values are: ENABLED, resume all Amazon Macie activities for the account; and, PAUSED, suspend all Macie activities for the account.',
    ),
  ),
})

export type UpdateMemberSessionRequest = typeof UpdateMemberSessionRequestSchema.infer

export const UpdateOrganizationConfigurationRequestSchema = type({
  autoEnable: type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
    ),
  ),
})

export type UpdateOrganizationConfigurationRequest =
  typeof UpdateOrganizationConfigurationRequestSchema.infer

export const ListOfSuppressDataIdentifierSchema = type(SuppressDataIdentifierSchema).array()

export type ListOfSuppressDataIdentifier = typeof ListOfSuppressDataIdentifierSchema.infer

export const UpdateResourceProfileDetectionsRequestSchema = type({
  'suppressDataIdentifiers?': type(ListOfSuppressDataIdentifierSchema).and(
    type('unknown').describe(
      "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
    ),
  ),
})

export type UpdateResourceProfileDetectionsRequest =
  typeof UpdateResourceProfileDetectionsRequestSchema.infer

export const UpdateResourceProfileRequestSchema = type({
  'sensitivityScoreOverride?': type(IntegerSchema).and(
    type('unknown').describe(
      'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
    ),
  ),
})

export type UpdateResourceProfileRequest = typeof UpdateResourceProfileRequestSchema.infer

export const UpdateRevealConfigurationRequestSchema = type({
  configuration: type(RevealConfigurationSchema).and(
    type('unknown').describe(
      'The new configuration settings and the status of the configuration for the account.',
    ),
  ),
})

export type UpdateRevealConfigurationRequest = typeof UpdateRevealConfigurationRequestSchema.infer

export const UpdateSensitivityInspectionTemplateRequestSchema = type({
  'description?': type(StringSchema).and(
    type('unknown').describe(
      'A custom description of the template. The description can contain as many as 200 characters.',
    ),
  ),
  'excludes?': type(SensitivityInspectionTemplateExcludesSchema).and(
    type('unknown').describe(
      " <p>The managed data identifiers to explicitly exclude (not use) when analyzing data.</p> <p>To exclude an allow list or custom data identifier that's currently included by the template, update the values for the SensitivityInspectionTemplateIncludes.allowListIds and SensitivityInspectionTemplateIncludes.customDataIdentifierIds properties, respectively.</p>",
    ),
  ),
  'includes?': type(SensitivityInspectionTemplateIncludesSchema).and(
    type('unknown').describe(
      'The allow lists, custom data identifiers, and managed data identifiers to include (use) when analyzing data.',
    ),
  ),
})

export type UpdateSensitivityInspectionTemplateRequest =
  typeof UpdateSensitivityInspectionTemplateRequestSchema.infer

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

export const postInvitationsAcceptHandler = defineHandler({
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
      'administratorAccountId?': type('string').describe(
        'The Amazon Web Services account ID for the account that sent the invitation.',
      ),
      invitationId: type('string').describe('The unique identifier for the invitation to accept.'),
      'masterAccount?': type('string').describe(
        '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
      ),
    })['~standard'],
  },
  response: { '~standard': AcceptInvitationResponseSchema['~standard'] },
})

export const getInvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': 'string',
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
  response: { '~standard': ListInvitationsResponseSchema['~standard'] },
})

export const postInvitationsHandler = defineHandler({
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
      accountIds: type(StringSchema)
        .array()
        .describe(
          'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
        ),
      'disableEmailNotification?': type('boolean').describe(
        "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
      ),
      'message?': type('string').describe(
        'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateInvitationsResponseSchema['~standard'] },
})

export const postInvitationsDeclineHandler = defineHandler({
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
      accountIds: type(StringSchema)
        .array()
        .describe(
          'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
        ),
    })['~standard'],
  },
  response: { '~standard': DeclineInvitationsResponseSchema['~standard'] },
})

export const postInvitationsDeleteHandler = defineHandler({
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
      accountIds: type(StringSchema)
        .array()
        .describe(
          'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
        ),
    })['~standard'],
  },
  response: { '~standard': DeleteInvitationsResponseSchema['~standard'] },
})

export const getInvitationsCountHandler = defineHandler({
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
  response: { '~standard': GetInvitationsCountResponseSchema['~standard'] },
})

export const postCustomDataIdentifiersGetHandler = defineHandler({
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
      'ids?': type(StringSchema)
        .array()
        .describe(
          'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchGetCustomDataIdentifiersResponseSchema['~standard'] },
})

export const postCustomDataIdentifiersHandler = defineHandler({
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
      'clientToken?': type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      'description?': type('string').describe(
        "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
      'ignoreWords?': type(StringSchema)
        .array()
        .describe(
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        ),
      'keywords?': type(StringSchema)
        .array()
        .describe(
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        ),
      'maximumMatchDistance?': type('number.integer').describe(
        'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
      ),
      name: type('string').describe(
        "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
      regex: type('string').describe(
        'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      ),
      'severityLevels?': type(SeverityLevelSchema)
        .array()
        .describe(
          "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
        ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateCustomDataIdentifierResponseSchema['~standard'] },
})

export const getCustomDataIdentifiersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': GetCustomDataIdentifierResponseSchema['~standard'] },
})

export const deleteCustomDataIdentifiersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': DeleteCustomDataIdentifierResponseSchema['~standard'] },
})

export const postCustomDataIdentifiersListHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'maxResults?': type('number.integer').describe(
        'The maximum number of items to include in each page of the response.',
      ),
      'nextToken?': type('string').describe(
        'The nextToken string that specifies which page of results to return in a paginated response.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListCustomDataIdentifiersResponseSchema['~standard'] },
})

export const postCustomDataIdentifiersTestHandler = defineHandler({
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
      'ignoreWords?': type(StringSchema)
        .array()
        .describe(
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        ),
      'keywords?': type(StringSchema)
        .array()
        .describe(
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        ),
      'maximumMatchDistance?': type('number.integer').describe(
        'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
      ),
      regex: type('string').describe(
        'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      ),
      sampleText: type('string').describe(
        'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': TestCustomDataIdentifierResponseSchema['~standard'] },
})

export const getAllowListsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': 'string',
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
  response: { '~standard': ListAllowListsResponseSchema['~standard'] },
})

export const postAllowListsHandler = defineHandler({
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
      clientToken: type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      criteria: type({
        'regex?': type(StringMin1Max512PatternSSSchema).and(
          type('unknown').describe(
            'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
          ),
        ),
        's3WordsList?': type(S3WordsListSchema).and(
          type('unknown').describe(
            'The location and name of the S3 object that lists specific text to ignore.',
          ),
        ),
      }).describe(
        "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
      ),
      'description?': type('string')
        .and(/^[\s\S]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'A custom description of the allow list. The description can contain as many as 512 characters.',
        ),
      name: type('string')
        .and(/^.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A custom name for the allow list. The name can contain as many as 128 characters.',
        ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateAllowListResponseSchema['~standard'] },
})

export const getAllowListsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': GetAllowListResponseSchema['~standard'] },
})

export const putAllowListsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
      criteria: type({
        'regex?': type(StringMin1Max512PatternSSSchema).and(
          type('unknown').describe(
            'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
          ),
        ),
        's3WordsList?': type(S3WordsListSchema).and(
          type('unknown').describe(
            'The location and name of the S3 object that lists specific text to ignore.',
          ),
        ),
      }).describe(
        "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
      ),
      'description?': type('string')
        .and(/^[\s\S]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'A custom description of the allow list. The description can contain as many as 512 characters.',
        ),
      name: type('string')
        .and(/^.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A custom name for the allow list. The name can contain as many as 128 characters.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateAllowListResponseSchema['~standard'] },
})

export const deleteAllowListsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'ignoreJobChecks?': 'string' })['~standard'] },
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
  response: { '~standard': DeleteAllowListResponseSchema['~standard'] },
})

export const postJobsHandler = defineHandler({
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
      'allowListIds?': type(StringSchema)
        .array()
        .describe(
          'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
        ),
      clientToken: type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      'customDataIdentifierIds?': type(StringSchema)
        .array()
        .describe(
          "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
        ),
      'description?': type('string').describe(
        'A custom description of the job. The description can contain as many as 200 characters.',
      ),
      'initialRun?': type('boolean').describe(
        "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
      ),
      jobType: type("'ONE_TIME' | 'SCHEDULED'").describe(
        'The schedule for running a classification job. Valid values are:',
      ),
      'managedDataIdentifierIds?': type(StringSchema)
        .array()
        .describe(
          '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
        ),
      'managedDataIdentifierSelector?': type("'ALL' | 'EXCLUDE' | 'INCLUDE' | 'NONE'").describe(
        'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
      ),
      name: type('string').describe(
        'A custom name for the job. The name can contain as many as 500 characters.',
      ),
      s3JobDefinition: type({
        'bucketCriteria?': type(S3BucketCriteriaForJobSchema).and(
          type('unknown').describe(
            "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
          ),
        ),
        'bucketDefinitions?': type(ListOfS3BucketDefinitionForJobSchema).and(
          type('unknown').describe(
            "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
          ),
        ),
        'scoping?': type(ScopingSchema).and(
          type('unknown').describe(
            'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
          ),
        ),
      }).describe(
        "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
      ),
      'samplingPercentage?': type('number.integer').describe(
        'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
      ),
      'scheduleFrequency?': type({
        'dailySchedule?': type(DailyScheduleSchema).and(
          type('unknown').describe('Specifies a daily recurrence pattern for running the job.'),
        ),
        'monthlySchedule?': type(MonthlyScheduleSchema).and(
          type('unknown').describe('Specifies a monthly recurrence pattern for running the job.'),
        ),
        'weeklySchedule?': type(WeeklyScheduleSchema).and(
          type('unknown').describe('Specifies a weekly recurrence pattern for running the job.'),
        ),
      }).describe('Specifies the recurrence pattern for running a classification job.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateClassificationJobResponseSchema['~standard'] },
})

export const getJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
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
  response: { '~standard': DescribeClassificationJobResponseSchema['~standard'] },
})

export const patchJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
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
      jobStatus: type(
        "'RUNNING' | 'PAUSED' | 'CANCELLED' | 'COMPLETE' | 'IDLE' | 'USER_PAUSED'",
      ).describe('The status of a classification job. Possible values are:'),
    })['~standard'],
  },
  response: { '~standard': UpdateClassificationJobResponseSchema['~standard'] },
})

export const postJobsListHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'filterCriteria?': type({
        'excludes?': type(ListOfListJobsFilterTermSchema).and(
          type('unknown').describe(
            'An array of objects, one for each condition that determines which jobs to exclude from the results.',
          ),
        ),
        'includes?': type(ListOfListJobsFilterTermSchema).and(
          type('unknown').describe(
            'An array of objects, one for each condition that determines which jobs to include in the results.',
          ),
        ),
      }).describe(
        'Specifies criteria for filtering the results of a request for information about classification jobs.',
      ),
      'maxResults?': type('number.integer').describe(
        'The maximum number of items to include in each page of the response.',
      ),
      'nextToken?': type('string').describe(
        'The nextToken string that specifies which page of results to return in a paginated response.',
      ),
      'sortCriteria?': type({
        'attributeName?': type(ListJobsSortAttributeNameSchema).and(
          type('unknown').describe('The property to sort the results by.'),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe(
        'Specifies criteria for sorting the results of a request for information about classification jobs.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListClassificationJobsResponseSchema['~standard'] },
})

export const getFindingsfiltersHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': 'string',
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
  response: { '~standard': ListFindingsFiltersResponseSchema['~standard'] },
})

export const postFindingsfiltersHandler = defineHandler({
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
      action: type("'ARCHIVE' | 'NOOP'").describe(
        'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
      ),
      'clientToken?': type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      'description?': type('string').describe(
        "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
      findingCriteria: type({
        'criterion?': type(CriterionSchema).and(
          type('unknown').describe(
            'A condition that specifies the property, operator, and one or more values to use to filter the results.',
          ),
        ),
      }).describe(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      ),
      name: type('string').describe(
        "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
      'position?': type('number.integer').describe(
        'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateFindingsFilterResponseSchema['~standard'] },
})

export const getFindingsfiltersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': GetFindingsFilterResponseSchema['~standard'] },
})

export const deleteFindingsfiltersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': DeleteFindingsFilterResponseSchema['~standard'] },
})

export const patchFindingsfiltersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
      'action?': type("'ARCHIVE' | 'NOOP'").describe(
        'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
      ),
      'clientToken?': type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      'description?': type('string').describe(
        "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
      'findingCriteria?': type({
        'criterion?': type(CriterionSchema).and(
          type('unknown').describe(
            'A condition that specifies the property, operator, and one or more values to use to filter the results.',
          ),
        ),
      }).describe(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      ),
      'name?': type('string').describe(
        "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
      'position?': type('number.integer').describe(
        'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateFindingsFilterResponseSchema['~standard'] },
})

export const getMembersHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': 'string',
      'onlyAssociated?': 'string',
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
  response: { '~standard': ListMembersResponseSchema['~standard'] },
})

export const postMembersHandler = defineHandler({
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
      account: type({
        'accountId?': type(StringSchema).and(
          type('unknown').describe('The Amazon Web Services account ID for the account.'),
        ),
        'email?': type(StringSchema).and(
          type('unknown').describe('The email address for the account.'),
        ),
      }).describe(
        'Specifies the details of an account to associate with an Amazon Macie administrator account.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateMemberResponseSchema['~standard'] },
})

export const getMembersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': GetMemberResponseSchema['~standard'] },
})

export const deleteMembersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': DeleteMemberResponseSchema['~standard'] },
})

export const postMembersDisassociateIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': DisassociateMemberResponseSchema['~standard'] },
})

export const postFindingsSampleHandler = defineHandler({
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
      'findingTypes?': type(FindingTypeSchema)
        .array()
        .describe(
          "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
        ),
    })['~standard'],
  },
  response: { '~standard': CreateSampleFindingsResponseSchema['~standard'] },
})

export const postFindingsStatisticsHandler = defineHandler({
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
      'findingCriteria?': type({
        'criterion?': type(CriterionSchema).and(
          type('unknown').describe(
            'A condition that specifies the property, operator, and one or more values to use to filter the results.',
          ),
        ),
      }).describe(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      ),
      groupBy: type(
        "'resourcesAffected.s3Bucket.name' | 'type' | 'classificationDetails.jobId' | 'severity.description'",
      ).describe(
        '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
      ),
      'size?': type('number.integer').describe(
        'The maximum number of items to include in each page of the response.',
      ),
      'sortCriteria?': type({
        'attributeName?': type(FindingStatisticsSortAttributeNameSchema).and(
          type('unknown').describe(
            'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
          ),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe(
        'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetFindingStatisticsResponseSchema['~standard'] },
})

export const postFindingsDescribeHandler = defineHandler({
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
      findingIds: type(StringSchema)
        .array()
        .describe(
          'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
        ),
      'sortCriteria?': type({
        'attributeName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
          ),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe('Specifies criteria for sorting the results of a request for findings.'),
    })['~standard'],
  },
  response: { '~standard': GetFindingsResponseSchema['~standard'] },
})

export const getFindingsFindingIdRevealHandler = defineHandler({
  param: { '~standard': type({ findingId: 'string' })['~standard'] },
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
  response: { '~standard': GetSensitiveDataOccurrencesResponseSchema['~standard'] },
})

export const getFindingsFindingIdRevealAvailabilityHandler = defineHandler({
  param: { '~standard': type({ findingId: 'string' })['~standard'] },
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
  response: { '~standard': GetSensitiveDataOccurrencesAvailabilityResponseSchema['~standard'] },
})

export const postFindingsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'findingCriteria?': type({
        'criterion?': type(CriterionSchema).and(
          type('unknown').describe(
            'A condition that specifies the property, operator, and one or more values to use to filter the results.',
          ),
        ),
      }).describe(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      ),
      'maxResults?': type('number.integer').describe(
        'The maximum number of items to include in each page of the response.',
      ),
      'nextToken?': type('string').describe(
        'The nextToken string that specifies which page of results to return in a paginated response.',
      ),
      'sortCriteria?': type({
        'attributeName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
          ),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe('Specifies criteria for sorting the results of a request for findings.'),
    })['~standard'],
  },
  response: { '~standard': ListFindingsResponseSchema['~standard'] },
})

export const postDatasourcesS3Handler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'criteria?': type({ '[string]': BucketCriteriaAdditionalPropertiesSchema }).describe(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
      ),
      'maxResults?': type('number.integer').describe(
        'The maximum number of items to include in each page of the response. The default value is 50.',
      ),
      'nextToken?': type('string').describe(
        'The nextToken string that specifies which page of results to return in a paginated response.',
      ),
      'sortCriteria?': type({
        'attributeName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
          ),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe(
        'Specifies criteria for sorting the results of a query for information about S3 buckets.',
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeBucketsResponseSchema['~standard'] },
})

export const postDatasourcesS3StatisticsHandler = defineHandler({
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
      'accountId?': type('string').describe(
        'The unique identifier for the Amazon Web Services account.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetBucketStatisticsResponseSchema['~standard'] },
})

export const postDatasourcesSearchResourcesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'bucketCriteria?': type({
        'excludes?': type(SearchResourcesCriteriaBlockSchema).and(
          type('unknown').describe(
            'The property- and tag-based conditions that determine which buckets to exclude from the results.',
          ),
        ),
        'includes?': type(SearchResourcesCriteriaBlockSchema).and(
          type('unknown').describe(
            'The property- and tag-based conditions that determine which buckets to include in the results.',
          ),
        ),
      }).describe(
        'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
      ),
      'maxResults?': type('number.integer').describe(
        'The maximum number of items to include in each page of the response. The default value is 50.',
      ),
      'nextToken?': type('string').describe(
        'The nextToken string that specifies which page of results to return in a paginated response.',
      ),
      'sortCriteria?': type({
        'attributeName?': type(SearchResourcesSortAttributeNameSchema).and(
          type('unknown').describe('The property to sort the results by.'),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe(
        'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
      ),
    })['~standard'],
  },
  response: { '~standard': SearchResourcesResponseSchema['~standard'] },
})

export const getAdminConfigurationHandler = defineHandler({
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
  response: { '~standard': DescribeOrganizationConfigurationResponseSchema['~standard'] },
})

export const patchAdminConfigurationHandler = defineHandler({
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
      autoEnable: type('boolean').describe(
        'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateOrganizationConfigurationResponseSchema['~standard'] },
})

export const getAdminHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': 'string',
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
  response: { '~standard': ListOrganizationAdminAccountsResponseSchema['~standard'] },
})

export const postAdminHandler = defineHandler({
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
      adminAccountId: type('string').describe(
        'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
      ),
      'clientToken?': type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
    })['~standard'],
  },
  response: { '~standard': EnableOrganizationAdminAccountResponseSchema['~standard'] },
})

export const getMacieHandler = defineHandler({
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
  response: { '~standard': GetMacieSessionResponseSchema['~standard'] },
})

export const postMacieHandler = defineHandler({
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
      'clientToken?': type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      'findingPublishingFrequency?': type("'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'SIX_HOURS'").describe(
        'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
      ),
      'status?': type("'PAUSED' | 'ENABLED'").describe(
        'The status of an Amazon Macie account. Valid values are:',
      ),
    })['~standard'],
  },
  response: { '~standard': EnableMacieResponseSchema['~standard'] },
})

export const deleteMacieHandler = defineHandler({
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
  response: { '~standard': DisableMacieResponseSchema['~standard'] },
})

export const patchMacieHandler = defineHandler({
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
      'findingPublishingFrequency?': type("'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'SIX_HOURS'").describe(
        'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
      ),
      'status?': type("'PAUSED' | 'ENABLED'").describe(
        'The status of an Amazon Macie account. Valid values are:',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateMacieSessionResponseSchema['~standard'] },
})

export const patchMacieMembersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
      status: type("'PAUSED' | 'ENABLED'").describe(
        'The status of an Amazon Macie account. Valid values are:',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateMemberSessionResponseSchema['~standard'] },
})

export const deleteAdminAdminAccountIdHandler = defineHandler({
  query: { '~standard': type({ adminAccountId: 'string' })['~standard'] },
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
  response: { '~standard': DisableOrganizationAdminAccountResponseSchema['~standard'] },
})

export const postAdministratorDisassociateHandler = defineHandler({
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
  response: { '~standard': DisassociateFromAdministratorAccountResponseSchema['~standard'] },
})

export const getAdministratorHandler = defineHandler({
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
  response: { '~standard': GetAdministratorAccountResponseSchema['~standard'] },
})

export const postMasterDisassociateHandler = defineHandler({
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
  response: { '~standard': DisassociateFromMasterAccountResponseSchema['~standard'] },
})

export const getMasterHandler = defineHandler({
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
  response: { '~standard': GetMasterAccountResponseSchema['~standard'] },
})

export const getAutomatedDiscoveryConfigurationHandler = defineHandler({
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
  response: { '~standard': GetAutomatedDiscoveryConfigurationResponseSchema['~standard'] },
})

export const putAutomatedDiscoveryConfigurationHandler = defineHandler({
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
      status: type("'ENABLED' | 'DISABLED'").describe(
        'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateAutomatedDiscoveryConfigurationResponseSchema['~standard'] },
})

export const getClassificationExportConfigurationHandler = defineHandler({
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
  response: { '~standard': GetClassificationExportConfigurationResponseSchema['~standard'] },
})

export const putClassificationExportConfigurationHandler = defineHandler({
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
      configuration: type({
        's3Destination?': type(S3DestinationSchema).and(
          type('unknown').describe(
            'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
          ),
        ),
      }).describe(
        'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutClassificationExportConfigurationResponseSchema['~standard'] },
})

export const getClassificationScopesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': GetClassificationScopeResponseSchema['~standard'] },
})

export const patchClassificationScopesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
      's3?': type({
        'excludes?': type(S3ClassificationScopeExclusionUpdateSchema).and(
          type('unknown').describe('The names of the S3 buckets to add or remove from the list.'),
        ),
      }).describe(
        'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateClassificationScopeResponseSchema['~standard'] },
})

export const getClassificationScopesHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string', 'nextToken?': 'string' })['~standard'] },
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
  response: { '~standard': ListClassificationScopesResponseSchema['~standard'] },
})

export const getFindingsPublicationConfigurationHandler = defineHandler({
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
  response: { '~standard': GetFindingsPublicationConfigurationResponseSchema['~standard'] },
})

export const putFindingsPublicationConfigurationHandler = defineHandler({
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
      'clientToken?': type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      'securityHubConfiguration?': type({
        'publishClassificationFindings?': type(BooleanSchema).and(
          type('unknown').describe(
            "Specifies whether to publish sensitive data findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all sensitive data findings that weren't suppressed by a findings filter. The default value is false.",
          ),
        ),
        'publishPolicyFindings?': type(BooleanSchema).and(
          type('unknown').describe(
            "Specifies whether to publish policy findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all new and updated policy findings that weren't suppressed by a findings filter. The default value is true.",
          ),
        ),
      }).describe(
        'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutFindingsPublicationConfigurationResponseSchema['~standard'] },
})

export const getResourceProfilesResourceArnHandler = defineHandler({
  query: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
  response: { '~standard': GetResourceProfileResponseSchema['~standard'] },
})

export const patchResourceProfilesResourceArnHandler = defineHandler({
  query: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
      'sensitivityScoreOverride?': type('number.integer').describe(
        'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateResourceProfileResponseSchema['~standard'] },
})

export const getRevealConfigurationHandler = defineHandler({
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
  response: { '~standard': GetRevealConfigurationResponseSchema['~standard'] },
})

export const putRevealConfigurationHandler = defineHandler({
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
      configuration: type({
        'kmsKeyId?': type(StringMin1Max2048Schema).and(
          type('unknown').describe(
            "<p>The Amazon Resource Name (ARN), ID, or alias of the KMS key to use to encrypt sensitive data that's retrieved. The key must be an existing, customer managed, symmetric encryption key that's in the same Amazon Web Services Region as the Amazon Macie account.</p> <p>If this value specifies an alias, it must include the following prefix: alias/. If this value specifies a key that's owned by another Amazon Web Services account, it must specify the ARN of the key or the ARN of the key's alias.</p>",
          ),
        ),
        'status?': type(RevealStatusSchema).and(
          type('unknown').describe(
            'The status of the configuration for the Amazon Macie account. In a request, valid values are: ENABLED, enable the configuration for the account; and, DISABLED, disable the configuration for the account. In a response, possible values are: ENABLED, the configuration is currently enabled for the account; and, DISABLED, the configuration is currently disabled for the account.',
          ),
        ),
      }).describe(
        'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateRevealConfigurationResponseSchema['~standard'] },
})

export const getTemplatesSensitivityInspectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': GetSensitivityInspectionTemplateResponseSchema['~standard'] },
})

export const putTemplatesSensitivityInspectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
      'description?': type('string').describe(
        'A custom description of the template. The description can contain as many as 200 characters.',
      ),
      'excludes?': type({
        'managedDataIdentifierIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
          ),
        ),
      }).describe(
        'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
      ),
      'includes?': type({
        'allowListIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'An array of unique identifiers, one for each allow list to include.',
          ),
        ),
        'customDataIdentifierIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'An array of unique identifiers, one for each custom data identifier to include.',
          ),
        ),
        'managedDataIdentifierIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
          ),
        ),
      }).describe(
        'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateSensitivityInspectionTemplateResponseSchema['~standard'] },
})

export const getTemplatesSensitivityInspectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': 'string',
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
  response: { '~standard': ListSensitivityInspectionTemplatesResponseSchema['~standard'] },
})

export const postUsageStatisticsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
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
      'filterBy?': type(UsageStatisticsFilterSchema)
        .array()
        .describe(
          'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
        ),
      'maxResults?': type('number.integer').describe(
        'The maximum number of items to include in each page of the response.',
      ),
      'nextToken?': type('string').describe(
        'The nextToken string that specifies which page of results to return in a paginated response.',
      ),
      'sortBy?': type({
        'key?': type(UsageStatisticsSortKeySchema).and(
          type('unknown').describe('The field to sort the results by.'),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe(
        'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
      ),
      'timeRange?': type("'MONTH_TO_DATE' | 'PAST_30_DAYS'").describe(
        'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
      ),
    })['~standard'],
  },
  response: { '~standard': GetUsageStatisticsResponseSchema['~standard'] },
})

export const getUsageHandler = defineHandler({
  query: { '~standard': type({ 'timeRange?': 'string' })['~standard'] },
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
  response: { '~standard': GetUsageTotalsResponseSchema['~standard'] },
})

export const postManagedDataIdentifiersListHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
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
      'nextToken?': type('string').describe(
        'The nextToken string that specifies which page of results to return in a paginated response.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListManagedDataIdentifiersResponseSchema['~standard'] },
})

export const getResourceProfilesArtifactsResourceArnHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string', resourceArn: 'string' })['~standard'] },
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
  response: { '~standard': ListResourceProfileArtifactsResponseSchema['~standard'] },
})

export const getResourceProfilesDetectionsResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': 'string',
      resourceArn: 'string',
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
  response: { '~standard': ListResourceProfileDetectionsResponseSchema['~standard'] },
})

export const patchResourceProfilesDetectionsResourceArnHandler = defineHandler({
  query: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
      'suppressDataIdentifiers?': type(SuppressDataIdentifierSchema)
        .array()
        .describe(
          "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateResourceProfileDetectionsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
      tags: type({ '[string]': StringSchema }).describe(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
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
