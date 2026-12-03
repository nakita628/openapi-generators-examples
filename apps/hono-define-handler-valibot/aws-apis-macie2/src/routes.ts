import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptInvitationResponseSchema = v.partial(v.object({}))

export type AcceptInvitationResponse = v.InferOutput<typeof AcceptInvitationResponseSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const TimestampIso8601Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampIso8601 = v.InferOutput<typeof TimestampIso8601Schema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const BatchGetCustomDataIdentifierSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the custom data identifier.'),
        ),
      ]),
      createdAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
          ),
        ),
      ]),
      deleted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the custom data identifier was deleted. If you delete a custom data identifier, Amazon Macie doesn't delete it permanently. Instead, it soft deletes the identifier.",
          ),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom description of the custom data identifier.')),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the custom data identifier.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom name of the custom data identifier.')),
      ]),
    }),
  ),
  v.description('Provides information about a custom data identifier.'),
)

export type BatchGetCustomDataIdentifierSummary = v.InferOutput<
  typeof BatchGetCustomDataIdentifierSummarySchema
>

export const ListOfBatchGetCustomDataIdentifierSummarySchema = v.array(
  BatchGetCustomDataIdentifierSummarySchema,
)

export type ListOfBatchGetCustomDataIdentifierSummary = v.InferOutput<
  typeof ListOfBatchGetCustomDataIdentifierSummarySchema
>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const BatchGetCustomDataIdentifiersResponseSchema = v.partial(
  v.object({
    customDataIdentifiers: v.intersect([
      ListOfBatchGetCustomDataIdentifierSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each custom data identifier that matches the criteria specified in the request.',
        ),
      ),
    ]),
    notFoundIdentifierIds: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of custom data identifier IDs, one for each custom data identifier that was specified in the request but doesn't correlate to an existing custom data identifier.",
        ),
      ),
    ]),
  }),
)

export type BatchGetCustomDataIdentifiersResponse = v.InferOutput<
  typeof BatchGetCustomDataIdentifiersResponseSchema
>

export const StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema =
  v.pipe(
    v.string(),
    v.regex(/^arn:(aws|aws-cn|aws-us-gov):macie2:[a-z1-9-]{9,20}:\d{12}:allow-list\/[a-z0-9]{22}$/),
    v.minCodePoints(71),
    v.maxCodePoints(89),
  )

export type StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922 =
  v.InferOutput<
    typeof StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema
  >

export const StringMin22Max22PatternAZ0922Schema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9]{22}$/),
  v.codePoints(22),
)

export type StringMin22Max22PatternAZ0922 = v.InferOutput<
  typeof StringMin22Max22PatternAZ0922Schema
>

export const CreateAllowListResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the allow list.')),
    ]),
    id: v.intersect([
      StringMin22Max22PatternAZ0922Schema,
      v.pipe(v.any(), v.description('The unique identifier for the allow list.')),
    ]),
  }),
)

export type CreateAllowListResponse = v.InferOutput<typeof CreateAllowListResponseSchema>

export const StringMin1Max512PatternSSSchema = v.pipe(
  v.string(),
  v.regex(/^[\s\S]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type StringMin1Max512PatternSS = v.InferOutput<typeof StringMin1Max512PatternSSSchema>

export const StringMin3Max255PatternAZaZ093255Schema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9.\-_]{3,255}$/),
  v.minCodePoints(3),
  v.maxCodePoints(255),
)

export type StringMin3Max255PatternAZaZ093255 = v.InferOutput<
  typeof StringMin3Max255PatternAZaZ093255Schema
>

export const StringMin1Max1024PatternSSSchema = v.pipe(
  v.string(),
  v.regex(/^[\s\S]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type StringMin1Max1024PatternSS = v.InferOutput<typeof StringMin1Max1024PatternSSSchema>

export const S3WordsListSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      StringMin3Max255PatternAZaZ093255Schema,
      v.pipe(v.any(), v.description('The full name of the S3 bucket that contains the object.')),
    ]),
    objectKey: v.intersect([
      StringMin1Max1024PatternSSSchema,
      v.pipe(v.any(), v.description('The full name (key) of the object.')),
    ]),
  }),
  v.description('Provides information about an S3 object that lists specific text to ignore.'),
)

export type S3WordsList = v.InferOutput<typeof S3WordsListSchema>

export const CreateClassificationJobResponseSchema = v.partial(
  v.object({
    jobArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the job.')),
    ]),
    jobId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the job.')),
    ]),
  }),
)

export type CreateClassificationJobResponse = v.InferOutput<
  typeof CreateClassificationJobResponseSchema
>

export const JobComparatorSchema = v.pipe(
  v.picklist(['EQ', 'GT', 'GTE', 'LT', 'LTE', 'NE', 'CONTAINS', 'STARTS_WITH']),
  v.description(
    'The operator to use in a condition. Depending on the type of condition, possible values are:',
  ),
)

export type JobComparator = v.InferOutput<typeof JobComparatorSchema>

export const SimpleCriterionKeyForJobSchema = v.pipe(
  v.picklist([
    'ACCOUNT_ID',
    'S3_BUCKET_NAME',
    'S3_BUCKET_EFFECTIVE_PERMISSION',
    'S3_BUCKET_SHARED_ACCESS',
  ]),
  v.description(
    'The property to use in a condition that determines whether an S3 bucket is included or excluded from a classification job. Valid values are:',
  ),
)

export type SimpleCriterionKeyForJob = v.InferOutput<typeof SimpleCriterionKeyForJobSchema>

export const SimpleCriterionForJobSchema = v.pipe(
  v.partial(
    v.object({
      comparator: v.intersect([
        JobComparatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
          ),
        ),
      ]),
      key: v.intersect([
        SimpleCriterionKeyForJobSchema,
        v.pipe(v.any(), v.description('The property to use in the condition.')),
      ]),
      values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array that lists one or more values to use in the condition. If you specify multiple values, Amazon Macie uses OR logic to join the values. Valid values for each supported property (key) are:</p> <ul><li><p>ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services account that owns the bucket.</p></li> <li><p>S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketpublicaccess-effectivepermission">BucketPublicAccess.effectivePermission</a> property of a bucket.</p></li> <li><p>S3_BUCKET_NAME - A string that represents the name of a bucket.</p></li> <li><p>S3_BUCKET_SHARED_ACCESS - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketmetadata-sharedaccess">BucketMetadata.sharedAccess</a> property of a bucket.</p></li></ul> <p>Values are case sensitive. Also, Macie doesn\'t support use of partial values or wildcard characters in these values.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a property-based condition that determines whether an S3 bucket is included or excluded from a classification job.',
  ),
)

export type SimpleCriterionForJob = v.InferOutput<typeof SimpleCriterionForJobSchema>

export const TagCriterionPairForJobSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value for the tag key to use in the condition.')),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The tag value to use in the condition.')),
      ]),
    }),
  ),
  v.description(
    " <p>Specifies a tag key, a tag value, or a tag key and value (as a pair) to use in a tag-based condition that determines whether an S3 bucket is included or excluded from a classification job. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based conditions.</p>",
  ),
)

export type TagCriterionPairForJob = v.InferOutput<typeof TagCriterionPairForJobSchema>

export const ListOfTagCriterionPairForJobSchema = v.array(TagCriterionPairForJobSchema)

export type ListOfTagCriterionPairForJob = v.InferOutput<typeof ListOfTagCriterionPairForJobSchema>

export const TagCriterionForJobSchema = v.pipe(
  v.partial(
    v.object({
      comparator: v.intersect([
        JobComparatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
          ),
        ),
      ]),
      tagValues: v.intersect([
        ListOfTagCriterionPairForJobSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys, tag values, or tag key and value pairs to use in the condition.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a tag-based condition that determines whether an S3 bucket is included or excluded from a classification job.',
  ),
)

export type TagCriterionForJob = v.InferOutput<typeof TagCriterionForJobSchema>

export const CriteriaForJobSchema = v.pipe(
  v.partial(
    v.object({
      simpleCriterion: v.intersect([
        SimpleCriterionForJobSchema,
        v.pipe(
          v.any(),
          v.description(
            'A property-based condition that defines a property, operator, and one or more values for including or excluding buckets from the job.',
          ),
        ),
      ]),
      tagCriterion: v.intersect([
        TagCriterionForJobSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag-based condition that defines an operator and tag keys, tag values, or tag key and value pairs for including or excluding buckets from the job.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a property- or tag-based condition that defines criteria for including or excluding S3 buckets from a classification job.',
  ),
)

export type CriteriaForJob = v.InferOutput<typeof CriteriaForJobSchema>

export const ListOfCriteriaForJobSchema = v.array(CriteriaForJobSchema)

export type ListOfCriteriaForJob = v.InferOutput<typeof ListOfCriteriaForJobSchema>

export const CriteriaBlockForJobSchema = v.pipe(
  v.partial(
    v.object({
      and: v.intersect([
        ListOfCriteriaForJobSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of conditions, one for each condition that determines which buckets to include or exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 buckets from a classification job.',
  ),
)

export type CriteriaBlockForJob = v.InferOutput<typeof CriteriaBlockForJobSchema>

export const S3BucketCriteriaForJobSchema = v.pipe(
  v.partial(
    v.object({
      excludes: v.intersect([
        CriteriaBlockForJobSchema,
        v.pipe(
          v.any(),
          v.description(
            'The property- and tag-based conditions that determine which buckets to exclude from the job.',
          ),
        ),
      ]),
      includes: v.intersect([
        CriteriaBlockForJobSchema,
        v.pipe(
          v.any(),
          v.description(
            'The property- and tag-based conditions that determine which buckets to include in the job.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies property- and tag-based conditions that define criteria for including or excluding S3 buckets from a classification job. Exclude conditions take precedence over include conditions.',
  ),
)

export type S3BucketCriteriaForJob = v.InferOutput<typeof S3BucketCriteriaForJobSchema>

export const S3BucketDefinitionForJobSchema = v.pipe(
  v.object({
    accountId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the Amazon Web Services account that owns the buckets.',
        ),
      ),
    ]),
    buckets: v.intersect([
      ListOfStringSchema,
      v.pipe(v.any(), v.description('An array that lists the names of the buckets.')),
    ]),
  }),
  v.description(
    'Specifies an Amazon Web Services account that owns S3 buckets for a classification job to analyze, and one or more specific buckets to analyze for that account.',
  ),
)

export type S3BucketDefinitionForJob = v.InferOutput<typeof S3BucketDefinitionForJobSchema>

export const ListOfS3BucketDefinitionForJobSchema = v.array(S3BucketDefinitionForJobSchema)

export type ListOfS3BucketDefinitionForJob = v.InferOutput<
  typeof ListOfS3BucketDefinitionForJobSchema
>

export const ScopeFilterKeySchema = v.pipe(
  v.picklist(['OBJECT_EXTENSION', 'OBJECT_LAST_MODIFIED_DATE', 'OBJECT_SIZE', 'OBJECT_KEY']),
  v.description(
    'The property to use in a condition that determines whether an S3 object is included or excluded from a classification job. Valid values are:',
  ),
)

export type ScopeFilterKey = v.InferOutput<typeof ScopeFilterKeySchema>

export const SimpleScopeTermSchema = v.pipe(
  v.partial(
    v.object({
      comparator: v.intersect([
        JobComparatorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The operator to use in the condition. Valid values for each supported property (key) are:</p> <ul><li><p>OBJECT_EXTENSION - EQ (equals) or NE (not equals)</p></li> <li><p>OBJECT_KEY - STARTS_WITH</p></li> <li><p>OBJECT_LAST_MODIFIED_DATE - Any operator except CONTAINS</p></li> <li><p>OBJECT_SIZE - Any operator except CONTAINS</p></li></ul>',
          ),
        ),
      ]),
      key: v.intersect([
        ScopeFilterKeySchema,
        v.pipe(v.any(), v.description('The object property to use in the condition.')),
      ]),
      values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An array that lists the values to use in the condition. If the value for the key property is OBJECT_EXTENSION or OBJECT_KEY, this array can specify multiple values and Amazon Macie uses OR logic to join the values. Otherwise, this array can specify only one value.</p> <p>Valid values for each supported property (key) are:</p> <ul><li><p>OBJECT_EXTENSION - A string that represents the file name extension of an object. For example: docx or pdf</p></li> <li><p>OBJECT_KEY - A string that represents the key prefix (folder name or path) of an object. For example: logs or awslogs/eventlogs. This value applies a condition to objects whose keys (names) begin with the specified value.</p></li> <li><p>OBJECT_LAST_MODIFIED_DATE - The date and time (in UTC and extended ISO 8601 format) when an object was created or last changed, whichever is latest. For example: 2020-09-28T14:31:13Z</p></li> <li><p>OBJECT_SIZE - An integer that represents the storage size (in bytes) of an object.</p></li></ul> <p>Macie doesn't support use of wildcard characters in these values. Also, string values are case sensitive.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a property-based condition that determines whether an S3 object is included or excluded from a classification job.',
  ),
)

export type SimpleScopeTerm = v.InferOutput<typeof SimpleScopeTermSchema>

export const TagValuePairSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value for the tag key to use in the condition.')),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag value, associated with the specified tag key (key), to use in the condition. To specify only a tag key for a condition, specify the tag key for the key property and set this value to an empty string.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies a tag key or tag key and value pair to use in a tag-based condition that determines whether an S3 object is included or excluded from a classification job. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based conditions.",
  ),
)

export type TagValuePair = v.InferOutput<typeof TagValuePairSchema>

export const ListOfTagValuePairSchema = v.array(TagValuePairSchema)

export type ListOfTagValuePair = v.InferOutput<typeof ListOfTagValuePairSchema>

export const TagTargetSchema = v.pipe(
  v.literal('S3_OBJECT'),
  v.description('The type of object to apply a tag-based condition to. Valid values are:'),
)

export type TagTarget = v.InferOutput<typeof TagTargetSchema>

export const TagScopeTermSchema = v.pipe(
  v.partial(
    v.object({
      comparator: v.intersect([
        JobComparatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use in the condition. Valid values are EQ (equals) or NE (not equals).',
          ),
        ),
      ]),
      key: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The object property to use in the condition. The only valid value is TAG.',
          ),
        ),
      ]),
      tagValues: v.intersect([
        ListOfTagValuePairSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys or tag key and value pairs to use in the condition. To specify only tag keys in a condition, specify the keys in this array and set the value for each associated tag value to an empty string.',
          ),
        ),
      ]),
      target: v.intersect([
        TagTargetSchema,
        v.pipe(v.any(), v.description('The type of object to apply the condition to.')),
      ]),
    }),
  ),
  v.description(
    'Specifies a tag-based condition that determines whether an S3 object is included or excluded from a classification job.',
  ),
)

export type TagScopeTerm = v.InferOutput<typeof TagScopeTermSchema>

export const JobScopeTermSchema = v.pipe(
  v.partial(
    v.object({
      simpleScopeTerm: v.intersect([
        SimpleScopeTermSchema,
        v.pipe(
          v.any(),
          v.description(
            'A property-based condition that defines a property, operator, and one or more values for including or excluding objects from the job.',
          ),
        ),
      ]),
      tagScopeTerm: v.intersect([
        TagScopeTermSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag-based condition that defines the operator and tag keys or tag key and value pairs for including or excluding objects from the job.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a property- or tag-based condition that defines criteria for including or excluding S3 objects from a classification job. A JobScopeTerm object can contain only one simpleScopeTerm object or one tagScopeTerm object.',
  ),
)

export type JobScopeTerm = v.InferOutput<typeof JobScopeTermSchema>

export const ListOfJobScopeTermSchema = v.array(JobScopeTermSchema)

export type ListOfJobScopeTerm = v.InferOutput<typeof ListOfJobScopeTermSchema>

export const JobScopingBlockSchema = v.pipe(
  v.partial(
    v.object({
      and: v.intersect([
        ListOfJobScopeTermSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of conditions, one for each property- or tag-based condition that determines which objects to include or exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 objects from a classification job.',
  ),
)

export type JobScopingBlock = v.InferOutput<typeof JobScopingBlockSchema>

export const ScopingSchema = v.pipe(
  v.partial(
    v.object({
      excludes: v.intersect([
        JobScopingBlockSchema,
        v.pipe(
          v.any(),
          v.description(
            'The property- and tag-based conditions that determine which objects to exclude from the analysis.',
          ),
        ),
      ]),
      includes: v.intersect([
        JobScopingBlockSchema,
        v.pipe(
          v.any(),
          v.description(
            'The property- and tag-based conditions that determine which objects to include in the analysis.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 objects from a classification job. Exclude conditions take precedence over include conditions.',
  ),
)

export type Scoping = v.InferOutput<typeof ScopingSchema>

export const DailyScheduleSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Specifies that a classification job runs once a day, every day. This is an empty object.',
  ),
)

export type DailySchedule = v.InferOutput<typeof DailyScheduleSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const MonthlyScheduleSchema = v.pipe(
  v.partial(
    v.object({
      dayOfMonth: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The numeric day of the month when Amazon Macie runs the job. This value can be an integer from 1 through 31.</p> <p>If this value exceeds the number of days in a certain month, Macie doesn't run the job that month. Macie runs the job only during months that have the specified day. For example, if this value is 31 and a month has only 30 days, Macie doesn't run the job that month. To run the job every month, specify a value that's less than 29.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies a monthly recurrence pattern for running a classification job.'),
)

export type MonthlySchedule = v.InferOutput<typeof MonthlyScheduleSchema>

export const DayOfWeekSchema = v.picklist([
  'SUNDAY',
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
])

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const WeeklyScheduleSchema = v.pipe(
  v.partial(
    v.object({
      dayOfWeek: v.intersect([
        DayOfWeekSchema,
        v.pipe(v.any(), v.description('The day of the week when Amazon Macie runs the job.')),
      ]),
    }),
  ),
  v.description('Specifies a weekly recurrence pattern for running a classification job.'),
)

export type WeeklySchedule = v.InferOutput<typeof WeeklyScheduleSchema>

export const CreateCustomDataIdentifierResponseSchema = v.partial(
  v.object({
    customDataIdentifierId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the custom data identifier that was created.'),
      ),
    ]),
  }),
)

export type CreateCustomDataIdentifierResponse = v.InferOutput<
  typeof CreateCustomDataIdentifierResponseSchema
>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const DataIdentifierSeveritySchema = v.pipe(
  v.picklist(['LOW', 'MEDIUM', 'HIGH']),
  v.description(
    'The severity of a finding, ranging from LOW, for least severe, to HIGH, for most severe. Valid values are:',
  ),
)

export type DataIdentifierSeverity = v.InferOutput<typeof DataIdentifierSeveritySchema>

export const SeverityLevelSchema = v.pipe(
  v.object({
    occurrencesThreshold: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "The minimum number of occurrences of text that must match the custom data identifier's detection criteria in order to produce a finding with the specified severity (severity).",
        ),
      ),
    ]),
    severity: v.intersect([
      DataIdentifierSeveritySchema,
      v.pipe(
        v.any(),
        v.description(
          'The severity to assign to a finding: if the number of occurrences is greater than or equal to the specified threshold (occurrencesThreshold); and, if applicable, the number of occurrences is less than the threshold for the next consecutive severity level for the custom data identifier, moving from LOW to HIGH.',
        ),
      ),
    ]),
  }),
  v.description(
    "Specifies a severity level for findings that a custom data identifier produces. A severity level determines which severity is assigned to the findings, based on the number of occurrences of text that matches the custom data identifier's detection criteria.",
  ),
)

export type SeverityLevel = v.InferOutput<typeof SeverityLevelSchema>

export const CreateFindingsFilterResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the filter that was created.'),
      ),
    ]),
    id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the filter that was created.')),
    ]),
  }),
)

export type CreateFindingsFilterResponse = v.InferOutput<typeof CreateFindingsFilterResponseSchema>

export const CriterionAdditionalPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      eq: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value for the property matches (equals) the specified value. If you specify multiple values, Macie uses OR logic to join the values.',
          ),
        ),
      ]),
      eqExactMatch: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value for the property exclusively matches (equals an exact match for) all the specified values. If you specify multiple values, Amazon Macie uses AND logic to join the values.</p> <p>You can use this operator with the following properties: customDataIdentifiers.detections.arn, customDataIdentifiers.detections.name, resourcesAffected.s3Bucket.tags.key, resourcesAffected.s3Bucket.tags.value, resourcesAffected.s3Object.tags.key, resourcesAffected.s3Object.tags.value, sensitiveData.category, and sensitiveData.detections.type.</p>',
          ),
        ),
      ]),
      gt: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The value for the property is greater than the specified value.'),
        ),
      ]),
      gte: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value for the property is greater than or equal to the specified value.',
          ),
        ),
      ]),
      lt: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The value for the property is less than the specified value.'),
        ),
      ]),
      lte: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The value for the property is less than or equal to the specified value.'),
        ),
      ]),
      neq: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The value for the property doesn't match (doesn't equal) the specified value. If you specify multiple values, Macie uses OR logic to join the values.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the operator to use in a property-based condition that filters the results of a query for findings. For detailed information and examples of each operator, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-filter-basics.html">Fundamentals of filtering findings</a> in the <i>Amazon Macie User Guide</i>.',
  ),
)

export type CriterionAdditionalProperties = v.InferOutput<
  typeof CriterionAdditionalPropertiesSchema
>

export const CriterionSchema = v.pipe(
  v.record(v.string(), CriterionAdditionalPropertiesSchema),
  v.description(
    'Specifies a condition that defines a property, operator, and one or more values to filter the results of a query for findings. The number of values depends on the property and operator specified by the condition. For information about defining filter conditions, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-filter-basics.html">Fundamentals of filtering findings</a> in the <i>Amazon Macie User Guide</i>.',
  ),
)

export type Criterion = v.InferOutput<typeof CriterionSchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist(['ClientError', 'InternalError']),
  v.description('The source of an issue or delay. Possible values are:'),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const UnprocessedAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID for the account that the request applies to.',
          ),
        ),
      ]),
      errorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description('The source of the issue or delay in processing the request.'),
        ),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The reason why the request hasn't been processed.")),
      ]),
    }),
  ),
  v.description(
    " <p>Provides information about an account-related request that hasn't been processed.</p>",
  ),
)

export type UnprocessedAccount = v.InferOutput<typeof UnprocessedAccountSchema>

export const ListOfUnprocessedAccountSchema = v.array(UnprocessedAccountSchema)

export type ListOfUnprocessedAccount = v.InferOutput<typeof ListOfUnprocessedAccountSchema>

export const CreateInvitationsResponseSchema = v.partial(
  v.object({
    unprocessedAccounts: v.intersect([
      ListOfUnprocessedAccountSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of objects, one for each account whose invitation hasn't been processed. Each object identifies the account and explains why the invitation hasn't been processed for the account.",
        ),
      ),
    ]),
  }),
)

export type CreateInvitationsResponse = v.InferOutput<typeof CreateInvitationsResponseSchema>

export const CreateMemberResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the account that was associated with the administrator account.',
        ),
      ),
    ]),
  }),
)

export type CreateMemberResponse = v.InferOutput<typeof CreateMemberResponseSchema>

export const CreateSampleFindingsResponseSchema = v.partial(v.object({}))

export type CreateSampleFindingsResponse = v.InferOutput<typeof CreateSampleFindingsResponseSchema>

export const FindingTypeSchema = v.pipe(
  v.picklist([
    'SensitiveData:S3Object/Multiple',
    'SensitiveData:S3Object/Financial',
    'SensitiveData:S3Object/Personal',
    'SensitiveData:S3Object/Credentials',
    'SensitiveData:S3Object/CustomIdentifier',
    'Policy:IAMUser/S3BucketPublic',
    'Policy:IAMUser/S3BucketSharedExternally',
    'Policy:IAMUser/S3BucketReplicatedExternally',
    'Policy:IAMUser/S3BucketEncryptionDisabled',
    'Policy:IAMUser/S3BlockPublicAccessDisabled',
    'Policy:IAMUser/S3BucketSharedWithCloudFront',
  ]),
  v.description(
    'The type of finding. For details about each type, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-types.html">Types of Amazon Macie findings</a> in the <i>Amazon Macie User Guide</i>. Possible values are:',
  ),
)

export type FindingType = v.InferOutput<typeof FindingTypeSchema>

export const DeclineInvitationsResponseSchema = v.partial(
  v.object({
    unprocessedAccounts: v.intersect([
      ListOfUnprocessedAccountSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of objects, one for each account whose invitation hasn't been declined. Each object identifies the account and explains why the request hasn't been processed for that account.",
        ),
      ),
    ]),
  }),
)

export type DeclineInvitationsResponse = v.InferOutput<typeof DeclineInvitationsResponseSchema>

export const DeleteAllowListResponseSchema = v.partial(v.object({}))

export type DeleteAllowListResponse = v.InferOutput<typeof DeleteAllowListResponseSchema>

export const DeleteCustomDataIdentifierResponseSchema = v.partial(v.object({}))

export type DeleteCustomDataIdentifierResponse = v.InferOutput<
  typeof DeleteCustomDataIdentifierResponseSchema
>

export const DeleteFindingsFilterResponseSchema = v.partial(v.object({}))

export type DeleteFindingsFilterResponse = v.InferOutput<typeof DeleteFindingsFilterResponseSchema>

export const DeleteInvitationsResponseSchema = v.partial(
  v.object({
    unprocessedAccounts: v.intersect([
      ListOfUnprocessedAccountSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of objects, one for each account whose invitation hasn't been deleted. Each object identifies the account and explains why the request hasn't been processed for that account.",
        ),
      ),
    ]),
  }),
)

export type DeleteInvitationsResponse = v.InferOutput<typeof DeleteInvitationsResponseSchema>

export const DeleteMemberResponseSchema = v.partial(v.object({}))

export type DeleteMemberResponse = v.InferOutput<typeof DeleteMemberResponseSchema>

export const AllowsUnencryptedObjectUploadsSchema = v.picklist(['TRUE', 'FALSE', 'UNKNOWN'])

export type AllowsUnencryptedObjectUploads = v.InferOutput<
  typeof AllowsUnencryptedObjectUploadsSchema
>

export const BucketMetadataErrorCodeSchema = v.pipe(
  v.literal('ACCESS_DENIED'),
  v.description(
    "The error code for an error that prevented Amazon Macie from retrieving and processing metadata from Amazon S3 for an S3 bucket and the bucket's objects.",
  ),
)

export type BucketMetadataErrorCode = v.InferOutput<typeof BucketMetadataErrorCodeSchema>

export const IsDefinedInJobSchema = v.picklist(['TRUE', 'FALSE', 'UNKNOWN'])

export type IsDefinedInJob = v.InferOutput<typeof IsDefinedInJobSchema>

export const IsMonitoredByJobSchema = v.picklist(['TRUE', 'FALSE', 'UNKNOWN'])

export type IsMonitoredByJob = v.InferOutput<typeof IsMonitoredByJobSchema>

export const JobDetailsSchema = v.pipe(
  v.partial(
    v.object({
      isDefinedInJob: v.intersect([
        IsDefinedInJobSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether any one-time or recurring jobs are configured to analyze data in the bucket. Possible values are:</p> <ul><li><p>TRUE - The bucket is explicitly included in the bucket definition (S3BucketDefinitionForJob) for one or more jobs and at least one of those jobs has a status other than CANCELLED. Or the bucket matched the bucket criteria (S3BucketCriteriaForJob) for at least one job that previously ran.</p></li> <li><p>FALSE - The bucket isn't explicitly included in the bucket definition (S3BucketDefinitionForJob) for any jobs, all the jobs that explicitly include the bucket in their bucket definitions have a status of CANCELLED, or the bucket didn't match the bucket criteria (S3BucketCriteriaForJob) for any jobs that previously ran.</p></li> <li><p>UNKNOWN - An exception occurred when Amazon Macie attempted to retrieve job data for the bucket.</p></li></ul>",
          ),
        ),
      ]),
      isMonitoredByJob: v.intersect([
        IsMonitoredByJobSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether any recurring jobs are configured to analyze data in the bucket. Possible values are:</p> <ul><li><p>TRUE - The bucket is explicitly included in the bucket definition (S3BucketDefinitionForJob) for one or more recurring jobs or the bucket matches the bucket criteria (S3BucketCriteriaForJob) for one or more recurring jobs. At least one of those jobs has a status other than CANCELLED.</p></li> <li><p>FALSE - The bucket isn't explicitly included in the bucket definition (S3BucketDefinitionForJob) for any recurring jobs, the bucket doesn't match the bucket criteria (S3BucketCriteriaForJob) for any recurring jobs, or all the recurring jobs that are configured to analyze data in the bucket have a status of CANCELLED.</p></li> <li><p>UNKNOWN - An exception occurred when Amazon Macie attempted to retrieve job data for the bucket.</p></li></ul>",
          ),
        ),
      ]),
      lastJobId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier for the job that ran most recently and is configured to analyze data in the bucket, either the latest run of a recurring job or the only run of a one-time job.</p> <p>This value is typically null if the value for the isDefinedInJob property is FALSE or UNKNOWN.</p>',
          ),
        ),
      ]),
      lastJobRunTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, in UTC and extended ISO 8601 format, when the job (lastJobId) started. If the job is a recurring job, this value indicates when the most recent run started.</p> <p>This value is typically null if the value for the isDefinedInJob property is FALSE or UNKNOWN.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies whether any one-time or recurring classification jobs are configured to analyze data in an S3 bucket, and, if so, the details of the job that ran most recently.',
  ),
)

export type JobDetails = v.InferOutput<typeof JobDetailsSchema>

export const ObjectCountByEncryptionTypeSchema = v.pipe(
  v.partial(
    v.object({
      customerManaged: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of objects that are encrypted with a customer-provided key. The objects use customer-provided server-side encryption (SSE-C).',
          ),
        ),
      ]),
      kmsManaged: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of objects that are encrypted with an KMS key, either an Amazon Web Services managed key or a customer managed key. The objects use KMS encryption (SSE-KMS).',
          ),
        ),
      ]),
      s3Managed: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of objects that are encrypted with an Amazon S3 managed key. The objects use Amazon S3 managed encryption (SSE-S3).',
          ),
        ),
      ]),
      unencrypted: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of objects that use client-side encryption or aren't encrypted.",
          ),
        ),
      ]),
      unknown: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of objects that Amazon Macie doesn't have current encryption metadata for. Macie can't provide current data about the encryption settings for these objects.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides information about the number of objects that are in an S3 bucket and use certain types of server-side encryption, use client-side encryption, or aren't encrypted.",
  ),
)

export type ObjectCountByEncryptionType = v.InferOutput<typeof ObjectCountByEncryptionTypeSchema>

export const EffectivePermissionSchema = v.picklist(['PUBLIC', 'NOT_PUBLIC', 'UNKNOWN'])

export type EffectivePermission = v.InferOutput<typeof EffectivePermissionSchema>

export const BlockPublicAccessSchema = v.pipe(
  v.partial(
    v.object({
      blockPublicAcls: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether Amazon S3 blocks public access control lists (ACLs) for the bucket and objects in the bucket.',
          ),
        ),
      ]),
      blockPublicPolicy: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether Amazon S3 blocks public bucket policies for the bucket.',
          ),
        ),
      ]),
      ignorePublicAcls: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether Amazon S3 ignores public ACLs for the bucket and objects in the bucket.',
          ),
        ),
      ]),
      restrictPublicBuckets: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether Amazon S3 restricts public bucket policies for the bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the block public access settings for an S3 bucket. These settings can apply to a bucket at the account or bucket level. For detailed information about each setting, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html">Blocking public access to your Amazon S3 storage</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  ),
)

export type BlockPublicAccess = v.InferOutput<typeof BlockPublicAccessSchema>

export const AccountLevelPermissionsSchema = v.pipe(
  v.partial(
    v.object({
      blockPublicAccess: v.intersect([
        BlockPublicAccessSchema,
        v.pipe(
          v.any(),
          v.description(
            'The block public access settings for the Amazon Web Services account that owns the bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the account-level permissions settings that apply to an S3 bucket.',
  ),
)

export type AccountLevelPermissions = v.InferOutput<typeof AccountLevelPermissionsSchema>

export const AccessControlListSchema = v.pipe(
  v.partial(
    v.object({
      allowsPublicReadAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the ACL grants the general public with read access permissions for the bucket.',
          ),
        ),
      ]),
      allowsPublicWriteAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the ACL grants the general public with write access permissions for the bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the permissions settings of the bucket-level access control list (ACL) for an S3 bucket.',
  ),
)

export type AccessControlList = v.InferOutput<typeof AccessControlListSchema>

export const BucketPolicySchema = v.pipe(
  v.partial(
    v.object({
      allowsPublicReadAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the bucket policy allows the general public to have read access to the bucket.',
          ),
        ),
      ]),
      allowsPublicWriteAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the bucket policy allows the general public to have write access to the bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the permissions settings of the bucket policy for an S3 bucket.',
  ),
)

export type BucketPolicy = v.InferOutput<typeof BucketPolicySchema>

export const BucketLevelPermissionsSchema = v.pipe(
  v.partial(
    v.object({
      accessControlList: v.intersect([
        AccessControlListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The permissions settings of the access control list (ACL) for the bucket. This value is null if an ACL hasn't been defined for the bucket.",
          ),
        ),
      ]),
      blockPublicAccess: v.intersect([
        BlockPublicAccessSchema,
        v.pipe(v.any(), v.description('The block public access settings for the bucket.')),
      ]),
      bucketPolicy: v.intersect([
        BucketPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            "The permissions settings of the bucket policy for the bucket. This value is null if a bucket policy hasn't been defined for the bucket.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the bucket-level permissions settings for an S3 bucket.',
  ),
)

export type BucketLevelPermissions = v.InferOutput<typeof BucketLevelPermissionsSchema>

export const BucketPermissionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      accountLevelPermissions: v.intersect([
        AccountLevelPermissionsSchema,
        v.pipe(
          v.any(),
          v.description('The account-level permissions settings that apply to the bucket.'),
        ),
      ]),
      bucketLevelPermissions: v.intersect([
        BucketLevelPermissionsSchema,
        v.pipe(v.any(), v.description('The bucket-level permissions settings for the bucket.')),
      ]),
    }),
  ),
  v.description(
    'Provides information about the account-level and bucket-level permissions settings for an S3 bucket.',
  ),
)

export type BucketPermissionConfiguration = v.InferOutput<
  typeof BucketPermissionConfigurationSchema
>

export const BucketPublicAccessSchema = v.pipe(
  v.partial(
    v.object({
      effectivePermission: v.intersect([
        EffectivePermissionSchema,
        v.pipe(
          v.any(),
          v.description(
            " <p>Specifies whether the bucket is publicly accessible due to the combination of permissions settings that apply to the bucket. Possible values are:</p> <ul><li><p>NOT_PUBLIC - The bucket isn't publicly accessible.</p></li> <li><p>PUBLIC - The bucket is publicly accessible.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket is publicly accessible.</p></li></ul>",
          ),
        ),
      ]),
      permissionConfiguration: v.intersect([
        BucketPermissionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The account-level and bucket-level permissions settings for the bucket.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the permissions settings that determine whether an S3 bucket is publicly accessible.',
  ),
)

export type BucketPublicAccess = v.InferOutput<typeof BucketPublicAccessSchema>

export const ReplicationDetailsSchema = v.pipe(
  v.partial(
    v.object({
      replicated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the bucket is configured to replicate one or more objects to any destination.',
          ),
        ),
      ]),
      replicatedExternally: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the bucket is configured to replicate one or more objects to a bucket for an Amazon Web Services account that isn't part of your Amazon Macie organization. An <i>Amazon Macie organization</i> is a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.",
          ),
        ),
      ]),
      replicationAccounts: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of Amazon Web Services account IDs, one for each Amazon Web Services account that owns a bucket that the bucket is configured to replicate one or more objects to.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about settings that define whether one or more objects in an S3 bucket are replicated to S3 buckets for other Amazon Web Services accounts and, if so, which accounts.',
  ),
)

export type ReplicationDetails = v.InferOutput<typeof ReplicationDetailsSchema>

export const TypeSchema = v.picklist(['NONE', 'AES256', 'aws:kms'])

export type Type = v.InferOutput<typeof TypeSchema>

export const BucketServerSideEncryptionSchema = v.pipe(
  v.partial(
    v.object({
      kmsMasterKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) or unique identifier (key ID) for the KMS key that's used by default to encrypt objects that are added to the bucket. This value is null if the bucket is configured to use an Amazon S3 managed key to encrypt new objects.",
          ),
        ),
      ]),
      type: v.intersect([
        TypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The server-side encryption algorithm that's used by default to encrypt objects that are added to the bucket. Possible values are:</p> <ul><li><p>AES256 - New objects are encrypted with an Amazon S3 managed key. They use SSE-S3 encryption.</p></li> <li><p>aws:kms - New objects are encrypted with an KMS key (kmsMasterKeyId), either an Amazon Web Services managed key or a customer managed key. They use SSE-KMS encryption.</p></li> <li><p>NONE - The bucket's default encryption settings don't specify server-side encryption behavior for new objects.</p></li></ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the default server-side encryption settings for an S3 bucket. For detailed information about these settings, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html">Setting default server-side encryption behavior for Amazon S3 buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  ),
)

export type BucketServerSideEncryption = v.InferOutput<typeof BucketServerSideEncryptionSchema>

export const SharedAccessSchema = v.picklist(['EXTERNAL', 'INTERNAL', 'NOT_SHARED', 'UNKNOWN'])

export type SharedAccess = v.InferOutput<typeof SharedAccessSchema>

export const KeyValuePairSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'One part of a key-value pair that comprises a tag. A tag key is a general label that acts as a category for more specific tag values.',
          ),
        ),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'One part of a key-value pair that comprises a tag. A tag value acts as a descriptor for a tag key. A tag value can be an empty string.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the tags that are associated with an S3 bucket or object. Each tag consists of a required tag key and an associated tag value.',
  ),
)

export type KeyValuePair = v.InferOutput<typeof KeyValuePairSchema>

export const ListOfKeyValuePairSchema = v.array(KeyValuePairSchema)

export type ListOfKeyValuePair = v.InferOutput<typeof ListOfKeyValuePairSchema>

export const ObjectLevelStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      fileType: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects don't have a file name extension for a supported file or storage format.",
          ),
        ),
      ]),
      storageClass: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects use an unsupported storage class.",
          ),
        ),
      ]),
      total: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects use an unsupported storage class or don't have a file name extension for a supported file or storage format.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides information about the total storage size (in bytes) or number of objects that Amazon Macie can't analyze in one or more S3 buckets. In a BucketMetadata or MatchingBucket object, this data is for a specific bucket. In a GetBucketStatisticsResponse object, this data is aggregated for all the buckets in the query results. If versioning is enabled for a bucket, storage size values are based on the size of the latest version of each applicable object in the bucket.",
  ),
)

export type ObjectLevelStatistics = v.InferOutput<typeof ObjectLevelStatisticsSchema>

export const BucketMetadataSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the Amazon Web Services account that owns the bucket.',
          ),
        ),
      ]),
      allowsUnencryptedObjectUploads: v.intersect([
        AllowsUnencryptedObjectUploadsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether the bucket policy for the bucket requires server-side encryption of objects when objects are added to the bucket. Possible values are:</p> <ul><li><p>FALSE - The bucket policy requires server-side encryption of new objects. PutObject requests must include a valid server-side encryption header.</p></li> <li><p>TRUE - The bucket doesn't have a bucket policy or it has a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, it doesn't require PutObject requests to include a valid server-side encryption header.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket policy requires server-side encryption of new objects.</p></li></ul> <p>Valid server-side encryption headers are: x-amz-server-side-encryption with a value of AES256 or aws:kms, and x-amz-server-side-encryption-customer-algorithm with a value of AES256.</p>",
          ),
        ),
      ]),
      bucketArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the bucket.')),
      ]),
      bucketCreatedAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time, in UTC and extended ISO 8601 format, when the bucket was created. This value can also indicate when changes such as edits to the bucket's policy were most recently made to the bucket.",
          ),
        ),
      ]),
      bucketName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the bucket.')),
      ]),
      classifiableObjectCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
          ),
        ),
      ]),
      classifiableSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The total storage size, in bytes, of the objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for the bucket, Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
          ),
        ),
      ]),
      errorCode: v.intersect([
        BucketMetadataErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The error code for an error that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. If this value is ACCESS_DENIED, Macie doesn't have permission to retrieve the information. For example, the bucket has a restrictive bucket policy and Amazon S3 denied the request. If this value is null, Macie was able to retrieve and process the information.",
          ),
        ),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A brief description of the error (errorCode) that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. This value is null if Macie was able to retrieve and process the information.",
          ),
        ),
      ]),
      jobDetails: v.intersect([
        JobDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether any one-time or recurring classification jobs are configured to analyze data in the bucket, and, if so, the details of the job that ran most recently.',
          ),
        ),
      ]),
      lastAutomatedDiscoveryTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently analyzed data in the bucket while performing automated sensitive data discovery for your account. This value is null if automated sensitive data discovery is currently disabled for your account.',
          ),
        ),
      ]),
      lastUpdated: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently retrieved bucket or object metadata from Amazon S3 for the bucket.',
          ),
        ),
      ]),
      objectCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total number of objects in the bucket.')),
      ]),
      objectCountByEncryptionType: v.intersect([
        ObjectCountByEncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of objects in the bucket, grouped by server-side encryption type. This includes a grouping that reports the total number of objects that aren't encrypted or use client-side encryption.",
          ),
        ),
      ]),
      publicAccess: v.intersect([
        BucketPublicAccessSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the bucket is publicly accessible due to the combination of permissions settings that apply to the bucket, and provides information about those settings.',
          ),
        ),
      ]),
      region: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region that hosts the bucket.')),
      ]),
      replicationDetails: v.intersect([
        ReplicationDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the bucket is configured to replicate one or more objects to buckets for other Amazon Web Services accounts and, if so, which accounts.',
          ),
        ),
      ]),
      sensitivityScore: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). This value is null if automated sensitive data discovery is currently disabled for your account.',
          ),
        ),
      ]),
      serverSideEncryption: v.intersect([
        BucketServerSideEncryptionSchema,
        v.pipe(
          v.any(),
          v.description('The default server-side encryption settings for the bucket.'),
        ),
      ]),
      sharedAccess: v.intersect([
        SharedAccessSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether the bucket is shared with another Amazon Web Services account, an Amazon CloudFront origin access identity (OAI), or a CloudFront origin access control (OAC). Possible values are:</p> <ul><li><p>EXTERNAL - The bucket is shared with one or more of the following or any combination of the following: a CloudFront OAI, a CloudFront OAC, or an Amazon Web Services account that isn't part of your Amazon Macie organization.</p></li> <li><p>INTERNAL - The bucket is shared with one or more Amazon Web Services accounts that are part of your Amazon Macie organization. It isn't shared with a CloudFront OAI or OAC.</p></li> <li><p>NOT_SHARED - The bucket isn't shared with another Amazon Web Services account, a CloudFront OAI, or a CloudFront OAC.</p></li> <li><p>UNKNOWN - Amazon Macie wasn't able to evaluate the shared access settings for the bucket.</p></li></ul> <p>An <i>Amazon Macie organization</i> is a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.</p>",
          ),
        ),
      ]),
      sizeInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The total storage size, in bytes, of the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each object in the bucket. This value doesn't reflect the storage size of all versions of each object in the bucket.</p>",
          ),
        ),
      ]),
      sizeInBytesCompressed: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
          ),
        ),
      ]),
      tags: v.intersect([
        ListOfKeyValuePairSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that specifies the tags (keys and values) that are associated with the bucket.',
          ),
        ),
      ]),
      unclassifiableObjectCount: v.intersect([
        ObjectLevelStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
          ),
        ),
      ]),
      unclassifiableObjectSizeInBytes: v.intersect([
        ObjectLevelStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
          ),
        ),
      ]),
      versioning: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether versioning is enabled for the bucket.')),
      ]),
    }),
  ),
  v.description(
    '<p>Provides statistical data and other information about an S3 bucket that Amazon Macie monitors and analyzes for your account. By default, object count and storage size values include data for object parts that are the result of incomplete multipart uploads. For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/monitoring-s3-how-it-works.html">How Macie monitors Amazon S3 data security</a> in the <i>Amazon Macie User Guide</i>.</p> <p>If an error occurs when Macie attempts to retrieve and process metadata from Amazon S3 for the bucket or the bucket\'s objects, the value for the versioning property is false and the value for most other properties is null. Key exceptions are accountId, bucketArn, bucketCreatedAt, bucketName, lastUpdated, and region. To identify the cause of the error, refer to the errorCode and errorMessage values.</p>',
  ),
)

export type BucketMetadata = v.InferOutput<typeof BucketMetadataSchema>

export const ListOfBucketMetadataSchema = v.array(BucketMetadataSchema)

export type ListOfBucketMetadata = v.InferOutput<typeof ListOfBucketMetadataSchema>

export const DescribeBucketsResponseSchema = v.partial(
  v.object({
    buckets: v.intersect([
      ListOfBucketMetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each bucket that matches the filter criteria specified in the request.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type DescribeBucketsResponse = v.InferOutput<typeof DescribeBucketsResponseSchema>

export const BucketCriteriaAdditionalPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      eq: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value for the property matches (equals) the specified value. If you specify multiple values, Amazon Macie uses OR logic to join the values.',
          ),
        ),
      ]),
      gt: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The value for the property is greater than the specified value.'),
        ),
      ]),
      gte: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value for the property is greater than or equal to the specified value.',
          ),
        ),
      ]),
      lt: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The value for the property is less than the specified value.'),
        ),
      ]),
      lte: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The value for the property is less than or equal to the specified value.'),
        ),
      ]),
      neq: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The value for the property doesn't match (doesn't equal) the specified value. If you specify multiple values, Amazon Macie uses OR logic to join the values.",
          ),
        ),
      ]),
      prefix: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the bucket begins with the specified value.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the operator to use in a property-based condition that filters the results of a query for information about S3 buckets.',
  ),
)

export type BucketCriteriaAdditionalProperties = v.InferOutput<
  typeof BucketCriteriaAdditionalPropertiesSchema
>

export const OrderBySchema = v.picklist(['ASC', 'DESC'])

export type OrderBy = v.InferOutput<typeof OrderBySchema>

export const JobStatusSchema = v.pipe(
  v.picklist(['RUNNING', 'PAUSED', 'CANCELLED', 'COMPLETE', 'IDLE', 'USER_PAUSED']),
  v.description('The status of a classification job. Possible values are:'),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const JobTypeSchema = v.pipe(
  v.picklist(['ONE_TIME', 'SCHEDULED']),
  v.description('The schedule for running a classification job. Valid values are:'),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const LastRunErrorStatusCodeSchema = v.pipe(
  v.picklist(['NONE', 'ERROR']),
  v.description(
    'Specifies whether any account- or bucket-level access errors occurred during the run of a one-time classification job or the most recent run of a recurring classification job. Possible values are:',
  ),
)

export type LastRunErrorStatusCode = v.InferOutput<typeof LastRunErrorStatusCodeSchema>

export const LastRunErrorStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        LastRunErrorStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run. Possible values are:</p> <ul><li><p>ERROR - One or more errors occurred. Amazon Macie didn't process all the data specified for the job.</p></li> <li><p>NONE - No errors occurred. Macie processed all the data specified for the job.</p></li></ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies whether any account- or bucket-level access errors occurred when a classification job ran. For information about using logging data to investigate these errors, see <a href="https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-monitor-cw-logs.html">Monitoring sensitive data discovery jobs</a> in the <i>Amazon Macie User Guide</i>.',
  ),
)

export type LastRunErrorStatus = v.InferOutput<typeof LastRunErrorStatusSchema>

export const ManagedDataIdentifierSelectorSchema = v.pipe(
  v.picklist(['ALL', 'EXCLUDE', 'INCLUDE', 'NONE']),
  v.description(
    'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
  ),
)

export type ManagedDataIdentifierSelector = v.InferOutput<
  typeof ManagedDataIdentifierSelectorSchema
>

export const S3JobDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      bucketCriteria: v.intersect([
        S3BucketCriteriaForJobSchema,
        v.pipe(
          v.any(),
          v.description(
            "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
          ),
        ),
      ]),
      bucketDefinitions: v.intersect([
        ListOfS3BucketDefinitionForJobSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
          ),
        ),
      ]),
      scoping: v.intersect([
        ScopingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
  ),
)

export type S3JobDefinition = v.InferOutput<typeof S3JobDefinitionSchema>

export const JobScheduleFrequencySchema = v.pipe(
  v.partial(
    v.object({
      dailySchedule: v.intersect([
        DailyScheduleSchema,
        v.pipe(v.any(), v.description('Specifies a daily recurrence pattern for running the job.')),
      ]),
      monthlySchedule: v.intersect([
        MonthlyScheduleSchema,
        v.pipe(
          v.any(),
          v.description('Specifies a monthly recurrence pattern for running the job.'),
        ),
      ]),
      weeklySchedule: v.intersect([
        WeeklyScheduleSchema,
        v.pipe(
          v.any(),
          v.description('Specifies a weekly recurrence pattern for running the job.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies the recurrence pattern for running a classification job.'),
)

export type JobScheduleFrequency = v.InferOutput<typeof JobScheduleFrequencySchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const StatisticsSchema = v.pipe(
  v.partial(
    v.object({
      approximateNumberOfObjectsToProcess: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The approximate number of objects that the job has yet to process during its current run.',
          ),
        ),
      ]),
      numberOfRuns: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The number of times that the job has run.')),
      ]),
    }),
  ),
  v.description('Provides processing statistics for a classification job.'),
)

export type Statistics = v.InferOutput<typeof StatisticsSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.description(
    'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
  ),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const UserPausedDetailsSchema = v.pipe(
  v.partial(
    v.object({
      jobExpiresAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time, in UTC and extended ISO 8601 format, when the job or job run will expire and be cancelled if you don't resume it first.",
          ),
        ),
      ]),
      jobImminentExpirationHealthEventArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the Health event that Amazon Macie sent to notify you of the job or job run's pending expiration and cancellation. This value is null if a job has been paused for less than 23 days.",
          ),
        ),
      ]),
      jobPausedAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when you paused the job.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides information about when a classification job was paused. For a one-time job, this object also specifies when the job will expire and be cancelled if it isn't resumed. For a recurring job, this object also specifies when the paused job run will expire and be cancelled if it isn't resumed. This object is present only if a job's current status (jobStatus) is USER_PAUSED. The information in this object applies only to a job that was paused while it had a status of RUNNING.",
  ),
)

export type UserPausedDetails = v.InferOutput<typeof UserPausedDetailsSchema>

export const DescribeClassificationJobResponseSchema = v.partial(
  v.object({
    allowListIds: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of unique identifiers, one for each allow list that the job uses when it analyzes data.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that was provided to ensure the idempotency of the request to create the job.',
        ),
      ),
    ]),
    createdAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in UTC and extended ISO 8601 format, when the job was created.',
        ),
      ),
    ]),
    customDataIdentifierIds: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of unique identifiers, one for each custom data identifier that the job uses when it analyzes data. This value is null if the job uses only managed data identifiers to analyze data.',
        ),
      ),
    ]),
    description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The custom description of the job.')),
    ]),
    initialRun: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "For a recurring job, specifies whether you configured the job to analyze all existing, eligible objects immediately after the job was created (true). If you configured the job to analyze only those objects that were created or changed after the job was created and before the job's first scheduled run, this value is false. This value is also false for a one-time job.",
        ),
      ),
    ]),
    jobArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the job.')),
    ]),
    jobId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the job.')),
    ]),
    jobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The current status of the job. Possible values are:</p> <ul><li><p>CANCELLED - You cancelled the job or, if it's a one-time job, you paused the job and didn't resume it within 30 days.</p></li> <li><p>COMPLETE - For a one-time job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to recurring jobs.</p></li> <li><p>IDLE - For a recurring job, the previous scheduled run is complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.</p></li> <li><p>PAUSED - Macie started running the job but additional processing would exceed the monthly sensitive data discovery quota for your account or one or more member accounts that the job analyzes data for.</p></li> <li><p>RUNNING - For a one-time job, the job is in progress. For a recurring job, a scheduled run is in progress.</p></li> <li><p>USER_PAUSED - You paused the job. If you paused the job while it had a status of RUNNING and you don't resume it within 30 days of pausing it, the job or job run will expire and be cancelled, depending on the job's type. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
        ),
      ),
    ]),
    jobType: v.intersect([
      JobTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The schedule for running the job. Possible values are:</p> <ul><li><p>ONE_TIME - The job runs only once.</p></li> <li><p>SCHEDULED - The job runs on a daily, weekly, or monthly basis. The scheduleFrequency property indicates the recurrence pattern for the job.</p></li></ul>',
        ),
      ),
    ]),
    lastRunErrorStatus: v.intersect([
      LastRunErrorStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run.",
        ),
      ),
    ]),
    lastRunTime: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          "The date and time, in UTC and extended ISO 8601 format, when the job started. If the job is a recurring job, this value indicates when the most recent run started or, if the job hasn't run yet, when the job was created.",
        ),
      ),
    ]),
    managedDataIdentifierIds: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of unique identifiers, one for each managed data identifier that the job is explicitly configured to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type specified for the job (managedDataIdentifierSelector). This value is null if the job's managed data identifier selection type is ALL or the job uses only custom data identifiers (customDataIdentifierIds) to analyze data.",
        ),
      ),
    ]),
    managedDataIdentifierSelector: v.intersect([
      ManagedDataIdentifierSelectorSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The selection type that determines which managed data identifiers the job uses to analyze data. Possible values are:</p> <ul><li><p>ALL - Use all the managed data identifiers that Amazon Macie provides.</p></li> <li><p>EXCLUDE - Use all the managed data identifiers that Macie provides except the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>INCLUDE - Use only the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>NONE - Don't use any managed data identifiers.</p></li></ul> <p>If this value is null, the job uses all managed data identifiers. If this value is null, ALL, or EXCLUDE for a recurring job, the job also uses new managed data identifiers as they are released.</p>",
        ),
      ),
    ]),
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The custom name of the job.')),
    ]),
    s3JobDefinition: v.intersect([
      S3JobDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The S3 buckets that contain the objects to analyze, and the scope of that analysis.',
        ),
      ),
    ]),
    samplingPercentage: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sampling depth, as a percentage, that determines the percentage of eligible objects that the job analyzes.',
        ),
      ),
    ]),
    scheduleFrequency: v.intersect([
      JobScheduleFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'The recurrence pattern for running the job. This value is null if the job is configured to run only once.',
        ),
      ),
    ]),
    statistics: v.intersect([
      StatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of times that the job has run and processing statistics for the job's current run.",
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map of key-value pairs that specifies which tags (keys and values) are associated with the classification job.',
        ),
      ),
    ]),
    userPausedDetails: v.intersect([
      UserPausedDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          "If the current status of the job is USER_PAUSED, specifies when the job was paused and when the job or job run will expire and be cancelled if it isn't resumed. This value is present only if the value for jobStatus is USER_PAUSED.",
        ),
      ),
    ]),
  }),
)

export type DescribeClassificationJobResponse = v.InferOutput<
  typeof DescribeClassificationJobResponseSchema
>

export const DescribeOrganizationConfigurationResponseSchema = v.partial(
  v.object({
    autoEnable: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether Amazon Macie is enabled automatically for accounts that are added to the organization.',
        ),
      ),
    ]),
    maxAccountLimitReached: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the maximum number of Amazon Macie member accounts are part of the organization.',
        ),
      ),
    ]),
  }),
)

export type DescribeOrganizationConfigurationResponse = v.InferOutput<
  typeof DescribeOrganizationConfigurationResponseSchema
>

export const DisableMacieResponseSchema = v.partial(v.object({}))

export type DisableMacieResponse = v.InferOutput<typeof DisableMacieResponseSchema>

export const DisableOrganizationAdminAccountResponseSchema = v.partial(v.object({}))

export type DisableOrganizationAdminAccountResponse = v.InferOutput<
  typeof DisableOrganizationAdminAccountResponseSchema
>

export const DisassociateFromAdministratorAccountResponseSchema = v.partial(v.object({}))

export type DisassociateFromAdministratorAccountResponse = v.InferOutput<
  typeof DisassociateFromAdministratorAccountResponseSchema
>

export const DisassociateFromMasterAccountResponseSchema = v.partial(v.object({}))

export type DisassociateFromMasterAccountResponse = v.InferOutput<
  typeof DisassociateFromMasterAccountResponseSchema
>

export const DisassociateMemberResponseSchema = v.partial(v.object({}))

export type DisassociateMemberResponse = v.InferOutput<typeof DisassociateMemberResponseSchema>

export const EnableMacieResponseSchema = v.partial(v.object({}))

export type EnableMacieResponse = v.InferOutput<typeof EnableMacieResponseSchema>

export const EnableOrganizationAdminAccountResponseSchema = v.partial(v.object({}))

export type EnableOrganizationAdminAccountResponse = v.InferOutput<
  typeof EnableOrganizationAdminAccountResponseSchema
>

export const RelationshipStatusSchema = v.pipe(
  v.picklist([
    'Enabled',
    'Paused',
    'Invited',
    'Created',
    'Removed',
    'Resigned',
    'EmailVerificationInProgress',
    'EmailVerificationFailed',
    'RegionDisabled',
    'AccountSuspended',
  ]),
  v.description(
    'The current status of the relationship between an account and an associated Amazon Macie administrator account. Possible values are:',
  ),
)

export type RelationshipStatus = v.InferOutput<typeof RelationshipStatusSchema>

export const InvitationSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID for the account that sent the invitation.',
          ),
        ),
      ]),
      invitationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the invitation.')),
      ]),
      invitedAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when the invitation was sent.',
          ),
        ),
      ]),
      relationshipStatus: v.intersect([
        RelationshipStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the relationship between the account that sent the invitation and the account that received the invitation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about an Amazon Macie membership invitation.'),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const GetAdministratorAccountResponseSchema = v.partial(
  v.object({
    administrator: v.intersect([
      InvitationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID for the administrator account. If the accounts are associated by an Amazon Macie membership invitation, this object also provides details about the invitation that was sent to establish the relationship between the accounts.',
        ),
      ),
    ]),
  }),
)

export type GetAdministratorAccountResponse = v.InferOutput<
  typeof GetAdministratorAccountResponseSchema
>

export const AllowListCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      regex: v.intersect([
        StringMin1Max512PatternSSSchema,
        v.pipe(
          v.any(),
          v.description(
            'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
          ),
        ),
      ]),
      s3WordsList: v.intersect([
        S3WordsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location and name of the S3 object that lists specific text to ignore.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
  ),
)

export type AllowListCriteria = v.InferOutput<typeof AllowListCriteriaSchema>

export const StringMin1Max128PatternSchema = v.pipe(
  v.string(),
  v.regex(/^.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type StringMin1Max128Pattern = v.InferOutput<typeof StringMin1Max128PatternSchema>

export const AllowListStatusCodeSchema = v.pipe(
  v.picklist([
    'OK',
    'S3_OBJECT_NOT_FOUND',
    'S3_USER_ACCESS_DENIED',
    'S3_OBJECT_ACCESS_DENIED',
    'S3_THROTTLED',
    'S3_OBJECT_OVERSIZE',
    'S3_OBJECT_EMPTY',
    'UNKNOWN_ERROR',
  ]),
  v.description(
    'Indicates the current status of an allow list. Depending on the type of criteria that the list specifies, possible values are:',
  ),
)

export type AllowListStatusCode = v.InferOutput<typeof AllowListStatusCodeSchema>

export const AllowListStatusSchema = v.pipe(
  v.object({
    code: v.intersect([
      AllowListStatusCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The current status of the allow list. If the list's criteria specify a regular expression (regex), this value is typically OK. Amazon Macie can compile the expression.</p> <p>If the list's criteria specify an S3 object, possible values are:</p> <ul><li><p>OK - Macie can retrieve and parse the contents of the object.</p></li> <li><p>S3_OBJECT_ACCESS_DENIED - Macie isn't allowed to access the object or the object is encrypted with a customer managed KMS key that Macie isn't allowed to use. Check the bucket policy and other permissions settings for the bucket and the object. If the object is encrypted, also ensure that it's encrypted with a key that Macie is allowed to use.</p></li> <li><p>S3_OBJECT_EMPTY - Macie can retrieve the object but the object doesn't contain any content. Ensure that the object contains the correct entries. Also ensure that the list's criteria specify the correct bucket and object names.</p></li> <li><p>S3_OBJECT_NOT_FOUND - The object doesn't exist in Amazon S3. Ensure that the list's criteria specify the correct bucket and object names.</p></li> <li><p>S3_OBJECT_OVERSIZE - Macie can retrieve the object. However, the object contains too many entries or its storage size exceeds the quota for an allow list. Try breaking the list into multiple files and ensure that each file doesn't exceed any quotas. Then configure list settings in Macie for each file.</p></li> <li><p>S3_THROTTLED - Amazon S3 throttled the request to retrieve the object. Wait a few minutes and then try again.</p></li> <li><p>S3_USER_ACCESS_DENIED - Amazon S3 denied the request to retrieve the object. If the specified object exists, you're not allowed to access it or it's encrypted with an KMS key that you're not allowed to use. Work with your Amazon Web Services administrator to ensure that the list's criteria specify the correct bucket and object names, and you have read access to the bucket and the object. If the object is encrypted, also ensure that it's encrypted with a key that you're allowed to use.</p></li> <li><p>UNKNOWN_ERROR - A transient or internal error occurred when Macie attempted to retrieve or parse the object. Wait a few minutes and then try again. A list can also have this status if it's encrypted with a key that Amazon S3 and Macie can't access or use.</p></li></ul>",
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        StringMin1Max1024PatternSSSchema,
        v.pipe(
          v.any(),
          v.description(
            "A brief description of the status of the allow list. Amazon Macie uses this value to provide additional information about an error that occurred when Macie tried to access and use the list's criteria.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "Provides information about the current status of an allow list, which indicates whether Amazon Macie can access and use the list's criteria.",
  ),
)

export type AllowListStatus = v.InferOutput<typeof AllowListStatusSchema>

export const GetAllowListResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the allow list.')),
    ]),
    createdAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in UTC and extended ISO 8601 format, when the allow list was created in Amazon Macie.',
        ),
      ),
    ]),
    criteria: v.intersect([
      AllowListCriteriaSchema,
      v.pipe(
        v.any(),
        v.description(
          'The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression (regex) that defines a text pattern to ignore.',
        ),
      ),
    ]),
    description: v.intersect([
      StringMin1Max512PatternSSSchema,
      v.pipe(v.any(), v.description('The custom description of the allow list.')),
    ]),
    id: v.intersect([
      StringMin22Max22PatternAZ0922Schema,
      v.pipe(v.any(), v.description('The unique identifier for the allow list.')),
    ]),
    name: v.intersect([
      StringMin1Max128PatternSchema,
      v.pipe(v.any(), v.description('The custom name of the allow list.')),
    ]),
    status: v.intersect([
      AllowListStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The current status of the allow list, which indicates whether Amazon Macie can access and use the list's criteria.",
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map of key-value pairs that specifies which tags (keys and values) are associated with the allow list.',
        ),
      ),
    ]),
    updatedAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          "The date and time, in UTC and extended ISO 8601 format, when the allow list's settings were most recently changed in Amazon Macie.",
        ),
      ),
    ]),
  }),
)

export type GetAllowListResponse = v.InferOutput<typeof GetAllowListResponseSchema>

export const ClassificationScopeIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-z]*$/)),
  v.description('The unique identifier the classification scope.'),
)

export type ClassificationScopeId = v.InferOutput<typeof ClassificationScopeIdSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Specifies a date and time in UTC and extended ISO 8601 format.'),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const SensitivityInspectionTemplateIdSchema = v.pipe(
  v.string(),
  v.description('The unique identifier for the sensitivity inspection template.'),
)

export type SensitivityInspectionTemplateId = v.InferOutput<
  typeof SensitivityInspectionTemplateIdSchema
>

export const AutomatedDiscoveryStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.description(
    'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
  ),
)

export type AutomatedDiscoveryStatus = v.InferOutput<typeof AutomatedDiscoveryStatusSchema>

export const GetAutomatedDiscoveryConfigurationResponseSchema = v.partial(
  v.object({
    classificationScopeId: v.intersect([
      ClassificationScopeIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The unique identifier for the classification scope that's used when performing automated sensitive data discovery for the account. The classification scope specifies S3 buckets to exclude from automated sensitive data discovery.",
        ),
      ),
    ]),
    disabledAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          "The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was most recently disabled for the account. This value is null if automated sensitive data discovery wasn't enabled and subsequently disabled for the account.",
        ),
      ),
    ]),
    firstEnabledAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was initially enabled for the account. This value is null if automated sensitive data discovery has never been enabled for the account.',
        ),
      ),
    ]),
    lastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was most recently enabled or disabled for the account.',
        ),
      ),
    ]),
    sensitivityInspectionTemplateId: v.intersect([
      SensitivityInspectionTemplateIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The unique identifier for the sensitivity inspection template that's used when performing automated sensitive data discovery for the account. The template specifies which allow lists, custom data identifiers, and managed data identifiers to use when analyzing data.",
        ),
      ),
    ]),
    status: v.intersect([
      AutomatedDiscoveryStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The current status of the automated sensitive data discovery configuration for the account. Possible values are: ENABLED, use the specified settings to perform automated sensitive data discovery activities for the account; and, DISABLED, don't perform automated sensitive data discovery activities for the account.",
        ),
      ),
    ]),
  }),
)

export type GetAutomatedDiscoveryConfigurationResponse = v.InferOutput<
  typeof GetAutomatedDiscoveryConfigurationResponseSchema
>

export const BucketCountByEffectivePermissionSchema = v.pipe(
  v.partial(
    v.object({
      publiclyAccessible: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of buckets that allow the general public to have read or write access to the bucket.',
          ),
        ),
      ]),
      publiclyReadable: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of buckets that allow the general public to have read access to the bucket.',
          ),
        ),
      ]),
      publiclyWritable: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of buckets that allow the general public to have write access to the bucket.',
          ),
        ),
      ]),
      unknown: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of buckets that Amazon Macie wasn't able to evaluate permissions settings for. Macie can't determine whether these buckets are publicly accessible.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the number of S3 buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
  ),
)

export type BucketCountByEffectivePermission = v.InferOutput<
  typeof BucketCountByEffectivePermissionSchema
>

export const BucketCountByEncryptionTypeSchema = v.pipe(
  v.partial(
    v.object({
      kmsManaged: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <p>The total number of buckets whose default encryption settings are configured to encrypt new objects with an Amazon Web Services managed KMS key or a customer managed KMS key. By default, these buckets encrypt new objects automatically using SSE-KMS encryption.</p>',
          ),
        ),
      ]),
      s3Managed: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of buckets whose default encryption settings are configured to encrypt new objects with an Amazon S3 managed key. By default, these buckets encrypt new objects automatically using SSE-S3 encryption.',
          ),
        ),
      ]),
      unencrypted: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of buckets that don't specify default server-side encryption behavior for new objects. Default encryption settings aren't configured for these buckets.",
          ),
        ),
      ]),
      unknown: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of buckets that Amazon Macie doesn't have current encryption metadata for. Macie can't provide current data about the default encryption settings for these buckets.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the number of S3 buckets whose settings do or don\'t specify default server-side encryption behavior for objects that are added to the buckets. For detailed information about these settings, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html">Setting default server-side encryption behavior for Amazon S3 buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  ),
)

export type BucketCountByEncryptionType = v.InferOutput<typeof BucketCountByEncryptionTypeSchema>

export const BucketCountPolicyAllowsUnencryptedObjectUploadsSchema = v.pipe(
  v.partial(
    v.object({
      allowsUnencryptedObjectUploads: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of buckets that don't have a bucket policy or have a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, the policy doesn't require PutObject requests to include a valid server-side encryption header: the x-amz-server-side-encryption header with a value of AES256 or aws:kms, or the x-amz-server-side-encryption-customer-algorithm header with a value of AES256.",
          ),
        ),
      ]),
      deniesUnencryptedObjectUploads: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of buckets whose bucket policies require server-side encryption of new objects. PutObject requests for these buckets must include a valid server-side encryption header: the x-amz-server-side-encryption header with a value of AES256 or aws:kms, or the x-amz-server-side-encryption-customer-algorithm header with a value of AES256.',
          ),
        ),
      ]),
      unknown: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of buckets that Amazon Macie wasn't able to evaluate server-side encryption requirements for. Macie can't determine whether the bucket policies for these buckets require server-side encryption of new objects.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides information about the number of S3 buckets whose bucket policies do or don't require server-side encryption of objects when objects are added to the buckets.",
  ),
)

export type BucketCountPolicyAllowsUnencryptedObjectUploads = v.InferOutput<
  typeof BucketCountPolicyAllowsUnencryptedObjectUploadsSchema
>

export const BucketCountBySharedAccessTypeSchema = v.pipe(
  v.partial(
    v.object({
      external: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of buckets that are shared with one or more of the following or any combination of the following: an Amazon CloudFront OAI, a CloudFront OAC, or an Amazon Web Services account that isn't in the same Amazon Macie organization.",
          ),
        ),
      ]),
      internal: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of buckets that are shared with one or more Amazon Web Services accounts in the same Amazon Macie organization. These buckets aren't shared with Amazon CloudFront OAIs or OACs.",
          ),
        ),
      ]),
      notShared: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of buckets that aren't shared with other Amazon Web Services accounts, Amazon CloudFront OAIs, or CloudFront OACs.",
          ),
        ),
      ]),
      unknown: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of buckets that Amazon Macie wasn't able to evaluate shared access settings for. Macie can't determine whether these buckets are shared with other Amazon Web Services accounts, Amazon CloudFront OAIs, or CloudFront OACs.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides information about the number of S3 buckets that are or aren't shared with other Amazon Web Services accounts, Amazon CloudFront origin access identities (OAIs), or CloudFront origin access controls (OACs). In this data, an <i>Amazon Macie organization</i> is defined as a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.",
  ),
)

export type BucketCountBySharedAccessType = v.InferOutput<
  typeof BucketCountBySharedAccessTypeSchema
>

export const SensitivityAggregationsSchema = v.pipe(
  v.partial(
    v.object({
      classifiableSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The total storage size, in bytes, of all the objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of all applicable objects in the buckets.</p>",
          ),
        ),
      ]),
      publiclyAccessibleCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
          ),
        ),
      ]),
      totalCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total number of buckets.')),
      ]),
      totalSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The total storage size, in bytes, of the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each object in the buckets. This value doesn't reflect the storage size of all versions of the objects in the buckets.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides aggregated statistical data for sensitive data discovery metrics that apply to S3 buckets. Each field contains aggregated data for all the buckets that have a sensitivity score (sensitivityScore) of a specified value or within a specified range (BucketStatisticsBySensitivity). If automated sensitive data discovery is currently disabled for your account, the value for each field is 0.',
  ),
)

export type SensitivityAggregations = v.InferOutput<typeof SensitivityAggregationsSchema>

export const BucketStatisticsBySensitivitySchema = v.pipe(
  v.partial(
    v.object({
      classificationError: v.intersect([
        SensitivityAggregationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The aggregated statistical data for all buckets that have a sensitivity score of -1.',
          ),
        ),
      ]),
      notClassified: v.intersect([
        SensitivityAggregationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The aggregated statistical data for all buckets that have a sensitivity score of 50.',
          ),
        ),
      ]),
      notSensitive: v.intersect([
        SensitivityAggregationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The aggregated statistical data for all buckets that have a sensitivity score of 1-49.',
          ),
        ),
      ]),
      sensitive: v.intersect([
        SensitivityAggregationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The aggregated statistical data for all buckets that have a sensitivity score of 51-100.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides aggregated statistical data for sensitive data discovery metrics that apply to S3 buckets, grouped by bucket sensitivity score (sensitivityScore). If automated sensitive data discovery is currently disabled for your account, the value for each metric is 0.',
  ),
)

export type BucketStatisticsBySensitivity = v.InferOutput<
  typeof BucketStatisticsBySensitivitySchema
>

export const GetBucketStatisticsResponseSchema = v.partial(
  v.object({
    bucketCount: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The total number of buckets.')),
    ]),
    bucketCountByEffectivePermission: v.intersect([
      BucketCountByEffectivePermissionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
        ),
      ),
    ]),
    bucketCountByEncryptionType: v.intersect([
      BucketCountByEncryptionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The total number of buckets whose settings do or don't specify default server-side encryption behavior for objects that are added to the buckets.",
        ),
      ),
    ]),
    bucketCountByObjectEncryptionRequirement: v.intersect([
      BucketCountPolicyAllowsUnencryptedObjectUploadsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The total number of buckets whose bucket policies do or don't require server-side encryption of objects when objects are added to the buckets.",
        ),
      ),
    ]),
    bucketCountBySharedAccessType: v.intersect([
      BucketCountBySharedAccessTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The total number of buckets that are or aren't shared with other Amazon Web Services accounts, Amazon CloudFront origin access identities (OAIs), or CloudFront origin access controls (OACs).",
        ),
      ),
    ]),
    bucketStatisticsBySensitivity: v.intersect([
      BucketStatisticsBySensitivitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The aggregated sensitive data discovery statistics for the buckets. If automated sensitive data discovery is currently disabled for your account, the value for each statistic is 0.',
        ),
      ),
    ]),
    classifiableObjectCount: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
        ),
      ),
    ]),
    classifiableSizeInBytes: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The total storage size, in bytes, of all the objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of all applicable objects in the buckets.</p>",
        ),
      ),
    ]),
    lastUpdated: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently retrieved bucket or object metadata from Amazon S3 for the buckets.',
        ),
      ),
    ]),
    objectCount: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The total number of objects in the buckets.')),
    ]),
    sizeInBytes: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The total storage size, in bytes, of the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each object in the buckets. This value doesn't reflect the storage size of all versions of the objects in the buckets.</p>",
        ),
      ),
    ]),
    sizeInBytesCompressed: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of the applicable objects in the buckets.</p>",
        ),
      ),
    ]),
    unclassifiableObjectCount: v.intersect([
      ObjectLevelStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The total number of objects that Amazon Macie can't analyze in the buckets. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
        ),
      ),
    ]),
    unclassifiableObjectSizeInBytes: v.intersect([
      ObjectLevelStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the buckets. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
        ),
      ),
    ]),
  }),
)

export type GetBucketStatisticsResponse = v.InferOutput<typeof GetBucketStatisticsResponseSchema>

export const S3DestinationSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the bucket.')),
    ]),
    keyPrefix: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path prefix to use in the path to the location in the bucket. This prefix specifies where to store classification results in the bucket.',
          ),
        ),
      ]),
    ),
    kmsKeyArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of the customer managed KMS key to use for encryption of the results. This must be the ARN of an existing, symmetric encryption KMS key that's in the same Amazon Web Services Region as the bucket.",
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies an S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
  ),
)

export type S3Destination = v.InferOutput<typeof S3DestinationSchema>

export const ClassificationExportConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      s3Destination: v.intersect([
        S3DestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
  ),
)

export type ClassificationExportConfiguration = v.InferOutput<
  typeof ClassificationExportConfigurationSchema
>

export const GetClassificationExportConfigurationResponseSchema = v.partial(
  v.object({
    configuration: v.intersect([
      ClassificationExportConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location where data classification results are stored, and the encryption settings that are used when storing results in that location.',
        ),
      ),
    ]),
  }),
)

export type GetClassificationExportConfigurationResponse = v.InferOutput<
  typeof GetClassificationExportConfigurationResponseSchema
>

export const ClassificationScopeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_\\-]*$/)),
  v.description('The name of the classification scope.'),
)

export type ClassificationScopeName = v.InferOutput<typeof ClassificationScopeNameSchema>

export const S3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9.\-_]{3,255}$/)),
  v.description('The name of an S3 bucket.'),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const ListOfS3BucketNameSchema = v.array(S3BucketNameSchema)

export type ListOfS3BucketName = v.InferOutput<typeof ListOfS3BucketNameSchema>

export const S3ClassificationScopeExclusionSchema = v.pipe(
  v.object({
    bucketNames: v.intersect([
      ListOfS3BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of strings, one for each S3 bucket that is excluded. Each string is the full name of an excluded bucket.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the names of the S3 buckets that are excluded from automated sensitive data discovery.',
  ),
)

export type S3ClassificationScopeExclusion = v.InferOutput<
  typeof S3ClassificationScopeExclusionSchema
>

export const S3ClassificationScopeSchema = v.pipe(
  v.object({
    excludes: v.intersect([
      S3ClassificationScopeExclusionSchema,
      v.pipe(v.any(), v.description('The S3 buckets that are excluded.')),
    ]),
  }),
  v.description(
    'Specifies the S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
  ),
)

export type S3ClassificationScope = v.InferOutput<typeof S3ClassificationScopeSchema>

export const GetClassificationScopeResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ClassificationScopeIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the classification scope.')),
    ]),
    name: v.intersect([
      ClassificationScopeNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the classification scope: automated-sensitive-data-discovery.'),
      ),
    ]),
    s3: v.intersect([
      S3ClassificationScopeSchema,
      v.pipe(
        v.any(),
        v.description('The S3 buckets that are excluded from automated sensitive data discovery.'),
      ),
    ]),
  }),
)

export type GetClassificationScopeResponse = v.InferOutput<
  typeof GetClassificationScopeResponseSchema
>

export const SeverityLevelListSchema = v.pipe(
  v.array(SeverityLevelSchema),
  v.description(
    "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
  ),
)

export type SeverityLevelList = v.InferOutput<typeof SeverityLevelListSchema>

export const GetCustomDataIdentifierResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the custom data identifier.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
        ),
      ),
    ]),
    deleted: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether the custom data identifier was deleted. If you delete a custom data identifier, Amazon Macie doesn't delete it permanently. Instead, it soft deletes the identifier.",
        ),
      ),
    ]),
    description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The custom description of the custom data identifier.')),
    ]),
    id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the custom data identifier.')),
    ]),
    ignoreWords: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. Ignore words are case sensitive.',
        ),
      ),
    ]),
    keywords: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. Keywords aren't case sensitive.",
        ),
      ),
    ]),
    maximumMatchDistance: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. Otherwise, Macie excludes the result.',
        ),
      ),
    ]),
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The custom name of the custom data identifier.')),
    ]),
    regex: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The regular expression (<i>regex</i>) that defines the pattern to match.'),
      ),
    ]),
    severityLevels: v.intersect([
      SeverityLevelListSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the severity that's assigned to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. By default, Amazon Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie assigns the MEDIUM severity to those findings.",
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map of key-value pairs that identifies the tags (keys and values) that are associated with the custom data identifier.',
        ),
      ),
    ]),
  }),
)

export type GetCustomDataIdentifierResponse = v.InferOutput<
  typeof GetCustomDataIdentifierResponseSchema
>

export const GroupCountSchema = v.pipe(
  v.partial(
    v.object({
      count: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The total number of findings in the group of query results.'),
        ),
      ]),
      groupKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the property that defines the group in the query results, as specified by the groupBy property in the query request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides a group of results for a query that retrieved aggregated statistical data about findings.',
  ),
)

export type GroupCount = v.InferOutput<typeof GroupCountSchema>

export const ListOfGroupCountSchema = v.array(GroupCountSchema)

export type ListOfGroupCount = v.InferOutput<typeof ListOfGroupCountSchema>

export const GetFindingStatisticsResponseSchema = v.partial(
  v.object({
    countsByGroup: v.intersect([
      ListOfGroupCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each group of findings that matches the filter criteria specified in the request.',
        ),
      ),
    ]),
  }),
)

export type GetFindingStatisticsResponse = v.InferOutput<typeof GetFindingStatisticsResponseSchema>

export const FindingStatisticsSortAttributeNameSchema = v.pipe(
  v.picklist(['groupKey', 'count']),
  v.description('The grouping to sort the results by. Valid values are:'),
)

export type FindingStatisticsSortAttributeName = v.InferOutput<
  typeof FindingStatisticsSortAttributeNameSchema
>

export const FindingCategorySchema = v.pipe(
  v.picklist(['CLASSIFICATION', 'POLICY']),
  v.description('The category of the finding. Possible values are:'),
)

export type FindingCategory = v.InferOutput<typeof FindingCategorySchema>

export const OriginTypeSchema = v.pipe(
  v.picklist(['SENSITIVE_DATA_DISCOVERY_JOB', 'AUTOMATED_SENSITIVE_DATA_DISCOVERY']),
  v.description(
    'Specifies how Amazon Macie found the sensitive data that produced a finding. Possible values are:',
  ),
)

export type OriginType = v.InferOutput<typeof OriginTypeSchema>

export const CellSchema = v.pipe(
  v.partial(
    v.object({
      cellReference: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the cell, as an absolute cell reference, that contains the sensitive data, for example Sheet2!C5 for cell C5 on Sheet2 in a Microsoft Excel workbook. This value is null for CSV and TSV files.',
          ),
        ),
      ]),
      column: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The column number of the column that contains the sensitive data. For a Microsoft Excel workbook, this value correlates to the alphabetical character(s) for a column identifier, for example: 1 for column A, 2 for column B, and so on.',
          ),
        ),
      ]),
      columnName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the column that contains the sensitive data, if available.'),
        ),
      ]),
      row: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The row number of the row that contains the sensitive data.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the location of an occurrence of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file.',
  ),
)

export type Cell = v.InferOutput<typeof CellSchema>

export const CellsSchema = v.pipe(
  v.array(CellSchema),
  v.description(
    'Specifies the location of occurrences of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file.',
  ),
)

export type Cells = v.InferOutput<typeof CellsSchema>

export const RangeSchema = v.pipe(
  v.partial(
    v.object({
      end: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of lines from the beginning of the file to the end of the sensitive data.</p> ',
          ),
        ),
      ]),
      start: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of lines from the beginning of the file to the beginning of the sensitive data.</p> ',
          ),
        ),
      ]),
      startColumn: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of characters, with spaces and starting from 1, from the beginning of the first line that contains the sensitive data (start) to the beginning of the sensitive data.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the location of an occurrence of sensitive data in an email message or a non-binary text file such as an HTML, TXT, or XML file.',
  ),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const RangesSchema = v.pipe(
  v.array(RangeSchema),
  v.description(
    'Specifies the locations of occurrences of sensitive data in a non-binary text file.',
  ),
)

export type Ranges = v.InferOutput<typeof RangesSchema>

export const PageSchema = v.pipe(
  v.partial(
    v.object({
      lineRange: v.intersect([
        RangeSchema,
        v.pipe(v.any(), v.description(' <p>Reserved for future use.</p>')),
      ]),
      offsetRange: v.intersect([
        RangeSchema,
        v.pipe(v.any(), v.description(' <p>Reserved for future use.</p>')),
      ]),
      pageNumber: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The page number of the page that contains the sensitive data.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the location of an occurrence of sensitive data in an Adobe Portable Document Format file.',
  ),
)

export type Page = v.InferOutput<typeof PageSchema>

export const PagesSchema = v.pipe(
  v.array(PageSchema),
  v.description(
    'Specifies the location of occurrences of sensitive data in an Adobe Portable Document Format file.',
  ),
)

export type Pages = v.InferOutput<typeof PagesSchema>

export const RecordSchema = v.pipe(
  v.partial(
    v.object({
      jsonPath: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path, as a JSONPath expression, to the sensitive data. For an Avro object container or Parquet file, this is the path to the field in the record (recordIndex) that contains the data. For a JSON or JSON Lines file, this is the path to the field or array that contains the data. If the data is a value in an array, the path also indicates which value contains the data.</p> <p>If Amazon Macie detects sensitive data in the name of any element in the path, Macie omits this field. If the name of an element exceeds 20 characters, Macie truncates the name by removing characters from the beginning of the name. If the resulting full path exceeds 250 characters, Macie also truncates the path, starting with the first element in the path, until the path contains 250 or fewer characters.</p>',
          ),
        ),
      ]),
      recordIndex: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'For an Avro object container or Parquet file, the record index, starting from 0, for the record that contains the sensitive data. For a JSON Lines file, the line index, starting from 0, for the line that contains the sensitive data. This value is always 0 for JSON files.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the location of an occurrence of sensitive data in an Apache Avro object container, Apache Parquet file, JSON file, or JSON Lines file.',
  ),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const RecordsSchema = v.pipe(
  v.array(RecordSchema),
  v.description(
    'Specifies the locations of occurrences of sensitive data in an Apache Avro object container or a structured data file.',
  ),
)

export type Records = v.InferOutput<typeof RecordsSchema>

export const OccurrencesSchema = v.pipe(
  v.partial(
    v.object({
      cells: v.intersect([
        CellsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of objects, one for each occurrence of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file. This value is null for all other types of files.</p> <p>Each Cell object specifies a cell or field that contains the sensitive data.</p>',
          ),
        ),
      ]),
      lineRanges: v.intersect([
        RangesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of objects, one for each occurrence of sensitive data in an email message or a non-binary text file such as an HTML, TXT, or XML file. Each Range object specifies a line or inclusive range of lines that contains the sensitive data, and the position of the data on the specified line or lines.</p> <p>This value is often null for file types that are supported by Cell, Page, or Record objects. Exceptions are the location of sensitive data in: unstructured sections of an otherwise structured file, such as a comment in a file; a malformed file that Amazon Macie analyzes as plain text; and, a CSV or TSV file that has any column names that contain sensitive data.</p>',
          ),
        ),
      ]),
      offsetRanges: v.intersect([
        RangesSchema,
        v.pipe(v.any(), v.description(' <p>Reserved for future use.</p>')),
      ]),
      pages: v.intersect([
        PagesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of objects, one for each occurrence of sensitive data in an Adobe Portable Document Format file. This value is null for all other types of files.</p> <p>Each Page object specifies a page that contains the sensitive data.</p>',
          ),
        ),
      ]),
      records: v.intersect([
        RecordsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of objects, one for each occurrence of sensitive data in an Apache Avro object container, Apache Parquet file, JSON file, or JSON Lines file. This value is null for all other types of files.</p> <p>For an Avro object container or Parquet file, each Record object specifies a record index and the path to a field in a record that contains the sensitive data. For a JSON or JSON Lines file, each Record object specifies the path to a field or array that contains the sensitive data. For a JSON Lines file, it also specifies the index of the line that contains the data.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the location of 1-15 occurrences of sensitive data that was detected by a managed data identifier or a custom data identifier and produced a sensitive data finding.',
  ),
)

export type Occurrences = v.InferOutput<typeof OccurrencesSchema>

export const CustomDetectionSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the custom data identifier.')),
      ]),
      count: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of occurrences of the sensitive data that the custom data identifier detected.',
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the custom data identifier.')),
      ]),
      occurrences: v.intersect([
        OccurrencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of 1-15 occurrences of the sensitive data that the custom data identifier detected. A finding includes location data for a maximum of 15 occurrences of sensitive data.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about a custom data identifier that produced a sensitive data finding, and the sensitive data that it detected for the finding.',
  ),
)

export type CustomDetection = v.InferOutput<typeof CustomDetectionSchema>

export const CustomDetectionsSchema = v.pipe(
  v.array(CustomDetectionSchema),
  v.description(
    'Provides information about custom data identifiers that produced a sensitive data finding, and the number of occurrences of the data that each identifier detected.',
  ),
)

export type CustomDetections = v.InferOutput<typeof CustomDetectionsSchema>

export const CustomDataIdentifiersSchema = v.pipe(
  v.partial(
    v.object({
      detections: v.intersect([
        CustomDetectionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The custom data identifiers that detected the data, and the number of occurrences of the data that each identifier detected.',
          ),
        ),
      ]),
      totalCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of occurrences of the data that was detected by the custom data identifiers and produced the finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about custom data identifiers that produced a sensitive data finding, and the number of occurrences of the data that they detected for the finding.',
  ),
)

export type CustomDataIdentifiers = v.InferOutput<typeof CustomDataIdentifiersSchema>

export const SensitiveDataItemCategorySchema = v.pipe(
  v.picklist(['FINANCIAL_INFORMATION', 'PERSONAL_INFORMATION', 'CREDENTIALS', 'CUSTOM_IDENTIFIER']),
  v.description(
    'For a finding, the category of sensitive data that was detected and produced the finding. For a managed data identifier, the category of sensitive data that the managed data identifier detects. Possible values are:',
  ),
)

export type SensitiveDataItemCategory = v.InferOutput<typeof SensitiveDataItemCategorySchema>

export const DefaultDetectionSchema = v.pipe(
  v.partial(
    v.object({
      count: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of occurrences of the type of sensitive data that was detected.',
          ),
        ),
      ]),
      occurrences: v.intersect([
        OccurrencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of 1-15 occurrences of the sensitive data that was detected. A finding includes location data for a maximum of 15 occurrences of sensitive data.',
          ),
        ),
      ]),
      type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of sensitive data that was detected. For example, AWS_CREDENTIALS, PHONE_NUMBER, or ADDRESS.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about a type of sensitive data that was detected by a managed data identifier and produced a sensitive data finding.',
  ),
)

export type DefaultDetection = v.InferOutput<typeof DefaultDetectionSchema>

export const DefaultDetectionsSchema = v.pipe(
  v.array(DefaultDetectionSchema),
  v.description(
    'Provides information about sensitive data that was detected by managed data identifiers and produced a sensitive data finding, and the number of occurrences of each type of sensitive data that was detected.',
  ),
)

export type DefaultDetections = v.InferOutput<typeof DefaultDetectionsSchema>

export const SensitiveDataItemSchema = v.pipe(
  v.partial(
    v.object({
      category: v.intersect([
        SensitiveDataItemCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            'The category of sensitive data that was detected. For example: CREDENTIALS, for credentials data such as private keys or Amazon Web Services secret access keys; FINANCIAL_INFORMATION, for financial data such as credit card numbers; or, PERSONAL_INFORMATION, for personal health information, such as health insurance identification numbers, or personally identifiable information, such as passport numbers.',
          ),
        ),
      ]),
      detections: v.intersect([
        DefaultDetectionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects, one for each type of sensitive data that was detected. Each object reports the number of occurrences of a specific type of sensitive data that was detected, and the location of up to 15 of those occurrences.',
          ),
        ),
      ]),
      totalCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The total number of occurrences of the sensitive data that was detected.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the category, types, and occurrences of sensitive data that produced a sensitive data finding.',
  ),
)

export type SensitiveDataItem = v.InferOutput<typeof SensitiveDataItemSchema>

export const SensitiveDataSchema = v.pipe(
  v.array(SensitiveDataItemSchema),
  v.description(
    'Provides information about the category and number of occurrences of sensitive data that produced a finding.',
  ),
)

export type SensitiveData = v.InferOutput<typeof SensitiveDataSchema>

export const ClassificationResultStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            " <p>The status of the finding. Possible values are:</p> <ul><li><p>COMPLETE - Amazon Macie successfully completed its analysis of the S3 object that the finding applies to.</p></li> <li><p>PARTIAL - Macie analyzed only a subset of the data in the S3 object that the finding applies to. For example, the object is an archive file that contains files in an unsupported format.</p></li> <li><p>SKIPPED - Macie wasn't able to analyze the S3 object that the finding applies to. For example, the object is a file that uses an unsupported format.</p></li></ul>",
          ),
        ),
      ]),
      reason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A brief description of the status of the finding. This value is null if the status (code) of the finding is COMPLETE.</p> <p>Amazon Macie uses this value to notify you of any errors, warnings, or considerations that might impact your analysis of the finding and the affected S3 object. Possible values are:</p> <ul><li><p>ARCHIVE_CONTAINS_UNPROCESSED_FILES - The object is an archive file and Macie extracted and analyzed only some or none of the files in the archive. To determine which files Macie analyzed, if any, refer to the corresponding sensitive data discovery result for the finding (ClassificationDetails.detailedResultsLocation).</p></li> <li><p>ARCHIVE_EXCEEDS_SIZE_LIMIT - The object is an archive file whose total storage size exceeds the size quota for this type of archive.</p></li> <li><p>ARCHIVE_NESTING_LEVEL_OVER_LIMIT - The object is an archive file whose nested depth exceeds the quota for the maximum number of nested levels that Macie analyzes for this type of archive.</p></li> <li><p>ARCHIVE_TOTAL_BYTES_EXTRACTED_OVER_LIMIT - The object is an archive file that exceeds the quota for the maximum amount of data that Macie extracts and analyzes for this type of archive.</p></li> <li><p>ARCHIVE_TOTAL_DOCUMENTS_PROCESSED_OVER_LIMIT - The object is an archive file that contains more than the maximum number of files that Macie extracts and analyzes for this type of archive.</p></li> <li><p>FILE_EXCEEDS_SIZE_LIMIT - The storage size of the object exceeds the size quota for this type of file.</p></li> <li><p>INVALID_ENCRYPTION - The object is encrypted using server-side encryption but Macie isn't allowed to use the key. Macie can't decrypt and analyze the object.</p></li> <li><p>INVALID_KMS_KEY - The object is encrypted with an KMS key that was disabled or is being deleted. Macie can't decrypt and analyze the object.</p></li> <li><p>INVALID_OBJECT_STATE - The object doesn't use a supported Amazon S3 storage class.</p></li> <li><p>JSON_NESTING_LEVEL_OVER_LIMIT - The object contains JSON data and the nested depth of the data exceeds the quota for the number of nested levels that Macie analyzes for this type of file.</p></li> <li><p>MALFORMED_FILE - The object is a malformed or corrupted file. An error occurred when Macie attempted to detect the file's type or extract data from the file.</p></li> <li><p>MALFORMED_OR_FILE_SIZE_EXCEEDS_LIMIT - The object is a Microsoft Office file that is malformed or exceeds the size quota for this type of file. If the file is malformed, an error occurred when Macie attempted to extract data from the file.</p></li> <li><p>NO_SUCH_BUCKET_AVAILABLE - The object was in a bucket that was deleted shortly before or when Macie attempted to analyze the object.</p></li> <li><p>OBJECT_VERSION_MISMATCH - The object was changed while Macie was analyzing it.</p></li> <li><p>OOXML_UNCOMPRESSED_RATIO_EXCEEDS_LIMIT - The object is an Office Open XML file whose compression ratio exceeds the compression quota for this type of file.</p></li> <li><p>OOXML_UNCOMPRESSED_SIZE_EXCEEDS_LIMIT - The object is an Office Open XML file that exceeds the size quota for this type of file.</p></li> <li><p>PERMISSION_DENIED - Macie isn't allowed to access the object. The object's permissions settings prevent Macie from analyzing the object.</p></li> <li><p>SOURCE_OBJECT_NO_LONGER_AVAILABLE - The object was deleted shortly before or when Macie attempted to analyze it.</p></li> <li><p>TIME_CUT_OFF_REACHED - Macie started analyzing the object but additional analysis would exceed the time quota for analyzing an object.</p></li> <li><p>UNABLE_TO_PARSE_FILE - The object is a file that contains structured data and an error occurred when Macie attempted to parse the data.</p></li> <li><p>UNSUPPORTED_FILE_TYPE_EXCEPTION - The object is a file that uses an unsupported file or storage format.</p></li></ul> <p>For information about quotas, supported storage classes, and supported file and storage formats, see <a href=\"https://docs.aws.amazon.com/macie/latest/user/macie-quotas.html\">Quotas</a> and <a href=\"https://docs.aws.amazon.com/macie/latest/user/discovery-supported-storage.html\">Supported storage classes and formats</a> in the <i>Amazon Macie User Guide</i>.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about the status of a sensitive data finding.'),
)

export type ClassificationResultStatus = v.InferOutput<typeof ClassificationResultStatusSchema>

export const ClassificationResultSchema = v.pipe(
  v.partial(
    v.object({
      additionalOccurrences: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether Amazon Macie detected additional occurrences of sensitive data in the S3 object. A finding includes location data for a maximum of 15 occurrences of sensitive data.</p> <p>This value can help you determine whether to investigate additional occurrences of sensitive data in an object. You can do this by referring to the corresponding sensitive data discovery result for the finding (ClassificationDetails.detailedResultsLocation).</p>',
          ),
        ),
      ]),
      customDataIdentifiers: v.intersect([
        CustomDataIdentifiersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The custom data identifiers that detected the sensitive data and the number of occurrences of the data that they detected.',
          ),
        ),
      ]),
      mimeType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of content, as a MIME type, that the finding applies to. For example, application/gzip, for a GNU Gzip compressed archive file, or application/pdf, for an Adobe Portable Document Format file.',
          ),
        ),
      ]),
      sensitiveData: v.intersect([
        SensitiveDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The category, types, and number of occurrences of the sensitive data that produced the finding.',
          ),
        ),
      ]),
      sizeClassified: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The total size, in bytes, of the data that the finding applies to.'),
        ),
      ]),
      status: v.intersect([
        ClassificationResultStatusSchema,
        v.pipe(v.any(), v.description('The status of the finding.')),
      ]),
    }),
  ),
  v.description(
    'Provides the details of a sensitive data finding, including the types, number of occurrences, and locations of the sensitive data that was detected.',
  ),
)

export type ClassificationResult = v.InferOutput<typeof ClassificationResultSchema>

export const ClassificationDetailsSchema = v.pipe(
  v.partial(
    v.object({
      detailedResultsLocation: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the folder or file in Amazon S3 that contains the corresponding sensitive data discovery result for the finding. If a finding applies to a large archive or compressed file, this value is the path to a folder. Otherwise, this value is the path to a file.',
          ),
        ),
      ]),
      jobArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the classification job that produced the finding. This value is null if the origin of the finding (originType) is AUTOMATED_SENSITIVE_DATA_DISCOVERY.',
          ),
        ),
      ]),
      jobId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the classification job that produced the finding. This value is null if the origin of the finding (originType) is AUTOMATED_SENSITIVE_DATA_DISCOVERY.',
          ),
        ),
      ]),
      originType: v.intersect([
        OriginTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how Amazon Macie found the sensitive data that produced the finding. Possible values are: SENSITIVE_DATA_DISCOVERY_JOB, for a classification job; and, AUTOMATED_SENSITIVE_DATA_DISCOVERY, for automated sensitive data discovery.',
          ),
        ),
      ]),
      result: v.intersect([
        ClassificationResultSchema,
        v.pipe(v.any(), v.description('The status and other details of the finding.')),
      ]),
    }),
  ),
  v.description(
    'Provides information about a sensitive data finding and the details of the finding.',
  ),
)

export type ClassificationDetails = v.InferOutput<typeof ClassificationDetailsSchema>

export const FindingActionTypeSchema = v.pipe(
  v.literal('AWS_API_CALL'),
  v.description(
    'The type of action that occurred for the resource and produced the policy finding:',
  ),
)

export type FindingActionType = v.InferOutput<typeof FindingActionTypeSchema>

export const ApiCallDetailsSchema = v.pipe(
  v.partial(
    v.object({
      api: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the operation that was invoked most recently and produced the finding.',
          ),
        ),
      ]),
      apiServiceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the Amazon Web Service that provides the operation, for example: s3.amazonaws.com.',
          ),
        ),
      ]),
      firstSeen: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The first date and time, in UTC and extended ISO 8601 format, when any operation was invoked and produced the finding.',
          ),
        ),
      ]),
      lastSeen: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The most recent date and time, in UTC and extended ISO 8601 format, when the specified operation (api) was invoked and produced the finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about an API operation that an entity invoked for an affected resource.',
  ),
)

export type ApiCallDetails = v.InferOutput<typeof ApiCallDetailsSchema>

export const FindingActionSchema = v.pipe(
  v.partial(
    v.object({
      actionType: v.intersect([
        FindingActionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of action that occurred for the affected resource. This value is typically AWS_API_CALL, which indicates that an entity invoked an API operation for the resource.',
          ),
        ),
      ]),
      apiCallDetails: v.intersect([
        ApiCallDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The invocation details of the API operation that an entity invoked for the affected resource, if the value for the actionType property is AWS_API_CALL.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about an action that occurred for a resource and produced a policy finding.',
  ),
)

export type FindingAction = v.InferOutput<typeof FindingActionSchema>

export const DomainDetailsSchema = v.pipe(
  v.partial(
    v.object({
      domainName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the domain.')),
      ]),
    }),
  ),
  v.description(
    'Provides information about the domain name of the device that an entity used to perform an action on an affected resource.',
  ),
)

export type DomainDetails = v.InferOutput<typeof DomainDetailsSchema>

export const IpCitySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the city.'))]),
    }),
  ),
  v.description('Provides information about the city that an IP address originated from.'),
)

export type IpCity = v.InferOutput<typeof IpCitySchema>

export const IpCountrySchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The two-character code, in ISO 3166-1 alpha-2 format, for the country that the IP address originated from. For example, US for the United States.',
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the country that the IP address originated from.'),
        ),
      ]),
    }),
  ),
  v.description('Provides information about the country that an IP address originated from.'),
)

export type IpCountry = v.InferOutput<typeof IpCountrySchema>

export const IpGeoLocationSchema = v.pipe(
  v.partial(
    v.object({
      lat: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The latitude coordinate of the location, rounded to four decimal places.'),
        ),
      ]),
      lon: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The longitude coordinate of the location, rounded to four decimal places.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides geographic coordinates that indicate where a specified IP address originated from.',
  ),
)

export type IpGeoLocation = v.InferOutput<typeof IpGeoLocationSchema>

export const IpOwnerSchema = v.pipe(
  v.partial(
    v.object({
      asn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The autonomous system number (ASN) for the autonomous system that included the IP address.',
          ),
        ),
      ]),
      asnOrg: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The organization identifier that's associated with the autonomous system number (ASN) for the autonomous system that included the IP address.",
          ),
        ),
      ]),
      isp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the internet service provider (ISP) that owned the IP address.',
          ),
        ),
      ]),
      org: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the organization that owned the IP address.')),
      ]),
    }),
  ),
  v.description('Provides information about the registered owner of an IP address.'),
)

export type IpOwner = v.InferOutput<typeof IpOwnerSchema>

export const IpAddressDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ipAddressV4: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Internet Protocol version 4 (IPv4) address of the device.'),
        ),
      ]),
      ipCity: v.intersect([
        IpCitySchema,
        v.pipe(v.any(), v.description('The city that the IP address originated from.')),
      ]),
      ipCountry: v.intersect([
        IpCountrySchema,
        v.pipe(v.any(), v.description('The country that the IP address originated from.')),
      ]),
      ipGeoLocation: v.intersect([
        IpGeoLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The geographic coordinates of the location that the IP address originated from.',
          ),
        ),
      ]),
      ipOwner: v.intersect([
        IpOwnerSchema,
        v.pipe(v.any(), v.description('The registered owner of the IP address.')),
      ]),
    }),
  ),
  v.description(
    'Provides information about the IP address of the device that an entity used to perform an action on an affected resource.',
  ),
)

export type IpAddressDetails = v.InferOutput<typeof IpAddressDetailsSchema>

export const SessionContextAttributesSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and ISO 8601 format, when the credentials were issued.',
          ),
        ),
      ]),
      mfaAuthenticated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the credentials were authenticated with a multi-factor authentication (MFA) device.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the context in which temporary security credentials were issued to an entity.',
  ),
)

export type SessionContextAttributes = v.InferOutput<typeof SessionContextAttributesSchema>

export const SessionIssuerSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
          ),
        ),
      ]),
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the source account, Identity and Access Management (IAM) user, or role that was used to get the credentials.',
          ),
        ),
      ]),
      principalId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the entity that was used to get the credentials.',
          ),
        ),
      ]),
      type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source of the temporary security credentials, such as Root, IAMUser, or Role.',
          ),
        ),
      ]),
      userName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name or alias of the user or role that issued the session. This value is null if the credentials were obtained from a root account that doesn't have an alias.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the source and type of temporary security credentials that were issued to an entity.',
  ),
)

export type SessionIssuer = v.InferOutput<typeof SessionIssuerSchema>

export const SessionContextSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        SessionContextAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the credentials were issued, and whether the credentials were authenticated with a multi-factor authentication (MFA) device.',
          ),
        ),
      ]),
      sessionIssuer: v.intersect([
        SessionIssuerSchema,
        v.pipe(
          v.any(),
          v.description('The source and type of credentials that were issued to the entity.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about a session that was created for an entity that performed an action by using temporary security credentials.',
  ),
)

export type SessionContext = v.InferOutput<typeof SessionContextSchema>

export const AssumedRoleSchema = v.pipe(
  v.partial(
    v.object({
      accessKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services access key ID that identifies the credentials.'),
        ),
      ]),
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
          ),
        ),
      ]),
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the entity that was used to get the credentials.',
          ),
        ),
      ]),
      principalId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the entity that was used to get the credentials.',
          ),
        ),
      ]),
      sessionContext: v.intersect([
        SessionContextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of the session that was created for the credentials, including the entity that issued the session.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about an identity that performed an action on an affected resource by using temporary security credentials. The credentials were obtained using the AssumeRole operation of the Security Token Service (STS) API.',
  ),
)

export type AssumedRole = v.InferOutput<typeof AssumedRoleSchema>

export const AwsAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the Amazon Web Services account.'),
        ),
      ]),
      principalId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the entity that performed the action.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about an Amazon Web Services account and entity that performed an action on an affected resource. The action was performed using the credentials for an Amazon Web Services account other than your own account.',
  ),
)

export type AwsAccount = v.InferOutput<typeof AwsAccountSchema>

export const AwsServiceSchema = v.pipe(
  v.partial(
    v.object({
      invokedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon Web Service that performed the action.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about an Amazon Web Service that performed an action on an affected resource.',
  ),
)

export type AwsService = v.InferOutput<typeof AwsServiceSchema>

export const FederatedUserSchema = v.pipe(
  v.partial(
    v.object({
      accessKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services access key ID that identifies the credentials.'),
        ),
      ]),
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
          ),
        ),
      ]),
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the entity that was used to get the credentials.',
          ),
        ),
      ]),
      principalId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the entity that was used to get the credentials.',
          ),
        ),
      ]),
      sessionContext: v.intersect([
        SessionContextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of the session that was created for the credentials, including the entity that issued the session.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about an identity that performed an action on an affected resource by using temporary security credentials. The credentials were obtained using the GetFederationToken operation of the Security Token Service (STS) API.',
  ),
)

export type FederatedUser = v.InferOutput<typeof FederatedUserSchema>

export const IamUserSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier for the Amazon Web Services account that's associated with the IAM user who performed the action.",
          ),
        ),
      ]),
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the principal that performed the action. The last section of the ARN contains the name of the user who performed the action.',
          ),
        ),
      ]),
      principalId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the IAM user who performed the action.'),
        ),
      ]),
      userName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The username of the IAM user who performed the action.')),
      ]),
    }),
  ),
  v.description(
    'Provides information about an Identity and Access Management (IAM) user who performed an action on an affected resource.',
  ),
)

export type IamUser = v.InferOutput<typeof IamUserSchema>

export const UserIdentityRootSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the Amazon Web Services account.'),
        ),
      ]),
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the principal that performed the action. The last section of the ARN contains the name of the user or role that performed the action.',
          ),
        ),
      ]),
      principalId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the entity that performed the action.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about an Amazon Web Services account and entity that performed an action on an affected resource. The action was performed using the credentials for your Amazon Web Services account.',
  ),
)

export type UserIdentityRoot = v.InferOutput<typeof UserIdentityRootSchema>

export const UserIdentityTypeSchema = v.pipe(
  v.picklist(['AssumedRole', 'IAMUser', 'FederatedUser', 'Root', 'AWSAccount', 'AWSService']),
  v.description(
    'The type of entity that performed the action on the affected resource. Possible values are:',
  ),
)

export type UserIdentityType = v.InferOutput<typeof UserIdentityTypeSchema>

export const UserIdentitySchema = v.pipe(
  v.partial(
    v.object({
      assumedRole: v.intersect([
        AssumedRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action was performed with temporary security credentials that were obtained using the AssumeRole operation of the Security Token Service (STS) API, the identifiers, session context, and other details about the identity.',
          ),
        ),
      ]),
      awsAccount: v.intersect([
        AwsAccountSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action was performed using the credentials for another Amazon Web Services account, the details of that account.',
          ),
        ),
      ]),
      awsService: v.intersect([
        AwsServiceSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action was performed by an Amazon Web Services account that belongs to an Amazon Web Service, the name of the service.',
          ),
        ),
      ]),
      federatedUser: v.intersect([
        FederatedUserSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action was performed with temporary security credentials that were obtained using the GetFederationToken operation of the Security Token Service (STS) API, the identifiers, session context, and other details about the identity.',
          ),
        ),
      ]),
      iamUser: v.intersect([
        IamUserSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action was performed using the credentials for an Identity and Access Management (IAM) user, the name and other details about the user.',
          ),
        ),
      ]),
      root: v.intersect([
        UserIdentityRootSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the action was performed using the credentials for your Amazon Web Services account, the details of your account.',
          ),
        ),
      ]),
      type: v.intersect([
        UserIdentityTypeSchema,
        v.pipe(v.any(), v.description('The type of entity that performed the action.')),
      ]),
    }),
  ),
  v.description(
    'Provides information about the type and other characteristics of an entity that performed an action on an affected resource.',
  ),
)

export type UserIdentity = v.InferOutput<typeof UserIdentitySchema>

export const FindingActorSchema = v.pipe(
  v.partial(
    v.object({
      domainDetails: v.intersect([
        DomainDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain name of the device that the entity used to perform the action on the affected resource.',
          ),
        ),
      ]),
      ipAddressDetails: v.intersect([
        IpAddressDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address of the device that the entity used to perform the action on the affected resource. This object also provides information such as the owner and geographic location for the IP address.',
          ),
        ),
      ]),
      userIdentity: v.intersect([
        UserIdentitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The type and other characteristics of the entity that performed the action on the affected resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about an entity that performed an action that produced a policy finding for a resource.',
  ),
)

export type FindingActor = v.InferOutput<typeof FindingActorSchema>

export const PolicyDetailsSchema = v.pipe(
  v.partial(
    v.object({
      action: v.intersect([
        FindingActionSchema,
        v.pipe(v.any(), v.description('The action that produced the finding.')),
      ]),
      actor: v.intersect([
        FindingActorSchema,
        v.pipe(
          v.any(),
          v.description('The entity that performed the action that produced the finding.'),
        ),
      ]),
    }),
  ),
  v.description('Provides the details of a policy finding.'),
)

export type PolicyDetails = v.InferOutput<typeof PolicyDetailsSchema>

export const EncryptionTypeSchema = v.pipe(
  v.picklist(['NONE', 'AES256', 'aws:kms', 'UNKNOWN']),
  v.description(
    'The server-side encryption algorithm that was used to encrypt an S3 object or is used by default to encrypt objects that are added to an S3 bucket. Possible values are:',
  ),
)

export type EncryptionType = v.InferOutput<typeof EncryptionTypeSchema>

export const ServerSideEncryptionSchema = v.pipe(
  v.partial(
    v.object({
      encryptionType: v.intersect([
        EncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The server-side encryption algorithm that's used when storing data in the bucket or object. If default encryption settings aren't configured for the bucket or the object isn't encrypted using server-side encryption, this value is NONE.",
          ),
        ),
      ]),
      kmsMasterKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) or unique identifier (key ID) for the KMS key that's used to encrypt data in the bucket or the object. This value is null if an KMS key isn't used to encrypt the data.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the default server-side encryption settings for an S3 bucket or the encryption settings for an S3 object.',
  ),
)

export type ServerSideEncryption = v.InferOutput<typeof ServerSideEncryptionSchema>

export const S3BucketOwnerSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The display name of the account that owns the bucket.')),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The canonical user ID for the account that owns the bucket.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the Amazon Web Services account that owns an S3 bucket.',
  ),
)

export type S3BucketOwner = v.InferOutput<typeof S3BucketOwnerSchema>

export const KeyValuePairListSchema = v.pipe(
  v.array(KeyValuePairSchema),
  v.description(
    'Provides information about the tags that are associated with an S3 bucket or object. Each tag consists of a required tag key and an associated tag value.',
  ),
)

export type KeyValuePairList = v.InferOutput<typeof KeyValuePairListSchema>

export const S3BucketSchema = v.pipe(
  v.partial(
    v.object({
      allowsUnencryptedObjectUploads: v.intersect([
        AllowsUnencryptedObjectUploadsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether the bucket policy for the bucket requires server-side encryption of objects when objects are added to the bucket. Possible values are:</p> <ul><li><p>FALSE - The bucket policy requires server-side encryption of new objects. PutObject requests must include a valid server-side encryption header.</p></li> <li><p>TRUE - The bucket doesn't have a bucket policy or it has a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, it doesn't require PutObject requests to include a valid server-side encryption header.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket policy requires server-side encryption of new objects.</p></li></ul> <p>Valid server-side encryption headers are: x-amz-server-side-encryption with a value of AES256 or aws:kms, and x-amz-server-side-encryption-customer-algorithm with a value of AES256.</p>",
          ),
        ),
      ]),
      arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the bucket.')),
      ]),
      createdAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time, in UTC and extended ISO 8601 format, when the bucket was created. This value can also indicate when changes such as edits to the bucket's policy were most recently made to the bucket, relative to when the finding was created or last updated.",
          ),
        ),
      ]),
      defaultServerSideEncryption: v.intersect([
        ServerSideEncryptionSchema,
        v.pipe(
          v.any(),
          v.description('The default server-side encryption settings for the bucket.'),
        ),
      ]),
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the bucket.'))]),
      owner: v.intersect([
        S3BucketOwnerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The display name and canonical user ID for the Amazon Web Services account that owns the bucket.',
          ),
        ),
      ]),
      publicAccess: v.intersect([
        BucketPublicAccessSchema,
        v.pipe(
          v.any(),
          v.description(
            'The permissions settings that determine whether the bucket is publicly accessible.',
          ),
        ),
      ]),
      tags: v.intersect([
        KeyValuePairListSchema,
        v.pipe(v.any(), v.description('The tags that are associated with the bucket.')),
      ]),
    }),
  ),
  v.description('Provides information about the S3 bucket that a finding applies to.'),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const StorageClassSchema = v.pipe(
  v.picklist([
    'STANDARD',
    'REDUCED_REDUNDANCY',
    'STANDARD_IA',
    'INTELLIGENT_TIERING',
    'DEEP_ARCHIVE',
    'ONEZONE_IA',
    'GLACIER',
    'GLACIER_IR',
    'OUTPOSTS',
  ]),
  v.description('The storage class of the S3 object. Possible values are:'),
)

export type StorageClass = v.InferOutput<typeof StorageClassSchema>

export const S3ObjectSchema = v.pipe(
  v.partial(
    v.object({
      bucketArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the bucket that contains the object.'),
        ),
      ]),
      eTag: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The entity tag (ETag) that identifies the affected version of the object. If the object was overwritten or changed after Amazon Macie produced the finding, this value might be different from the current ETag for the object.',
          ),
        ),
      ]),
      extension: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file name extension of the object. If the object doesn\'t have a file name extension, this value is "".',
          ),
        ),
      ]),
      key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The full key (name) that's assigned to the object.")),
      ]),
      lastModified: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when the object was last modified.',
          ),
        ),
      ]),
      path: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The path to the object, including the full key (name).')),
      ]),
      publicAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the object is publicly accessible due to the combination of permissions settings that apply to the object.',
          ),
        ),
      ]),
      serverSideEncryption: v.intersect([
        ServerSideEncryptionSchema,
        v.pipe(
          v.any(),
          v.description('The type of server-side encryption that was used to encrypt the object.'),
        ),
      ]),
      size: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total storage size, in bytes, of the object.')),
      ]),
      storageClass: v.intersect([
        StorageClassSchema,
        v.pipe(v.any(), v.description('The storage class of the object.')),
      ]),
      tags: v.intersect([
        KeyValuePairListSchema,
        v.pipe(v.any(), v.description('The tags that are associated with the object.')),
      ]),
      versionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier for the affected version of the object.')),
      ]),
    }),
  ),
  v.description('Provides information about the S3 object that a finding applies to.'),
)

export type S3Object = v.InferOutput<typeof S3ObjectSchema>

export const ResourcesAffectedSchema = v.pipe(
  v.partial(
    v.object({
      s3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('The details of the S3 bucket that the finding applies to.')),
      ]),
      s3Object: v.intersect([
        S3ObjectSchema,
        v.pipe(v.any(), v.description('The details of the S3 object that the finding applies to.')),
      ]),
    }),
  ),
  v.description('Provides information about the resources that a finding applies to.'),
)

export type ResourcesAffected = v.InferOutput<typeof ResourcesAffectedSchema>

export const SeverityDescriptionSchema = v.pipe(
  v.picklist(['Low', 'Medium', 'High']),
  v.description("The qualitative representation of the finding's severity. Possible values are:"),
)

export type SeverityDescription = v.InferOutput<typeof SeverityDescriptionSchema>

export const SeveritySchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        SeverityDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The qualitative representation of the finding's severity, ranging from Low (least severe) to High (most severe).",
          ),
        ),
      ]),
      score: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The numerical representation of the finding's severity, ranging from 1 (least severe) to 3 (most severe).",
          ),
        ),
      ]),
    }),
  ),
  v.description("Provides the numerical and qualitative representations of a finding's severity."),
)

export type Severity = v.InferOutput<typeof SeveritySchema>

export const FindingSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the Amazon Web Services account that the finding applies to. This is typically the account that owns the affected resource.',
          ),
        ),
      ]),
      archived: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the finding is archived (suppressed).')),
      ]),
      category: v.intersect([
        FindingCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            'The category of the finding. Possible values are: CLASSIFICATION, for a sensitive data finding; and, POLICY, for a policy finding.',
          ),
        ),
      ]),
      classificationDetails: v.intersect([
        ClassificationDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of a sensitive data finding. This value is null for a policy finding.',
          ),
        ),
      ]),
      count: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of occurrences of the finding. For sensitive data findings, this value is always 1. All sensitive data findings are considered unique.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie created the finding.',
          ),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the finding.')),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the finding. This is a random string that Amazon Macie generates and assigns to a finding when it creates the finding.',
          ),
        ),
      ]),
      partition: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services partition that Amazon Macie created the finding in.',
          ),
        ),
      ]),
      policyDetails: v.intersect([
        PolicyDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of a policy finding. This value is null for a sensitive data finding.',
          ),
        ),
      ]),
      region: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region that Amazon Macie created the finding in.'),
        ),
      ]),
      resourcesAffected: v.intersect([
        ResourcesAffectedSchema,
        v.pipe(v.any(), v.description('The resources that the finding applies to.')),
      ]),
      sample: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the finding is a sample finding. A <i>sample finding</i> is a finding that uses example data to demonstrate what a finding might contain.',
          ),
        ),
      ]),
      schemaVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the schema that was used to define the data structures in the finding.',
          ),
        ),
      ]),
      severity: v.intersect([
        SeveritySchema,
        v.pipe(v.any(), v.description('The severity level and score for the finding.')),
      ]),
      title: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The brief description of the finding.')),
      ]),
      type: v.intersect([
        FindingTypeSchema,
        v.pipe(v.any(), v.description('The type of the finding.')),
      ]),
      updatedAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie last updated the finding. For sensitive data findings, this value is the same as the value for the createdAt property. All sensitive data findings are considered new.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides the details of a finding.'),
)

export type Finding = v.InferOutput<typeof FindingSchema>

export const ListOfFindingSchema = v.array(FindingSchema)

export type ListOfFinding = v.InferOutput<typeof ListOfFindingSchema>

export const GetFindingsResponseSchema = v.partial(
  v.object({
    findings: v.intersect([
      ListOfFindingSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each finding that matches the criteria specified in the request.',
        ),
      ),
    ]),
  }),
)

export type GetFindingsResponse = v.InferOutput<typeof GetFindingsResponseSchema>

export const FindingsFilterActionSchema = v.pipe(
  v.picklist(['ARCHIVE', 'NOOP']),
  v.description(
    'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
  ),
)

export type FindingsFilterAction = v.InferOutput<typeof FindingsFilterActionSchema>

export const FindingCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      criterion: v.intersect([
        CriterionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A condition that specifies the property, operator, and one or more values to use to filter the results.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
  ),
)

export type FindingCriteria = v.InferOutput<typeof FindingCriteriaSchema>

export const GetFindingsFilterResponseSchema = v.partial(
  v.object({
    action: v.intersect([
      FindingsFilterActionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The action that's performed on findings that match the filter criteria (findingCriteria). Possible values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
        ),
      ),
    ]),
    arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the filter.')),
    ]),
    description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The custom description of the filter.')),
    ]),
    findingCriteria: v.intersect([
      FindingCriteriaSchema,
      v.pipe(v.any(), v.description("The criteria that's used to filter findings.")),
    ]),
    id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the filter.')),
    ]),
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The custom name of the filter.')),
    ]),
    position: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map of key-value pairs that specifies which tags (keys and values) are associated with the filter.',
        ),
      ),
    ]),
  }),
)

export type GetFindingsFilterResponse = v.InferOutput<typeof GetFindingsFilterResponseSchema>

export const SecurityHubConfigurationSchema = v.pipe(
  v.object({
    publishClassificationFindings: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to publish sensitive data findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all sensitive data findings that weren't suppressed by a findings filter. The default value is false.",
        ),
      ),
    ]),
    publishPolicyFindings: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to publish policy findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all new and updated policy findings that weren't suppressed by a findings filter. The default value is true.",
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
  ),
)

export type SecurityHubConfiguration = v.InferOutput<typeof SecurityHubConfigurationSchema>

export const GetFindingsPublicationConfigurationResponseSchema = v.partial(
  v.object({
    securityHubConfiguration: v.intersect([
      SecurityHubConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings that determine which findings are published to Security Hub.',
        ),
      ),
    ]),
  }),
)

export type GetFindingsPublicationConfigurationResponse = v.InferOutput<
  typeof GetFindingsPublicationConfigurationResponseSchema
>

export const GetInvitationsCountResponseSchema = v.partial(
  v.object({
    invitationsCount: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of invitations that were received by the account, not including the currently accepted invitation.',
        ),
      ),
    ]),
  }),
)

export type GetInvitationsCountResponse = v.InferOutput<typeof GetInvitationsCountResponseSchema>

export const FindingPublishingFrequencySchema = v.pipe(
  v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
  v.description(
    'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
  ),
)

export type FindingPublishingFrequency = v.InferOutput<typeof FindingPublishingFrequencySchema>

export const MacieStatusSchema = v.pipe(
  v.picklist(['PAUSED', 'ENABLED']),
  v.description('The status of an Amazon Macie account. Valid values are:'),
)

export type MacieStatus = v.InferOutput<typeof MacieStatusSchema>

export const GetMacieSessionResponseSchema = v.partial(
  v.object({
    createdAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie account was created.',
        ),
      ),
    ]),
    findingPublishingFrequency: v.intersect([
      FindingPublishingFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'The frequency with which Amazon Macie publishes updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
        ),
      ),
    ]),
    serviceRole: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the service-linked role that allows Amazon Macie to monitor and analyze data in Amazon Web Services resources for the account.',
        ),
      ),
    ]),
    status: v.intersect([
      MacieStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current status of the Amazon Macie account. Possible values are: PAUSED, the account is enabled but all Macie activities are suspended (paused) for the account; and, ENABLED, the account is enabled and all Macie activities are enabled for the account.',
        ),
      ),
    ]),
    updatedAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the Amazon Macie account.',
        ),
      ),
    ]),
  }),
)

export type GetMacieSessionResponse = v.InferOutput<typeof GetMacieSessionResponseSchema>

export const GetMasterAccountResponseSchema = v.partial(
  v.object({
    master: v.intersect([
      InvitationSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Deprecated) The Amazon Web Services account ID for the administrator account. If the accounts are associated by a Macie membership invitation, this object also provides details about the invitation that was sent to establish the relationship between the accounts.',
        ),
      ),
    ]),
  }),
)

export type GetMasterAccountResponse = v.InferOutput<typeof GetMasterAccountResponseSchema>

export const GetMemberResponseSchema = v.partial(
  v.object({
    accountId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services account ID for the account.')),
    ]),
    administratorAccountId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Web Services account ID for the administrator account.'),
      ),
    ]),
    arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the account.')),
    ]),
    email: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address for the account. This value is null if the account is associated with the administrator account through Organizations.',
        ),
      ),
    ]),
    invitedAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          "The date and time, in UTC and extended ISO 8601 format, when an Amazon Macie membership invitation was last sent to the account. This value is null if a Macie membership invitation hasn't been sent to the account.",
        ),
      ),
    ]),
    masterAccountId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Deprecated) The Amazon Web Services account ID for the administrator account. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
        ),
      ),
    ]),
    relationshipStatus: v.intersect([
      RelationshipStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current status of the relationship between the account and the administrator account.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map of key-value pairs that specifies which tags (keys and values) are associated with the account in Amazon Macie.',
        ),
      ),
    ]),
    updatedAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the relationship between the account and the administrator account.',
        ),
      ),
    ]),
  }),
)

export type GetMemberResponse = v.InferOutput<typeof GetMemberResponseSchema>

export const ResourceStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      totalBytesClassified: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount of data, in bytes, that Amazon Macie has analyzed in the bucket.',
          ),
        ),
      ]),
      totalDetections: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of occurrences of sensitive data that Amazon Macie has found in the bucket's objects. This includes occurrences that are currently suppressed by the sensitivity scoring settings for the bucket (totalDetectionsSuppressed).",
          ),
        ),
      ]),
      totalDetectionsSuppressed: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of occurrences of sensitive data that are currently suppressed by the sensitivity scoring settings for the bucket. These represent occurrences of sensitive data that Amazon Macie found in the bucket's objects, but the occurrences were manually suppressed. By default, suppressed occurrences are excluded from the bucket's sensitivity score.",
          ),
        ),
      ]),
      totalItemsClassified: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of objects that Amazon Macie has analyzed in the bucket.',
          ),
        ),
      ]),
      totalItemsSensitive: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of the bucket's objects that Amazon Macie has found sensitive data in.",
          ),
        ),
      ]),
      totalItemsSkipped: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The total number of objects that Amazon Macie hasn't analyzed in the bucket due to an error or issue. For example, the object is a malformed file. This value includes objects that Macie hasn't analyzed for reasons reported by other statistics in the ResourceStatistics object.</p> ",
          ),
        ),
      ]),
      totalItemsSkippedInvalidEncryption: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of objects that Amazon Macie hasn't analyzed in the bucket because the objects are encrypted with a key that Macie isn't allowed to use.",
          ),
        ),
      ]),
      totalItemsSkippedInvalidKms: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of objects that Amazon Macie hasn't analyzed in the bucket because the objects are encrypted with an KMS key that was disabled or deleted.",
          ),
        ),
      ]),
      totalItemsSkippedPermissionDenied: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of objects that Amazon Macie hasn't analyzed in the bucket because Macie isn't allowed to access the objects.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides statistical data for sensitive data discovery metrics that apply to an S3 bucket that Amazon Macie monitors and analyzes for your account. The statistics capture the results of automated sensitive data discovery activities that Macie has performed for the bucket. The data is available only if automated sensitive data discovery is currently enabled for your account.',
  ),
)

export type ResourceStatistics = v.InferOutput<typeof ResourceStatisticsSchema>

export const GetResourceProfileResponseSchema = v.partial(
  v.object({
    profileUpdatedAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description(
          "The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently recalculated sensitive data discovery statistics and details for the bucket. If the bucket's sensitivity score is calculated automatically, this includes the score.",
        ),
      ),
    ]),
    sensitivityScore: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). By default, this score is calculated automatically based on the amount of data that Amazon Macie has analyzed in the bucket and the amount of sensitive data that Macie has found in the bucket.',
        ),
      ),
    ]),
    sensitivityScoreOverridden: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether the bucket's current sensitivity score was set manually. If this value is true, the score was manually changed to 100. If this value is false, the score was calculated automatically by Amazon Macie.",
        ),
      ),
    ]),
    statistics: v.intersect([
      ResourceStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sensitive data discovery statistics for the bucket. The statistics capture the results of automated sensitive data discovery activities that Amazon Macie has performed for the bucket.',
        ),
      ),
    ]),
  }),
)

export type GetResourceProfileResponse = v.InferOutput<typeof GetResourceProfileResponseSchema>

export const StringMin1Max2048Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type StringMin1Max2048 = v.InferOutput<typeof StringMin1Max2048Schema>

export const RevealStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.description(
    'The status of the configuration for retrieving occurrences of sensitive data reported by findings. Valid values are:',
  ),
)

export type RevealStatus = v.InferOutput<typeof RevealStatusSchema>

export const RevealConfigurationSchema = v.pipe(
  v.object({
    kmsKeyId: v.optional(
      v.intersect([
        StringMin1Max2048Schema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN), ID, or alias of the KMS key to use to encrypt sensitive data that's retrieved. The key must be an existing, customer managed, symmetric encryption key that's in the same Amazon Web Services Region as the Amazon Macie account.</p> <p>If this value specifies an alias, it must include the following prefix: alias/. If this value specifies a key that's owned by another Amazon Web Services account, it must specify the ARN of the key or the ARN of the key's alias.</p>",
          ),
        ),
      ]),
    ),
    status: v.intersect([
      RevealStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the configuration for the Amazon Macie account. In a request, valid values are: ENABLED, enable the configuration for the account; and, DISABLED, disable the configuration for the account. In a response, possible values are: ENABLED, the configuration is currently enabled for the account; and, DISABLED, the configuration is currently disabled for the account.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
  ),
)

export type RevealConfiguration = v.InferOutput<typeof RevealConfigurationSchema>

export const GetRevealConfigurationResponseSchema = v.partial(
  v.object({
    configuration: v.intersect([
      RevealConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current configuration settings and the status of the configuration for the account.',
        ),
      ),
    ]),
  }),
)

export type GetRevealConfigurationResponse = v.InferOutput<
  typeof GetRevealConfigurationResponseSchema
>

export const StringMin1Max128Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type StringMin1Max128 = v.InferOutput<typeof StringMin1Max128Schema>

export const DetectedDataDetailsSchema = v.pipe(
  v.object({
    value: v.intersect([
      StringMin1Max128Schema,
      v.pipe(
        v.any(),
        v.description(
          'An occurrence of the specified type of sensitive data. Each occurrence can contain 1-128 characters.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies 1-10 occurrences of a specific type of sensitive data reported by a finding.',
  ),
)

export type DetectedDataDetails = v.InferOutput<typeof DetectedDataDetailsSchema>

export const ListOfDetectedDataDetailsSchema = v.array(DetectedDataDetailsSchema)

export type ListOfDetectedDataDetails = v.InferOutput<typeof ListOfDetectedDataDetailsSchema>

export const SensitiveDataOccurrencesSchema = v.pipe(
  v.record(v.string(), ListOfDetectedDataDetailsSchema),
  v.description(
    'Specifies a type of sensitive data reported by a finding and provides occurrences of the specified type of sensitive data.',
  ),
)

export type SensitiveDataOccurrences = v.InferOutput<typeof SensitiveDataOccurrencesSchema>

export const RevealRequestStatusSchema = v.pipe(
  v.picklist(['SUCCESS', 'PROCESSING', 'ERROR']),
  v.description(
    'The status of a request to retrieve occurrences of sensitive data reported by a finding. Possible values are:',
  ),
)

export type RevealRequestStatus = v.InferOutput<typeof RevealRequestStatusSchema>

export const GetSensitiveDataOccurrencesResponseSchema = v.partial(
  v.object({
    error: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If an error occurred when Amazon Macie attempted to retrieve occurrences of sensitive data reported by the finding, a description of the error that occurred. This value is null if the status (status) of the request is PROCESSING or SUCCESS.',
        ),
      ),
    ]),
    sensitiveDataOccurrences: v.intersect([
      SensitiveDataOccurrencesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that specifies 1-100 types of sensitive data reported by the finding and, for each type, 1-10 occurrences of sensitive data.',
        ),
      ),
    ]),
    status: v.intersect([
      RevealRequestStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the request to retrieve occurrences of sensitive data reported by the finding. Possible values are:</p> <ul><li><p>ERROR - An error occurred when Amazon Macie attempted to locate, retrieve, or encrypt the sensitive data. The error value indicates the nature of the error that occurred.</p></li> <li><p>PROCESSING - Macie is processing the request.</p></li> <li><p>SUCCESS - Macie successfully located, retrieved, and encrypted the sensitive data.</p></li></ul>',
        ),
      ),
    ]),
  }),
)

export type GetSensitiveDataOccurrencesResponse = v.InferOutput<
  typeof GetSensitiveDataOccurrencesResponseSchema
>

export const UnprocessableEntityExceptionSchema = v.any()

export type UnprocessableEntityException = v.InferOutput<typeof UnprocessableEntityExceptionSchema>

export const AvailabilityCodeSchema = v.pipe(
  v.picklist(['AVAILABLE', 'UNAVAILABLE']),
  v.description(
    'Specifies whether occurrences of sensitive data can be retrieved for a finding. Possible values are:',
  ),
)

export type AvailabilityCode = v.InferOutput<typeof AvailabilityCodeSchema>

export const UnavailabilityReasonCodeSchema = v.pipe(
  v.picklist([
    'OBJECT_EXCEEDS_SIZE_QUOTA',
    'UNSUPPORTED_OBJECT_TYPE',
    'UNSUPPORTED_FINDING_TYPE',
    'INVALID_CLASSIFICATION_RESULT',
    'OBJECT_UNAVAILABLE',
  ]),
  v.description(
    "Specifies why occurrences of sensitive data can't be retrieved for a finding. Possible values are:",
  ),
)

export type UnavailabilityReasonCode = v.InferOutput<typeof UnavailabilityReasonCodeSchema>

export const ListOfUnavailabilityReasonCodeSchema = v.pipe(
  v.array(UnavailabilityReasonCodeSchema),
  v.minLength(0),
)

export type ListOfUnavailabilityReasonCode = v.InferOutput<
  typeof ListOfUnavailabilityReasonCodeSchema
>

export const GetSensitiveDataOccurrencesAvailabilityResponseSchema = v.partial(
  v.object({
    code: v.intersect([
      AvailabilityCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether occurrences of sensitive data can be retrieved for the finding. Possible values are: AVAILABLE, the sensitive data can be retrieved; and, UNAVAILABLE, the sensitive data can't be retrieved. If this value is UNAVAILABLE, the reasons array indicates why the data can't be retrieved.",
        ),
      ),
    ]),
    reasons: v.intersect([
      ListOfUnavailabilityReasonCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies why occurrences of sensitive data can't be retrieved for the finding. Possible values are:</p> <ul><li><p>INVALID_CLASSIFICATION_RESULT - Amazon Macie can't verify the location of the sensitive data to retrieve. There isn't a corresponding sensitive data discovery result for the finding. Or the sensitive data discovery result specified by the ClassificationDetails.detailedResultsLocation field of the finding isn't available, is malformed or corrupted, or uses an unsupported storage format.</p></li> <li><p>OBJECT_EXCEEDS_SIZE_QUOTA - The storage size of the affected S3 object exceeds the size quota for retrieving occurrences of sensitive data.</p></li> <li><p>OBJECT_UNAVAILABLE - The affected S3 object isn't available. The object might have been renamed, moved, or deleted. Or the object was changed after Macie created the finding.</p></li> <li><p>UNSUPPORTED_FINDING_TYPE - The specified finding isn't a sensitive data finding.</p></li> <li><p>UNSUPPORTED_OBJECT_TYPE - The affected S3 object uses a file or storage format that Macie doesn't support for retrieving occurrences of sensitive data.</p></li></ul> <p>This value is null if sensitive data can be retrieved for the finding.</p>",
        ),
      ),
    ]),
  }),
)

export type GetSensitiveDataOccurrencesAvailabilityResponse = v.InferOutput<
  typeof GetSensitiveDataOccurrencesAvailabilityResponseSchema
>

export const SensitivityInspectionTemplateExcludesSchema = v.pipe(
  v.partial(
    v.object({
      managedDataIdentifierIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  ),
)

export type SensitivityInspectionTemplateExcludes = v.InferOutput<
  typeof SensitivityInspectionTemplateExcludesSchema
>

export const SensitivityInspectionTemplateIncludesSchema = v.pipe(
  v.partial(
    v.object({
      allowListIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('An array of unique identifiers, one for each allow list to include.'),
        ),
      ]),
      customDataIdentifierIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of unique identifiers, one for each custom data identifier to include.',
          ),
        ),
      ]),
      managedDataIdentifierIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  ),
)

export type SensitivityInspectionTemplateIncludes = v.InferOutput<
  typeof SensitivityInspectionTemplateIncludesSchema
>

export const GetSensitivityInspectionTemplateResponseSchema = v.partial(
  v.object({
    description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The custom description of the template.')),
    ]),
    excludes: v.intersect([
      SensitivityInspectionTemplateExcludesSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <p>The managed data identifiers that are explicitly excluded (not used) when analyzing data.</p>',
        ),
      ),
    ]),
    includes: v.intersect([
      SensitivityInspectionTemplateIncludesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The allow lists, custom data identifiers, and managed data identifiers that are included (used) when analyzing data.',
        ),
      ),
    ]),
    name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the template: automated-sensitive-data-discovery.'),
      ),
    ]),
    sensitivityInspectionTemplateId: v.intersect([
      SensitivityInspectionTemplateIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the template.')),
    ]),
  }),
)

export type GetSensitivityInspectionTemplateResponse = v.InferOutput<
  typeof GetSensitivityInspectionTemplateResponseSchema
>

export const CurrencySchema = v.pipe(
  v.literal('USD'),
  v.description(
    'The type of currency that the data for an Amazon Macie usage metric is reported in. Possible values are:',
  ),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const UnitSchema = v.literal('TERABYTES')

export type Unit = v.InferOutput<typeof UnitSchema>

export const ServiceLimitSchema = v.pipe(
  v.partial(
    v.object({
      isServiceLimited: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the account has met the quota that corresponds to the metric specified by the UsageByAccount.type field in the response.',
          ),
        ),
      ]),
      unit: v.intersect([
        UnitSchema,
        v.pipe(
          v.any(),
          v.description('The unit of measurement for the value specified by the value field.'),
        ),
      ]),
      value: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value for the metric specified by the UsageByAccount.type field in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies a current quota for an Amazon Macie account.'),
)

export type ServiceLimit = v.InferOutput<typeof ServiceLimitSchema>

export const UsageTypeSchema = v.pipe(
  v.picklist([
    'DATA_INVENTORY_EVALUATION',
    'SENSITIVE_DATA_DISCOVERY',
    'AUTOMATED_SENSITIVE_DATA_DISCOVERY',
    'AUTOMATED_OBJECT_MONITORING',
  ]),
  v.description('The name of an Amazon Macie usage metric for an account. Possible values are:'),
)

export type UsageType = v.InferOutput<typeof UsageTypeSchema>

export const UsageByAccountSchema = v.pipe(
  v.partial(
    v.object({
      currency: v.intersect([
        CurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of currency that the value for the metric (estimatedCost) is reported in.',
          ),
        ),
      ]),
      estimatedCost: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The estimated value for the metric.')),
      ]),
      serviceLimit: v.intersect([
        ServiceLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current value for the quota that corresponds to the metric specified by the type field.',
          ),
        ),
      ]),
      type: v.intersect([
        UsageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the metric. Possible values are: AUTOMATED_OBJECT_MONITORING, to monitor S3 objects for automated sensitive data discovery; AUTOMATED_SENSITIVE_DATA_DISCOVERY, to analyze S3 objects for automated sensitive data discovery; DATA_INVENTORY_EVALUATION, to monitor S3 buckets; and, SENSITIVE_DATA_DISCOVERY, to run classification jobs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides data for a specific usage metric and the corresponding quota for an Amazon Macie account.',
  ),
)

export type UsageByAccount = v.InferOutput<typeof UsageByAccountSchema>

export const ListOfUsageByAccountSchema = v.array(UsageByAccountSchema)

export type ListOfUsageByAccount = v.InferOutput<typeof ListOfUsageByAccountSchema>

export const UsageRecordSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the Amazon Web Services account that the data applies to.',
          ),
        ),
      ]),
      automatedDiscoveryFreeTrialStartDate: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time, in UTC and extended ISO 8601 format, when the free trial of automated sensitive data discovery started for the account. If the account is a member account in an organization, this value is the same as the value for the organization's Amazon Macie administrator account.",
          ),
        ),
      ]),
      freeTrialStartDate: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie free trial started for the account.',
          ),
        ),
      ]),
      usage: v.intersect([
        ListOfUsageByAccountSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that contains usage data and quotas for the account. Each object contains the data for a specific usage metric and the corresponding quota.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides quota and aggregated usage data for an Amazon Macie account.'),
)

export type UsageRecord = v.InferOutput<typeof UsageRecordSchema>

export const ListOfUsageRecordSchema = v.array(UsageRecordSchema)

export type ListOfUsageRecord = v.InferOutput<typeof ListOfUsageRecordSchema>

export const TimeRangeSchema = v.pipe(
  v.picklist(['MONTH_TO_DATE', 'PAST_30_DAYS']),
  v.description(
    'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
  ),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const GetUsageStatisticsResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
    records: v.intersect([
      ListOfUsageRecordSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contains the results of the query. Each object contains the data for an account that matches the filter criteria specified in the request.',
        ),
      ),
    ]),
    timeRange: v.intersect([
      TimeRangeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.',
        ),
      ),
    ]),
  }),
)

export type GetUsageStatisticsResponse = v.InferOutput<typeof GetUsageStatisticsResponseSchema>

export const UsageStatisticsFilterComparatorSchema = v.pipe(
  v.picklist(['GT', 'GTE', 'LT', 'LTE', 'EQ', 'NE', 'CONTAINS']),
  v.description(
    'The operator to use in a condition that filters the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
  ),
)

export type UsageStatisticsFilterComparator = v.InferOutput<
  typeof UsageStatisticsFilterComparatorSchema
>

export const UsageStatisticsFilterKeySchema = v.pipe(
  v.picklist(['accountId', 'serviceLimit', 'freeTrialStartDate', 'total']),
  v.description(
    'The field to use in a condition that filters the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
  ),
)

export type UsageStatisticsFilterKey = v.InferOutput<typeof UsageStatisticsFilterKeySchema>

export const UsageStatisticsFilterSchema = v.pipe(
  v.partial(
    v.object({
      comparator: v.intersect([
        UsageStatisticsFilterComparatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use in the condition. If the value for the key property is accountId, this value must be CONTAINS. If the value for the key property is any other supported field, this value can be EQ, GT, GTE, LT, LTE, or NE.',
          ),
        ),
      ]),
      key: v.intersect([
        UsageStatisticsFilterKeySchema,
        v.pipe(v.any(), v.description('The field to use in the condition.')),
      ]),
      values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array that lists values to use in the condition, based on the value for the field specified by the key property. If the value for the key property is accountId, this array can specify multiple values. Otherwise, this array can specify only one value.</p> <p>Valid values for each supported field are:</p> <ul><li><p>accountId - The unique identifier for an Amazon Web Services account.</p></li> <li><p>freeTrialStartDate - The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie free trial started for an account.</p></li> <li><p>serviceLimit - A Boolean (true or false) value that indicates whether an account has reached its monthly quota.</p></li> <li><p>total - A string that represents the current estimated cost for an account.</p></li></ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a condition for filtering the results of a query for quota and usage data for one or more Amazon Macie accounts.',
  ),
)

export type UsageStatisticsFilter = v.InferOutput<typeof UsageStatisticsFilterSchema>

export const UsageStatisticsSortKeySchema = v.pipe(
  v.picklist(['accountId', 'total', 'serviceLimitValue', 'freeTrialStartDate']),
  v.description(
    'The field to use to sort the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
  ),
)

export type UsageStatisticsSortKey = v.InferOutput<typeof UsageStatisticsSortKeySchema>

export const UsageTotalSchema = v.pipe(
  v.partial(
    v.object({
      currency: v.intersect([
        CurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of currency that the value for the metric (estimatedCost) is reported in.',
          ),
        ),
      ]),
      estimatedCost: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The estimated value for the metric.')),
      ]),
      type: v.intersect([
        UsageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the metric. Possible values are: AUTOMATED_OBJECT_MONITORING, to monitor S3 objects for automated sensitive data discovery; AUTOMATED_SENSITIVE_DATA_DISCOVERY, to analyze S3 objects for automated sensitive data discovery; DATA_INVENTORY_EVALUATION, to monitor S3 buckets; and, SENSITIVE_DATA_DISCOVERY, to run classification jobs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides aggregated data for an Amazon Macie usage metric. The value for the metric reports estimated usage data for an account for the preceding 30 days or the current calendar month to date, depending on the time period (timeRange) specified in the request.',
  ),
)

export type UsageTotal = v.InferOutput<typeof UsageTotalSchema>

export const ListOfUsageTotalSchema = v.array(UsageTotalSchema)

export type ListOfUsageTotal = v.InferOutput<typeof ListOfUsageTotalSchema>

export const GetUsageTotalsResponseSchema = v.partial(
  v.object({
    timeRange: v.intersect([
      TimeRangeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.',
        ),
      ),
    ]),
    usageTotals: v.intersect([
      ListOfUsageTotalSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contains the results of the query. Each object contains the data for a specific usage metric.',
        ),
      ),
    ]),
  }),
)

export type GetUsageTotalsResponse = v.InferOutput<typeof GetUsageTotalsResponseSchema>

export const AllowListSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the allow list.')),
      ]),
      createdAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when the allow list was created in Amazon Macie.',
          ),
        ),
      ]),
      description: v.intersect([
        StringMin1Max512PatternSSSchema,
        v.pipe(v.any(), v.description('The custom description of the allow list.')),
      ]),
      id: v.intersect([
        StringMin22Max22PatternAZ0922Schema,
        v.pipe(v.any(), v.description('The unique identifier for the allow list.')),
      ]),
      name: v.intersect([
        StringMin1Max128PatternSchema,
        v.pipe(v.any(), v.description('The custom name of the allow list.')),
      ]),
      updatedAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time, in UTC and extended ISO 8601 format, when the allow list's settings were most recently changed in Amazon Macie.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides a subset of information about an allow list.'),
)

export type AllowListSummary = v.InferOutput<typeof AllowListSummarySchema>

export const ListOfAllowListSummarySchema = v.array(AllowListSummarySchema)

export type ListOfAllowListSummary = v.InferOutput<typeof ListOfAllowListSummarySchema>

export const ListAllowListsResponseSchema = v.partial(
  v.object({
    allowLists: v.intersect([
      ListOfAllowListSummarySchema,
      v.pipe(v.any(), v.description('An array of objects, one for each allow list.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListAllowListsResponse = v.InferOutput<typeof ListAllowListsResponseSchema>

export const JobSummarySchema = v.pipe(
  v.partial(
    v.object({
      bucketCriteria: v.intersect([
        S3BucketCriteriaForJobSchema,
        v.pipe(
          v.any(),
          v.description(
            "The property- and tag-based conditions that determine which S3 buckets are included or excluded from the job's analysis. Each time the job runs, the job uses these criteria to determine which buckets to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
          ),
        ),
      ]),
      bucketDefinitions: v.intersect([
        ListOfS3BucketDefinitionForJobSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets for the job to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
          ),
        ),
      ]),
      createdAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when the job was created.',
          ),
        ),
      ]),
      jobId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the job.')),
      ]),
      jobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The current status of the job. Possible values are:</p> <ul><li><p>CANCELLED - You cancelled the job or, if it's a one-time job, you paused the job and didn't resume it within 30 days.</p></li> <li><p>COMPLETE - For a one-time job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to recurring jobs.</p></li> <li><p>IDLE - For a recurring job, the previous scheduled run is complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.</p></li> <li><p>PAUSED - Macie started running the job but additional processing would exceed the monthly sensitive data discovery quota for your account or one or more member accounts that the job analyzes data for.</p></li> <li><p>RUNNING - For a one-time job, the job is in progress. For a recurring job, a scheduled run is in progress.</p></li> <li><p>USER_PAUSED - You paused the job. If you paused the job while it had a status of RUNNING and you don't resume it within 30 days of pausing it, the job or job run will expire and be cancelled, depending on the job's type. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
          ),
        ),
      ]),
      jobType: v.intersect([
        JobTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The schedule for running the job. Possible values are:</p> <ul><li><p>ONE_TIME - The job runs only once.</p></li> <li><p>SCHEDULED - The job runs on a daily, weekly, or monthly basis.</p></li></ul>',
          ),
        ),
      ]),
      lastRunErrorStatus: v.intersect([
        LastRunErrorStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run.",
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom name of the job.')),
      ]),
      userPausedDetails: v.intersect([
        UserPausedDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the current status of the job is USER_PAUSED, specifies when the job was paused and when the job or job run will expire and be cancelled if it isn't resumed. This value is present only if the value for jobStatus is USER_PAUSED.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about a classification job, including the current status of the job.',
  ),
)

export type JobSummary = v.InferOutput<typeof JobSummarySchema>

export const ListOfJobSummarySchema = v.array(JobSummarySchema)

export type ListOfJobSummary = v.InferOutput<typeof ListOfJobSummarySchema>

export const ListClassificationJobsResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      ListOfJobSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each job that matches the filter criteria specified in the request.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListClassificationJobsResponse = v.InferOutput<
  typeof ListClassificationJobsResponseSchema
>

export const ListJobsFilterKeySchema = v.pipe(
  v.picklist(['jobType', 'jobStatus', 'createdAt', 'name']),
  v.description('The property to use to filter the results. Valid values are:'),
)

export type ListJobsFilterKey = v.InferOutput<typeof ListJobsFilterKeySchema>

export const ListJobsFilterTermSchema = v.pipe(
  v.partial(
    v.object({
      comparator: v.intersect([
        JobComparatorSchema,
        v.pipe(v.any(), v.description('The operator to use to filter the results.')),
      ]),
      key: v.intersect([
        ListJobsFilterKeySchema,
        v.pipe(v.any(), v.description('The property to use to filter the results.')),
      ]),
      values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('An array that lists one or more values to use to filter the results.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a condition that filters the results of a request for information about classification jobs. Each condition consists of a property, an operator, and one or more values.',
  ),
)

export type ListJobsFilterTerm = v.InferOutput<typeof ListJobsFilterTermSchema>

export const ListOfListJobsFilterTermSchema = v.array(ListJobsFilterTermSchema)

export type ListOfListJobsFilterTerm = v.InferOutput<typeof ListOfListJobsFilterTermSchema>

export const ListJobsSortAttributeNameSchema = v.pipe(
  v.picklist(['createdAt', 'jobStatus', 'name', 'jobType']),
  v.description('The property to sort the results by. Valid values are:'),
)

export type ListJobsSortAttributeName = v.InferOutput<typeof ListJobsSortAttributeNameSchema>

export const ClassificationScopeSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ClassificationScopeIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the classification scope.')),
      ]),
      name: v.intersect([
        ClassificationScopeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the classification scope: automated-sensitive-data-discovery.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides information about the classification scope for an Amazon Macie account. Macie uses the scope's settings when it performs automated sensitive data discovery for the account.",
  ),
)

export type ClassificationScopeSummary = v.InferOutput<typeof ClassificationScopeSummarySchema>

export const ListOfClassificationScopeSummarySchema = v.array(ClassificationScopeSummarySchema)

export type ListOfClassificationScopeSummary = v.InferOutput<
  typeof ListOfClassificationScopeSummarySchema
>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.*$/)),
  v.description('Specifies which page of results to return in a paginated response.'),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListClassificationScopesResponseSchema = v.partial(
  v.object({
    classificationScopes: v.intersect([
      ListOfClassificationScopeSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that specifies the unique identifier and name of the classification scope for the account.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListClassificationScopesResponse = v.InferOutput<
  typeof ListClassificationScopesResponseSchema
>

export const CustomDataIdentifierSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the custom data identifier.'),
        ),
      ]),
      createdAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
          ),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom description of the custom data identifier.')),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the custom data identifier.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom name of the custom data identifier.')),
      ]),
    }),
  ),
  v.description('Provides information about a custom data identifier.'),
)

export type CustomDataIdentifierSummary = v.InferOutput<typeof CustomDataIdentifierSummarySchema>

export const ListOfCustomDataIdentifierSummarySchema = v.array(CustomDataIdentifierSummarySchema)

export type ListOfCustomDataIdentifierSummary = v.InferOutput<
  typeof ListOfCustomDataIdentifierSummarySchema
>

export const ListCustomDataIdentifiersResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      ListOfCustomDataIdentifierSummarySchema,
      v.pipe(v.any(), v.description('An array of objects, one for each custom data identifier.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListCustomDataIdentifiersResponse = v.InferOutput<
  typeof ListCustomDataIdentifiersResponseSchema
>

export const ListFindingsResponseSchema = v.partial(
  v.object({
    findingIds: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of strings, where each string is the unique identifier for a finding that matches the filter criteria specified in the request.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListFindingsResponse = v.InferOutput<typeof ListFindingsResponseSchema>

export const FindingsFilterListItemSchema = v.pipe(
  v.partial(
    v.object({
      action: v.intersect([
        FindingsFilterActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The action that's performed on findings that match the filter criteria. Possible values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
          ),
        ),
      ]),
      arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the filter.')),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the filter.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom name of the filter.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the filter.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a findings filter.'),
)

export type FindingsFilterListItem = v.InferOutput<typeof FindingsFilterListItemSchema>

export const ListOfFindingsFilterListItemSchema = v.array(FindingsFilterListItemSchema)

export type ListOfFindingsFilterListItem = v.InferOutput<typeof ListOfFindingsFilterListItemSchema>

export const ListFindingsFiltersResponseSchema = v.partial(
  v.object({
    findingsFilterListItems: v.intersect([
      ListOfFindingsFilterListItemSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of objects, one for each filter that's associated with the account.",
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListFindingsFiltersResponse = v.InferOutput<typeof ListFindingsFiltersResponseSchema>

export const ListOfInvitationSchema = v.array(InvitationSchema)

export type ListOfInvitation = v.InferOutput<typeof ListOfInvitationSchema>

export const ListInvitationsResponseSchema = v.partial(
  v.object({
    invitations: v.intersect([
      ListOfInvitationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each invitation that was received by the account.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListInvitationsResponse = v.InferOutput<typeof ListInvitationsResponseSchema>

export const ManagedDataIdentifierSummarySchema = v.pipe(
  v.partial(
    v.object({
      category: v.intersect([
        SensitiveDataItemCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            'The category of sensitive data that the managed data identifier detects: CREDENTIALS, for credentials data such as private keys or Amazon Web Services secret access keys; FINANCIAL_INFORMATION, for financial data such as credit card numbers; or, PERSONAL_INFORMATION, for personal health information, such as health insurance identification numbers, or personally identifiable information, such as passport numbers.',
          ),
        ),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the managed data identifier. This is a string that describes the type of sensitive data that the managed data identifier detects. For example: OPENSSH_PRIVATE_KEY for OpenSSH private keys, CREDIT_CARD_NUMBER for credit card numbers, or USA_PASSPORT_NUMBER for US passport numbers.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about a managed data identifier. For additional information, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  ),
)

export type ManagedDataIdentifierSummary = v.InferOutput<typeof ManagedDataIdentifierSummarySchema>

export const ListOfManagedDataIdentifierSummarySchema = v.array(ManagedDataIdentifierSummarySchema)

export type ListOfManagedDataIdentifierSummary = v.InferOutput<
  typeof ListOfManagedDataIdentifierSummarySchema
>

export const ListManagedDataIdentifiersResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      ListOfManagedDataIdentifierSummarySchema,
      v.pipe(v.any(), v.description('An array of objects, one for each managed data identifier.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListManagedDataIdentifiersResponse = v.InferOutput<
  typeof ListManagedDataIdentifiersResponseSchema
>

export const MemberSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID for the account.')),
      ]),
      administratorAccountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services account ID for the administrator account.'),
        ),
      ]),
      arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the account.')),
      ]),
      email: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address for the account. This value is null if the account is associated with the administrator account through Organizations.',
          ),
        ),
      ]),
      invitedAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time, in UTC and extended ISO 8601 format, when an Amazon Macie membership invitation was last sent to the account. This value is null if a Macie membership invitation hasn't been sent to the account.",
          ),
        ),
      ]),
      masterAccountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Deprecated) The Amazon Web Services account ID for the administrator account. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
          ),
        ),
      ]),
      relationshipStatus: v.intersect([
        RelationshipStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the relationship between the account and the administrator account.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the account in Amazon Macie.',
          ),
        ),
      ]),
      updatedAt: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the relationship between the account and the administrator account.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides information about an account that's associated with an Amazon Macie administrator account.",
  ),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const ListOfMemberSchema = v.array(MemberSchema)

export type ListOfMember = v.InferOutput<typeof ListOfMemberSchema>

export const ListMembersResponseSchema = v.partial(
  v.object({
    members: v.intersect([
      ListOfMemberSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of objects, one for each account that's associated with the administrator account and matches the criteria specified in the request.",
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListMembersResponse = v.InferOutput<typeof ListMembersResponseSchema>

export const AdminStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLING_IN_PROGRESS']),
  v.description(
    'The current status of an account as the delegated Amazon Macie administrator account for an organization in Organizations. Possible values are:',
  ),
)

export type AdminStatus = v.InferOutput<typeof AdminStatusSchema>

export const AdminAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID for the account.')),
      ]),
      status: v.intersect([
        AdminStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the account as the delegated Amazon Macie administrator account for the organization.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the delegated Amazon Macie administrator account for an organization in Organizations.',
  ),
)

export type AdminAccount = v.InferOutput<typeof AdminAccountSchema>

export const ListOfAdminAccountSchema = v.array(AdminAccountSchema)

export type ListOfAdminAccount = v.InferOutput<typeof ListOfAdminAccountSchema>

export const ListOrganizationAdminAccountsResponseSchema = v.partial(
  v.object({
    adminAccounts: v.intersect([
      ListOfAdminAccountSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each delegated Amazon Macie administrator account for the organization. Only one of these accounts can have a status of ENABLED.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListOrganizationAdminAccountsResponse = v.InferOutput<
  typeof ListOrganizationAdminAccountsResponseSchema
>

export const ResourceProfileArtifactSchema = v.pipe(
  v.object({
    arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the object.')),
    ]),
    classificationResultStatus: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the analysis. Possible values are:</p> <ul><li><p>COMPLETE - Amazon Macie successfully completed its analysis of the object.</p></li> <li><p>PARTIAL - Macie analyzed only a subset of data in the object. For example, the object is an archive file that contains files in an unsupported format.</p></li> <li><p>SKIPPED - Macie wasn't able to analyze the object. For example, the object is a malformed file.</p></li></ul>",
        ),
      ),
    ]),
    sensitive: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether Amazon Macie found sensitive data in the object.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Provides information about an S3 object that Amazon Macie selected for analysis while performing automated sensitive data discovery for an S3 bucket, and the status and results of the analysis. This information is available only if automated sensitive data discovery is currently enabled for your account.',
  ),
)

export type ResourceProfileArtifact = v.InferOutput<typeof ResourceProfileArtifactSchema>

export const ListOfResourceProfileArtifactSchema = v.array(ResourceProfileArtifactSchema)

export type ListOfResourceProfileArtifact = v.InferOutput<
  typeof ListOfResourceProfileArtifactSchema
>

export const ListResourceProfileArtifactsResponseSchema = v.partial(
  v.object({
    artifacts: v.intersect([
      ListOfResourceProfileArtifactSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of objects, one for each of 1-100 S3 objects that Amazon Macie selected for analysis.</p> <p>If Macie has analyzed more than 100 objects in the bucket, Macie populates the array based on the value for the ResourceProfileArtifact.sensitive field for an object: true (sensitive), followed by false (not sensitive). Macie then populates any remaining items in the array with information about objects where the value for the ResourceProfileArtifact.classificationResultStatus field is SKIPPED.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListResourceProfileArtifactsResponse = v.InferOutput<
  typeof ListResourceProfileArtifactsResponseSchema
>

export const DataIdentifierTypeSchema = v.pipe(
  v.picklist(['CUSTOM', 'MANAGED']),
  v.description(
    'The type of data identifier that detected a specific type of sensitive data in an S3 bucket. Possible values are:',
  ),
)

export type DataIdentifierType = v.InferOutput<typeof DataIdentifierTypeSchema>

export const DetectionSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the sensitive data was detected by a custom data identifier, the Amazon Resource Name (ARN) of the custom data identifier that detected the data. Otherwise, this value is null.',
          ),
        ),
      ]),
      count: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total number of occurrences of the sensitive data.')),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the custom data identifier or managed data identifier that detected the sensitive data. For additional details about a specified managed data identifier, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the custom data identifier or managed data identifier that detected the sensitive data. For a managed data identifier, this value is the same as the unique identifier (id).',
          ),
        ),
      ]),
      suppressed: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether occurrences of this type of sensitive data are excluded (true) or included (false) in the bucket's sensitivity score.",
          ),
        ),
      ]),
      type: v.intersect([
        DataIdentifierTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for a custom data identifier; and, MANAGED, for a managed data identifier.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about a type of sensitive data that Amazon Macie found in an S3 bucket while performing automated sensitive data discovery for the bucket. The information also specifies the custom data identifier or managed data identifier that detected the data. This information is available only if automated sensitive data discovery is currently enabled for your account.',
  ),
)

export type Detection = v.InferOutput<typeof DetectionSchema>

export const ListOfDetectionSchema = v.array(DetectionSchema)

export type ListOfDetection = v.InferOutput<typeof ListOfDetectionSchema>

export const ListResourceProfileDetectionsResponseSchema = v.partial(
  v.object({
    detections: v.intersect([
      ListOfDetectionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each type of sensitive data that Amazon Macie found in the bucket. Each object reports the number of occurrences of the specified type and provides information about the custom data identifier or managed data identifier that detected the data.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListResourceProfileDetectionsResponse = v.InferOutput<
  typeof ListResourceProfileDetectionsResponseSchema
>

export const SensitivityInspectionTemplatesEntrySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the sensitivity inspection template.'),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the sensitivity inspection template: automated-sensitive-data-discovery.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Provides information about the sensitivity inspection template for an Amazon Macie account. Macie uses the template's settings when it performs automated sensitive data discovery for the account.",
  ),
)

export type SensitivityInspectionTemplatesEntry = v.InferOutput<
  typeof SensitivityInspectionTemplatesEntrySchema
>

export const ListOfSensitivityInspectionTemplatesEntrySchema = v.array(
  SensitivityInspectionTemplatesEntrySchema,
)

export type ListOfSensitivityInspectionTemplatesEntry = v.InferOutput<
  typeof ListOfSensitivityInspectionTemplatesEntrySchema
>

export const ListSensitivityInspectionTemplatesResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
    sensitivityInspectionTemplates: v.intersect([
      ListOfSensitivityInspectionTemplatesEntrySchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that specifies the unique identifier and name of the sensitivity inspection template for the account.',
        ),
      ),
    ]),
  }),
)

export type ListSensitivityInspectionTemplatesResponse = v.InferOutput<
  typeof ListSensitivityInspectionTemplatesResponseSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map of key-value pairs that specifies which tags (keys and values) are associated with the resource.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutClassificationExportConfigurationResponseSchema = v.partial(
  v.object({
    configuration: v.intersect([
      ClassificationExportConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location where the data classification results are stored, and the encryption settings that are used when storing results in that location.',
        ),
      ),
    ]),
  }),
)

export type PutClassificationExportConfigurationResponse = v.InferOutput<
  typeof PutClassificationExportConfigurationResponseSchema
>

export const PutFindingsPublicationConfigurationResponseSchema = v.partial(v.object({}))

export type PutFindingsPublicationConfigurationResponse = v.InferOutput<
  typeof PutFindingsPublicationConfigurationResponseSchema
>

export const MatchingBucketSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the Amazon Web Services account that owns the bucket.',
          ),
        ),
      ]),
      bucketName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the bucket.')),
      ]),
      classifiableObjectCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
          ),
        ),
      ]),
      classifiableSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The total storage size, in bytes, of the objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for the bucket, Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
          ),
        ),
      ]),
      errorCode: v.intersect([
        BucketMetadataErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The error code for an error that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. If this value is ACCESS_DENIED, Macie doesn't have permission to retrieve the information. For example, the bucket has a restrictive bucket policy and Amazon S3 denied the request. If this value is null, Macie was able to retrieve and process the information.",
          ),
        ),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A brief description of the error (errorCode) that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. This value is null if Macie was able to retrieve and process the information.",
          ),
        ),
      ]),
      jobDetails: v.intersect([
        JobDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether any one-time or recurring classification jobs are configured to analyze objects in the bucket, and, if so, the details of the job that ran most recently.',
          ),
        ),
      ]),
      lastAutomatedDiscoveryTime: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently analyzed data in the bucket while performing automated sensitive data discovery for your account. This value is null if automated sensitive data discovery is currently disabled for your account.',
          ),
        ),
      ]),
      objectCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total number of objects in the bucket.')),
      ]),
      objectCountByEncryptionType: v.intersect([
        ObjectCountByEncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of objects in the bucket, grouped by server-side encryption type. This includes a grouping that reports the total number of objects that aren't encrypted or use client-side encryption.",
          ),
        ),
      ]),
      sensitivityScore: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). This value is null if automated sensitive data discovery is currently disabled for your account.',
          ),
        ),
      ]),
      sizeInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The total storage size, in bytes, of the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each object in the bucket. This value doesn't reflect the storage size of all versions of each object in the bucket.</p>",
          ),
        ),
      ]),
      sizeInBytesCompressed: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
          ),
        ),
      ]),
      unclassifiableObjectCount: v.intersect([
        ObjectLevelStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total number of objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
          ),
        ),
      ]),
      unclassifiableObjectSizeInBytes: v.intersect([
        ObjectLevelStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Provides statistical data and other information about an S3 bucket that Amazon Macie monitors and analyzes for your account. By default, object count and storage size values include data for object parts that are the result of incomplete multipart uploads. For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/monitoring-s3-how-it-works.html">How Macie monitors Amazon S3 data security</a> in the <i>Amazon Macie User Guide</i>.</p> <p>If an error occurs when Macie attempts to retrieve and process information about the bucket or the bucket\'s objects, the value for most of these properties is null. Key exceptions are accountId and bucketName. To identify the cause of the error, refer to the errorCode and errorMessage values.</p>',
  ),
)

export type MatchingBucket = v.InferOutput<typeof MatchingBucketSchema>

export const MatchingResourceSchema = v.pipe(
  v.partial(
    v.object({
      matchingBucket: v.intersect([
        MatchingBucketSchema,
        v.pipe(
          v.any(),
          v.description('The details of an S3 bucket that Amazon Macie monitors and analyzes.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides statistical data and other information about an Amazon Web Services resource that Amazon Macie monitors and analyzes for your account.',
  ),
)

export type MatchingResource = v.InferOutput<typeof MatchingResourceSchema>

export const ListOfMatchingResourceSchema = v.array(MatchingResourceSchema)

export type ListOfMatchingResource = v.InferOutput<typeof ListOfMatchingResourceSchema>

export const SearchResourcesResponseSchema = v.partial(
  v.object({
    matchingResources: v.intersect([
      ListOfMatchingResourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each resource that matches the filter criteria specified in the request.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type SearchResourcesResponse = v.InferOutput<typeof SearchResourcesResponseSchema>

export const SearchResourcesComparatorSchema = v.pipe(
  v.picklist(['EQ', 'NE']),
  v.description(
    'The operator to use in a condition that filters the results of a query. Valid values are:',
  ),
)

export type SearchResourcesComparator = v.InferOutput<typeof SearchResourcesComparatorSchema>

export const SearchResourcesSimpleCriterionKeySchema = v.pipe(
  v.picklist([
    'ACCOUNT_ID',
    'S3_BUCKET_NAME',
    'S3_BUCKET_EFFECTIVE_PERMISSION',
    'S3_BUCKET_SHARED_ACCESS',
  ]),
  v.description(
    'The property to use in a condition that filters the query results. Valid values are:',
  ),
)

export type SearchResourcesSimpleCriterionKey = v.InferOutput<
  typeof SearchResourcesSimpleCriterionKeySchema
>

export const SearchResourcesSimpleCriterionSchema = v.pipe(
  v.partial(
    v.object({
      comparator: v.intersect([
        SearchResourcesComparatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
          ),
        ),
      ]),
      key: v.intersect([
        SearchResourcesSimpleCriterionKeySchema,
        v.pipe(v.any(), v.description('The property to use in the condition.')),
      ]),
      values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array that lists one or more values to use in the condition. If you specify multiple values, Amazon Macie uses OR logic to join the values. Valid values for each supported property (key) are:</p> <ul><li><p>ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services account that owns the resource.</p></li> <li><p>S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketpublicaccess-effectivepermission">BucketPublicAccess.effectivePermission</a> property of an S3 bucket.</p></li> <li><p>S3_BUCKET_NAME - A string that represents the name of an S3 bucket.</p></li> <li><p>S3_BUCKET_SHARED_ACCESS - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketmetadata-sharedaccess">BucketMetadata.sharedAccess</a> property of an S3 bucket.</p></li></ul> <p>Values are case sensitive. Also, Macie doesn\'t support use of partial values or wildcard characters in values.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a property-based filter condition that determines which Amazon Web Services resources are included or excluded from the query results.',
  ),
)

export type SearchResourcesSimpleCriterion = v.InferOutput<
  typeof SearchResourcesSimpleCriterionSchema
>

export const SearchResourcesTagCriterionPairSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value for the tag key to use in the condition.')),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The tag value to use in the condition.')),
      ]),
    }),
  ),
  v.description(
    "Specifies a tag key, a tag value, or a tag key and value (as a pair) to use in a tag-based filter condition for a query. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based filter conditions.",
  ),
)

export type SearchResourcesTagCriterionPair = v.InferOutput<
  typeof SearchResourcesTagCriterionPairSchema
>

export const ListOfSearchResourcesTagCriterionPairSchema = v.array(
  SearchResourcesTagCriterionPairSchema,
)

export type ListOfSearchResourcesTagCriterionPair = v.InferOutput<
  typeof ListOfSearchResourcesTagCriterionPairSchema
>

export const SearchResourcesTagCriterionSchema = v.pipe(
  v.partial(
    v.object({
      comparator: v.intersect([
        SearchResourcesComparatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
          ),
        ),
      ]),
      tagValues: v.intersect([
        ListOfSearchResourcesTagCriterionPairSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys, tag values, or tag key and value pairs to use in the condition.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a tag-based filter condition that determines which Amazon Web Services resources are included or excluded from the query results.',
  ),
)

export type SearchResourcesTagCriterion = v.InferOutput<typeof SearchResourcesTagCriterionSchema>

export const SearchResourcesCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      simpleCriterion: v.intersect([
        SearchResourcesSimpleCriterionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A property-based condition that defines a property, operator, and one or more values for including or excluding resources from the results.',
          ),
        ),
      ]),
      tagCriterion: v.intersect([
        SearchResourcesTagCriterionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag-based condition that defines an operator and tag keys, tag values, or tag key and value pairs for including or excluding resources from the results.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies a property- or tag-based filter condition for including or excluding Amazon Web Services resources from the query results.',
  ),
)

export type SearchResourcesCriteria = v.InferOutput<typeof SearchResourcesCriteriaSchema>

export const ListOfSearchResourcesCriteriaSchema = v.array(SearchResourcesCriteriaSchema)

export type ListOfSearchResourcesCriteria = v.InferOutput<
  typeof ListOfSearchResourcesCriteriaSchema
>

export const SearchResourcesCriteriaBlockSchema = v.pipe(
  v.partial(
    v.object({
      and: v.intersect([
        ListOfSearchResourcesCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects, one for each property- or tag-based condition that includes or excludes resources from the query results. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies property- and tag-based conditions that define filter criteria for including or excluding Amazon Web Services resources from the query results.',
  ),
)

export type SearchResourcesCriteriaBlock = v.InferOutput<typeof SearchResourcesCriteriaBlockSchema>

export const SearchResourcesSortAttributeNameSchema = v.pipe(
  v.picklist([
    'ACCOUNT_ID',
    'RESOURCE_NAME',
    'S3_CLASSIFIABLE_OBJECT_COUNT',
    'S3_CLASSIFIABLE_SIZE_IN_BYTES',
  ]),
  v.description('The property to sort the query results by. Valid values are:'),
)

export type SearchResourcesSortAttributeName = v.InferOutput<
  typeof SearchResourcesSortAttributeNameSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TestCustomDataIdentifierResponseSchema = v.partial(
  v.object({
    matchCount: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of occurrences of sample text that matched the criteria specified by the custom data identifier.',
        ),
      ),
    ]),
  }),
)

export type TestCustomDataIdentifierResponse = v.InferOutput<
  typeof TestCustomDataIdentifierResponseSchema
>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateAllowListResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the allow list.')),
    ]),
    id: v.intersect([
      StringMin22Max22PatternAZ0922Schema,
      v.pipe(v.any(), v.description('The unique identifier for the allow list.')),
    ]),
  }),
)

export type UpdateAllowListResponse = v.InferOutput<typeof UpdateAllowListResponseSchema>

export const UpdateAutomatedDiscoveryConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateAutomatedDiscoveryConfigurationResponse = v.InferOutput<
  typeof UpdateAutomatedDiscoveryConfigurationResponseSchema
>

export const UpdateClassificationJobResponseSchema = v.partial(v.object({}))

export type UpdateClassificationJobResponse = v.InferOutput<
  typeof UpdateClassificationJobResponseSchema
>

export const UpdateClassificationScopeResponseSchema = v.partial(v.object({}))

export type UpdateClassificationScopeResponse = v.InferOutput<
  typeof UpdateClassificationScopeResponseSchema
>

export const ClassificationScopeUpdateOperationSchema = v.pipe(
  v.picklist(['ADD', 'REPLACE', 'REMOVE']),
  v.description(
    'Specifies how to apply changes to the S3 bucket exclusion list defined by the classification scope for an Amazon Macie account. Valid values are:',
  ),
)

export type ClassificationScopeUpdateOperation = v.InferOutput<
  typeof ClassificationScopeUpdateOperationSchema
>

export const S3ClassificationScopeExclusionUpdateSchema = v.pipe(
  v.object({
    bucketNames: v.intersect([
      ListOfS3BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Depending on the value specified for the update operation (ClassificationScopeUpdateOperation), an array of strings that: lists the names of buckets to add or remove from the list, or specifies a new set of bucket names that overwrites all existing names in the list. Each string must be the full name of an S3 bucket. Values are case sensitive.',
        ),
      ),
    ]),
    operation: v.intersect([
      ClassificationScopeUpdateOperationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies how to apply the changes to the exclusion list. Valid values are:</p> <ul><li><p>ADD - Append the specified bucket names to the current list.</p></li> <li><p>REMOVE - Remove the specified bucket names from the current list.</p></li> <li><p>REPLACE - Overwrite the current list with the specified list of bucket names. If you specify this value, Amazon Macie removes all existing names from the list and adds all the specified names to the list.</p></li></ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies S3 buckets to add or remove from the exclusion list defined by the classification scope for an Amazon Macie account.',
  ),
)

export type S3ClassificationScopeExclusionUpdate = v.InferOutput<
  typeof S3ClassificationScopeExclusionUpdateSchema
>

export const UpdateFindingsFilterResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the filter that was updated.'),
      ),
    ]),
    id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the filter that was updated.')),
    ]),
  }),
)

export type UpdateFindingsFilterResponse = v.InferOutput<typeof UpdateFindingsFilterResponseSchema>

export const UpdateMacieSessionResponseSchema = v.partial(v.object({}))

export type UpdateMacieSessionResponse = v.InferOutput<typeof UpdateMacieSessionResponseSchema>

export const UpdateMemberSessionResponseSchema = v.partial(v.object({}))

export type UpdateMemberSessionResponse = v.InferOutput<typeof UpdateMemberSessionResponseSchema>

export const UpdateOrganizationConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateOrganizationConfigurationResponse = v.InferOutput<
  typeof UpdateOrganizationConfigurationResponseSchema
>

export const UpdateResourceProfileResponseSchema = v.partial(v.object({}))

export type UpdateResourceProfileResponse = v.InferOutput<
  typeof UpdateResourceProfileResponseSchema
>

export const UpdateResourceProfileDetectionsResponseSchema = v.partial(v.object({}))

export type UpdateResourceProfileDetectionsResponse = v.InferOutput<
  typeof UpdateResourceProfileDetectionsResponseSchema
>

export const SuppressDataIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the custom data identifier or managed data identifier that detected the type of sensitive data to exclude or include in the score.',
          ),
        ),
      ]),
      type: v.intersect([
        DataIdentifierTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for a custom data identifier; and, MANAGED, for a managed data identifier.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies a custom data identifier or managed data identifier that detected a type of sensitive data to start excluding or including in an S3 bucket's sensitivity score.",
  ),
)

export type SuppressDataIdentifier = v.InferOutput<typeof SuppressDataIdentifierSchema>

export const UpdateRevealConfigurationResponseSchema = v.partial(
  v.object({
    configuration: v.intersect([
      RevealConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new configuration settings and the status of the configuration for the account.',
        ),
      ),
    ]),
  }),
)

export type UpdateRevealConfigurationResponse = v.InferOutput<
  typeof UpdateRevealConfigurationResponseSchema
>

export const UpdateSensitivityInspectionTemplateResponseSchema = v.partial(v.object({}))

export type UpdateSensitivityInspectionTemplateResponse = v.InferOutput<
  typeof UpdateSensitivityInspectionTemplateResponseSchema
>

export const AcceptInvitationRequestSchema = v.object({
  administratorAccountId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID for the account that sent the invitation.',
        ),
      ),
    ]),
  ),
  invitationId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The unique identifier for the invitation to accept.')),
  ]),
  masterAccount: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
        ),
      ),
    ]),
  ),
})

export type AcceptInvitationRequest = v.InferOutput<typeof AcceptInvitationRequestSchema>

export const AccountDetailSchema = v.pipe(
  v.object({
    accountId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services account ID for the account.')),
    ]),
    email: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The email address for the account.')),
    ]),
  }),
  v.description(
    'Specifies the details of an account to associate with an Amazon Macie administrator account.',
  ),
)

export type AccountDetail = v.InferOutput<typeof AccountDetailSchema>

export const BatchGetCustomDataIdentifiersRequestSchema = v.partial(
  v.object({
    ids: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
        ),
      ),
    ]),
  }),
)

export type BatchGetCustomDataIdentifiersRequest = v.InferOutput<
  typeof BatchGetCustomDataIdentifiersRequestSchema
>

export const BucketCriteriaSchema = v.pipe(
  v.record(v.string(), BucketCriteriaAdditionalPropertiesSchema),
  v.description(
    'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
  ),
)

export type BucketCriteria = v.InferOutput<typeof BucketCriteriaSchema>

export const BucketSortCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      attributeName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
          ),
        ),
      ]),
      orderBy: v.intersect([
        OrderBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies criteria for sorting the results of a query for information about S3 buckets.',
  ),
)

export type BucketSortCriteria = v.InferOutput<typeof BucketSortCriteriaSchema>

export const CreateAllowListRequestSchema = v.object({
  clientToken: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
  criteria: v.intersect([
    AllowListCriteriaSchema,
    v.pipe(
      v.any(),
      v.description(
        'The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression (regex) that defines a text pattern to ignore.',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      StringMin1Max512PatternSSSchema,
      v.pipe(
        v.any(),
        v.description(
          'A custom description of the allow list. The description can contain as many as 512 characters.',
        ),
      ),
    ]),
  ),
  name: v.intersect([
    StringMin1Max128PatternSchema,
    v.pipe(
      v.any(),
      v.description(
        'A custom name for the allow list. The name can contain as many as 128 characters.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map of key-value pairs that specifies the tags to associate with the allow list.</p> <p>An allow list can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateAllowListRequest = v.InferOutput<typeof CreateAllowListRequestSchema>

export const CreateClassificationJobRequestSchema = v.object({
  allowListIds: v.optional(
    v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
        ),
      ),
    ]),
  ),
  clientToken: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
  customDataIdentifierIds: v.optional(
    v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
        ),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A custom description of the job. The description can contain as many as 200 characters.',
        ),
      ),
    ]),
  ),
  initialRun: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
        ),
      ),
    ]),
  ),
  jobType: v.intersect([
    JobTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The schedule for running the job. Valid values are:</p> <ul><li><p>ONE_TIME - Run the job only once. If you specify this value, don't specify a value for the scheduleFrequency property.</p></li> <li><p>SCHEDULED - Run the job on a daily, weekly, or monthly basis. If you specify this value, use the scheduleFrequency property to define the recurrence pattern for the job.</p></li></ul>",
      ),
    ),
  ]),
  managedDataIdentifierIds: v.optional(
    v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
        ),
      ),
    ]),
  ),
  managedDataIdentifierSelector: v.optional(
    v.intersect([
      ManagedDataIdentifierSelectorSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The selection type to apply when determining which managed data identifiers the job uses to analyze data. Valid values are:</p> <ul><li><p>ALL - Use all the managed data identifiers that Amazon Macie provides. If you specify this value, don't specify any values for the managedDataIdentifierIds property.</p></li> <li><p>EXCLUDE - Use all the managed data identifiers that Macie provides except the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>INCLUDE - Use only the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>NONE - Don't use any managed data identifiers. If you specify this value, specify at least one custom data identifier for the job (customDataIdentifierIds) and don't specify any values for the managedDataIdentifierIds property.</p></li></ul> <p>If you don't specify a value for this property, the job uses all managed data identifiers. If you don't specify a value for this property or you specify ALL or EXCLUDE for a recurring job, the job also uses new managed data identifiers as they are released.</p>",
        ),
      ),
    ]),
  ),
  name: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('A custom name for the job. The name can contain as many as 500 characters.'),
    ),
  ]),
  s3JobDefinition: v.intersect([
    S3JobDefinitionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The S3 buckets that contain the objects to analyze, and the scope of that analysis.',
      ),
    ),
  ]),
  samplingPercentage: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
        ),
      ),
    ]),
  ),
  scheduleFrequency: v.optional(
    v.intersect([
      JobScheduleFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          "The recurrence pattern for running the job. To run the job only once, don't specify a value for this property and set the value for the jobType property to ONE_TIME.",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map of key-value pairs that specifies the tags to associate with the job.</p> <p>A job can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateClassificationJobRequest = v.InferOutput<
  typeof CreateClassificationJobRequestSchema
>

export const CreateCustomDataIdentifierRequestSchema = v.object({
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        ),
      ),
    ]),
  ),
  ignoreWords: v.optional(
    v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        ),
      ),
    ]),
  ),
  keywords: v.optional(
    v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        ),
      ),
    ]),
  ),
  maximumMatchDistance: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
        ),
      ),
    ]),
  ),
  name: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
    ),
  ]),
  regex: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      ),
    ),
  ]),
  severityLevels: v.optional(
    v.intersect([
      SeverityLevelListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie assigns the MEDIUM severity to those findings.</p>",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map of key-value pairs that specifies the tags to associate with the custom data identifier.</p> <p>A custom data identifier can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateCustomDataIdentifierRequest = v.InferOutput<
  typeof CreateCustomDataIdentifierRequestSchema
>

export const CreateFindingsFilterRequestSchema = v.object({
  action: v.intersect([
    FindingsFilterActionSchema,
    v.pipe(
      v.any(),
      v.description(
        "The action to perform on findings that match the filter criteria (findingCriteria). Valid values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        ),
      ),
    ]),
  ),
  findingCriteria: v.intersect([
    FindingCriteriaSchema,
    v.pipe(v.any(), v.description('The criteria to use to filter findings.')),
  ]),
  name: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
    ),
  ]),
  position: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map of key-value pairs that specifies the tags to associate with the filter.</p> <p>A findings filter can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateFindingsFilterRequest = v.InferOutput<typeof CreateFindingsFilterRequestSchema>

export const CreateInvitationsRequestSchema = v.object({
  accountIds: v.intersect([
    ListOfStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
      ),
    ),
  ]),
  disableEmailNotification: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
        ),
      ),
    ]),
  ),
  message: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
        ),
      ),
    ]),
  ),
})

export type CreateInvitationsRequest = v.InferOutput<typeof CreateInvitationsRequestSchema>

export const CreateMemberRequestSchema = v.object({
  account: v.intersect([
    AccountDetailSchema,
    v.pipe(
      v.any(),
      v.description('The details of the account to associate with the administrator account.'),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map of key-value pairs that specifies the tags to associate with the account in Amazon Macie.</p> <p>An account can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateMemberRequest = v.InferOutput<typeof CreateMemberRequestSchema>

export const ListOfFindingTypeSchema = v.array(FindingTypeSchema)

export type ListOfFindingType = v.InferOutput<typeof ListOfFindingTypeSchema>

export const CreateSampleFindingsRequestSchema = v.partial(
  v.object({
    findingTypes: v.intersect([
      ListOfFindingTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
        ),
      ),
    ]),
  }),
)

export type CreateSampleFindingsRequest = v.InferOutput<typeof CreateSampleFindingsRequestSchema>

export const DeclineInvitationsRequestSchema = v.object({
  accountIds: v.intersect([
    ListOfStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
      ),
    ),
  ]),
})

export type DeclineInvitationsRequest = v.InferOutput<typeof DeclineInvitationsRequestSchema>

export const DeleteAllowListRequestSchema = v.partial(v.object({}))

export type DeleteAllowListRequest = v.InferOutput<typeof DeleteAllowListRequestSchema>

export const DeleteCustomDataIdentifierRequestSchema = v.partial(v.object({}))

export type DeleteCustomDataIdentifierRequest = v.InferOutput<
  typeof DeleteCustomDataIdentifierRequestSchema
>

export const DeleteFindingsFilterRequestSchema = v.partial(v.object({}))

export type DeleteFindingsFilterRequest = v.InferOutput<typeof DeleteFindingsFilterRequestSchema>

export const DeleteInvitationsRequestSchema = v.object({
  accountIds: v.intersect([
    ListOfStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
      ),
    ),
  ]),
})

export type DeleteInvitationsRequest = v.InferOutput<typeof DeleteInvitationsRequestSchema>

export const DeleteMemberRequestSchema = v.partial(v.object({}))

export type DeleteMemberRequest = v.InferOutput<typeof DeleteMemberRequestSchema>

export const DescribeBucketsRequestSchema = v.partial(
  v.object({
    criteria: v.intersect([
      BucketCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to use to filter the query results.')),
    ]),
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to include in each page of the response. The default value is 50.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
    ]),
    sortCriteria: v.intersect([
      BucketSortCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to use to sort the query results.')),
    ]),
  }),
)

export type DescribeBucketsRequest = v.InferOutput<typeof DescribeBucketsRequestSchema>

export const DescribeClassificationJobRequestSchema = v.partial(v.object({}))

export type DescribeClassificationJobRequest = v.InferOutput<
  typeof DescribeClassificationJobRequestSchema
>

export const DescribeOrganizationConfigurationRequestSchema = v.partial(v.object({}))

export type DescribeOrganizationConfigurationRequest = v.InferOutput<
  typeof DescribeOrganizationConfigurationRequestSchema
>

export const DisableMacieRequestSchema = v.partial(v.object({}))

export type DisableMacieRequest = v.InferOutput<typeof DisableMacieRequestSchema>

export const DisableOrganizationAdminAccountRequestSchema = v.partial(v.object({}))

export type DisableOrganizationAdminAccountRequest = v.InferOutput<
  typeof DisableOrganizationAdminAccountRequestSchema
>

export const DisassociateFromAdministratorAccountRequestSchema = v.partial(v.object({}))

export type DisassociateFromAdministratorAccountRequest = v.InferOutput<
  typeof DisassociateFromAdministratorAccountRequestSchema
>

export const DisassociateFromMasterAccountRequestSchema = v.partial(v.object({}))

export type DisassociateFromMasterAccountRequest = v.InferOutput<
  typeof DisassociateFromMasterAccountRequestSchema
>

export const DisassociateMemberRequestSchema = v.partial(v.object({}))

export type DisassociateMemberRequest = v.InferOutput<typeof DisassociateMemberRequestSchema>

export const EnableMacieRequestSchema = v.partial(
  v.object({
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    findingPublishingFrequency: v.intersect([
      FindingPublishingFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies how often to publish updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
        ),
      ),
    ]),
    status: v.intersect([
      MacieStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the new status for the account. To enable Amazon Macie and start all Macie activities for the account, set this value to ENABLED.',
        ),
      ),
    ]),
  }),
)

export type EnableMacieRequest = v.InferOutput<typeof EnableMacieRequestSchema>

export const EnableOrganizationAdminAccountRequestSchema = v.object({
  adminAccountId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
})

export type EnableOrganizationAdminAccountRequest = v.InferOutput<
  typeof EnableOrganizationAdminAccountRequestSchema
>

export const FindingStatisticsSortCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      attributeName: v.intersect([
        FindingStatisticsSortAttributeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
          ),
        ),
      ]),
      orderBy: v.intersect([
        OrderBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
  ),
)

export type FindingStatisticsSortCriteria = v.InferOutput<
  typeof FindingStatisticsSortCriteriaSchema
>

export const GetAdministratorAccountRequestSchema = v.partial(v.object({}))

export type GetAdministratorAccountRequest = v.InferOutput<
  typeof GetAdministratorAccountRequestSchema
>

export const GetAllowListRequestSchema = v.partial(v.object({}))

export type GetAllowListRequest = v.InferOutput<typeof GetAllowListRequestSchema>

export const GetAutomatedDiscoveryConfigurationRequestSchema = v.partial(v.object({}))

export type GetAutomatedDiscoveryConfigurationRequest = v.InferOutput<
  typeof GetAutomatedDiscoveryConfigurationRequestSchema
>

export const GetBucketStatisticsRequestSchema = v.partial(
  v.object({
    accountId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the Amazon Web Services account.')),
    ]),
  }),
)

export type GetBucketStatisticsRequest = v.InferOutput<typeof GetBucketStatisticsRequestSchema>

export const GetClassificationExportConfigurationRequestSchema = v.partial(v.object({}))

export type GetClassificationExportConfigurationRequest = v.InferOutput<
  typeof GetClassificationExportConfigurationRequestSchema
>

export const GetClassificationScopeRequestSchema = v.partial(v.object({}))

export type GetClassificationScopeRequest = v.InferOutput<
  typeof GetClassificationScopeRequestSchema
>

export const GetCustomDataIdentifierRequestSchema = v.partial(v.object({}))

export type GetCustomDataIdentifierRequest = v.InferOutput<
  typeof GetCustomDataIdentifierRequestSchema
>

export const GroupBySchema = v.picklist([
  'resourcesAffected.s3Bucket.name',
  'type',
  'classificationDetails.jobId',
  'severity.description',
])

export type GroupBy = v.InferOutput<typeof GroupBySchema>

export const GetFindingStatisticsRequestSchema = v.object({
  findingCriteria: v.optional(
    v.intersect([
      FindingCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to use to filter the query results.')),
    ]),
  ),
  groupBy: v.intersect([
    GroupBySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
      ),
    ),
  ]),
  size: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of items to include in each page of the response.'),
      ),
    ]),
  ),
  sortCriteria: v.optional(
    v.intersect([
      FindingStatisticsSortCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to use to sort the query results.')),
    ]),
  ),
})

export type GetFindingStatisticsRequest = v.InferOutput<typeof GetFindingStatisticsRequestSchema>

export const GetFindingsFilterRequestSchema = v.partial(v.object({}))

export type GetFindingsFilterRequest = v.InferOutput<typeof GetFindingsFilterRequestSchema>

export const GetFindingsPublicationConfigurationRequestSchema = v.partial(v.object({}))

export type GetFindingsPublicationConfigurationRequest = v.InferOutput<
  typeof GetFindingsPublicationConfigurationRequestSchema
>

export const SortCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      attributeName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
          ),
        ),
      ]),
      orderBy: v.intersect([
        OrderBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies criteria for sorting the results of a request for findings.'),
)

export type SortCriteria = v.InferOutput<typeof SortCriteriaSchema>

export const GetFindingsRequestSchema = v.object({
  findingIds: v.intersect([
    ListOfStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
      ),
    ),
  ]),
  sortCriteria: v.optional(
    v.intersect([
      SortCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria for sorting the results of the request.')),
    ]),
  ),
})

export type GetFindingsRequest = v.InferOutput<typeof GetFindingsRequestSchema>

export const GetInvitationsCountRequestSchema = v.partial(v.object({}))

export type GetInvitationsCountRequest = v.InferOutput<typeof GetInvitationsCountRequestSchema>

export const GetMacieSessionRequestSchema = v.partial(v.object({}))

export type GetMacieSessionRequest = v.InferOutput<typeof GetMacieSessionRequestSchema>

export const GetMasterAccountRequestSchema = v.partial(v.object({}))

export type GetMasterAccountRequest = v.InferOutput<typeof GetMasterAccountRequestSchema>

export const GetMemberRequestSchema = v.partial(v.object({}))

export type GetMemberRequest = v.InferOutput<typeof GetMemberRequestSchema>

export const GetResourceProfileRequestSchema = v.partial(v.object({}))

export type GetResourceProfileRequest = v.InferOutput<typeof GetResourceProfileRequestSchema>

export const GetRevealConfigurationRequestSchema = v.partial(v.object({}))

export type GetRevealConfigurationRequest = v.InferOutput<
  typeof GetRevealConfigurationRequestSchema
>

export const GetSensitiveDataOccurrencesAvailabilityRequestSchema = v.partial(v.object({}))

export type GetSensitiveDataOccurrencesAvailabilityRequest = v.InferOutput<
  typeof GetSensitiveDataOccurrencesAvailabilityRequestSchema
>

export const GetSensitiveDataOccurrencesRequestSchema = v.partial(v.object({}))

export type GetSensitiveDataOccurrencesRequest = v.InferOutput<
  typeof GetSensitiveDataOccurrencesRequestSchema
>

export const GetSensitivityInspectionTemplateRequestSchema = v.partial(v.object({}))

export type GetSensitivityInspectionTemplateRequest = v.InferOutput<
  typeof GetSensitivityInspectionTemplateRequestSchema
>

export const ListOfUsageStatisticsFilterSchema = v.array(UsageStatisticsFilterSchema)

export type ListOfUsageStatisticsFilter = v.InferOutput<typeof ListOfUsageStatisticsFilterSchema>

export const UsageStatisticsSortBySchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        UsageStatisticsSortKeySchema,
        v.pipe(v.any(), v.description('The field to sort the results by.')),
      ]),
      orderBy: v.intersect([
        OrderBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
  ),
)

export type UsageStatisticsSortBy = v.InferOutput<typeof UsageStatisticsSortBySchema>

export const GetUsageStatisticsRequestSchema = v.partial(
  v.object({
    filterBy: v.intersect([
      ListOfUsageStatisticsFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of items to include in each page of the response.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
    ]),
    sortBy: v.intersect([
      UsageStatisticsSortBySchema,
      v.pipe(v.any(), v.description('The criteria to use to sort the query results.')),
    ]),
    timeRange: v.intersect([
      TimeRangeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The inclusive time period to query usage data for. Valid values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days. If you don't specify a value, Amazon Macie provides usage data for the preceding 30 days.",
        ),
      ),
    ]),
  }),
)

export type GetUsageStatisticsRequest = v.InferOutput<typeof GetUsageStatisticsRequestSchema>

export const GetUsageTotalsRequestSchema = v.partial(v.object({}))

export type GetUsageTotalsRequest = v.InferOutput<typeof GetUsageTotalsRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAllowListsRequestSchema = v.partial(v.object({}))

export type ListAllowListsRequest = v.InferOutput<typeof ListAllowListsRequestSchema>

export const ListJobsFilterCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      excludes: v.intersect([
        ListOfListJobsFilterTermSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects, one for each condition that determines which jobs to exclude from the results.',
          ),
        ),
      ]),
      includes: v.intersect([
        ListOfListJobsFilterTermSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects, one for each condition that determines which jobs to include in the results.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies criteria for filtering the results of a request for information about classification jobs.',
  ),
)

export type ListJobsFilterCriteria = v.InferOutput<typeof ListJobsFilterCriteriaSchema>

export const ListJobsSortCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      attributeName: v.intersect([
        ListJobsSortAttributeNameSchema,
        v.pipe(v.any(), v.description('The property to sort the results by.')),
      ]),
      orderBy: v.intersect([
        OrderBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies criteria for sorting the results of a request for information about classification jobs.',
  ),
)

export type ListJobsSortCriteria = v.InferOutput<typeof ListJobsSortCriteriaSchema>

export const ListClassificationJobsRequestSchema = v.partial(
  v.object({
    filterCriteria: v.intersect([
      ListJobsFilterCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to use to filter the results.')),
    ]),
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of items to include in each page of the response.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
    ]),
    sortCriteria: v.intersect([
      ListJobsSortCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to use to sort the results.')),
    ]),
  }),
)

export type ListClassificationJobsRequest = v.InferOutput<
  typeof ListClassificationJobsRequestSchema
>

export const ListClassificationScopesRequestSchema = v.partial(v.object({}))

export type ListClassificationScopesRequest = v.InferOutput<
  typeof ListClassificationScopesRequestSchema
>

export const ListCustomDataIdentifiersRequestSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of items to include in each page of the response.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
    ]),
  }),
)

export type ListCustomDataIdentifiersRequest = v.InferOutput<
  typeof ListCustomDataIdentifiersRequestSchema
>

export const ListFindingsFiltersRequestSchema = v.partial(v.object({}))

export type ListFindingsFiltersRequest = v.InferOutput<typeof ListFindingsFiltersRequestSchema>

export const ListFindingsRequestSchema = v.partial(
  v.object({
    findingCriteria: v.intersect([
      FindingCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to use to filter the results.')),
    ]),
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of items to include in each page of the response.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
    ]),
    sortCriteria: v.intersect([
      SortCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to use to sort the results.')),
    ]),
  }),
)

export type ListFindingsRequest = v.InferOutput<typeof ListFindingsRequestSchema>

export const ListInvitationsRequestSchema = v.partial(v.object({}))

export type ListInvitationsRequest = v.InferOutput<typeof ListInvitationsRequestSchema>

export const ListManagedDataIdentifiersRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
    ]),
  }),
)

export type ListManagedDataIdentifiersRequest = v.InferOutput<
  typeof ListManagedDataIdentifiersRequestSchema
>

export const ListMembersRequestSchema = v.partial(v.object({}))

export type ListMembersRequest = v.InferOutput<typeof ListMembersRequestSchema>

export const ListOrganizationAdminAccountsRequestSchema = v.partial(v.object({}))

export type ListOrganizationAdminAccountsRequest = v.InferOutput<
  typeof ListOrganizationAdminAccountsRequestSchema
>

export const ListResourceProfileArtifactsRequestSchema = v.partial(v.object({}))

export type ListResourceProfileArtifactsRequest = v.InferOutput<
  typeof ListResourceProfileArtifactsRequestSchema
>

export const ListResourceProfileDetectionsRequestSchema = v.partial(v.object({}))

export type ListResourceProfileDetectionsRequest = v.InferOutput<
  typeof ListResourceProfileDetectionsRequestSchema
>

export const ListSensitivityInspectionTemplatesRequestSchema = v.partial(v.object({}))

export type ListSensitivityInspectionTemplatesRequest = v.InferOutput<
  typeof ListSensitivityInspectionTemplatesRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutClassificationExportConfigurationRequestSchema = v.object({
  configuration: v.intersect([
    ClassificationExportConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The location to store data classification results in, and the encryption settings to use when storing results in that location.',
      ),
    ),
  ]),
})

export type PutClassificationExportConfigurationRequest = v.InferOutput<
  typeof PutClassificationExportConfigurationRequestSchema
>

export const PutFindingsPublicationConfigurationRequestSchema = v.partial(
  v.object({
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    securityHubConfiguration: v.intersect([
      SecurityHubConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings that determine which findings to publish to Security Hub.',
        ),
      ),
    ]),
  }),
)

export type PutFindingsPublicationConfigurationRequest = v.InferOutput<
  typeof PutFindingsPublicationConfigurationRequestSchema
>

export const S3ClassificationScopeUpdateSchema = v.pipe(
  v.object({
    excludes: v.intersect([
      S3ClassificationScopeExclusionUpdateSchema,
      v.pipe(v.any(), v.description('The names of the S3 buckets to add or remove from the list.')),
    ]),
  }),
  v.description(
    'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
  ),
)

export type S3ClassificationScopeUpdate = v.InferOutput<typeof S3ClassificationScopeUpdateSchema>

export const SearchResourcesBucketCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      excludes: v.intersect([
        SearchResourcesCriteriaBlockSchema,
        v.pipe(
          v.any(),
          v.description(
            'The property- and tag-based conditions that determine which buckets to exclude from the results.',
          ),
        ),
      ]),
      includes: v.intersect([
        SearchResourcesCriteriaBlockSchema,
        v.pipe(
          v.any(),
          v.description(
            'The property- and tag-based conditions that determine which buckets to include in the results.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
  ),
)

export type SearchResourcesBucketCriteria = v.InferOutput<
  typeof SearchResourcesBucketCriteriaSchema
>

export const SearchResourcesSortCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      attributeName: v.intersect([
        SearchResourcesSortAttributeNameSchema,
        v.pipe(v.any(), v.description('The property to sort the results by.')),
      ]),
      orderBy: v.intersect([
        OrderBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
  ),
)

export type SearchResourcesSortCriteria = v.InferOutput<typeof SearchResourcesSortCriteriaSchema>

export const SearchResourcesRequestSchema = v.partial(
  v.object({
    bucketCriteria: v.intersect([
      SearchResourcesBucketCriteriaSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filter conditions that determine which S3 buckets to include or exclude from the query results.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to include in each page of the response. The default value is 50.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
    ]),
    sortCriteria: v.intersect([
      SearchResourcesSortCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to use to sort the results.')),
    ]),
  }),
)

export type SearchResourcesRequest = v.InferOutput<typeof SearchResourcesRequestSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A map of key-value pairs that specifies the tags to associate with the resource.</p> <p>A resource can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TestCustomDataIdentifierRequestSchema = v.object({
  ignoreWords: v.optional(
    v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        ),
      ),
    ]),
  ),
  keywords: v.optional(
    v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        ),
      ),
    ]),
  ),
  maximumMatchDistance: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
        ),
      ),
    ]),
  ),
  regex: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      ),
    ),
  ]),
  sampleText: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
      ),
    ),
  ]),
})

export type TestCustomDataIdentifierRequest = v.InferOutput<
  typeof TestCustomDataIdentifierRequestSchema
>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAllowListRequestSchema = v.object({
  criteria: v.intersect([
    AllowListCriteriaSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression that defines a text pattern to ignore (regex).</p> <p>You can change a list's underlying criteria, such as the name of the S3 object or the regular expression to use. However, you can't change the type from s3WordsList to regex or the other way around.</p>",
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      StringMin1Max512PatternSSSchema,
      v.pipe(
        v.any(),
        v.description(
          'A custom description of the allow list. The description can contain as many as 512 characters.',
        ),
      ),
    ]),
  ),
  name: v.intersect([
    StringMin1Max128PatternSchema,
    v.pipe(
      v.any(),
      v.description(
        'A custom name for the allow list. The name can contain as many as 128 characters.',
      ),
    ),
  ]),
})

export type UpdateAllowListRequest = v.InferOutput<typeof UpdateAllowListRequestSchema>

export const UpdateAutomatedDiscoveryConfigurationRequestSchema = v.object({
  status: v.intersect([
    AutomatedDiscoveryStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The new status of automated sensitive data discovery for the account. Valid values are: ENABLED, start or resume automated sensitive data discovery activities for the account; and, DISABLED, stop performing automated sensitive data discovery activities for the account.</p> <p>When you enable automated sensitive data discovery for the first time, Amazon Macie uses default configuration settings to determine which data sources to analyze and which managed data identifiers to use. To change these settings, use the UpdateClassificationScope and UpdateSensitivityInspectionTemplate operations, respectively. If you change the settings and subsequently disable the configuration, Amazon Macie retains your changes.</p>',
      ),
    ),
  ]),
})

export type UpdateAutomatedDiscoveryConfigurationRequest = v.InferOutput<
  typeof UpdateAutomatedDiscoveryConfigurationRequestSchema
>

export const UpdateClassificationJobRequestSchema = v.object({
  jobStatus: v.intersect([
    JobStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The new status for the job. Valid values are:</p> <ul><li><p>CANCELLED - Stops the job permanently and cancels it. This value is valid only if the job's current status is IDLE, PAUSED, RUNNING, or USER_PAUSED.</p> <p>If you specify this value and the job's current status is RUNNING, Amazon Macie immediately begins to stop all processing tasks for the job. You can't resume or restart a job after you cancel it.</p></li> <li><p>RUNNING - Resumes the job. This value is valid only if the job's current status is USER_PAUSED.</p> <p>If you paused the job while it was actively running and you specify this value less than 30 days after you paused the job, Macie immediately resumes processing from the point where you paused the job. Otherwise, Macie resumes the job according to the schedule and other settings for the job.</p></li> <li><p>USER_PAUSED - Pauses the job temporarily. This value is valid only if the job's current status is IDLE, PAUSED, or RUNNING. If you specify this value and the job's current status is RUNNING, Macie immediately begins to pause all processing tasks for the job.</p> <p>If you pause a one-time job and you don't resume it within 30 days, the job expires and Macie cancels the job. If you pause a recurring job when its status is RUNNING and you don't resume it within 30 days, the job run expires and Macie cancels the run. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
      ),
    ),
  ]),
})

export type UpdateClassificationJobRequest = v.InferOutput<
  typeof UpdateClassificationJobRequestSchema
>

export const UpdateClassificationScopeRequestSchema = v.partial(
  v.object({
    s3: v.intersect([
      S3ClassificationScopeUpdateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The S3 buckets to add or remove from the exclusion list defined by the classification scope.',
        ),
      ),
    ]),
  }),
)

export type UpdateClassificationScopeRequest = v.InferOutput<
  typeof UpdateClassificationScopeRequestSchema
>

export const UpdateFindingsFilterRequestSchema = v.partial(
  v.object({
    action: v.intersect([
      FindingsFilterActionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The action to perform on findings that match the filter criteria (findingCriteria). Valid values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
        ),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    description: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        ),
      ),
    ]),
    findingCriteria: v.intersect([
      FindingCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to use to filter findings.')),
    ]),
    name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        ),
      ),
    ]),
    position: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        ),
      ),
    ]),
  }),
)

export type UpdateFindingsFilterRequest = v.InferOutput<typeof UpdateFindingsFilterRequestSchema>

export const UpdateMacieSessionRequestSchema = v.partial(
  v.object({
    findingPublishingFrequency: v.intersect([
      FindingPublishingFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies how often to publish updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
        ),
      ),
    ]),
    status: v.intersect([
      MacieStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a new status for the account. Valid values are: ENABLED, resume all Amazon Macie activities for the account; and, PAUSED, suspend all Macie activities for the account.',
        ),
      ),
    ]),
  }),
)

export type UpdateMacieSessionRequest = v.InferOutput<typeof UpdateMacieSessionRequestSchema>

export const UpdateMemberSessionRequestSchema = v.object({
  status: v.intersect([
    MacieStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the new status for the account. Valid values are: ENABLED, resume all Amazon Macie activities for the account; and, PAUSED, suspend all Macie activities for the account.',
      ),
    ),
  ]),
})

export type UpdateMemberSessionRequest = v.InferOutput<typeof UpdateMemberSessionRequestSchema>

export const UpdateOrganizationConfigurationRequestSchema = v.object({
  autoEnable: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
      ),
    ),
  ]),
})

export type UpdateOrganizationConfigurationRequest = v.InferOutput<
  typeof UpdateOrganizationConfigurationRequestSchema
>

export const ListOfSuppressDataIdentifierSchema = v.array(SuppressDataIdentifierSchema)

export type ListOfSuppressDataIdentifier = v.InferOutput<typeof ListOfSuppressDataIdentifierSchema>

export const UpdateResourceProfileDetectionsRequestSchema = v.partial(
  v.object({
    suppressDataIdentifiers: v.intersect([
      ListOfSuppressDataIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
        ),
      ),
    ]),
  }),
)

export type UpdateResourceProfileDetectionsRequest = v.InferOutput<
  typeof UpdateResourceProfileDetectionsRequestSchema
>

export const UpdateResourceProfileRequestSchema = v.partial(
  v.object({
    sensitivityScoreOverride: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateResourceProfileRequest = v.InferOutput<typeof UpdateResourceProfileRequestSchema>

export const UpdateRevealConfigurationRequestSchema = v.object({
  configuration: v.intersect([
    RevealConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The new configuration settings and the status of the configuration for the account.',
      ),
    ),
  ]),
})

export type UpdateRevealConfigurationRequest = v.InferOutput<
  typeof UpdateRevealConfigurationRequestSchema
>

export const UpdateSensitivityInspectionTemplateRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A custom description of the template. The description can contain as many as 200 characters.',
        ),
      ),
    ]),
    excludes: v.intersect([
      SensitivityInspectionTemplateExcludesSchema,
      v.pipe(
        v.any(),
        v.description(
          " <p>The managed data identifiers to explicitly exclude (not use) when analyzing data.</p> <p>To exclude an allow list or custom data identifier that's currently included by the template, update the values for the SensitivityInspectionTemplateIncludes.allowListIds and SensitivityInspectionTemplateIncludes.customDataIdentifierIds properties, respectively.</p>",
        ),
      ),
    ]),
    includes: v.intersect([
      SensitivityInspectionTemplateIncludesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The allow lists, custom data identifiers, and managed data identifiers to include (use) when analyzing data.',
        ),
      ),
    ]),
  }),
)

export type UpdateSensitivityInspectionTemplateRequest = v.InferOutput<
  typeof UpdateSensitivityInspectionTemplateRequestSchema
>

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

export const postInvitationsAcceptHandler = defineHandler({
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
    administratorAccountId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Amazon Web Services account ID for the account that sent the invitation.',
        ),
      ),
    ),
    invitationId: v.pipe(
      v.string(),
      v.description('The unique identifier for the invitation to accept.'),
    ),
    masterAccount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
        ),
      ),
    ),
  }),
  response: AcceptInvitationResponseSchema,
})

export const getInvitationsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
      nextToken: v.string(),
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
  response: ListInvitationsResponseSchema,
})

export const postInvitationsHandler = defineHandler({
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
    accountIds: v.pipe(
      v.array(StringSchema),
      v.description(
        'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
      ),
    ),
    disableEmailNotification: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
        ),
      ),
    ),
  }),
  response: CreateInvitationsResponseSchema,
})

export const postInvitationsDeclineHandler = defineHandler({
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
    accountIds: v.pipe(
      v.array(StringSchema),
      v.description(
        'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
      ),
    ),
  }),
  response: DeclineInvitationsResponseSchema,
})

export const postInvitationsDeleteHandler = defineHandler({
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
    accountIds: v.pipe(
      v.array(StringSchema),
      v.description(
        'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
      ),
    ),
  }),
  response: DeleteInvitationsResponseSchema,
})

export const getInvitationsCountHandler = defineHandler({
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
  response: GetInvitationsCountResponseSchema,
})

export const postCustomDataIdentifiersGetHandler = defineHandler({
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
      ids: v.pipe(
        v.array(StringSchema),
        v.description(
          'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
        ),
      ),
    }),
  ),
  response: BatchGetCustomDataIdentifiersResponseSchema,
})

export const postCustomDataIdentifiersHandler = defineHandler({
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
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        ),
      ),
    ),
    ignoreWords: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        ),
      ),
    ),
    keywords: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        ),
      ),
    ),
    maximumMatchDistance: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
    ),
    regex: v.pipe(
      v.string(),
      v.description(
        'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      ),
    ),
    severityLevels: v.optional(
      v.pipe(
        v.array(SeverityLevelSchema),
        v.description(
          "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
        ),
      ),
    ),
  }),
  response: CreateCustomDataIdentifierResponseSchema,
})

export const getCustomDataIdentifiersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: GetCustomDataIdentifierResponseSchema,
})

export const deleteCustomDataIdentifiersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: DeleteCustomDataIdentifierResponseSchema,
})

export const postCustomDataIdentifiersListHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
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
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of items to include in each page of the response.'),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
    }),
  ),
  response: ListCustomDataIdentifiersResponseSchema,
})

export const postCustomDataIdentifiersTestHandler = defineHandler({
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
    ignoreWords: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        ),
      ),
    ),
    keywords: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        ),
      ),
    ),
    maximumMatchDistance: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
        ),
      ),
    ),
    regex: v.pipe(
      v.string(),
      v.description(
        'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      ),
    ),
    sampleText: v.pipe(
      v.string(),
      v.description(
        'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
      ),
    ),
  }),
  response: TestCustomDataIdentifierResponseSchema,
})

export const getAllowListsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
      nextToken: v.string(),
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
  response: ListAllowListsResponseSchema,
})

export const postAllowListsHandler = defineHandler({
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
    clientToken: v.pipe(
      v.string(),
      v.description(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
    ),
    criteria: v.pipe(
      v.partial(
        v.object({
          regex: v.intersect([
            StringMin1Max512PatternSSSchema,
            v.pipe(
              v.any(),
              v.description(
                'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
              ),
            ),
          ]),
          s3WordsList: v.intersect([
            S3WordsListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The location and name of the S3 object that lists specific text to ignore.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
        v.description(
          'A custom description of the allow list. The description can contain as many as 512 characters.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'A custom name for the allow list. The name can contain as many as 128 characters.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
        ),
      ),
    ),
  }),
  response: CreateAllowListResponseSchema,
})

export const getAllowListsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: GetAllowListResponseSchema,
})

export const putAllowListsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
    criteria: v.pipe(
      v.partial(
        v.object({
          regex: v.intersect([
            StringMin1Max512PatternSSSchema,
            v.pipe(
              v.any(),
              v.description(
                'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
              ),
            ),
          ]),
          s3WordsList: v.intersect([
            S3WordsListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The location and name of the S3 object that lists specific text to ignore.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
        v.description(
          'A custom description of the allow list. The description can contain as many as 512 characters.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'A custom name for the allow list. The name can contain as many as 128 characters.',
      ),
    ),
  }),
  response: UpdateAllowListResponseSchema,
})

export const deleteAllowListsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ ignoreJobChecks: v.string() })),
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
  response: DeleteAllowListResponseSchema,
})

export const postJobsHandler = defineHandler({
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
    allowListIds: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
        ),
      ),
    ),
    clientToken: v.pipe(
      v.string(),
      v.description(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
    ),
    customDataIdentifierIds: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A custom description of the job. The description can contain as many as 200 characters.',
        ),
      ),
    ),
    initialRun: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
        ),
      ),
    ),
    jobType: v.pipe(
      v.picklist(['ONE_TIME', 'SCHEDULED']),
      v.description('The schedule for running a classification job. Valid values are:'),
    ),
    managedDataIdentifierIds: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
        ),
      ),
    ),
    managedDataIdentifierSelector: v.optional(
      v.pipe(
        v.picklist(['ALL', 'EXCLUDE', 'INCLUDE', 'NONE']),
        v.description(
          'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A custom name for the job. The name can contain as many as 500 characters.'),
    ),
    s3JobDefinition: v.pipe(
      v.partial(
        v.object({
          bucketCriteria: v.intersect([
            S3BucketCriteriaForJobSchema,
            v.pipe(
              v.any(),
              v.description(
                "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
              ),
            ),
          ]),
          bucketDefinitions: v.intersect([
            ListOfS3BucketDefinitionForJobSchema,
            v.pipe(
              v.any(),
              v.description(
                "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
              ),
            ),
          ]),
          scoping: v.intersect([
            ScopingSchema,
            v.pipe(
              v.any(),
              v.description(
                'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
      ),
    ),
    samplingPercentage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
        ),
      ),
    ),
    scheduleFrequency: v.optional(
      v.pipe(
        v.partial(
          v.object({
            dailySchedule: v.intersect([
              DailyScheduleSchema,
              v.pipe(
                v.any(),
                v.description('Specifies a daily recurrence pattern for running the job.'),
              ),
            ]),
            monthlySchedule: v.intersect([
              MonthlyScheduleSchema,
              v.pipe(
                v.any(),
                v.description('Specifies a monthly recurrence pattern for running the job.'),
              ),
            ]),
            weeklySchedule: v.intersect([
              WeeklyScheduleSchema,
              v.pipe(
                v.any(),
                v.description('Specifies a weekly recurrence pattern for running the job.'),
              ),
            ]),
          }),
        ),
        v.description('Specifies the recurrence pattern for running a classification job.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
        ),
      ),
    ),
  }),
  response: CreateClassificationJobResponseSchema,
})

export const getJobsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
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
  response: DescribeClassificationJobResponseSchema,
})

export const patchJobsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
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
    jobStatus: v.pipe(
      v.picklist(['RUNNING', 'PAUSED', 'CANCELLED', 'COMPLETE', 'IDLE', 'USER_PAUSED']),
      v.description('The status of a classification job. Possible values are:'),
    ),
  }),
  response: UpdateClassificationJobResponseSchema,
})

export const postJobsListHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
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
      filterCriteria: v.pipe(
        v.partial(
          v.object({
            excludes: v.intersect([
              ListOfListJobsFilterTermSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of objects, one for each condition that determines which jobs to exclude from the results.',
                ),
              ),
            ]),
            includes: v.intersect([
              ListOfListJobsFilterTermSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of objects, one for each condition that determines which jobs to include in the results.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies criteria for filtering the results of a request for information about classification jobs.',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of items to include in each page of the response.'),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
      sortCriteria: v.pipe(
        v.partial(
          v.object({
            attributeName: v.intersect([
              ListJobsSortAttributeNameSchema,
              v.pipe(v.any(), v.description('The property to sort the results by.')),
            ]),
            orderBy: v.intersect([
              OrderBySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies criteria for sorting the results of a request for information about classification jobs.',
        ),
      ),
    }),
  ),
  response: ListClassificationJobsResponseSchema,
})

export const getFindingsfiltersHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
      nextToken: v.string(),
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
  response: ListFindingsFiltersResponseSchema,
})

export const postFindingsfiltersHandler = defineHandler({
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
    action: v.pipe(
      v.picklist(['ARCHIVE', 'NOOP']),
      v.description(
        'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        ),
      ),
    ),
    findingCriteria: v.pipe(
      v.partial(
        v.object({
          criterion: v.intersect([
            CriterionSchema,
            v.pipe(
              v.any(),
              v.description(
                'A condition that specifies the property, operator, and one or more values to use to filter the results.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      ),
    ),
    position: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
        ),
      ),
    ),
  }),
  response: CreateFindingsFilterResponseSchema,
})

export const getFindingsfiltersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: GetFindingsFilterResponseSchema,
})

export const deleteFindingsfiltersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: DeleteFindingsFilterResponseSchema,
})

export const patchFindingsfiltersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
      action: v.pipe(
        v.picklist(['ARCHIVE', 'NOOP']),
        v.description(
          'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
        ),
      ),
      clientToken: v.pipe(
        v.string(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        ),
      ),
      findingCriteria: v.pipe(
        v.partial(
          v.object({
            criterion: v.intersect([
              CriterionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        ),
      ),
      position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        ),
      ),
    }),
  ),
  response: UpdateFindingsFilterResponseSchema,
})

export const getMembersHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
      nextToken: v.string(),
      onlyAssociated: v.string(),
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
  response: ListMembersResponseSchema,
})

export const postMembersHandler = defineHandler({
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
    account: v.pipe(
      v.partial(
        v.object({
          accountId: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The Amazon Web Services account ID for the account.')),
          ]),
          email: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The email address for the account.')),
          ]),
        }),
      ),
      v.description(
        'Specifies the details of an account to associate with an Amazon Macie administrator account.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
        ),
      ),
    ),
  }),
  response: CreateMemberResponseSchema,
})

export const getMembersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: GetMemberResponseSchema,
})

export const deleteMembersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: DeleteMemberResponseSchema,
})

export const postMembersDisassociateIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: DisassociateMemberResponseSchema,
})

export const postFindingsSampleHandler = defineHandler({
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
      findingTypes: v.pipe(
        v.array(FindingTypeSchema),
        v.description(
          "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
        ),
      ),
    }),
  ),
  response: CreateSampleFindingsResponseSchema,
})

export const postFindingsStatisticsHandler = defineHandler({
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
    findingCriteria: v.optional(
      v.pipe(
        v.partial(
          v.object({
            criterion: v.intersect([
              CriterionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
        ),
      ),
    ),
    groupBy: v.pipe(
      v.picklist([
        'resourcesAffected.s3Bucket.name',
        'type',
        'classificationDetails.jobId',
        'severity.description',
      ]),
      v.description(
        '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
      ),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of items to include in each page of the response.'),
      ),
    ),
    sortCriteria: v.optional(
      v.pipe(
        v.partial(
          v.object({
            attributeName: v.intersect([
              FindingStatisticsSortAttributeNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
                ),
              ),
            ]),
            orderBy: v.intersect([
              OrderBySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
        ),
      ),
    ),
  }),
  response: GetFindingStatisticsResponseSchema,
})

export const postFindingsDescribeHandler = defineHandler({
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
    findingIds: v.pipe(
      v.array(StringSchema),
      v.description(
        'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
      ),
    ),
    sortCriteria: v.optional(
      v.pipe(
        v.partial(
          v.object({
            attributeName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
                ),
              ),
            ]),
            orderBy: v.intersect([
              OrderBySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies criteria for sorting the results of a request for findings.'),
      ),
    ),
  }),
  response: GetFindingsResponseSchema,
})

export const getFindingsFindingIdRevealHandler = defineHandler({
  param: v.object({ findingId: v.string() }),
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
  response: GetSensitiveDataOccurrencesResponseSchema,
})

export const getFindingsFindingIdRevealAvailabilityHandler = defineHandler({
  param: v.object({ findingId: v.string() }),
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
  response: GetSensitiveDataOccurrencesAvailabilityResponseSchema,
})

export const postFindingsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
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
      findingCriteria: v.pipe(
        v.partial(
          v.object({
            criterion: v.intersect([
              CriterionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of items to include in each page of the response.'),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
      sortCriteria: v.pipe(
        v.partial(
          v.object({
            attributeName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
                ),
              ),
            ]),
            orderBy: v.intersect([
              OrderBySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies criteria for sorting the results of a request for findings.'),
      ),
    }),
  ),
  response: ListFindingsResponseSchema,
})

export const postDatasourcesS3Handler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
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
      criteria: v.pipe(
        v.record(v.string(), BucketCriteriaAdditionalPropertiesSchema),
        v.description(
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of items to include in each page of the response. The default value is 50.',
        ),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
      sortCriteria: v.pipe(
        v.partial(
          v.object({
            attributeName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
                ),
              ),
            ]),
            orderBy: v.intersect([
              OrderBySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies criteria for sorting the results of a query for information about S3 buckets.',
        ),
      ),
    }),
  ),
  response: DescribeBucketsResponseSchema,
})

export const postDatasourcesS3StatisticsHandler = defineHandler({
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
      accountId: v.pipe(
        v.string(),
        v.description('The unique identifier for the Amazon Web Services account.'),
      ),
    }),
  ),
  response: GetBucketStatisticsResponseSchema,
})

export const postDatasourcesSearchResourcesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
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
      bucketCriteria: v.pipe(
        v.partial(
          v.object({
            excludes: v.intersect([
              SearchResourcesCriteriaBlockSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The property- and tag-based conditions that determine which buckets to exclude from the results.',
                ),
              ),
            ]),
            includes: v.intersect([
              SearchResourcesCriteriaBlockSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The property- and tag-based conditions that determine which buckets to include in the results.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of items to include in each page of the response. The default value is 50.',
        ),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
      sortCriteria: v.pipe(
        v.partial(
          v.object({
            attributeName: v.intersect([
              SearchResourcesSortAttributeNameSchema,
              v.pipe(v.any(), v.description('The property to sort the results by.')),
            ]),
            orderBy: v.intersect([
              OrderBySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
        ),
      ),
    }),
  ),
  response: SearchResourcesResponseSchema,
})

export const getAdminConfigurationHandler = defineHandler({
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
  response: DescribeOrganizationConfigurationResponseSchema,
})

export const patchAdminConfigurationHandler = defineHandler({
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
    autoEnable: v.pipe(
      v.boolean(),
      v.description(
        'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
      ),
    ),
  }),
  response: UpdateOrganizationConfigurationResponseSchema,
})

export const getAdminHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
      nextToken: v.string(),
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
  response: ListOrganizationAdminAccountsResponseSchema,
})

export const postAdminHandler = defineHandler({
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
    adminAccountId: v.pipe(
      v.string(),
      v.description(
        'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
  }),
  response: EnableOrganizationAdminAccountResponseSchema,
})

export const getMacieHandler = defineHandler({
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
  response: GetMacieSessionResponseSchema,
})

export const postMacieHandler = defineHandler({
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
      clientToken: v.pipe(
        v.string(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
      findingPublishingFrequency: v.pipe(
        v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
        v.description(
          'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
        ),
      ),
      status: v.pipe(
        v.picklist(['PAUSED', 'ENABLED']),
        v.description('The status of an Amazon Macie account. Valid values are:'),
      ),
    }),
  ),
  response: EnableMacieResponseSchema,
})

export const deleteMacieHandler = defineHandler({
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
  response: DisableMacieResponseSchema,
})

export const patchMacieHandler = defineHandler({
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
      findingPublishingFrequency: v.pipe(
        v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
        v.description(
          'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
        ),
      ),
      status: v.pipe(
        v.picklist(['PAUSED', 'ENABLED']),
        v.description('The status of an Amazon Macie account. Valid values are:'),
      ),
    }),
  ),
  response: UpdateMacieSessionResponseSchema,
})

export const patchMacieMembersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
    status: v.pipe(
      v.picklist(['PAUSED', 'ENABLED']),
      v.description('The status of an Amazon Macie account. Valid values are:'),
    ),
  }),
  response: UpdateMemberSessionResponseSchema,
})

export const deleteAdminAdminAccountIdHandler = defineHandler({
  query: v.object({ adminAccountId: v.string() }),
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
  response: DisableOrganizationAdminAccountResponseSchema,
})

export const postAdministratorDisassociateHandler = defineHandler({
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
  response: DisassociateFromAdministratorAccountResponseSchema,
})

export const getAdministratorHandler = defineHandler({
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
  response: GetAdministratorAccountResponseSchema,
})

export const postMasterDisassociateHandler = defineHandler({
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
  response: DisassociateFromMasterAccountResponseSchema,
})

export const getMasterHandler = defineHandler({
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
  response: GetMasterAccountResponseSchema,
})

export const getAutomatedDiscoveryConfigurationHandler = defineHandler({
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
  response: GetAutomatedDiscoveryConfigurationResponseSchema,
})

export const putAutomatedDiscoveryConfigurationHandler = defineHandler({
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
    status: v.pipe(
      v.picklist(['ENABLED', 'DISABLED']),
      v.description(
        'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
      ),
    ),
  }),
  response: UpdateAutomatedDiscoveryConfigurationResponseSchema,
})

export const getClassificationExportConfigurationHandler = defineHandler({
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
  response: GetClassificationExportConfigurationResponseSchema,
})

export const putClassificationExportConfigurationHandler = defineHandler({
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
    configuration: v.pipe(
      v.partial(
        v.object({
          s3Destination: v.intersect([
            S3DestinationSchema,
            v.pipe(
              v.any(),
              v.description(
                'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
      ),
    ),
  }),
  response: PutClassificationExportConfigurationResponseSchema,
})

export const getClassificationScopesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: GetClassificationScopeResponseSchema,
})

export const patchClassificationScopesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
      s3: v.pipe(
        v.partial(
          v.object({
            excludes: v.intersect([
              S3ClassificationScopeExclusionUpdateSchema,
              v.pipe(
                v.any(),
                v.description('The names of the S3 buckets to add or remove from the list.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
        ),
      ),
    }),
  ),
  response: UpdateClassificationScopeResponseSchema,
})

export const getClassificationScopesHandler = defineHandler({
  query: v.partial(v.object({ name: v.string(), nextToken: v.string() })),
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
  response: ListClassificationScopesResponseSchema,
})

export const getFindingsPublicationConfigurationHandler = defineHandler({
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
  response: GetFindingsPublicationConfigurationResponseSchema,
})

export const putFindingsPublicationConfigurationHandler = defineHandler({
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
      clientToken: v.pipe(
        v.string(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
      securityHubConfiguration: v.pipe(
        v.partial(
          v.object({
            publishClassificationFindings: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies whether to publish sensitive data findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all sensitive data findings that weren't suppressed by a findings filter. The default value is false.",
                ),
              ),
            ]),
            publishPolicyFindings: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies whether to publish policy findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all new and updated policy findings that weren't suppressed by a findings filter. The default value is true.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
        ),
      ),
    }),
  ),
  response: PutFindingsPublicationConfigurationResponseSchema,
})

export const getResourceProfilesResourceArnHandler = defineHandler({
  query: v.object({ resourceArn: v.string() }),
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
  response: GetResourceProfileResponseSchema,
})

export const patchResourceProfilesResourceArnHandler = defineHandler({
  query: v.object({ resourceArn: v.string() }),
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
      sensitivityScoreOverride: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
        ),
      ),
    }),
  ),
  response: UpdateResourceProfileResponseSchema,
})

export const getRevealConfigurationHandler = defineHandler({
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
  response: GetRevealConfigurationResponseSchema,
})

export const putRevealConfigurationHandler = defineHandler({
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
    configuration: v.pipe(
      v.partial(
        v.object({
          kmsKeyId: v.intersect([
            StringMin1Max2048Schema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The Amazon Resource Name (ARN), ID, or alias of the KMS key to use to encrypt sensitive data that's retrieved. The key must be an existing, customer managed, symmetric encryption key that's in the same Amazon Web Services Region as the Amazon Macie account.</p> <p>If this value specifies an alias, it must include the following prefix: alias/. If this value specifies a key that's owned by another Amazon Web Services account, it must specify the ARN of the key or the ARN of the key's alias.</p>",
              ),
            ),
          ]),
          status: v.intersect([
            RevealStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'The status of the configuration for the Amazon Macie account. In a request, valid values are: ENABLED, enable the configuration for the account; and, DISABLED, disable the configuration for the account. In a response, possible values are: ENABLED, the configuration is currently enabled for the account; and, DISABLED, the configuration is currently disabled for the account.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
      ),
    ),
  }),
  response: UpdateRevealConfigurationResponseSchema,
})

export const getTemplatesSensitivityInspectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: GetSensitivityInspectionTemplateResponseSchema,
})

export const putTemplatesSensitivityInspectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
      description: v.pipe(
        v.string(),
        v.description(
          'A custom description of the template. The description can contain as many as 200 characters.',
        ),
      ),
      excludes: v.pipe(
        v.partial(
          v.object({
            managedDataIdentifierIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
        ),
      ),
      includes: v.pipe(
        v.partial(
          v.object({
            allowListIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of unique identifiers, one for each allow list to include.',
                ),
              ),
            ]),
            customDataIdentifierIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of unique identifiers, one for each custom data identifier to include.',
                ),
              ),
            ]),
            managedDataIdentifierIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
        ),
      ),
    }),
  ),
  response: UpdateSensitivityInspectionTemplateResponseSchema,
})

export const getTemplatesSensitivityInspectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
      nextToken: v.string(),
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
  response: ListSensitivityInspectionTemplatesResponseSchema,
})

export const postUsageStatisticsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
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
      filterBy: v.pipe(
        v.array(UsageStatisticsFilterSchema),
        v.description(
          'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of items to include in each page of the response.'),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
      sortBy: v.pipe(
        v.partial(
          v.object({
            key: v.intersect([
              UsageStatisticsSortKeySchema,
              v.pipe(v.any(), v.description('The field to sort the results by.')),
            ]),
            orderBy: v.intersect([
              OrderBySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
        ),
      ),
      timeRange: v.pipe(
        v.picklist(['MONTH_TO_DATE', 'PAST_30_DAYS']),
        v.description(
          'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
        ),
      ),
    }),
  ),
  response: GetUsageStatisticsResponseSchema,
})

export const getUsageHandler = defineHandler({
  query: v.partial(v.object({ timeRange: v.string() })),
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
  response: GetUsageTotalsResponseSchema,
})

export const postManagedDataIdentifiersListHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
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
      nextToken: v.pipe(
        v.string(),
        v.description(
          'The nextToken string that specifies which page of results to return in a paginated response.',
        ),
      ),
    }),
  ),
  response: ListManagedDataIdentifiersResponseSchema,
})

export const getResourceProfilesArtifactsResourceArnHandler = defineHandler({
  query: v.object({ nextToken: v.optional(v.string()), resourceArn: v.string() }),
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
  response: ListResourceProfileArtifactsResponseSchema,
})

export const getResourceProfilesDetectionsResourceArnHandler = defineHandler({
  query: v.object({
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
    ),
    nextToken: v.optional(v.string()),
    resourceArn: v.string(),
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
  response: ListResourceProfileDetectionsResponseSchema,
})

export const patchResourceProfilesDetectionsResourceArnHandler = defineHandler({
  query: v.object({ resourceArn: v.string() }),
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
      suppressDataIdentifiers: v.pipe(
        v.array(SuppressDataIdentifierSchema),
        v.description(
          "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
        ),
      ),
    }),
  ),
  response: UpdateResourceProfileDetectionsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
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
  param: v.object({ resourceArn: v.string() }),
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
      v.record(v.string(), StringSchema),
      v.description(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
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
